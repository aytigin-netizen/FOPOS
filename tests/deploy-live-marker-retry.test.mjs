import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

// 10 Aralık 2026 19:13:47: deploy iş akışının "Verify live deployment" adımı,
// yeni varlıklar yüklendikten SONRA ama kenar önbelleği yeni index.html'i
// sunmadan çalıştı. Ölçülen durum: 51 JS parçası indirildi, 6 aday parçaya
// ulaşılamadı (ExamBuilder-DsqG1NZL.js → 404) ve 9 işaret eksik bulundu;
// koşu yanlış kırmızıya düştü. Aynı commit'in canlı doğrulaması 21/21 geçti
// (58 parça, 0 ulaşılamayan) — yani kırmızılık yayılma yarışındandı.
//
// Sürüm doğrulama adımı PR #312'de sınırlı deneme döngüsüne kavuşmuştu;
// işaret adımı aynı korumadan yoksundu. Bu sözleşme adımın (a) sınırlı sayıda
// deneme yaptığını, (b) işaretler bulununca yeşile döndüğünü, (c) denemeler
// tükenince kırmızıya düştüğünü ve (d) gerçek doğrulama betiğini çağırmaya
// devam ettiğini korur.
//
// Ölü assertion ölçütü: bu testleri silsek sözleşme yeşil kalır mı? Kalırsa anlamsızdır.
// Döngüyü kaldırmak birinci testi, "exit 1"i kaldırmak ikinci testi, doğrulama
// betiğinin çağrısını kaldırmak üçüncü testi kırar.

const workflow = await readFile(
  new URL("../.github/workflows/deploy-workers.yml", import.meta.url),
  "utf8",
);

const step = workflow
  .split("- name: ")
  .find((part) => part.startsWith("Verify live deployment"));

assert.ok(step, "Deploy iş akışında 'Verify live deployment' adımı olmalı.");

test("canlı işaret kontrolü sınırlı sayıda denemeyle tekrarlanır", () => {
  const loop = step.match(/for attempt in \$\(seq 1 (\d+)\)/);
  assert.ok(loop, "deneme döngüsü olmalı");
  const attempts = Number(loop[1]);
  assert.ok(attempts >= 3 && attempts <= 30, "deneme sayısı makul olmalı: " + attempts);
  assert.match(step, /sleep \d+/, "denemeler arasında bekleme olmalı");
});

test("işaretler bulununca adım yeşile döner (deneme tükenmeden)", () => {
  assert.match(step, /if node scripts\/verify-live-deployment\.mjs/);
  const green = step.indexOf("exit 0");
  const red = step.indexOf("exit 1");
  assert.ok(green !== -1, "yeşil çıkış olmalı");
  assert.ok(red !== -1, "kırmızı çıkış olmalı");
  assert.ok(green < red, "yeşil çıkış kırmızı çıkıştan önce olmalı (döngü içinde)");
});

test("denemeler tükenince iş akışı kırmızıya düşer", () => {
  assert.match(step, /::error::Canlı doğrulama/);
  assert.match(step, /exit 1/);
});

test("işaret adımı gerçek doğrulama betiğini çağırmaya devam eder", () => {
  assert.match(step, /scripts\/verify-live-deployment\.mjs/);
  assert.match(step, /deploy-target\.json/);
});
