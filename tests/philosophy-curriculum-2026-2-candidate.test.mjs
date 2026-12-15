import assert from "node:assert/strict";
import test from "node:test";
import candidateCatalog from "../app/data/felsefe_curriculum_2026_2.json" with { type: "json" };
import { philosophy2026_2Package } from "../src/curriculum-packages/philosophy-2026-2.ts";
import { validateCurriculumPackage } from "../src/core/curriculum/validation.ts";
import { loadPackage, registeredRuntimePackageKeys } from "../src/core/curriculum/package-loader.ts";
import { runtimePackageActivated } from "../src/core/curriculum/runtime-activation.ts";
import { adaptPhilosophy2026_2PackageToRuntimeUnits, getCurriculumContext } from "../app/data/curriculum-runtime.ts";
import { phaseCatalogForDataset } from "../app/modules/lesson-studio/phase-catalog-runtime.ts";
import { philosophyPhaseCatalog2026 } from "../app/modules/lesson-studio/phase-catalog-2026.ts";

const outcomeCodes = philosophy2026_2Package.units.flatMap((unit) =>
  unit.outcomes.map((outcome) => outcome.code),
);

test("2026.2 aday paketi canonical paket sözleşmesini karşılar", () => {
  const validated = validateCurriculumPackage(structuredClone(philosophy2026_2Package));
  assert.equal(validated.manifest.datasetVersion, "2026.2");
  assert.equal(validated.manifest.lifecycle, "CANDIDATE");
  assert.equal(validated.manifest.verification.status, "UNVERIFIED");
  assert.equal(validated.manifest.verification.verifiedAt, null);
  assert.equal(validated.units.length, 15);
  assert.equal(outcomeCodes.length, 22);
  assert.equal(new Set(outcomeCodes).size, 22);
  assert.deepEqual(
    Object.fromEntries(Object.entries(validated.manifest.grades).map(([grade, summary]) => [
      grade,
      [summary.unitCount, summary.learningOutcomeCount, summary.instructionHours, summary.schoolBasedPlanningHours],
    ])),
    {
      "10": [9, 10, 68, 4],
      "11": [6, 12, 68, 4],
    },
  );
});

test("2026.2 kaynak PDF SHA-256 özeti bağımsız dosya denetimiyle eşleşir", () => {
  assert.match(candidateCatalog.source.sha256, /^[a-f0-9]{64}$/u);
  assert.equal(
    candidateCatalog.source.sha256,
    candidateCatalog.independent_audit.source_file_sha256,
  );
  assert.equal(
    candidateCatalog.independent_audit.source_hash_reconciliation.matches_independent_audit_source_file_sha256,
    true,
  );
  assert.notEqual(
    candidateCatalog.independent_audit.minimax_report_source_sha256,
    candidateCatalog.source.sha256,
  );
  assert.match(philosophy2026_2Package.manifest.source.verificationNote, /eşleşmiştir/u);
  assert.doesNotMatch(philosophy2026_2Package.manifest.source.verificationNote, /özeti uyuşmazlığı vardır/u);
});

test("yüksek öncelikli ünite bileşenleri PDF, bileşen envanteri ve bağlantı kataloğunda uzlaştırılmıştır", () => {
  const cases = [
    { grade: 10, unitNo: 1, componentType: "Değer", category: "values", expected: ["D3", "D4", "D6", "D14", "D16"] },
    { grade: 10, unitNo: 7, componentType: "Sosyal-duygusal öğrenme becerisi", category: "social_emotional_learning", expected: ["SDB2.2"] },
    { grade: 11, unitNo: 2, componentType: "Sosyal-duygusal öğrenme becerisi", category: "social_emotional_learning", expected: ["SDB1.1", "SDB1.2", "SDB2.2"] },
  ];
  for (const item of cases) {
    const inventoryCodes = candidateCatalog.unit_components
      .filter((row) => row.grade === item.grade && row.unit_no === item.unitNo &&
        row.category === item.componentType)
      .map((row) => row.code)
      .sort();
    const link = candidateCatalog.unit_component_links.find((row) =>
      row.grade === item.grade && row.unit_no === item.unitNo &&
      row.component_type === item.componentType
    );
    const gradeUnit = candidateCatalog.grades[String(item.grade)].units.find((unit) =>
      unit.unit_number === item.unitNo
    );
    const gradeCodes = gradeUnit.competency_framework.cross_program_components[item.category]
      .map((value) => value.match(/^(SDB\\d+\\.\\d+|D\\d+)/u)?.[1])
      .filter(Boolean)
      .sort();
    assert.deepEqual(inventoryCodes, [...item.expected].sort(), `inventory ${item.grade}/${item.unitNo}`);
    assert.deepEqual([...(link?.codes ?? [])].sort(), [...item.expected].sort(), `links ${item.grade}/${item.unitNo}`);
    assert.deepEqual(gradeCodes, [...item.expected].sort(), `grade data ${item.grade}/${item.unitNo}`);
  }
  const reconciled = candidateCatalog.findings.filter((finding) =>
    finding.severity === "yüksek" && ["X08", "X20"].includes(finding.id)
  );
  assert.equal(reconciled.length, 5);
  assert.ok(reconciled.every((finding) => finding.status === "Katalogda uzlaştırıldı"));
  assert.ok(reconciled.every((finding) => finding.resolution?.includes("çalışma kitabının kendisi")));
});

