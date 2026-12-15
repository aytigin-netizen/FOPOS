import assert from "node:assert/strict";
import test from "node:test";
import candidateCatalog from "../app/data/felsefe_curriculum_2026_2.json" with { type: "json" };
import historicalCatalog from "../app/data/felsefe_curriculum_2026.json" with { type: "json" };
import { validPhilosophyExamTrace } from "../app/modules/exam-builder/philosophy-exam-content-2026.ts";
import { philosophy2026_2Package } from "../src/curriculum-packages/philosophy-2026-2.ts";
import { validateCurriculumPackage } from "../src/core/curriculum/validation.ts";
import { loadPackage, registeredRuntimePackageKeys } from "../src/core/curriculum/package-loader.ts";
import { runtimePackageActivated } from "../src/core/curriculum/runtime-activation.ts";
import { adaptPhilosophy2026_2PackageToRuntimeUnits, getCurriculumContext } from "../app/data/curriculum-runtime.ts";
import { phaseCatalogForDataset } from "../app/modules/lesson-studio/phase-catalog-runtime.ts";
import { philosophyPhaseCatalog2026_2 } from "../app/modules/lesson-studio/phase-catalog-2026-2.ts";

const outcomeCodes = philosophy2026_2Package.units.flatMap((unit) =>
  unit.outcomes.map((outcome) => outcome.code),
);

