import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { toApprovedGenerationDecision } from "../app/core/opus-generation-bridge.ts";
import { approveRecord, submitForReview } from "../app/core/pedagogical-record.ts";
import { getCurriculumContext } from "../app/data/curriculum-runtime.ts";
import { buildDailyPlanArtifact } from "../app/modules/daily-plan/export-daily-plan.ts";
import { makeResult } from "../app/modules/lesson-studio/lesson-engine.ts";
import { getOutcomeForWeek } from "../app/modules/lesson-studio/week-outcome.ts";

const subjects = [
  ["philosophy", "Felsefe"],
  ["psychology", "Psikoloji"],
  ["logic", "Mantık"],
  ["sociology", "Sosyoloji"],
];

const meta = {
  school: "DOCX Kanıt Test Okulu",
  academicYear: "2026-2027",
  date: "13.12.2026",
  teacher: "Ders Öğretmeni",
  principal: "Okul Müdürü",
  specialDays: "—",
};

function visibleDocxText(xml) {
  return xml
    .replace(/<w:tab\/>/gu, " ")
    .replace(/<\/w:p>/gu, "\n")
    .replace(/<[^>]+>/gu, " ")
    .replace(/&amp;/gu, "&")
    .replace(/&lt;/gu, "<")
    .replace(/&gt;/gu, ">")
    .replace(/&quot;/gu, '"')
    .replace(/&apos;/gu, "'")
    .replace(/\s+/gu, " ")
    .trim();
}

async function generateXml(subjectCode) {
  const context = getCurriculumContext(subjectCode);
  const unit = context.units[0];
  assert.ok(unit, `${subjectCode} programında test ünitesi bulunmalı`);
  const outcome = getOutcomeForWeek(unit, 1);
  const result = makeResult(unit, outcome.code, "balanced", 1, context.datasetVersion);
  const approved = approveRecord(
    submitForReview(result.pedagogicalRecord),
    "Gerçek DOCX kanıt provenansı regresyon testi.",
  );
  const artifact = await buildDailyPlanArtifact(
    result,
    meta,
    subjects.find(([code]) => code === subjectCode)[1],
    toApprovedGenerationDecision(approved, "daily-plan"),
  );

  assert.match(artifact.fileName, /\.docx$/u);
  const directory = mkdtempSync(join(tmpdir(), "fopos-daily-plan-provenance-"));
  const path = join(directory, artifact.fileName);
  writeFileSync(path, Buffer.from(await artifact.blob.arrayBuffer()));
  const xml = execFileSync("unzip", ["-p", path, "word/document.xml"], {
    encoding: "utf8",
    maxBuffer: 20_000_000,
  });
  return { result, text: visibleDocxText(xml) };
}

test("dört programın gerçek DOCX çıktısı resmî ve FOPOS kanıt provenansını ayrı korur", async () => {
  for (const [subjectCode] of subjects) {
    const { result, text } = await generateXml(subjectCode);

    assert.ok(text.includes("Resmî Programdaki Öğrenme Kanıtları"), subjectCode);
    assert.ok(text.includes("FOPOS Pedagojik Kanıt Önerileri"), subjectCode);
    assert.ok(text.includes("Haftalık Ders Akışında Önerilen Kanıtlar (FOPOS)"), subjectCode);

    if (result.evidenceProvenance.officialProgramEvidence) {
      assert.ok(
        text.includes(result.evidenceProvenance.officialProgramEvidence.slice(0, 36)),
        `${subjectCode}: resmî kanıt gerçek DOCX metnine aktarılmalı`,
      );
    } else {
      assert.ok(
        text.includes("ayrı bir resmî öğrenme kanıtı kaydı bulunmuyor"),
        `${subjectCode}: eksik resmî kanıt açıkça belirtilmeli`,
      );
    }

    assert.ok(
      text.includes(result.evidenceProvenance.foposPedagogicalEvidence.slice(0, 36)),
      `${subjectCode}: FOPOS ünite önerisi gerçek DOCX metnine aktarılmalı`,
    );

    for (const item of result.evidenceProvenance.weeklyPhaseEvidence) {
      assert.ok(
        text.includes(item.evidence),
        `${subjectCode} / ${item.phaseId}: haftalık kanıt gerçek DOCX metnine aktarılmalı`,
      );
      assert.ok(
        text.includes("[FOPOS pedagojik önerisi]"),
        `${subjectCode}: haftalık kanıtın kaynağı etiketlenmeli`,
      );
    }
  }
});
