import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import test from "node:test";

import { toApprovedGenerationDecision } from "../app/core/opus-generation-bridge.ts";
import { approveRecord, submitForReview } from "../app/core/pedagogical-record.ts";
import { getCurriculumContext } from "../app/data/curriculum-runtime.ts";
import { buildDailyPlanArtifact } from "../app/modules/daily-plan/export-daily-plan.ts";
import { makeResult } from "../app/modules/lesson-studio/lesson-engine.ts";
import { getOutcomeForWeek } from "../app/modules/lesson-studio/week-outcome.ts";

const subjects = [
  ["philosophy", "Felsefe"],
  ["psychology", "Psikoloji"],
  ["logic", "Mantık"],
  ["sociology", "Sosyoloji"],
];

const meta = {
  school: "DOCX Görsel Doğrulama Test Okulu",
  academicYear: "2026-2027",
  date: "13.12.2026",
  teacher: "Ders Öğretmeni",
  principal: "Okul Müdürü",
  specialDays: "—",
};

function run(command, args) {
  return execFileSync(command, args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: 20_000_000,
  });
}

function assertPdfTextInsidePage(bboxXml, subjectCode) {
  const pages = [...bboxXml.matchAll(/<page\b([^>]*)>([\s\S]*?)<\/page>/gu)];
  assert.ok(pages.length > 0, `${subjectCode}: PDF sayfa koordinatları okunmalı`);

  for (const [pageIndex, [, pageAttributes, pageContent]] of pages.entries()) {
    const width = Number(pageAttributes.match(/\bwidth="([\d.]+)"/u)?.[1]);
    const height = Number(pageAttributes.match(/\bheight="([\d.]+)"/u)?.[1]);
    assert.ok(Number.isFinite(width) && width > 0, `${subjectCode}: ${pageIndex + 1}. sayfa genişliği geçerli olmalı`);
    assert.ok(Number.isFinite(height) && height > 0, `${subjectCode}: ${pageIndex + 1}. sayfa yüksekliği geçerli olmalı`);

    const words = [...pageContent.matchAll(/<word\b([^>]*)>/gu)];
    assert.ok(words.length > 0, `${subjectCode}: ${pageIndex + 1}. sayfada metin bulunmalı`);
    for (const [wordIndex, [, attributes]] of words.entries()) {
      const coordinates = Object.fromEntries(
        [...attributes.matchAll(/([A-Za-z]+)="(-?\d+(?:\.\d+)?)"/gu)].map(([, name, value]) => [name, Number(value)]),
      );
      const { xMin, yMin, xMax, yMax } = coordinates;
      assert.ok(
        [xMin, yMin, xMax, yMax].every(Number.isFinite) &&
          xMin >= -0.5 && yMin >= -0.5 &&
          xMax <= width + 0.5 && yMax <= height + 0.5 &&
          xMax >= xMin && yMax >= yMin,
        `${subjectCode}: ${pageIndex + 1}. sayfa ${wordIndex + 1}. kelimesi sayfa sınırları dışında veya geçersiz koordinatlı`,
      );
    }
  }
  return pages.length;
}

async function createDailyPlan(subjectCode, subjectName, outputDirectory) {
  const context = getCurriculumContext(subjectCode);
  const unit = context.units[0];
  assert.ok(unit, `${subjectCode}: test ünitesi bulunmalı`);
  const outcome = getOutcomeForWeek(unit, 1);
  const result = makeResult(unit, outcome.code, "balanced", 1, context.datasetVersion);
  const approved = approveRecord(
    submitForReview(result.pedagogicalRecord),
    "DOCX görsel kalite doğrulama testi.",
  );
  const artifact = await buildDailyPlanArtifact(
    result,
    meta,
    subjectName,
    toApprovedGenerationDecision(approved, "daily-plan"),
  );

  const docxPath = join(outputDirectory, artifact.fileName);
  writeFileSync(docxPath, Buffer.from(await artifact.blob.arrayBuffer()));

  const profileDirectory = mkdtempSync(join(tmpdir(), "fopos-libreoffice-profile-"));
  run("libreoffice", [
    `-env:UserInstallation=${new URL(`file://${profileDirectory}/`).href}`,
    "--headless",
    "--convert-to",
    "pdf",
    "--outdir",
    outputDirectory,
    docxPath,
  ]);

  const pdfPath = docxPath.replace(/\.docx$/iu, ".pdf");
  const info = run("pdfinfo", [pdfPath]);
  const pageCount = Number(info.match(/^Pages:\s+(\d+)/mu)?.[1]);
  assert.ok(Number.isInteger(pageCount) && pageCount > 0, `${subjectCode}: PDF sayfa sayısı belirlenmeli`);
  assert.ok(pageCount <= 3, `${subjectCode}: yatay günlük plan en fazla 3 sayfa olmalı; ölçülen: ${pageCount}`);

  const extractedText = run("pdftotext", ["-enc", "UTF-8", pdfPath, "-"]);
  for (const heading of [
    "Plan Bilgileri",
    "Resmî Programdaki Öğrenme Kanıtları",
    "FOPOS Pedagojik Kanıt Önerileri",
    "Süreç Bileşenlerine Dayalı Biçimlendirici Değerlendirme",
    "80 Dakikalık Ders Akışı",
  ]) {
    assert.ok(extractedText.includes(heading), `${subjectCode}: PDF çıktısında "${heading}" başlığı bulunmalı`);
  }

  const bboxXml = run("pdftotext", ["-bbox", "-enc", "UTF-8", pdfPath, "-"]);
  assertPdfTextInsidePage(bboxXml, subjectCode);

  const previewPrefix = docxPath.replace(/\.docx$/iu, "-page");
  const previewBase = basename(previewPrefix);
  // Eski önizlemeler temizlenir; sayfa sayısı denetimi eski dosyalardan etkilenmez.
  for (const file of readdirSync(outputDirectory)) {
    if (file.startsWith(previewBase) && file.endsWith(".png")) {
      unlinkSync(join(outputDirectory, file));
    }
  }
  run("pdftoppm", ["-png", "-r", "110", pdfPath, previewPrefix]);
  const previewFiles = readdirSync(outputDirectory).filter(
    (file) => file.startsWith(previewBase) && file.endsWith(".png"),
  );
  assert.equal(
    previewFiles.length,
    pageCount,
    `${subjectCode}: her PDF sayfası için PNG önizlemesi üretilmeli (beklenen: ${pageCount}, bulunan: ${previewFiles.length})`,
  );

  return { docxPath, pdfPath, pageCount };
}

test("dört programın günlük plan DOCX çıktısı PDF'ye dönüştürülür ve sayfa koordinatları doğrulanır", async (t) => {
  const outputDirectory = resolve(process.env.GITHUB_WORKSPACE ?? process.cwd(), "artifacts/docx-visual");
  mkdirSync(outputDirectory, { recursive: true });

  for (const [subjectCode, subjectName] of subjects) {
    await t.test(subjectName, async () => {
      const result = await createDailyPlan(subjectCode, subjectName, outputDirectory);
      assert.ok(result.pageCount > 0);
    });
  }
});