test("2026.2 etkin paketi canonical paket sözleşmesini karşılar", () => {
  const validated = validateCurriculumPackage(structuredClone(philosophy2026_2Package));
  assert.equal(validated.manifest.datasetVersion, "2026.2");
  assert.equal(validated.manifest.lifecycle, "ACTIVE");
  assert.equal(validated.manifest.verification.status, "VERIFIED");
  assert.ok(validated.manifest.verification.verifiedAt);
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

test("2026.2 yüklenen özgün MEB PDF dosyasının SHA-256 özeti doğrulanmıştır", () => {
  const reconciliation = candidateCatalog.reconciliation_history[0].source_hash_reconciliation;
  assert.match(candidateCatalog.source.sha256, /^[a-f0-9]{64}$/u);
  assert.equal(
    candidateCatalog.source.sha256,
    reconciliation.official_source_sha256_from_prior_audit_report,
  );
  assert.equal(
    candidateCatalog.source.sha256,
    candidateCatalog.independent_audit.minimax_report_source_sha256,
  );
  assert.equal(reconciliation.official_source_sha256_directly_recomputed, true);
  assert.equal(reconciliation.official_source_text_verified, true);
  assert.deepEqual(reconciliation.official_source_text_checked_printed_pages, [13, 38, 54, 70]);
  assert.equal(reconciliation.official_source_binary_uploaded_by_user, true);
  assert.equal(reconciliation.uploaded_copy_computed_sha256, candidateCatalog.source.sha256);
  assert.equal(
    reconciliation.uploaded_copy_computed_sha256,
    candidateCatalog.reconciliation_history[0].source_file_sha256_for_reconciled_upload,
  );
  assert.equal(reconciliation.uploaded_copy_matches_independent_audit_source_file_sha256, true);
  assert.equal(reconciliation.uploaded_copy_matches_official_source_sha256, true);
  assert.equal(reconciliation.byte_identity_verified, true);
  assert.match(reconciliation.previous_pdfium_copy_sha256, /^[a-f0-9]{64}$/u);
  assert.notEqual(reconciliation.previous_pdfium_copy_sha256, candidateCatalog.source.sha256);
  assert.match(philosophy2026_2Package.manifest.source.verificationNote, /kaynak dosyası kimliği doğrulanmıştır/iu);
  assert.doesNotMatch(philosophy2026_2Package.manifest.source.verificationNote, /UNVERIFIED/u);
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
      .map((value) => value.match(/^(SDB\d+\.\d+|D\d+)/u)?.[1])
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

test("2026.2 öğrenme yaşantıları, farklılaştırma ve sayfa aralıkları PDF sınırlarına göre uzlaştırılmıştır", () => {
  const experience = (grade, unitNo) => candidateCatalog.learning_experiences.find((item) =>
    item.grade === grade && item.unit_no === unitNo
  );
  assert.equal(
    experience(10, 5).on_degerlendirme,
    "Çeşitli örnek durumlar verilerek öğrencilere toplumsal yaşamda ahlakın yeri ve önemi hakkında kısa sorular sorulabilir.",
  );
  assert.equal(
    experience(11, 1).on_degerlendirme,
    "Öğrencilerin çevre sorunlarının insan hayatına etkisine ilişkin bilgilerini değerlendirmek amacıyla açık uçlu sorular sorulabilir.",
  );

  const expectedGrade11Pages = ["50-53", "54-57", "58-60", "61-64", "65-68", "69-72"];
  assert.deepEqual(
    candidateCatalog.grades["11"].units.map((unit) => unit.pdf_pages),
    expectedGrade11Pages,
  );

  assert.equal(candidateCatalog.differentiation.length, 15);
  for (const item of candidateCatalog.differentiation) {
    const unit = candidateCatalog.grades[String(item.grade)].units.find((candidate) =>
      candidate.unit_number === item.unit_no
    );
    assert.ok(item.destekleme.trim().length > 0, `support ${item.grade}/${item.unit_no}`);
    assert.ok(item.zenginlestirme.trim().length > 0, `enrichment ${item.grade}/${item.unit_no}`);
    assert.equal(item.pdf_pages, unit.pdf_pages, `source pages ${item.grade}/${item.unit_no}`);
  }

  const legalUnit = candidateCatalog.grades["11"].units.find((unit) => unit.unit_number === 6);
  assert.equal(
    legalUnit.content_framework[1],
    "Hukukun Doğasına Yönelik Felsefi Problemler [Hukukun Gereği ve Önemi, Hukukun Kaynağı (Doğal Hukuk, Pozitif Hukuk), Ahlak-Hukuk İlişkisi]",
  );
  const resolved = candidateCatalog.findings.filter((finding) =>
    ["X14", "X15", "X16", "X18", "X19"].includes(finding.id)
  );
  assert.equal(resolved.length, 40);
  assert.ok(resolved.every((finding) => finding.status === "Katalogda uzlaştırıldı"));
});

test("2026.2 anahtar kavramlar 15 ünitenin her birinde ayrı ve tam kataloglanmıştır", () => {
  const expected = [
    ["bilgelik", "felsefe", "filozof", "refleksiyon", "sorgulama"],
    ["akıl yürütme", "argüman", "dil", "düşünme", "mantık", "safsata", "tutarlılık"],
    ["fenomen", "idea", "madde", "oluş", "öz", "töz", "varlık", "varoluş"],
    ["bilgi", "doğruluk", "gerçeklik"],
    ["ahlak", "erdem", "etik", "iyi", "kötü", "özgürlük", "sorumluluk", "vicdan"],
    ["estetik", "hoş", "güzellik", "sanat", "sanat eseri"],
    ["adalet", "birey", "devlet", "eşitlik", "iktidar", "özgürlük", "toplum", "ütopya"],
    ["din", "ibadet", "iman", "inanç", "kutsal", "mucize", "Tanrı", "vahiy"],
    ["bilim", "bilimsel yöntem", "gözlem", "hipotez", "kuram", "paradigma", "yasa"],
    ["çevre", "çevre etiği", "değer", "doğa"],
    ["ontolojik anlam", "tekhne", "teknoloji karşıtlığı", "teknoloji taraftarlığı", "zaman ve mekân"],
    ["akıl", "gönül", "inanç"],
    ["edebiyat", "felsefi roman", "felsefi şiir"],
    ["kaygı", "kendi olma", "mutluluk", "ölüm", "saçma", "umutsuzluk", "varoluş", "yabancılaşma"],
    ["ceza", "hakkaniyet", "hukuk", "suç", "yasa"],
  ];
  const units = [
    ...candidateCatalog.grades["10"].units,
    ...candidateCatalog.grades["11"].units,
  ];
  assert.equal(units.length, 15);
  units.forEach((unit, index) => {
    assert.deepEqual(unit.keywords, expected[index], unit.unit_code);
  });
  assert.equal(
    candidateCatalog.findings.filter((finding) =>
      finding.id === "X19" && finding.status === "Katalogda uzlaştırıldı"
    ).length,
    15,
  );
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
    const phases = philosophyPhaseCatalog2026_2[code];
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
    const phases = philosophyPhaseCatalog2026_2[code];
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
    const phases = philosophyPhaseCatalog2026_2[code];
    assert.equal(phases.reduce((total, phase) => total + phase.duration, 0), 80, code);
    const joined = phases.map((phase) => [phase.facilitator, phase.learner, phase.evidence].join(" ")).join(" ").toLocaleLowerCase("tr-TR");
    for (const phrase of phrases) {
      assert.ok(joined.includes(phrase.toLocaleLowerCase("tr-TR")), code + ": " + phrase);
    }
    assert.ok(phases.some((phase) => phase.label === "Alan-Özgü Felsefi Muhakeme"), code);
    assert.ok(phases.some((phase) => phase.label === "Metin İncelemesi ve Alan Uygulaması"), code);
  }
  const evidence = Object.keys(expectations).map((code) =>
    philosophyPhaseCatalog2026_2[code].map((phase) => phase.evidence).join(" "),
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
    const phases = philosophyPhaseCatalog2026_2[code];
    assert.equal(phases.reduce((total, phase) => total + phase.duration, 0), 80, code);
    assert.ok(phases.some((phase) => phase.label === "Alan-Özgü Felsefi Muhakeme"), code);
    assert.ok(phases.some((phase) => phase.label === "Metin İncelemesi ve Alan Uygulaması"), code);
    const joined = phases.map((phase) => [phase.facilitator, phase.learner, phase.evidence].join(" ")).join(" ").toLocaleLowerCase("tr-TR");
    for (const phrase of phrases) assert.ok(joined.includes(phrase.toLocaleLowerCase("tr-TR")), code + ": " + phrase);
  }
  const evidence = Object.keys(expectations).map((code) => philosophyPhaseCatalog2026_2[code].map((phase) => phase.evidence).join(" "));
  assert.equal(new Set(evidence).size, 6, "Altı ünitenin öğrenme kanıtları birbirinden ayrışmalıdır.");
});

test("2026.2 paketi doğrulanmış, etkin ve varsayılan Felsefe çalışma zamanıdır", () => {
  assert.ok(registeredRuntimePackageKeys().includes("philosophy@2026.2"));
  assert.equal(runtimePackageActivated("philosophy", "2026.2"), true);
  const active = loadPackage({ disciplineCode: "philosophy", datasetVersion: "2026.2" });
  assert.equal(active.manifest.lifecycle, "ACTIVE");
  assert.equal(active.manifest.verification.status, "VERIFIED");
  assert.equal(phaseCatalogForDataset("philosophy", "2026.2"), philosophyPhaseCatalog2026_2);
  const context = getCurriculumContext("philosophy");
  assert.equal(context.datasetVersion, "2026.2");
  assert.equal(context.units.length, 15);
  assert.equal(context.units.flatMap((unit) => unit.outcomes).length, 22);
});

test("2026.1 açıkça seçildiğinde tarihsel uyumluluk paketi korunur", () => {
  const context = getCurriculumContext("philosophy", undefined, "2026.1");
  assert.equal(context.datasetVersion, "2026.1");
  assert.equal(context.units.length, 15);
  assert.equal(context.units.flatMap((unit) => unit.outcomes).length, 22);
  assert.equal(runtimePackageActivated("philosophy", "2026.1"), true);
});

test("13 Aralık bağımsız denetim kaydı değiştirilmeksizin korunur; 15 Aralık uzlaştırması ayrı geçmişte tutulur", () => {
  const audit = candidateCatalog.independent_audit;
  assert.equal(audit.review_date, "2026-12-13");
  assert.equal(audit.review_scope, "15 ünitenin içerik çerçevesi ve anahtar kavramları; kritik ünite bileşenlerinin görsel kontrolü; Excel-JSON sayım ve bağlantı kontrolleri");
  assert.equal(audit.source_file_sha256, "fb2e941aba266f5b6ae6f479e1ad5d299cc6108ddf0ee78b39d055275eba2199");
  assert.match(audit.source_hash_note, /eşleşmiyor/u);
  assert.equal(Object.hasOwn(audit, "source_hash_reconciliation"), false);

  const history = candidateCatalog.reconciliation_history;
  assert.equal(history.length, 1);
  assert.equal(history[0].recorded_at, "2026-12-15");
  assert.equal(history[0].record_type, "source-and-catalog-reconciliation");
  assert.equal(history[0].source_hash_reconciliation.uploaded_copy_matches_official_source_sha256, true);
  assert.equal(history[0].source_hash_reconciliation.byte_identity_verified, true);
  assert.equal(history[0].source_file_sha256_for_reconciled_upload, candidateCatalog.source.sha256);
});

test("sınav süreç izi seçilen Felsefe sürümünün özgün bileşen açıklamasını doğrular", () => {
  const select = (catalog) => catalog.grades["11"].units
    .find((unit) => unit.unit_code === "F11_U1")
    .learning_outcomes.find((outcome) => outcome.outcome_code === "FEL.11.1.2")
    .process_components.find((component) => component.step === "a");
  const historical = select(historicalCatalog);
  const active = select(candidateCatalog);
  assert.notEqual(historical.description, active.description);
  assert.equal(validPhilosophyExamTrace("F11_U1", "FEL.11.1.2", "a", historical.description, "2026.1"), true);
  assert.equal(validPhilosophyExamTrace("F11_U1", "FEL.11.1.2", "a", active.description, "2026.2"), true);
  assert.equal(validPhilosophyExamTrace("F11_U1", "FEL.11.1.2", "a", historical.description, "2026.2"), false);
  assert.equal(validPhilosophyExamTrace("F11_U1", "FEL.11.1.2", "a", active.description, "2026.1"), false);
});
