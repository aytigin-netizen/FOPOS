import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";

import { psychology2026Package } from "../src/curriculum-packages/psychology-2026.ts";
import { logic2026Package } from "../src/curriculum-packages/logic-2026.ts";
import { baseCurriculumCode } from "../src/core/curriculum/grade-stamped-codes.ts";
import { runtimePackageActivated } from "../src/core/curriculum/runtime-activation.ts";
import { psychologyProductionContent } from "../app/modules/exam-builder/psychology-production-content-2026.ts";
import { logicProductionContent } from "../app/modules/exam-builder/logic-production-content-2026.ts";
import { psychologyProductionEngine } from "../app/modules/exam-builder/psychology-exam-content-2026.ts";
import { logicProductionEngine } from "../app/modules/exam-builder/logic-exam-content-2026.ts";
import {
  awaitsProductionContentApproval,
  isProductionContentApproved,
  productionContentApproval,
} from "../app/modules/exam-builder/production-content-approval.ts";
import {
  activeExamContentEngine,
  resolveExamContentEngine,
} from "../app/modules/exam-builder/exam-content-engine.ts";
import { psychologyPhaseCatalog2026 } from "../app/modules/lesson-studio/phase-catalog-psychology-2026.ts";
import { logicPhaseCatalog2026 } from "../app/modules/lesson-studio/phase-catalog-logic-2026.ts";
import { psychologyWeeklyContent } from "../app/modules/lesson-studio/psychology-weekly-content-2026.ts";
import { logicWeeklyContent } from "../app/modules/lesson-studio/logic-weekly-content-2026.ts";
import { getLessonStudioWeekCountByProgramRule } from "../app/modules/lesson-studio/lesson-studio-week-count.ts";
import { buildWeeklyProductVisibility } from "../app/modules/lesson-studio/product-visibility-2026.ts";
import { getCurriculumContext } from "../app/data/curriculum-runtime.ts";
import { makeResult } from "../app/modules/lesson-studio/lesson-engine.ts";
import { getOutcomeForWeek } from "../app/modules/lesson-studio/week-outcome.ts";

// Psikoloji ve Mantık aktivasyonunun 3. ADIMI: üretim içeriği adaptörü.
//
// İki kapı vardır ve birbirinin yerine geçmez:
//   • Aktivasyon kapısı (runtime-activation.ts): paket ve motorlar ürün yüzeyinde
//     görünür mü? 4. adımda AÇIK (psychology@2026.1=enabled, logic@2026.1=enabled).
//   • İçerik kapısı (production-content-approval.ts): yeni yazılan üretim metni
//     öğretmen tarafından onaylandı mı? 4. adımda DOLU (30 çıktının tamamı).
//
// Ayrım korunur: aktivasyon kapısı AÇIKken bile onay kaydı boşsa yeni metin
// üretime girmez (onay defteri motor kapısından bağımsızdır).
//
// Ölü assertion ölçütü: içerik kaydı silinirse 1. test, bileşen eşleşmesi bozulursa
// 1. test, tekrar metni eklenirse 2. test, TYMM izi uydurulursa 3. test,
// motor üretimi bozulursa 4. ve 5. testler, kapı açılırsa 6. ve 7. testler kırılır.

const ROOT = new URL("../", import.meta.url);
const psychologySource = JSON.parse(
  readFileSync(
    new URL("app/modules/annual-plan/psychology-annual-source-2026.json", ROOT),
    "utf8",
  ),
);
const logicSource = JSON.parse(
  readFileSync(
    new URL("app/modules/annual-plan/logic-annual-source-2026.json", ROOT),
    "utf8",
  ),
);

const levels = ["understand", "apply", "analyze", "evaluate", "create"];

const cases = [
  {
    code: "psychology",
    prefix: "PSK",
    pkg: psychology2026Package,
    content: psychologyProductionContent,
    engine: psychologyProductionEngine,
    catalog: psychologyPhaseCatalog2026,
    weekly: psychologyWeeklyContent,
    source: psychologySource,
  },
  {
    code: "logic",
    prefix: "MAN",
    pkg: logic2026Package,
    content: logicProductionContent,
    engine: logicProductionEngine,
    catalog: logicPhaseCatalog2026,
    weekly: logicWeeklyContent,
    source: logicSource,
  },
];

