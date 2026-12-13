import assert from "node:assert/strict";
import test from "node:test";

import { getCurriculumContext } from "../app/data/curriculum-runtime.ts";
import { getLessonStudioWeekCountByProgramRule } from "../app/modules/lesson-studio/lesson-studio-week-count.ts";
import { getOutcomeForWeek } from "../app/modules/lesson-studio/week-outcome.ts";
import { makeResult } from "../app/modules/lesson-studio/lesson-engine.ts";

const subjects = ["philosophy", "psychology", "logic", "sociology"];

test("günlük plan motoru desteklenen bütün programların her ünite-hafta kombinasyonunu üretir", () => {
  const coverage = [];

  for (const subject of subjects) {
    const context = getCurriculumContext(subject);
    assert.ok(context.units.length > 0, `${subject} programında ünite bulunmalı`);

    for (const unit of context.units) {
      const weeks = getLessonStudioWeekCountByProgramRule(unit.hours, unit.subjectCode);
      for (let week = 1; week <= weeks; week += 1) {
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
        assert.ok(result.week.focus.trim(), `${subject} ${unit.code} ${week}. hafta odağı boş olamaz`);
        assert.equal(result.phases.length, 9, `${subject} ${unit.code} ${week}. hafta aşama sayısı`);
        assert.equal(
          result.phases.reduce((sum, phase) => sum + phase.duration, 0),
          80,
          `${subject} ${unit.code} ${week}. hafta süresi`,
        );
        assert.equal(
          result.formativeAssessment.length,
          outcome.processComponents.length,
          `${subject} ${outcome.code} süreç bileşenlerinin tamamı değerlendirmeye bağlanmalı`,
        );
        assert.ok(
          result.phases.every((phase) =>
            phase.facilitator.trim() && phase.learner.trim() && phase.evidence.trim()
          ),
          `${subject} ${unit.code} ${week}. hafta öğretmen/öğrenci eylemi ve kanıt taşımalı`,
        );
        coverage.push({ subject, unit: unit.code, week });
      }
    }
  }

  assert.ok(coverage.length > 0);
  assert.equal(
    new Set(coverage.map((item) => `${item.subject}:${item.unit}:${item.week}`)).size,
    coverage.length,
    "program kapsam matrisi yinelenen ünite-hafta kaydı içermemeli",
  );
});
