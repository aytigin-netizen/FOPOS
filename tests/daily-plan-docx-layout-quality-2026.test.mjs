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
      /<w:pgMar\b[^>]*w:top="720"[^>]*w:right="720"[^>]*w:bottom="720"[^>]*w:left="720"/u,
      `${subjectCode}: dört kenar boşluğu 900 twip olmalı`,
    );
    assert.match(documentXml, /<w:pgSz\b[^>]*w:orient="landscape"/u, `${subjectCode}: geniş tablo düzeni yatay sayfa kullanmalı`);
    assert.match(stylesXml, /w:styleId="Heading1"/u, `${subjectCode}: birinci düzey başlık stili bulunmalı`);
    assert.match(stylesXml, /w:styleId="Heading2"/u, `${subjectCode}: ikinci düzey başlık stili bulunmalı`);
  }
});

test("günlük plan tabloları genişlik, hücre ve satır bölünmesi sözleşmesini korur", async () => {
  for (const [subjectCode, subjectName] of subjects) {
    const { documentXml, result } = await generateDailyPlan(subjectCode, subjectName);
    const tables = tableXmlBlocks(documentXml);

    assert.ok(tables.length >= 5, `${subjectCode}: plan, biçimlendirici değerlendirme, ders akışı, farklılaştırma ve imza tabloları bulunmalı`);
    for (const label of ["Ders içi uyarlama", "Zenginleştirme", "Destekleme", "Günlük hayatla bağlantı"]) {
      assert.ok(documentXml.includes(label), `${subjectCode}: farklılaştırma tablosunda "${label}" alanı bulunmalı`);
    }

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
        const invalidWidths = widths.filter((cell) => {
          if (cell.type === "auto" || cell.width === undefined) return false;
          const numeric = Number(cell.width);
          // Percent-form widths arrive as "25%" (docx PERCENTAGE width) and
          // fiftieths-of-a-percent widths as "2500". Both are valid OOXML.
          const percent = /^\d+(?:\.\d+)?%$/u.test(cell.width);
          return !(Number.isFinite(numeric) && numeric > 0) && !percent;
        });
        assert.deepEqual(invalidWidths, [], `${subjectCode}: geçersiz hücre genişliği: ${JSON.stringify(invalidWidths)}`);
        const percentageCells = widths.filter((cell) => cell.type === "pct");
        if (percentageCells.length === widths.length) {
          // Normalise both OOXML percent encodings to percent before summing:
          // "25%" -> 25, "2500" -> 50 (fiftieths of a percent).
          const percentageWidths = percentageCells.map((cell) => {
            const raw = cell.width ?? "";
            const value = Number.parseFloat(raw);
            if (!Number.isFinite(value)) return Number.NaN;
            return raw.trim().endsWith("%") ? value : value / 50;
          });
          assert.ok(percentageWidths.every((width) => Number.isFinite(width) && width > 0), `${subjectCode}: yüzde hücre genişlikleri pozitif olmalı`);
          const percentageTotal = percentageWidths.reduce((sum, width) => sum + width, 0);
          assert.ok(
            Math.abs(percentageTotal - 100) < 0.01,
            `${subjectCode}: tablo ${tableIndex + 1}, satır ${rowIndex + 1} yüzde genişlikleri toplamı %100 olmalı (ölçülen: %${percentageTotal})`,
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

test("FEL.11.3.1 günlük planı tamamlanmış biçimlendirici değerlendirme yönergesi üretir", async () => {
  const context = getCurriculumContext("philosophy");
  const unit = context.units.find((candidate) => candidate.code === "F11_U3");
  assert.ok(unit, "F11_U3 ünitesi bulunmalı");
  const outcome = getOutcomeForWeek(unit, 1);
  const result = makeResult(unit, outcome.code, "balanced", 1, context.datasetVersion);
  const feedbackPhase = result.phases.find((phase) => phase.label === "Biçimlendirici Değerlendirme");
  assert.ok(feedbackPhase);
  assert.match(feedbackPhase.facilitator, /Güçlü kanıt olarak hangi gerekçeyi gösteriyorsun\?/u);
  assert.match(feedbackPhase.facilitator, /Hangi değerlendirme ölçütünü geliştirmen gerekiyor\?/u);
  assert.match(feedbackPhase.facilitator, /Revize yanıtında neyi değiştirdin ve neden\?/u);
  assert.doesNotMatch(feedbackPhase.facilitator, /…|\.\.\./u);
});