// Sınıf damgalı paket ünitelerinin temel (sınıfsız) karşılığı. Program sınıfa özgü
// çıktı kodu içermediği için varsayılan sınıftaki TÜM üniteler temel kodla eşlenir.
function baseUnits(entry) {
  const units = entry.pkg.units.filter(
    (candidate) => candidate.grade === entry.pkg.manifest.defaultGrade,
  );
  assert.ok(units.length, `${entry.code} paketinde varsayılan sınıf ünitesi yok`);
  const outcomes = units.flatMap((unit) =>
    unit.outcomes.map((outcome) => ({
      unit,
      outcome,
      base: baseCurriculumCode(outcome.code, entry.prefix),
    })),
  );
  return { units, outcomes };
}

test("üretim içeriği paketin her çıktısını, her bileşeni kapsar", () => {
  for (const entry of cases) {
    const { outcomes } = baseUnits(entry);
    assert.equal(
      Object.keys(entry.content).length,
      outcomes.length,
      `${entry.code} içerik kaydı sayısı çıktı sayısına eşit olmalı`,
    );
    for (const { outcome, base } of outcomes) {
      const record = entry.content[base];
      assert.ok(record, `${entry.code} ${base} içeriği eksik`);
      assert.deepEqual(
        record.components.map((component) => component.step),
        outcome.processComponents.map((component) => component.step),
        `${entry.code} ${base} bileşen sırası paketle aynı olmalı`,
      );
      assert.equal(record.components.length, outcome.processComponents.length);
      assert.equal(record.concepts.length, 3, `${entry.code} ${base} kavram sayısı`);
      assert.equal(record.facts.length, 2, `${entry.code} ${base} dayanak sayısı`);
      assert.equal(record.tymm.length, 3, `${entry.code} ${base} kazanım izi sayısı`);
      for (const field of [
        "context",
        "answer",
        "counter",
        "alternative",
        "check",
        "causal",
        "institution",
        "solution",
      ]) {
        assert.ok(
          typeof record[field] === "string" && record[field].trim().length > 0,
          `${entry.code} ${base} ${field} alanı zorunludur`,
        );
      }
      for (const component of record.components) {
        assert.ok(
          component.answer.trim().length > 0,
          `${entry.code} ${base} bileşen ${component.step} yanıtı zorunludur`,
        );
      }
    }
  }
});

test("içerik özgündür: iki çıktının bağlamı ve bileşen yanıtı birebir tekrarlanmaz", () => {
  const contexts = [];
  const answers = [];
  for (const entry of cases) {
    for (const record of Object.values(entry.content)) {
      contexts.push(record.context.trim());
      for (const component of record.components) answers.push(component.answer.trim());
    }
  }
  assert.equal(
    new Set(contexts).size,
    contexts.length,
    "bağlam metinleri birbirinden farklı olmalı",
  );
  assert.equal(
    new Set(answers).size,
    answers.length,
    "bileşen yanıtları birbirinden farklı olmalı",
  );
  for (const context of contexts) {
    const others = contexts.filter(
      (candidate) => candidate !== context && candidate.length > 40,
    );
    for (const other of others) {
      assert.ok(
        !other.includes(context),
        "bir bağlam metni başka bir bağlamın içinde birebir geçmemeli",
      );
    }
  }
});