test("2026.2 kaynak içeriği ünite düzeyindeki yaşantı, farklılaştırma ve çıktı uygulamalarını korur", () => {
  assert.equal(candidateCatalog.learning_experiences.length, 15);
  assert.equal(candidateCatalog.differentiation.length, 15);
  assert.equal(candidateCatalog.application_blocks.length, 22);
  for (const unit of philosophy2026_2Package.units) {
    assert.ok(unit.learningTeachingExperiences?.basicAssumptions, unit.code);
    assert.ok(unit.learningTeachingExperiences?.preAssessment, unit.code);
    assert.ok(unit.learningTeachingExperiences?.bridging, unit.code);
    assert.ok(unit.differentiation?.support, unit.code);
    assert.ok(unit.differentiation?.enrichment, unit.code);
    assert.ok(unit.learningTeachingExperiences?.applications, unit.code);
  }
});

test("2026.2 runtime adaptörü kaynak verisini 15 çalışma ünitesine dönüştürür", () => {
  const runtimeUnits = adaptPhilosophy2026_2PackageToRuntimeUnits(philosophy2026_2Package);
  assert.equal(runtimeUnits.length, 15);
  assert.equal(runtimeUnits.flatMap((unit) => unit.outcomes).length, 22);
  for (const unit of runtimeUnits) {
    assert.equal(unit.subjectCode, "philosophy");
    assert.ok(unit.keywords.length > 0, unit.code);
    assert.ok(unit.contentFramework.length > 0, unit.code);
    assert.ok(unit.competencyFramework.fieldSkills.length > 0, unit.code);
    assert.ok(unit.learningTeachingExperiences.basicAssumptions, unit.code);
    assert.ok(unit.learningTeachingExperiences.preAssessment, unit.code);
    assert.ok(unit.learningTeachingExperiences.bridging, unit.code);
    assert.ok(unit.differentiation.support, unit.code);
    assert.ok(unit.differentiation.enrichment, unit.code);
    assert.ok(unit.application, unit.code);
    assert.ok(unit.methods.length > 0, unit.code);
    assert.ok(unit.evidence, unit.code);
  }
});

test("2026.2 için 22 çıktı mevcut felsefe aşama kataloğunda eşleşir ve 80 dakikayı tamamlar", () => {
  for (const code of outcomeCodes) {
    const phases = philosophyPhaseCatalog2026[code];
    assert.ok(phases?.length, code);
    assert.equal(phases.reduce((total, phase) => total + phase.duration, 0), 80, code);
  }
});


test("altı felsefi yazma çıktısı tamamlanmış metin ve revizyon kanıtı üretir", () => {
  const writingOutcomeCodes = [
    "FEL.11.1.2",
    "FEL.11.2.2",
    "FEL.11.3.2",
    "FEL.11.4.2",
    "FEL.11.5.2",
    "FEL.11.6.2",
  ];
  for (const code of writingOutcomeCodes) {
    const phases = philosophyPhaseCatalog2026[code];
    assert.equal(phases.reduce((total, phase) => total + phase.duration, 0), 80, code);
    const writing = phases.find((phase) => phase.label === "Felsefi Metin Yazma");
    const revision = phases.find((phase) => phase.label === "Akran Dönütü ve Yansıtma");
    assert.ok(writing, `${code}: yazma aşaması bulunamadı`);
    assert.equal(writing.duration, 16, code);
    assert.equal(writing.evidence, "Tamamlanmış kısa felsefi metin", code);
    assert.ok(writing.facilitator.includes("ders sonrası tamamlama"), code);
    assert.ok(revision, `${code}: revizyon aşaması bulunamadı`);
    assert.equal(revision.duration, 5, code);
    assert.equal(revision.evidence, "Revize edilmiş felsefi metin ve revizyon notu", code);
  }
});


