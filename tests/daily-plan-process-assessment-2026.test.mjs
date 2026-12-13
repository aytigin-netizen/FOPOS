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
  assert.equal(new Set(result.map((item) => item.tool)).size, components.length);
});

test("varlık felsefesi çıktısının dört süreç bileşeni birbirinden farklı kanıt üretir", () => {
  const result = buildProcessAlignedAssessment([
    { step: "a", description: "Varlık felsefesinin konusunu ve temel kavramlarını açıklar." },
    { step: "b", description: "Varlık felsefesinin temel problemlerini açıklar." },
    { step: "c", description: "Varlık felsefesinin temel problemlerine yönelik düşünce ve argümanları değerlendirir." },
    { step: "ç", description: "Varlık felsefesiyle ilgili metinlerde yer alan kavram, problem ve argümanları inceler." },
  ]);

  assert.match(result[0].tool, /Kavram kontrol kartı/u);
  assert.match(result[1].tool, /problem haritası/u);
  assert.match(result[2].tool, /Argüman çözümleme/u);
  assert.match(result[3].tool, /metin inceleme formu/u);
  assert.equal(new Set(result.map((item) => item.tool)).size, 4);
  assert.match(result[3].successIndicator, /metne dayanarak/u);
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