test("program kazanım izi resmî ünite çerçevesinden gelir", () => {
  for (const entry of cases) {
    const sourceUnits = new Map(entry.source.units.map((unit) => [unit.code, unit]));
    const { outcomes } = baseUnits(entry);
    for (const { unit, base } of outcomes) {
      const sourceUnit = sourceUnits.get(baseCurriculumCode(unit.code, entry.prefix));
      assert.ok(sourceUnit, `${entry.code} ${unit.code} resmî ünitesi bulunamadı`);
      const framework = sourceUnit.competencyFramework;
      const record = entry.content[base];
      for (const code of record.tymm) {
        assert.ok(
          [
            ...framework.socialEmotionalLearning,
            ...framework.values,
            ...framework.literacy,
          ].includes(code),
          `${entry.code} ${base} kazanım kodu resmî çerçevede yok: ${code}`,
        );
      }
      assert.ok(
        record.tymm.some((code) => framework.socialEmotionalLearning.includes(code)),
        `${entry.code} ${base} sosyal-duygusal kazanım izi taşımalı`,
      );
      assert.ok(
        record.tymm.some((code) => framework.values.includes(code)),
        `${entry.code} ${base} değer kazanım izi taşımalı`,
      );
      assert.ok(
        record.tymm.some((code) => framework.literacy.includes(code)),
        `${entry.code} ${base} okuryazarlık kazanım izi taşımalı`,
      );
    }
  }
});

test("motor her düzeyde ve her bileşende izlenebilir bir soru üretir", () => {
  for (const entry of cases) {
    const { outcomes } = baseUnits(entry);
    for (const { unit, outcome, base } of outcomes) {
      const record = entry.content[base];
      outcome.processComponents.forEach((component, index) => {
        for (const level of levels) {
          const generated = entry.engine.generate({
            unitCode: unit.code,
            outcomeCode: outcome.code,
            ordinal: index,
            level,
            points: 20,
            kind: "text",
            datasetVersion: "2026.1",
            mode: "standard",
            profile: "reading",
          });
          assert.equal(generated.componentStep, component.step);
          assert.equal(generated.componentDescription, component.description);
          assert.ok(
            generated.text.includes(component.description),
            `${entry.code} ${base} odak metni soruya geçmeli`,
          );
          assert.ok(generated.passage.trim().length > 0);
          assert.ok(
            generated.answer.includes(record.components[index].answer),
            `${entry.code} ${base} bileşen yanıtı anahtarda bulunmalı`,
          );
          const percentages = [...generated.criterion.matchAll(/: %(\d+)/g)].map(
            (match) => Number(match[1]),
          );
          assert.equal(
            percentages.reduce((sum, value) => sum + value, 0),
            100,
            `${entry.code} ${base} ölçüt yüzdeleri toplamı 100 olmalı`,
          );
        }
      });
    }
  }
});

test("varyantlar tekrarsızdır; A/B paraleli aynı bileşende farklı görev üretir", () => {
  for (const entry of cases) {
    const { outcomes } = baseUnits(entry);
    for (const { unit, outcome } of outcomes) {
      const componentCount = outcome.processComponents.length;
      const base = {
        unitCode: unit.code,
        outcomeCode: outcome.code,
        level: "analyze",
        points: 20,
        kind: "text",
        datasetVersion: "2026.1",
        mode: "standard",
        profile: "reading",
      };
      const first = entry.engine.generate({ ...base, ordinal: 0 });
      const second = entry.engine.generate({ ...base, ordinal: componentCount });
      assert.notEqual(first.text, second.text);
      assert.notEqual(first.answer, second.answer);
      const parallel = entry.engine.parallelOrdinal(
        unit.code,
        outcome.code,
        0,
        [0],
      );
      assert.equal(parallel % componentCount, 0);
      const parallelQuestion = entry.engine.generate({ ...base, ordinal: parallel });
      assert.equal(parallelQuestion.componentStep, first.componentStep);
      assert.notEqual(parallelQuestion.text, first.text);
      assert.equal(
        entry.engine.validTrace(
          unit.code,
          outcome.code,
          outcome.processComponents[0].step,
          outcome.processComponents[0].description,
        ),
        true,
      );
      assert.equal(entry.engine.covers(outcome.code, "2026.1"), true);
      assert.equal(entry.engine.covers(outcome.code, "2025.9"), false);
      assert.equal(entry.engine.covers("XX.1.1", "2026.1"), false);
    }
  }
});

