import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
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
  school: "DOCX Düzen Kalite Test Okulu",
  academicYear: "2026-2027",
  date: "13.12.2026",
  teacher: "Ders Öğretmeni",
  principal: "Okul Müdürü",
  specialDays: "—",
};

async function generateDailyPlan(subjectCode, subjectName) {
  const context = getCurriculumContext(subjectCode);
  const unit = context.units[0];
  assert.ok(unit, `${subjectCode}: test için program ünitesi bulunmalı`);
  const outcome = getOutcomeForWeek(unit, 1);
  const result = makeResult(unit, outcome.code, "balanced", 1, context.datasetVersion);
  const approved = approveRecord(
    submitForReview(result.pedagogicalRecord),
    "DOCX düzen kalite regresyon testi.",
  );
  const artifact = await buildDailyPlanArtifact(
    result,
    meta,
    subjectName,
    toApprovedGenerationDecision(approved, "daily-plan"),
  );

  const directory = mkdtempSync(join(tmpdir(), "fopos-daily-plan-layout-"));
  const path = join(directory, artifact.fileName);
  writeFileSync(path, Buffer.from(await artifact.blob.arrayBuffer()));

  // A DOCX is an OOXML ZIP package. Validate the archive before inspecting its XML.
  execFileSync("unzip", ["-t", path], { encoding: "utf8" });
  const readPart = (part) =>
    execFileSync("unzip", ["-p", path, part], {
      encoding: "utf8",
      maxBuffer: 20_000_000,
    });

  return {
    result,
    documentXml: readPart("word/document.xml"),
    stylesXml: readPart("word/styles.xml"),
  };
}

function tableXmlBlocks(xml) {
  return [...xml.matchAll(/<w:tbl(?:\s[^>]*)?>[\s\S]*?<\/w:tbl>/gu)].map(
    ([block]) => block,
  );
}

function rowXmlBlocks(xml) {
  return [...xml.matchAll(/<w:tr(?:\s[^>]*)?>[\s\S]*?<\/w:tr>/gu)].map(
    ([block]) => block,
  );
}

test("dört programın günlük plan DOCX dosyaları geçerli OOXML paketi ve sayfa geometrisi üretir", async () => {
  for (const [subjectCode, subjectName] of subjects) {
    const { documentXml, stylesXml } = await generateDailyPlan(subjectCode, subjectName);

    assert.match(documentXml, /<w:sectPr[\s>]/u, `${subjectCode}: bölüm özellikleri bulunmalı`);
    assert.match(
      documentXml,
      /<w:pgMar\b[^>]*w:top="900"[^>]*w:right="900"[^>]*w:bottom="900"[^>]*w:left="900"/u,
      `${subjectCode}: dört kenar boşluğu 900 twip olmalı`,
    );
    assert.match(documentXml, /<w:pgSz\b/u, `${subjectCode}: sayfa boyutu açıkça tanımlanmalı`);
    assert.match(stylesXml, /w:styleId="Heading1"/u, `${subjectCode}: birinci düzey başlık stili bulunmalı`);
    assert.match(stylesXml, /w:styleId="Heading2"/u, `${subjectCode}: ikinci düzey başlık stili bulunmalı`);
  }
});

