import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

// 10 Aralık 2026: deploy sonrası canlı sürüm TEK SEFER okunuyordu. Cloudflare
// dağıtımlar listesine yayılma birkaç saniye geciktiğinde 08f9cad dağıtımı
// yanlışlıkla kırmızıya düştü ("canlı sürüm dağıtılan sürümle eşleşmiyor");
// sonraki push düzeltmeyi getirdi ama dağıtım kapısı kendi kırmızı koşusunu
// üretiyordu. Bu sözleşme adımın (a) sınırlı sayıda deneme yaptığını,
// (b) eşleşince yeşile döndüğünü, (c) denemeler tükenince kırmızıya düştüğünü korur.
//
// Ölü assertion ölçütü: bu testleri silsek sözleşme yeşil kalır mı? Kalırsa anlamsızdır.
// Döngüyü kaldırmak ilk testi, hata çıkışını kaldırmak ikinci testi kırar.

const workflow = await readFile(
  new URL("../.github/workflows/deploy-workers.yml", import.meta.url),
  "utf8",
);

const step = workflow
  .split("- name: ")
  .find((part) => part.startsWith("Confirm deployed version is live"));

assert.ok(step, "Deploy iş akışında 'Confirm deployed version is live' adımı olmalı.");

test("canlı sürüm okuması sınırlı sayıda denemeyle tekrarlanır", () => {
  const loop = step.match(/for attempt in \$\(seq 1 (\d+)\)/);
  assert.ok(loop, "deneme döngüsü olmalı");
  const attempts = Number(loop[1]);
  assert.ok(attempts >= 3 && attempts <= 30, "deneme sayısı makul olmalı: " + attempts);
  assert.match(step, /sleep \d+/, "denemeler arasında bekleme olmalı");
});

test("denemeler tükenince iş akışı kırmızıya düşer", () => {
  assert.match(step, /::error::Canlı sürüm dağıtılan sürümle eşleşmiyor/);
  assert.match(step, /exit 1/);
});

test("eşleşme gerçekleşirse adım başarıyla biter", () => {
  assert.match(step, /if \[\[ "\$\{live\}" == "\$\{expected\}" \]\]; then/);
  assert.match(step, /Canlı sürüm doğrulandı/);
});