test("10. sınıf alan-özgü beş çıktı kendi program problem ve kanıtlarını taşır", () => {
  const expectations = {
    "FEL.10.5.1": ["evrensel ahlak yasası", "Gyges'in Yüzüğü", "Ahlaki ikilem çözümlemesi"],
    "FEL.10.6.1": ["taklit, yaratım ve oyun", "estetik yargı", "Eser incelemesi"],
    "FEL.10.7.1": ["devletin ortaya çıkışını", "meşruiyet", "adil toplum ilkeleri"],
    "FEL.10.8.1": ["teoloji", "teleolojik, kozmolojik, ontolojik ve kötülük", "Din felsefesi argüman haritası"],
    "FEL.10.9.1": ["bilim olan ve olmayan", "Carnap, Popper ve Kuhn", "yöntem akış diyagramı"],
  };
  for (const [code, phrases] of Object.entries(expectations)) {
    const phases = philosophyPhaseCatalog2026[code];
    assert.equal(phases.reduce((total, phase) => total + phase.duration, 0), 80, code);
    const joined = phases.map((phase) => [phase.facilitator, phase.learner, phase.evidence].join(" ")).join(" ").toLocaleLowerCase("tr-TR");
    for (const phrase of phrases) {
      assert.ok(joined.includes(phrase.toLocaleLowerCase("tr-TR")), code + ": " + phrase);
    }
    assert.ok(phases.some((phase) => phase.label === "Alan-Özgü Felsefi Muhakeme"), code);
    assert.ok(phases.some((phase) => phase.label === "Metin İncelemesi ve Alan Uygulaması"), code);
  }
  const evidence = Object.keys(expectations).map((code) =>
    philosophyPhaseCatalog2026[code].map((phase) => phase.evidence).join(" "),
  );
  assert.equal(new Set(evidence).size, 5, "Beş alanın öğrenme kanıtları birbirinden ayrışmalıdır.");
});

test("11. sınıf ilk altı çıktı yaşam durumlarını alana özgü kanıta dönüştürür", () => {
  const expectations = {
    "FEL.11.1.1": ["yerel çevre", "insan merkezci", "çözüm önerisi"],
    "FEL.11.2.1": ["dijital teknoloji", "mahremiyet", "etki matrisi"],
    "FEL.11.3.1": ["gündelik yaşam", "gerekçelendirme", "kişisel inanç"],
    "FEL.11.4.1": ["edebî parça", "felsefi problem", "yaşam bağlantısı"],
    "FEL.11.5.1": ["kurgusal yaşam", "mahrem", "anlam yaklaşımları"],
    "FEL.11.6.1": ["gündelik", "doğal hukuk", "adalet"],
  };
  for (const [code, phrases] of Object.entries(expectations)) {
    const phases = philosophyPhaseCatalog2026[code];
    assert.equal(phases.reduce((total, phase) => total + phase.duration, 0), 80, code);
    assert.ok(phases.some((phase) => phase.label === "Alan-Özgü Felsefi Muhakeme"), code);
    assert.ok(phases.some((phase) => phase.label === "Metin İncelemesi ve Alan Uygulaması"), code);
    const joined = phases.map((phase) => [phase.facilitator, phase.learner, phase.evidence].join(" ")).join(" ").toLocaleLowerCase("tr-TR");
    for (const phrase of phrases) assert.ok(joined.includes(phrase.toLocaleLowerCase("tr-TR")), code + ": " + phrase);
  }
  const evidence = Object.keys(expectations).map((code) => philosophyPhaseCatalog2026[code].map((phase) => phase.evidence).join(" "));
  assert.equal(new Set(evidence).size, 6, "Altı ünitenin öğrenme kanıtları birbirinden ayrışmalıdır.");
});

test("2026.2 paketi kayıtlıdır ancak doğrulama ve aktivasyon kapısı kapalıdır", () => {
  assert.ok(registeredRuntimePackageKeys().includes("philosophy@2026.2"));
  assert.equal(runtimePackageActivated("philosophy", "2026.2"), false);
  assert.throws(
    () => loadPackage({ disciplineCode: "philosophy", datasetVersion: "2026.2" }),
    /aktivasyon kapısı kapalı/u,
  );
  assert.throws(() => phaseCatalogForDataset("philosophy", "2026.2"));
  assert.throws(
    () => getCurriculumContext("philosophy", undefined, "2026.2"),
    /aktivasyon kapısı kapalı/u,
  );
});

test("varsayılan Felsefe çalışma zamanı 2026.1 olarak kalır", () => {
  const context = getCurriculumContext("philosophy");
  assert.equal(context.datasetVersion, "2026.1");
  assert.equal(context.units.length, 15);
  assert.equal(context.units.flatMap((unit) => unit.outcomes).length, 22);
  assert.equal(runtimePackageActivated("philosophy", "2026.1"), true);
});
