import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";

import {
  listRegisteredDisciplines,
  getCurriculumRegistration,
  supportedGradesForDiscipline,
} from "../src/core/curriculum/curriculum-registry.ts";
import {
  loadPackage,
  registeredRuntimePackageKeys,
} from "../src/core/curriculum/package-loader.ts";
import { resolveCurriculumPackage } from "../src/core/curriculum/curriculum-resolver.ts";
import {
  RUNTIME_PACKAGE_ACTIVATION_SUMMARY,
  runtimePackageActivated,
} from "../src/core/curriculum/runtime-activation.ts";
import {
  getDomainAdapter,
  resolveDomainCapability,
} from "../src/core/domain-adapter/registry.ts";

// Psikoloji ve Mantık aktivasyonunun 2. ADIMI: alan adaptörü + loader/registry kaydı.
//
// Kayıt, aktivasyon değildir: paketler loader'a yazıldı, alan adaptörleri tanımlandı,
// ancak aktivasyon kapısı KAPALI kaldığı için loadPackage fırlatır, ürün yüzeyi (ders
// seçimi, sınav üretimi, belge üretimi) açılmaz.
//
// Bu sözleşme üç durumu birden kilitler:
//   1) kayıt var (paket + alan adaptörü + branş kaydı),
//   2) kapı kapalı (yükleme fırlatır, ürün yüzeyi değişmez),
//   3) kapı açılırsa ne değişeceği belli (aktivasyon tablosu tek kaynakta).
//
// Ölü assertion ölçütü: loader kaydı kaldırılırsa 2. test, aktivasyon filtresi kaldırılırsa
// 3. test, alan adaptörü kaldırılırsa 4. test kırılır.

const ROOT = new URL("../", import.meta.url);
const manifest = JSON.parse(
  readFileSync(new URL("sources/curriculum-2026/manifest.json", ROOT), "utf8"),
);

test("aktivasyon tablosu tek kaynaktan: dört ders açık (4. adım)", () => {
  assert.deepEqual(
    [...RUNTIME_PACKAGE_ACTIVATION_SUMMARY],
    [
      "philosophy@2026.1=enabled",
      "philosophy@2026.2=disabled",
      "sociology@2026.1=enabled",
      "psychology@2026.1=enabled",
      "logic@2026.1=enabled",
    ],
  );
  assert.equal(runtimePackageActivated("philosophy"), true);
  assert.equal(runtimePackageActivated("philosophy", "2026.2"), false);
  assert.equal(runtimePackageActivated("sociology"), true);
  assert.equal(runtimePackageActivated("psychology"), true);
  assert.equal(runtimePackageActivated("logic"), true);
  assert.equal(runtimePackageActivated(" Psychology "), true);
  // Kayıt, aktivasyondan ayrı bir katmandır: kapı açıkken de kayıt defteri aynıdır.
  assert.deepEqual(
    [...registeredRuntimePackageKeys()].sort(),
    ["logic@2026.1", "philosophy@2026.1", "philosophy@2026.2", "psychology@2026.1", "sociology@2026.1"],
  );
});

test("Psikoloji ve Mantık paketleri kayıtlıdır ve 4. adımda yüklenir", () => {
  const keys = [...registeredRuntimePackageKeys()];
  assert.ok(keys.includes("psychology@2026.1"), "psikoloji paketi loader'a kayıtlı olmalı");
  assert.ok(keys.includes("logic@2026.1"), "mantık paketi loader'a kayıtlı olmalı");
  // Branş kaydı da vardır: kayıt, aktivasyondan ayrı bir katmandır.
  assert.ok(getCurriculumRegistration("psychology", "2026.1"), "psikoloji branş kaydı olmalı");
  assert.ok(getCurriculumRegistration("logic", "2026.1"), "mantık branş kaydı olmalı");
  assert.ok(getCurriculumRegistration("philosophy", "2026.2"), "2026.2 aday branş kaydı olmalı");
  assert.throws(
    () => loadPackage({ disciplineCode: "philosophy", datasetVersion: "2026.2" }),
    /aktivasyon kapısı kapalı/u,
  );
  // Kapı açık olduğu için yükleme artık fırlatmaz ve doğru paketi döner.
  for (const disciplineCode of ["psychology", "logic"]) {
    assert.equal(
      loadPackage({ disciplineCode, datasetVersion: "2026.1" }).manifest.discipline.code,
      disciplineCode,
      disciplineCode,
    );
    assert.equal(
      resolveCurriculumPackage({ disciplineCode, datasetVersion: "2026.1" }).disciplineCode,
      disciplineCode,
      disciplineCode,
    );
  }
});

test("kapı açıldı: branş listesi dört ders, sınıf desteği program kuralından gelir", () => {
  assert.deepEqual(
    listRegisteredDisciplines().map((discipline) => discipline.code),
    ["philosophy", "sociology", "psychology", "logic"],
  );
  assert.deepEqual(supportedGradesForDiscipline("psychology"), [10, 11, 12]);
  assert.deepEqual(supportedGradesForDiscipline("logic"), [10, 11, 12]);
  assert.deepEqual(supportedGradesForDiscipline("philosophy"), [10, 11]);
  assert.deepEqual(supportedGradesForDiscipline("sociology"), [11, 12]);
});

test("alan adaptörleri 4. adımda hazırdır: capability enabled, gerekçe ready", () => {
  for (const disciplineCode of ["psychology", "logic"]) {
    assert.deepEqual(resolveDomainCapability(disciplineCode), {
      domainCode: disciplineCode,
      adapterFound: true,
      packageInspection: "allowed",
      productRuntime: "enabled",
      pedagogicalGeneration: "enabled",
      documentGeneration: "enabled",
      aiGeneration: "enabled",
      reason: "ready",
    });
    const adapter = getDomainAdapter(disciplineCode);
    assert.equal(adapter.readiness.curriculumCore, "official_verified");
    assert.equal(adapter.readiness.pedagogicalMapping, "official_verified");
    assert.equal(adapter.readiness.productActivation, "enabled");
    assert.deepEqual([...adapter.supportedGrades], [10, 11, 12]);
  }
});

test("aktivasyon tablosu kaynak kayıt defteri bayrağıyla aynı kapıyı gösterir (sapma kırılır)", () => {
  for (const disciplineCode of ["philosophy", "sociology", "psychology", "logic"]) {
    const source = manifest.sources.find((entry) => entry.disciplineCode === disciplineCode);
    assert.ok(source, disciplineCode);
    const activated = runtimePackageActivated(disciplineCode);
    assert.equal(
      activated,
      source.runtimePackageAvailable,
      `${disciplineCode}: kod tablosu ile kaynak kayıt defteri ayrışmış`,
    );
  }
});
