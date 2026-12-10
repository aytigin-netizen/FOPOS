import assert from "node:assert/strict";
import test from "node:test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// Psikoloji ve Mantık programları sınıfa kodlu çıktı içermez; yıllık plan düzeyinde çalışırlar.
// Bu sözleşme, depodaki yıllık plan kaynak verisinin resmî programın ÜNİTE / ÖĞRENME ÇIKTISI SAYISI /
// DERS SAATI tablosuyla birebir eşleştiğini ölçer. Mevcut parite sözleşmesi
// (tests/annual-only-curricula.test.mjs) çıktı, süreç bileşeni, zenginleştirme, konu ve TYMM metinlerini
// denetler; ünite adı, ders saati, çıktı sayısı ve tablo satırları burada denetlenir.
//
// TUZAK — Türkçe büyük harf kuralı: varsayılan upper() ile "Çeşitleri" → "ÇEŞITLERI" olur; resmî metin
// ise "ÇEŞİTLERİ" (dotted İ) yazar. Karşılaştırma daima toLocaleUpperCase("tr") ile yapılmalı; aksi hâlde
// doğru veri yanlışlıkla "eşleşmiyor" görünür (ölçülen hata).
//
// Ölü assertion ölçütü: bu testi silsek sözleşme yeşil kalır mı? Kalırsa anlamsızdır.

const ROOT = new URL("../", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL("sources/curriculum-2026/manifest.json", ROOT), "utf8"));

const tr = (value) =>
  value.normalize("NFC").replace(/\s+/gu, " ").trim().toLocaleUpperCase("tr-TR");
const sha256 = (buffer) => createHash("sha256").update(buffer).digest("hex");

// Resmî program tablosu satırı: sıra, ünite adı, çıktı sayısı, ders saati, yüzde oranı.
const TABLE_ROW = /^[ \t]*(\d)\.[ \t]+(.+?)[ \t]{2,}(\d)[ \t]+(\d+)[ \t]+(\d+)[ \t]*$/gmu;
const PLANNING_ROW = /OKUL TEMELLİ PLANLAMA\*[^\d\n]*(\d+)[ \t]+(\d+)/u;

function officialTable(text) {
  const start = text.search(/ÜNİTE, ÖĞRENME ÇIKTISI SAYISI VE SÜRE/iu);
  assert.notEqual(start, -1, "Resmî programda ünite/çıktı/süre tablosu başlığı bulunmalı.");
  const end = text.indexOf("TOPLAM", start);
  assert.notEqual(end, -1, "Resmî program tablosu TOPLAM satırıyla bitmeli.");
  const segment = text.slice(start, end);
  const rows = [];
  for (const match of segment.matchAll(TABLE_ROW)) {
    rows.push({
      number: Number(match[1]),
      name: match[2].replace(/[ \t]+/gu, " ").trim(),
      outcomeCount: Number(match[3]),
      hours: Number(match[4]),
      percentage: Number(match[5]),
    });
  }
  const planning = segment.match(PLANNING_ROW);
  assert.ok(planning, "Resmî programda okul temelli planlama satırı bulunmalı.");
  return {
    rows,
    planning: { hours: Number(planning[1]), percentage: Number(planning[2]) },
  };
}

for (const subject of ["psychology", "logic"]) {
  test(`${subject}: resmî ünite tablosu, yıllık plan kaynak verisiyle birebir eşleşir`, () => {
    const source = JSON.parse(
      readFileSync(new URL(`app/modules/annual-plan/${subject}-annual-source-2026.json`, ROOT), "utf8"),
    );
    const official = manifest.sources.find((item) => item.disciplineCode === subject);
    assert.ok(official, `${subject} manifest kaydı bulunmalı.`);

    // Kaynak bütünlüğü: PDF ve metin özeti kayıtla birebir aynı olmalı.
    const pdf = readFileSync(new URL(official.pdfPath, ROOT));
    assert.equal(sha256(pdf), official.sha256, `${subject} PDF özeti`);
    assert.equal(source.sourcePdfSha256, official.sha256, `${subject} JSON içindeki PDF özeti`);
    const text = readFileSync(new URL(official.textPath, ROOT), "utf8");
    assert.equal(sha256(Buffer.from(text, "utf8")), official.textSha256, `${subject} metin özeti`);

    const { rows, planning } = officialTable(text);
    assert.equal(rows.length, source.units.length, `${subject} ünite sayısı`);
    for (const [index, unit] of source.units.entries()) {
      const row = rows[index];
      assert.equal(tr(row.name), tr(unit.name), `${subject} ${unit.code} ünite adı`);
      assert.equal(row.outcomeCount, unit.outcomes.length, `${subject} ${unit.code} çıktı sayısı`);
      assert.equal(row.hours, unit.hours, `${subject} ${unit.code} ders saati`);
      assert.equal(unit.outcomes.length > 0, true, `${subject} ${unit.code} çıktı listesi`);
    }

    // Süre ve oran toplamları resmî tabloyla aynı olmalı.
    const instructionHours = source.units.reduce((sum, unit) => sum + unit.hours, 0);
    assert.equal(instructionHours, source.instructionHours, `${subject} öğretim saati`);
    assert.equal(planning.hours, source.schoolBasedPlanningHours, `${subject} okul temelli planlama saati`);
    assert.equal(
      instructionHours + source.schoolBasedPlanningHours,
      72,
      `${subject} yıllık toplam saat`,
    );
    assert.equal(
      rows.reduce((sum, row) => sum + row.percentage, 0) + planning.percentage,
      100,
      `${subject} yüzde oranı toplamı (ünite + okul temelli planlama)`,
    );
    assert.ok(
      tr(text).includes(tr(`${source.weeklyHours} ders saati`)),
      `${subject} haftalık ders saati resmî metinde geçmeli.`,
    );
  });
}
