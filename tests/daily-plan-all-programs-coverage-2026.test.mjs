import assert from "node:assert/strict";
import test from "node:test";

import { getCurriculumContext } from "../app/data/curriculum-runtime.ts";
import { getLessonStudioWeekCountByProgramRule } from "../app/modules/lesson-studio/lesson-studio-week-count.ts";
import { getOutcomeForWeek } from "../app/modules/lesson-studio/week-outcome.ts";
import { makeResult } from "../app/modules/lesson-studio/lesson-engine.ts";
import { getSociologyWeeklyContent } from "../app/modules/lesson-studio/sociology-weekly-content-2026.ts";
import { getPsychologyWeeklyContent } from "../app/modules/lesson-studio/psychology-weekly-content-2026.ts";
import { getLogicWeeklyContent } from "../app/modules/lesson-studio/logic-weekly-content-2026.ts";

const supportedSubjects = ["philosophy", "psychology", "logic", "sociology"];

test("desteklenen tüm programların her ünite-hafta kombinasyonu geçerli günlük plan üretir", () => {
  const coverage = [];

  for (const subjectCode of supportedSubjects) {
    const context = getCurriculumContext(subjectCode);
    assert.ok(context.units.length > 0, `${subjectCode} programında ünite bulunmalı`);

    for (const unit of context.units) {
      const weekCount = getLessonStudioWeekCountByProgramRule(unit.hours, subjectCode);

      for (let week = 1; week <= weekCount; week += 1) {
        const outcome = getOutcomeForWeek(unit, week);
        const result = makeResult(
          unit,
          outcome.code,
          "balanced",
          week,
          context.datasetVersion,
        );

        assert.equal(result.unit.code, unit.code);
        assert.equal(result.outcome.code, outcome.code);
        assert.ok(result.week.focus.trim(), `${subjectCode} ${unit.code} ${week}. hafta odağı`);
        assert.equal(result.phases.length, 9);
        assert.equal(
          result.evidenceProvenance.officialProgramEvidence,
          unit.canonicalLearningEvidence,
          `${subjectCode} ${unit.code} resmî kanıt kaynağı korunmalı`,
        );
        assert.equal(
          result.evidenceProvenance.foposPedagogicalEvidence,
          unit.pedagogicalEvidence,
        );
        assert.equal(result.evidenceProvenance.weeklyPhaseEvidence.length, 9);
        assert.ok(result.evidenceProvenance.weeklyPhaseEvidence.every((item) =>
          item.source === "FOPOS_WEEKLY_PLAN_RECOMMENDATION" && item.evidence.trim()
        ));
        assert.equal(
          result.phases.reduce((sum, phase) => sum + phase.duration, 0),
          80,
          `${subjectCode} ${unit.code} ${week}. hafta süresi`,
        );
        assert.ok(
          result.phases.every((phase) =>
            phase.facilitator.trim() && phase.learner.trim() && phase.evidence.trim()
          ),
          `${subjectCode} ${unit.code} ${week}. hafta aşamalarında eylem ve kanıt zorunludur`,
        );
        assert.equal(
          result.formativeAssessment.length,
          outcome.processComponents.length,
          `${subjectCode} ${outcome.code} bütün süreç bileşenleri değerlendirmeye bağlanmalı`,
        );
        assert.ok(
          result.formativeAssessment.every((step) =>
            step.evidence.trim() && step.tool.trim() && step.teacherPrompt.trim() &&
            step.successIndicator.trim() && step.feedbackAction.trim()
          ),
          `${subjectCode} ${outcome.code} değerlendirme adımlarının tüm alanları dolu olmalı`,
        );

        if (subjectCode !== "philosophy") {
          const applicationPhase = result.phases[5];
          const weekly = subjectCode === "sociology"
            ? getSociologyWeeklyContent(outcome.code, week)
            : subjectCode === "psychology"
              ? getPsychologyWeeklyContent(outcome.code, week)
              : getLogicWeeklyContent(outcome.code, week);
          assert.ok(weekly, `${subjectCode} ${outcome.code} ${week}. hafta içeriği bulunmalı`);
          assert.equal(applicationPhase.learner, weekly.application);
          assert.equal(applicationPhase.evidence, weekly.evidence);
        }

        coverage.push(`${subjectCode}:${unit.code}:${week}`);
      }
    }
  }

  assert.ok(coverage.length > 0);
  assert.equal(new Set(coverage).size, coverage.length, "Ünite-hafta kombinasyonları benzersiz olmalı");
});

test("günlük plan kapsam dışı hafta ve üniteye ait olmayan çıktıyı reddeder", () => {
  const context = getCurriculumContext("philosophy");
  const unit = context.units[0];
  const weekCount = getLessonStudioWeekCountByProgramRule(unit.hours, "philosophy");

  assert.throws(
    () => makeResult(unit, unit.outcomes[0].code, "balanced", weekCount + 1, context.datasetVersion),
    /kapsamı dışında/u,
  );
  assert.throws(
    () => makeResult(unit, "FEL.99.99.99", "balanced", 1, context.datasetVersion),
    /öğrenme çıktısı/u,
  );
});

test("DOCX dışa aktarımı ekrandaki aynı plan aşamalarını ve değerlendirme adımlarını kullanır", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(
    new URL("../app/modules/daily-plan/export-daily-plan.ts", import.meta.url),
    "utf8",
  );

  assert.match(source, /result\.phases\.map/u);
  assert.match(source, /result\.formativeAssessment\.map/u);
  assert.match(source, /step\.processDescription/u);
  assert.match(source, /phase\.facilitator/u);
  assert.match(source, /phase\.learner/u);
  assert.match(source, /phase\.evidence/u);
  assert.match(source, /Resmî Programdaki Öğrenme Kanıtları/u);
  assert.match(source, /FOPOS Pedagojik Kanıt Önerileri/u);
  assert.match(source, /Haftalık Ders Akışında Önerilen Kanıtlar/u);
  assert.match(source, /FOPOS pedagojik önerisi/u);
});
