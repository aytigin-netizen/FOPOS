import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const matrix = readFileSync(
  new URL("../docs/quality/tymm-2026-philosophy-curriculum-pedagogy-matrix.md", import.meta.url),
  "utf8",
);

const expectedOutcomes = [
  "FEL.10.1.1", "FEL.10.2.1", "FEL.10.2.2", "FEL.10.3.1",
  "FEL.10.4.1", "FEL.10.5.1", "FEL.10.6.1", "FEL.10.7.1",
  "FEL.10.8.1", "FEL.10.9.1", "FEL.11.1.1", "FEL.11.1.2",
  "FEL.11.2.1", "FEL.11.2.2", "FEL.11.3.1", "FEL.11.3.2",
  "FEL.11.4.1", "FEL.11.4.2", "FEL.11.5.1", "FEL.11.5.2",
  "FEL.11.6.1", "FEL.11.6.2",
];

test("TYMM 2026 felsefe matrisi 15 ünitenin tamamını içerir", () => {
  const unitHeadings = matrix.match(/^## (?:10|11)\.\d+ .+$/gm) ?? [];
  assert.equal(unitHeadings.length, 15);
  assert.match(matrix, /10\. sınıf müfredat–pedagoji matrisi/u);
  assert.match(matrix, /11\. sınıf müfredat–pedagoji matrisi/u);
});

test("TYMM 2026 felsefe matrisi 22 kanonik öğrenme çıktısının tamamını içerir", () => {
  const actual = [...new Set(matrix.match(/FEL\.\d+\.\d+\.\d+/g) ?? [])].sort();
  assert.deepEqual(actual, [...expectedOutcomes].sort());
});

test("Her çıktı için süreç bileşeni, pedagojik karşılık ve biçimlendirici kanıt alanları tanımlıdır", () => {
  const mappingRows = matrix.split("\n").filter((line) => /^\| FEL\.\d+\.\d+\.\d+ \|/u.test(line));
  assert.equal(mappingRows.length, 68);
  for (const code of expectedOutcomes) {
    assert.ok(mappingRows.some((line) => line.includes(code)), `Eksik çıktı eşleştirmesi: ${code}`);
  }
  for (const line of mappingRows) {
    assert.equal(line.split("|").length, 6, `Dört alanlı matris satırı bekleniyordu: ${line}`);
  }
});

test("Günlük plan ve performans görevi rubrik sorumlulukları ayrıdır", () => {
  assert.ok(matrix.split("\n").some((line) => line.includes("**Günlük plan:**") && line.includes("Analitik dereceli puanlama rubriği içermez")));
  assert.match(matrix, /Analitik rubrik yalnızca bu performans ürününün değerlendirilmesinde kullanılır/u);
});
