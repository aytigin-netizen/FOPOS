import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { buildProcessAlignedAssessment } from "../app/modules/lesson-studio/formative-assessment-2026.ts";

test("her resmî süreç bileşeni ayrı biçimlendirici kanıt ve öğretmen kararı üretir", () => {
  const components = [
    { step: "a", description: "Felsefi soruların temel özelliklerini ifade ederek felsefi soru sorar." },
    { step: "b", description: "Felsefi düşüncenin özelliklerini açıklar." },
    { step: "c", description: "Düşünce ve argümanları değerlendirir." },
    { step: "d", description: "Felsefenin bireysel ve toplumsal işlevlerini tartışır." },
  ];
  const result = buildProcessAlignedAssessment(components);
  assert.equal(result.length, components.length);
  assert.deepEqual(result.map((item) => item.processStep), ["a", "b", "c", "d"]);
  assert.ok(result.every((item) =>
    item.evidence.trim() &&
    item.tool.trim() &&
    item.teacherPrompt.trim() &&
    item.successIndicator.trim() &&
    item.feedbackAction.trim()
  ));
  assert.notEqual(result[0].tool, result[1].tool);
  assert.notEqual(result[1].tool, result[2].tool);
  assert.notEqual(result[2].tool, result[3].tool);
});

test("ilişki kurma ve ürün oluşturma eylemleri kendilerine uygun kanıtlarla eşleşir", () => {
  const result = buildProcessAlignedAssessment([
    { step: "a", description: "Tespit ettiği ilişkilerden hareketle uyumlu bir bütün oluşturur." },
    { step: "b", description: "Felsefi bir metin yazar." },
  ]);
  assert.match(result[0].tool, /İlişki şeması/u);
  assert.match(result[1].tool, /revizyon/u);
});

test("sınıflandırılmayan süreç fiilleri için güvenli genel kanıt üretilir", () => {
  const [result] = buildProcessAlignedAssessment([
    { step: "a", description: "Özgün bir süreç adımı gerçekleştirir." },
  ]);
  assert.match(result.tool, /gözlem/u);
  assert.match(result.successIndicator, /gözlenebilir/u);
});

test("süreç bileşeni yoksa plan üretimi sessizce değerlendirmesiz devam etmez", () => {
  assert.throws(() => buildProcessAlignedAssessment([]), /en az bir resmî süreç bileşeni/u);
});

test("günlük DOCX performans ürünü veya analitik rubrik tablosu içermez", () => {
  const source = readFileSync(
    new URL("../app/modules/daily-plan/export-daily-plan.ts", import.meta.url),
    "utf8",
  );
  assert.match(source, /Süreç Bileşenlerine Dayalı Biçimlendirici Değerlendirme/u);
  assert.doesNotMatch(source, /rubric\.criteria|Rubrik bağlantısı|analitik rubriği/u);
  assert.doesNotMatch(source, /Performans amacı|Teslim\/uygulama|Beklenen kanıt/u);
});

test("performans görevi rubriği ayrı ürün görünürlüğü modülünde korunur", () => {
  const source = readFileSync(
    new URL("../app/modules/lesson-studio/product-visibility-2026.ts", import.meta.url),
    "utf8",
  );
  assert.match(source, /rubric: Object\.freeze\(/u);
  assert.match(source, /criteria: isSciencePerformance \? scienceCriteria/u);
});