test("günlük plan tabloları genişlik, hücre ve satır bölünmesi sözleşmesini korur", async () => {
  for (const [subjectCode, subjectName] of subjects) {
    const { documentXml, result } = await generateDailyPlan(subjectCode, subjectName);
    const tables = tableXmlBlocks(documentXml);

    assert.ok(tables.length >= 4, `${subjectCode}: plan, biçimlendirici değerlendirme, ders akışı ve imza tabloları bulunmalı`);

    for (const [tableIndex, table] of tables.entries()) {
      assert.match(table, /<w:tblW\b/u, `${subjectCode}: tablo ${tableIndex + 1} genişliği tanımlı olmalı`);
      assert.match(table, /<w:tblGrid>/u, `${subjectCode}: tablo ${tableIndex + 1} sütun ızgarası içermeli`);
      const rows = rowXmlBlocks(table);
      assert.ok(rows.length > 0, `${subjectCode}: tablo ${tableIndex + 1} satır içermeli`);

      for (const [rowIndex, row] of rows.entries()) {
        const cells = [...row.matchAll(/<w:tcW\b([^>]*)\/?\s*>/gu)];
        const widths = cells.map(([, attributes]) => ({
          width: attributes.match(/\bw:w="([^"]+)"/u)?.[1],
          type: attributes.match(/\bw:type="([^"]+)"/u)?.[1],
        }));
        assert.ok(cells.length > 0, `${subjectCode}: tablo ${tableIndex + 1}, satır ${rowIndex + 1} hücre genişliği tanımı içermeli`);
        const invalidWidths = widths.filter((cell) => cell.type !== "auto" && cell.width !== undefined && !(Number.isFinite(Number(cell.width)) && Number(cell.width) > 0));
        assert.deepEqual(invalidWidths, [], `${subjectCode}: geçersiz hücre genişliği: ${JSON.stringify(invalidWidths)}`);
        const percentageWidths = widths.filter((cell) => cell.type === "pct").map((cell) => Number(cell.width));
        if (percentageWidths.length === widths.length) {
          assert.ok(percentageWidths.every((width) => Number.isFinite(width) && width > 0), `${subjectCode}: yüzde hücre genişlikleri pozitif olmalı`);
          assert.equal(
            percentageWidths.reduce((sum, width) => sum + width, 0),
            5000,
            `${subjectCode}: tablo ${tableIndex + 1}, satır ${rowIndex + 1} yüzde genişlikleri toplamı %100 olmalı`,
          );
        }
        const percentageWidths = widths.filter((cell) => cell.type === "pct" && cell.width !== undefined).map((cell) => Number(cell.width));
        if (percentageWidths.length === widths.length) {
          assert.equal(
            percentageWidths.reduce((sum, width) => sum + width, 0),
            5000,
            `${subjectCode}: tablo ${tableIndex + 1}, satır ${rowIndex + 1} yüzde genişlikleri toplamı %100 olmalı`,
          );
        }
        const percentageWidths = widths.filter((cell) => cell.type === "pct").map((cell) => Number(cell.width));
        if (percentageWidths.length === widths.length) {
          assert.equal(
            percentageWidths.reduce((sum, width) => sum + width, 0),
            5000,
            `${subjectCode}: tablo ${tableIndex + 1}, satır ${rowIndex + 1} yüzde genişlikleri toplamı %100 olmalı`,
          );
        }
      }
    }

    assert.ok(
      (documentXml.match(/<w:cantSplit\b/g) ?? []).length >= result.phases.length,
      `${subjectCode}: dokuz aşamalı ders akışında satırlar sayfa sonunda bölünmemeli`,
    );
    assert.ok(
      (documentXml.match(/<w:tblHeader\b/g) ?? []).length >= 2,
      `${subjectCode}: ders akışı ve biçimlendirici değerlendirme başlık satırları tekrarlanabilir olmalı`,
    );
  }
});

test("başlık hiyerarşisi ve gerçek ders akışı tüm programlarda korunur", async () => {
  for (const [subjectCode, subjectName] of subjects) {
    const { documentXml, result } = await generateDailyPlan(subjectCode, subjectName);
    assert.equal(result.phases.length, 9, `${subjectCode}: dokuz ders aşaması bekleniyor`);
    assert.equal(
      result.phases.reduce((total, phase) => total + phase.duration, 0),
      80,
      `${subjectCode}: toplam ders süresi 80 dakika olmalı`,
    );
    assert.ok(
      (documentXml.match(/<w:pStyle\b[^>]*w:val="Heading1"/g) ?? []).length >= 6,
      `${subjectCode}: ana bölüm başlıkları belgeye aktarılmalı`,
    );
    assert.match(documentXml, /80 Dakikalık Ders Akışı/u);
    assert.match(documentXml, /Süreç Bileşenlerine Dayalı Biçimlendirici Değerlendirme/u);
  }
});
