import type {
  CurriculumPackage,
  CurriculumUnit,
  LearningOutcome,
} from "../core/curriculum/package-types.ts";
import annualSource from "../../app/modules/annual-plan/psychology-annual-source-2026.json" with { type: "json" };

// Psikoloji 2026 programı sınıfa kodlu çıktı içermez (PSK.1.1 biçimindeki kodlar sınıfsızdır);
// sınıf, öğretmenin ders programındaki yerleşimidir ve resmî program sürümü üretmez.
// Paket, yıllık plan katmanının (app/modules/annual-plan/annual-only-curricula.ts) ölçülmüş
// fan-out mekanizmasını izler: sınıfsız kaynak üniteleri 10/11/12 için sınıf damgalı kopya
// olarak türer. Kopyalar tek kaynaktan gelir; elle bakım gerektirmez.
// Aktivasyon kararı ayrıdır: runtimePackageAvailable bayrağı kapalı kaldığı sürece bu paket
// package-loader üzerinden yüklenmez ve ürün yüzeyi açılmaz.
const supportedGrades = [10, 11, 12] as const;

const sourceUrl = "https://mufredat.meb.gov.tr/";

type AnnualOutcome = {
  code: string;
  description: string;
  processComponents: { step: string; description: string }[];
};

type AnnualUnit = {
  code: string;
  name: string;
  hours: number;
  contentFramework: string[];
  outcomes: AnnualOutcome[];
};

function gradeStampedCode(code: string, grade: number): string {
  const parts = code.split(".");
  if (parts.length < 2 || parts[0] !== "PSK" || !parts.slice(1).every(Boolean)) {
    throw new Error(`Psikoloji kaynak kodu sınıf damgası için geçersiz: ${code}`);
  }
  parts.splice(1, 0, String(grade));
  return parts.join(".");
}

function gradeStampedUnit(unit: AnnualUnit, grade: number): CurriculumUnit {
  return {
    code: gradeStampedCode(unit.code, grade),
    grade,
    name: unit.name,
    durationHours: unit.hours,
    contentFramework: [...unit.contentFramework],
    outcomes: unit.outcomes.map(
      (outcome): LearningOutcome => ({
        code: gradeStampedCode(outcome.code, grade),
        description: outcome.description,
        processComponents: outcome.processComponents.map((component) => ({
          step: component.step,
          description: component.description,
        })),
      }),
    ),
  };
}

const units: CurriculumUnit[] = supportedGrades.flatMap((grade) =>
  (annualSource.units as AnnualUnit[]).map((unit) => gradeStampedUnit(unit, grade)),
);

const learningOutcomeCount = (annualSource.units as AnnualUnit[]).reduce(
  (sum, unit) => sum + unit.outcomes.length,
  0,
);
const instructionHours = (annualSource.units as AnnualUnit[]).reduce(
  (sum, unit) => sum + unit.hours,
  0,
);

const grades = Object.fromEntries(
  supportedGrades.map((grade) => [
    String(grade),
    {
      unitCount: (annualSource.units as AnnualUnit[]).length,
      learningOutcomeCount,
      instructionHours,
      schoolBasedPlanningHours: annualSource.schoolBasedPlanningHours,
    },
  ]),
);

export const psychology2026Package: CurriculumPackage = {
  manifest: {
    schemaVersion: "1.0.0",
    datasetVersion: annualSource.datasetVersion,
    lifecycle: "ACTIVE",
    discipline: { code: "psychology", name: "Psikoloji" },
    defaultGrade: 11,
    source: {
      title: annualSource.sourceTitle,
      year: annualSource.sourceYear,
      url: sourceUrl,
      document: "202662515165385-Psikoloji döp.pdf",
      pageCount: 34,
      verificationNote:
        "Resmî program ünite, öğrenme çıktısı sayısı ve süre tabloları yıllık plan kaynak verisiyle karşılaştırıldı. Doğrulama kanıtı docs/quality/psychology-logic-source-verification-20261210.md belgesindedir; paket bu doğrulanmış kaynaktan türer.",
    },
    verification: {
      status: "VERIFIED",
      sourceId: "meb:psychology:2026",
      sourceVersion: "2026.1",
      verifiedAt: "2026-12-10T00:00:00Z",
      verificationMethod: "official-source-parity-and-contract-tests",
      evidence: [
        {
          type: "OFFICIAL_SOURCE",
          reference: sourceUrl,
          note: "Resmî Psikoloji Dersi Öğretim Programı (2026) kaynağı sources/curriculum-2026/psychology-2026.pdf içinde SHA-256 özetiyle kayıtlıdır.",
        },
        {
          type: "VERIFICATION_RECORD",
          reference: "tests/annual-only-source-table-parity.test.mjs",
          note: "Ünite/çıktı sayısı/ders saati tablo paritesi sözleşmeyle ölçülür; kaynak doğrulama kaydı docs/quality/psychology-logic-source-verification-20261210.md içindedir.",
        },
      ],
    },
    applicability: {
      rules: supportedGrades.map((grade) => ({
        grade,
        officialCourseName: "Psikoloji Dersi",
        schoolTypes: ["general_secondary", "social_sciences_high_school"],
        note: "Psikoloji programı sınıfa özgü çıktı kodu içermez; sınıf, okulun ders programındaki yerleşimdir ve yeni resmî müfredat sürümü üretmez.",
      })),
    },
    grades,
  },
  units,
  assessments: [],
};
