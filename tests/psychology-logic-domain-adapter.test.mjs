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

test("aktivasyon tablosu tek kaynaktan: felsefe ve sosyoloji açık, psikoloji ve mantık kapalı", () => {
  assert.deepEqual(
    [...RUNTIME_PACKAGE_ACTIVATION_SUMMARY],
    [
      "philosophy@2026.1=enabled",
      "sociology@2026.1=enabled",
      "psychology@2026.1=disabled",
      "logic@2026.1=disabled",
    ],
  );
  assert.equal(runtimePackageActivated("philosophy"), true);
  assert.equal(runtimePackageActivated("sociology"), true);
  assert.equal(runtimePackageActivated("psychology"), false);
  assert.equal(runtimePackageActivated("logic"), false);
  assert.equal(runtimePackageActivated(" Psychology "), false);
});

test("Psikoloji ve Mantık paketleri kayıtlıdır ama yüklenmez: loader kaydı var, kapı kapalı", () => {
  const keys = [...registeredRuntimePackageKeys()];
  assert.ok(keys.includes("psychology@2026.1"), "psikoloji paketi loader'a kayıtlı olmalı");
  assert.ok(keys.includes("logic@2026.1"), "mantık paketi loader'a kayıtlı olmalı");
  // Branş kaydı da vardır: kayıt, aktivasyondan ayrı bir katmandır.
  assert.ok(getCurriculumRegistration("psychology", "2026.1"), "psikoloji branş kaydı olmalı");
  assert.ok(getCurriculumRegistration("logic", "2026.1"), "mantık branş kaydı olmalı");
  // Ama kapı kapalı olduğu için yükleme fırlatır.
  for (const disciplineCode of ["psychology", "logic"]) {
    assert.throws(
      () => loadPackage({ disciplineCode, datasetVersion: "2026.1" }),
      /aktivasyon kapısı kapalı/,
      disciplineCode,
    );
    assert.throws(
      () => resolveCurriculumPackage({ disciplineCode, datasetVersion: "2026.1" }),
      /aktivasyon kapısı kapalı/,
      disciplineCode,
    );
  }
});

test("kapı kapalıyken öğretmen ürün yüzeyi değişmez: branş listesi ve sınıf desteği eski halinde kalır", () => {
  assert.deepEqual(
    listRegisteredDisciplines().map((discipline) => discipline.code),
    ["philosophy", "sociology"],
  );
  assert.deepEqual(supportedGradesForDiscipline("psychology"), []);
  assert.deepEqual(supportedGradesForDiscipline("logic"), []);
  assert.deepEqual(supportedGradesForDiscipline("philosophy"), [10, 11]);
  assert.deepEqual(supportedGradesForDiscipline("sociology"), [11, 12]);
});

test("alan adaptörleri tanımlıdır ama hazır değildir: capability disabled, gerekçe ölçülebilir", () => {
  for (const disciplineCode of ["psychology", "logic"]) {
    assert.deepEqual(resolveDomainCapability(disciplineCode), {
      domainCode: disciplineCode,
      adapterFound: true,
      packageInspection: "allowed",
      productRuntime: "disabled",
      pedagogicalGeneration: "disabled",
      documentGeneration: "disabled",
      aiGeneration: "disabled",
      reason: "pedagogical_mapping_not_verified",
    });
    const adapter = getDomainAdapter(disciplineCode);
    assert.equal(adapter.readiness.curriculumCore, "official_verified");
    assert.equal(adapter.readiness.pedagogicalMapping, "teacher_review");
    assert.equal(adapter.readiness.productActivation, "disabled");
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