test("aktivasyon kapısı 4. adımda açıldı: motor kayıtlı, içerik onaylı, sınav yüzeyi açık", () => {
  assert.equal(runtimePackageActivated("psychology"), true);
  assert.equal(runtimePackageActivated("logic"), true);
  const psychologyEngine = resolveExamContentEngine("psychology");
  const logicEngine = resolveExamContentEngine("logic");
  assert.ok(psychologyEngine);
  assert.ok(logicEngine);
  const psychologyCodes = baseUnits(cases[0]).outcomes.map((item) => item.outcome.code);
  const logicCodes = baseUnits(cases[1]).outcomes.map((item) => item.outcome.code);
  assert.equal(activeExamContentEngine("psychology", "2026.1", psychologyCodes), psychologyEngine);
  assert.equal(activeExamContentEngine("logic", "2026.1", logicCodes), logicEngine);
  // Açık branşlar etkilenmez.
  assert.ok(resolveExamContentEngine("sociology"));
  assert.ok(resolveExamContentEngine("philosophy"));
  // Kapı açıkken de veri seti eşleşmiyorsa motor devreye girmez.
  assert.equal(activeExamContentEngine("psychology", "2025.9", psychologyCodes), null);
});

test("öğretmen onayı kayıtlı: 30 çıktının tamamı onaylı, onaysız çıktı kalmadı", () => {
  const approved = Object.keys(productionContentApproval);
  assert.equal(approved.length, 30);
  for (const entry of cases) {
    const { outcomes } = baseUnits(entry);
    for (const { base } of outcomes) {
      assert.ok(isProductionContentApproved(base), `¤base} onaylanmamış`);
      assert.equal(awaitsProductionContentApproval(base), false);
      assert.deepEqual(productionContentApproval[base], {
        approvedBy: "Aytekin YILMAZ",
        approvedAt: "2026-12-12",
      });
    }
  }
  // Onay yalnız var olan çıktılar için yazılmıştır.
  const known = new Set(
    cases.flatMap((entry) => baseUnits(entry).outcomes.map((item) => item.base)),
  );
  for (const code of approved) {
    assert.ok(known.has(code), `¤code} bilinmeyen bir çıktı`);
  }
});

test("onay defteri motor kapısıyla bağlı: onaylı çıktı üretime girer, onaysız çıktı girmez", () => {
  // Onay kaydı boşken motor, kapı açık olsa bile içeriği üretime sokmaz.
  assert.equal(awaitsProductionContentApproval("PSK.9.9"), true);
  assert.equal(isProductionContentApproved("PSK.9.9"), false);
  assert.equal(awaitsProductionContentApproval("MAN.9.9"), true);
  // Onaylı çıktı için motorun kendi kapısı da kapalı olmamalı.
  for (const entry of cases) {
    const { outcomes } = baseUnits(entry);
    for (const { outcome } of outcomes) {
      const engine = resolveExamContentEngine(entry.code);
      assert.ok(engine, entry.code);
      assert.equal(engine.awaitsContentApproval(outcome.code, "2026.1"), false);
      assert.equal(engine.covers(outcome.code, "2026.1"), true);
    }
  }
});

test("ders tasarımı yüzeyi psikoloji ve mantık için açık: hafta kuralı ve ürün görünürlüğü", () => {
  // Hafta sayısı program kuralından (haftalık 2 ders saati) türetilir.
  assert.equal(getLessonStudioWeekCountByProgramRule(10, "psychology"), 5);
  assert.equal(getLessonStudioWeekCountByProgramRule(18, "psychology"), 9);
  assert.equal(getLessonStudioWeekCountByProgramRule(26, "logic"), 13);
  // Ürün görünürlüğü haftalık içerikten beslenir; rubrik dersin kendi ölçütlerini taşır.
  const psychology = buildWeeklyProductVisibility("PSK.11.2.1", 1, "psychology");
  assert.equal(psychology.rubric.totalPoints, 100);
  assert.ok(
    psychology.rubric.criteria.some((criterion) => criterion.label.includes("Psikolojik")),
    "psikoloji rubriği kendi ölçütünü taşımalı",
  );
  assert.ok(psychology.performanceProduct.purpose.length > 0);
  const logic = buildWeeklyProductVisibility("MAN.11.4.6", 1, "logic");
  assert.equal(logic.rubric.totalPoints, 100);
  assert.ok(
    logic.rubric.criteria.some((criterion) => criterion.label.includes("Mantıksal")),
    "mantık rubriği kendi ölçütünü taşımalı",
  );
  // Bilinmeyen branş hâlâ fail-closed kalır.
  assert.throws(
    () => buildWeeklyProductVisibility("XX.1.1", 1, "unknown"),
    /branşı için haftalık ders tasarımı içeriği henüz yayınlanmadı/u,
  );
});

