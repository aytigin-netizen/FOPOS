import candidateCatalog from "../../app/data/felsefe_curriculum_2026_2.json" with { type: "json" };
import type { CurriculumPackage } from "../core/curriculum/package-types.ts";

const gradeEntries = [
  ["10", candidateCatalog.grades["10"]],
  ["11", candidateCatalog.grades["11"]],
] as const;

const learningExperiences = new Map(
  candidateCatalog.learning_experiences.map((item) => [
    `${item.grade}:${item.unit_no}`,
    item,
  ]),
);
const differentiations = new Map(
  candidateCatalog.differentiation.map((item) => [
    `${item.grade}:${item.unit_no}`,
    item,
  ]),
);
const applicationsByOutcome = new Map(
  candidateCatalog.application_blocks.map((item) => [item.outcome_code, item]),
);

const sourceVerificationNote =
  `Kullanıcının sağladığı 76 sayfalık 2026518151339111-felsefedöp(1).pdf dosyasının yeniden hesaplanan SHA-256 değeri ${candidateCatalog.source.sha256} olup özgün MEB PDF için bağımsız denetim raporunda kayıtlı hash ile birebir eşleşmiştir. Kaynak dosyası kimliği doğrulanmıştır. Önceki Ogretim_programi.pdf PDFium kopyası farklı bir hash taşımaktadır ve tarihsel izlenebilirlik için ayrı kaydedilmiştir. Kaynak kimliği doğrulaması, pedagojik onayın tamamlandığı veya paketin etkinleştirilebileceği anlamına gelmez.`;

export const philosophy2026_2Package: CurriculumPackage = {
  manifest: {
    schemaVersion: "1.0.0",
    datasetVersion: candidateCatalog.dataset_version,
    lifecycle: "CANDIDATE",
    discipline: { code: "philosophy", name: "Felsefe" },
    defaultGrade: 10,
    source: {
      title: candidateCatalog.title,
      year: 2026,
      url: candidateCatalog.source.url,
      document: candidateCatalog.source.document,
      publisher: candidateCatalog.source.publisher,
      scope: "10 ve 11. sınıflar",
      pageCount: candidateCatalog.source.page_count,
      verificationNote: sourceVerificationNote,
    },
    verification: {
      status: "UNVERIFIED",
      sourceId: "meb:philosophy:2026-candidate",
      sourceVersion: candidateCatalog.dataset_version,
      verifiedAt: null,
      verificationMethod: null,
      evidence: [],
    },
    programRules: {
      weeklyHours: candidateCatalog.program_rules.weekly_hours,
      annualTotalHoursPerGrade: candidateCatalog.program_rules.annual_total_hours_per_grade,
      instructionHoursPerGrade: candidateCatalog.program_rules.instruction_hours_per_grade,
      schoolBasedPlanningHoursPerGrade:
        candidateCatalog.program_rules.school_based_planning_hours_per_grade,
      coreFieldSkills: [...candidateCatalog.program_rules.core_field_skills],
    },
    grades: Object.fromEntries(
      gradeEntries.map(([grade, gradeData]) => [grade, {
        unitCount: gradeData.unit_count,
        learningOutcomeCount: gradeData.learning_outcome_count,
        instructionHours: gradeData.instruction_hours,
        schoolBasedPlanningHours: gradeData.school_based_planning_hours,
      }]),
    ),
  },
  units: gradeEntries.flatMap(([, gradeData]) =>
    gradeData.units.map((unit) => {
      const experience = learningExperiences.get(`${unit.grade}:${unit.unit_number}`);
      const differentiation = differentiations.get(`${unit.grade}:${unit.unit_number}`);
      const applicationTexts = unit.learning_outcomes
        .map((outcome) => applicationsByOutcome.get(outcome.outcome_code)?.text)
        .filter((value): value is string => Boolean(value));
      const cross = unit.competency_framework.cross_program_components;
      return {
        code: unit.unit_code,
        grade: unit.grade,
        unitNumber: unit.unit_number,
        name: unit.unit_name,
        durationHours: unit.duration_hours,
        keywords: [...unit.keywords],
        contentFramework: [...unit.content_framework],
        canonicalLearningEvidence: unit.evidence_text,
        competencyFramework: {
          fieldSkills: [...unit.competency_framework.field_skills],
          conceptualSkills: [...unit.competency_framework.conceptual_skills],
          tendencies: [...unit.competency_framework.tendencies],
          socialEmotionalLearning: [...cross.social_emotional_learning],
          values: [...cross.values],
          literacy: [...cross.literacy],
          interdisciplinaryRelations: [...unit.competency_framework.interdisciplinary_relations],
          interSkillRelations: [...unit.competency_framework.inter_skill_relations],
        },
        learningTeachingExperiences: {
          basicAssumptions: experience?.temel_kabuller ?? "",
          preAssessment: experience?.on_degerlendirme ?? "",
          bridging: experience?.kopru_kurma ?? "",
          applications: applicationTexts.join("\n\n"),
        },
        differentiation: {
          support: differentiation?.destekleme ?? "",
          enrichment: differentiation?.zenginlestirme ?? "",
        },
        outcomes: unit.learning_outcomes.map((outcome) => ({
          code: outcome.outcome_code,
          description: outcome.description,
          processComponents: outcome.process_components.map((component) => ({ ...component })),
        })),
      };
    }),
  ),
  assessments: gradeEntries.map(([grade, gradeData]) => ({
    code: `philosophy-${grade}-2026.2-candidate`,
    name: `Felsefe ${grade}. sınıf 2026.2 aday öğrenme çıktıları`,
    outcomeCodes: gradeData.units.flatMap((unit) =>
      unit.learning_outcomes.map((outcome) => outcome.outcome_code),
    ),
  })),
};
