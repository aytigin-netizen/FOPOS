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

// Psikoloji ve Mantık aktivasyonunun 3. ADIMI: üretim içeriği adaptörü.
//
// İki kapı vardır ve birbirinin yerine geçmez:
//   • Aktivasyon kapısı (runtime-activation.ts): paket ve motorlar ürün yüzeyinde
//     görünür mü? Şu an KAPALI (psychology@2026.1=disabled, logic@2026.1=disabled).
//   • İçerik kapısı (production-content-approval.ts): yeni yazılan üretim metni
//     öğretmen tarafından onaylandı mı? Şu an BOŞ (kayıt yok).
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

test("aktivasyon kapısı kapalıyken öğretmen ürün yüzeyi açılmaz", () => {
  assert.equal(runtimePackageActivated("psychology"), false);
  assert.equal(runtimePackageActivated("logic"), false);
  assert.equal(resolveExamContentEngine("psychology"), null);
  assert.equal(resolveExamContentEngine("logic"), null);
  const psychologyCodes = baseUnits(cases[0]).outcomes.map((item) => item.outcome.code);
  const logicCodes = baseUnits(cases[1]).outcomes.map((item) => item.outcome.code);
  assert.equal(
    activeExamContentEngine("psychology", "2026.1", psychologyCodes),
    null,
  );
  assert.equal(activeExamContentEngine("logic", "2026.1", logicCodes), null);
  // Açık branşlar etkilenmez.
  assert.ok(resolveExamContentEngine("sociology"));
  assert.ok(resolveExamContentEngine("philosophy"));
});

test("yeni öğrenci metni öğretmen onayı olmadan üretime giremez", () => {
  assert.deepEqual(Object.keys(productionContentApproval), []);
  for (const entry of cases) {
    const { outcomes } = baseUnits(entry);
    for (const { base } of outcomes) {
      assert.equal(isProductionContentApproved(base), false);
      assert.equal(awaitsProductionContentApproval(base), true);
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