test("ders tasarımı motoru psikoloji ve mantık için uçtan uca üretir", () => {
  // Bayrak açıldıktan sonra ders yüzeyi gerçekten çalışmalıdır: her ünite, her hafta
  // dokuz aşamalı 80 dakikalık bir ders tasarımı ve kendi rubriğiyle döner.
  for (const disciplineCode of ["psychology", "logic"]) {
    const context = getCurriculumContext(disciplineCode);
    assert.ok(context.units.length > 0, `${disciplineCode} ünitesi yok`);
    for (const unit of context.units) {
      const weekCount = getLessonStudioWeekCountByProgramRule(unit.hours, unit.subjectCode);
      assert.ok(weekCount > 0, `${unit.code} hafta sayısı hesaplanamadı`);
      const outcome = getOutcomeForWeek(unit, 1);
      const result = makeResult(unit, outcome.code, "balanced", 1, context.datasetVersion);
      assert.equal(result.phases.length, 9, `${unit.code} dokuz aşama taşımalı`);
      assert.equal(
        result.phases.reduce((sum, phase) => sum + phase.duration, 0),
        80,
        `${unit.code} 80 dakika taşımalı`,
      );
      assert.equal(result.productVisibility.rubric.totalPoints, 100, `${unit.code} rubrik puanı`);
      assert.ok(result.week.focus.length > 0, `${unit.code} hafta odağı boş`);
      assert.ok(
        result.outcome.processComponents.length >= 1,
        `${unit.code} süreç bileşenlerini taşımalı`,
      );
    }
  }
});

test("ders içi akış dokuz aşamalı ve 80 dakikadır; haftalık içerik program kuralına uyar", () => {
  for (const entry of cases) {
    const { units, outcomes } = baseUnits(entry);
    let totalWeeks = 0;
    for (const unit of units) {
      const base = baseCurriculumCode(unit.code, entry.prefix);
      const expectedWeeks = Math.ceil(unit.durationHours / 2);
      const weeks = entry.weekly[base];
      assert.ok(weeks, `${entry.code} ${base} haftalık içerik yok`);
      assert.equal(weeks.length, expectedWeeks, `${entry.code} ${base} hafta sayısı`);
      totalWeeks += weeks.length;
      for (const [index, week] of weeks.entries()) {
        for (const field of [
          "title",
          "concepts",
          "inquiry",
          "discussion",
          "application",
          "evidence",
        ]) {
          assert.ok(
            typeof week[field] === "string" && week[field].trim().length > 0,
            `${entry.code} ${base} ${index + 1}. hafta ${field} alanı zorunludur`,
          );
        }
      }
    }
    assert.equal(
      totalWeeks,
      units.reduce((sum, unit) => sum + Math.ceil(unit.durationHours / 2), 0),
      `${entry.code} toplam hafta sayısı program kuralından türetilmeli`,
    );
    for (const unit of entry.pkg.units) {
      for (const outcome of unit.outcomes) {
        const phases = entry.catalog[outcome.code];
        assert.ok(phases, `${entry.code} ${outcome.code} akışı yok`);
        assert.equal(phases.length, 9, `${entry.code} ${outcome.code} aşama sayısı`);
        assert.equal(
          phases.reduce((sum, phase) => sum + phase.duration, 0),
          80,
          `${entry.code} ${outcome.code} toplam dakika`,
        );
      }
    }
    assert.equal(outcomes.length, Object.keys(entry.content).length);
  }
});
