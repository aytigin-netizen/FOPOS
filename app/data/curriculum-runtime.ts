import { resolveCurriculumPackage } from "../../src/core/curriculum/curriculum-resolver.ts";
import type { CurriculumPackage, SchoolType } from "../../src/core/curriculum/package-types.ts";
import { type Grade, type Unit } from "./curriculum.ts";
import { CurriculumFeatureUnavailableError } from "../core/curriculum-feature-unavailable.ts";
import { philosophy2026RuntimeUnits } from "./philosophy-2026-runtime.ts";
import { philosophyPhaseCatalog2026 } from "../modules/lesson-studio/phase-catalog-2026.ts";

export type CurriculumContext = {
  subjectCode: string;
  subjectName: string;
  datasetVersion: string;
  sourceTitle: string;
  sourceYear: number;
  defaultGrade: Grade;
  supportedGrades: Grade[];
  unitCount: number;
  learningOutcomeCount: number;
  schoolType: SchoolType | null;
  applicabilityNote: string | null;
  units: Unit[];
};

const sociologyPedagogy = {
  strategy: "Kanıt ve Vaka Temelli Sosyolojik Sorgulama",
  methods: [
    "Sosyolojik imgelem",
    "Vaka incelemesi",
    "Veri yorumlama",
    "Yapılandırılmış tartışma",
  ],
};

function packageUnitsToRuntime(curriculumPackage: CurriculumPackage): Unit[] {
  return curriculumPackage.units.map((unit) => {
    const concepts =
      unit.keywords && unit.keywords.length
        ? [...unit.keywords]
        : unit.name
            .toLocaleLowerCase("tr-TR")
            .split(/\s+/u)
            .filter((item) => item.length > 3)
            .slice(0, 4);
    return {
      subjectCode: curriculumPackage.manifest.discipline.code,
      code: unit.code,
      name: unit.name,
      hours: unit.durationHours,
      grade: unit.grade as Grade,
      keywords: concepts.length ? concepts : ["toplum", "sosyoloji"],
      purpose: unit.outcomes.map((outcome) => outcome.description).join("; "),
      outcomes: unit.outcomes.map((outcome) => ({
        ...outcome,
        short: outcome.description,
        processComponents: outcome.processComponents?.map((component) => ({
          ...component,
        })) ?? [],
      })),
      competencyFramework: unit.competencyFramework
        ? {
            fieldSkills: [...unit.competencyFramework.fieldSkills],
            conceptualSkills: [...unit.competencyFramework.conceptualSkills],
            tendencies: [...unit.competencyFramework.tendencies],
            socialEmotionalLearning: [
              ...unit.competencyFramework.socialEmotionalLearning,
            ],
            values: [...unit.competencyFramework.values],
            literacy: [...unit.competencyFramework.literacy],
            interdisciplinaryRelations: [
              ...unit.competencyFramework.interdisciplinaryRelations,
            ],
            interSkillRelations: [...unit.competencyFramework.interSkillRelations],
          }
        : {
            fieldSkills: ["Eleştirel Sosyolojik Düşünme"],
            conceptualSkills: [],
            tendencies: [],
            socialEmotionalLearning: [],
            values: [],
            literacy: [],
            interdisciplinaryRelations: [],
            interSkillRelations: [],
          },
      contentFramework: [...(unit.contentFramework ?? [unit.name])],
      canonicalLearningEvidence: unit.canonicalLearningEvidence ?? null,
      pedagogicalEvidence:
        "FOPOS pedagojik önerileri, seçilen haftanın 80 dakikalık aşama akışındaki kanıt, araç ve geri bildirim adımlarıyla somutlaştırılır.",
      learningTeachingExperiences: unit.learningTeachingExperiences ?? {
        basicAssumptions:
          "Öğrencilerin hazırbulunuşluğu ders öncesinde öğretmen tarafından belirlenir.",
        preAssessment:
          "Ünite kavramlarına ilişkin açık uçlu sorular ve kısa gözlem görevleri kullanılabilir.",
        bridging:
          "Öğrencilerin güncel toplumsal gözlemleri ünite bağlamıyla ilişkilendirilir.",
      },
      differentiation: unit.differentiation ?? {
        enrichment:
          "Yerel toplumsal örnekler, veri setleri ve araştırma görevleriyle kapsam derinleştirilebilir.",
        support:
          "Kavram kartları, örnek olaylar ve yapılandırılmış soru dizileri kullanılabilir.",
      },
      ...sociologyPedagogy,
      opening: `${unit.name} günlük yaşamımızda nerelerde görünür hâle gelir?`,
      inquiry: `${unit.name} toplumsal ilişkileri açıklamak için nasıl incelenebilir?`,
      discussion: `${unit.name} birey ve toplum arasındaki ilişkiyi nasıl etkiler?`,
      application:
        "Yakın çevresinden bir toplumsal örneği kavram ve kanıt kullanarak sosyolojik açıdan yorumlar.",
      evidence: "Gerekçeli sosyolojik çözümleme",
    };
  });
}

type RuntimeUnitAdapter = (curriculumPackage: CurriculumPackage) => Unit[];

export function adaptPhilosophy2026_2PackageToRuntimeUnits(curriculumPackage: CurriculumPackage): Unit[] {
  const phasesByOutcome = new Map(
    Object.entries(philosophyPhaseCatalog2026),
  );
  return curriculumPackage.units.map((packageUnit) => {
    const phases = packageUnit.outcomes.flatMap((outcome) => {
      const outcomePhases = phasesByOutcome.get(outcome.code);
      if (!outcomePhases?.length) {
        throw new Error(`${packageUnit.code}/${outcome.code} için 2026.2 pedagojik akış eşlemesi bulunamadı.`);
      }
      return outcomePhases;
    });
    const unique = (values: string[]) => [...new Set(values)];
    const firstOutcome = packageUnit.outcomes[0];
    const learningTeachingExperiences = packageUnit.learningTeachingExperiences ?? {
      basicAssumptions: "",
      preAssessment: "",
      bridging: "",
    };
    const differentiation = packageUnit.differentiation ?? {
      enrichment: "",
      support: "",
    };
    const concepts = packageUnit.keywords ?? [];
    return {
      subjectCode: "philosophy",
      code: packageUnit.code,
      name: packageUnit.name,
      hours: packageUnit.durationHours,
      grade: packageUnit.grade as Grade,
      purpose: packageUnit.outcomes.map((outcome) => outcome.description).join("; "),
      keywords: [...concepts],
      outcomes: packageUnit.outcomes.map((outcome) => ({
        code: outcome.code,
        description: outcome.description,
        short: outcome.description,
        processComponents: outcome.processComponents?.map((component) => ({ ...component })) ?? [],
      })),
      competencyFramework: packageUnit.competencyFramework
        ? structuredClone(packageUnit.competencyFramework)
        : {
            fieldSkills: [],
            conceptualSkills: [],
            tendencies: [],
            socialEmotionalLearning: [],
            values: [],
            literacy: [],
            interdisciplinaryRelations: [],
            interSkillRelations: [],
          },
      contentFramework: [...(packageUnit.contentFramework ?? [packageUnit.name])],
      canonicalLearningEvidence: packageUnit.canonicalLearningEvidence ?? null,
      pedagogicalEvidence: unique(phases.map((phase) => phase.evidence)).join(" • "),
      learningTeachingExperiences: {
        basicAssumptions: learningTeachingExperiences.basicAssumptions,
        preAssessment: learningTeachingExperiences.preAssessment,
        bridging: learningTeachingExperiences.bridging,
      },
      differentiation: structuredClone(differentiation),
      strategy: "Alan-Özgü Felsefi Sorgulama ve Muhakeme",
      methods: unique(phases.map((phase) => phase.label)),
      opening: `${packageUnit.name} alanındaki temel problem hangi gündelik deneyimde görünür?`,
      inquiry: firstOutcome?.description ?? `${packageUnit.name} hangi felsefi soruları doğurur?`,
      discussion: `${packageUnit.name} alanındaki farklı görüşler hangi gerekçelerle savunulabilir?`,
      application: learningTeachingExperiences.applications
        || "Öğrenci, ünite kavramlarıyla gerekçeli felsefi bir görüş geliştirir.",
      evidence: packageUnit.canonicalLearningEvidence ?? "Gerekçeli felsefi ürün",
    };
  });
}

function philosophyUnitsFromPackage(curriculumPackage: CurriculumPackage): Unit[] {
  if (curriculumPackage.manifest.datasetVersion === "2026.2") {
    return adaptPhilosophy2026_2PackageToRuntimeUnits(curriculumPackage);
  }
  if (curriculumPackage.manifest.datasetVersion !== "2026.1") {
    throw new CurriculumFeatureUnavailableError(
      "Felsefe ders tasarımı çalışma zamanı",
      "philosophy",
      curriculumPackage.manifest.datasetVersion,
    );
  }
  const runtimeUnits = philosophy2026RuntimeUnits;
  const richUnitsByCode = new Map(runtimeUnits.map((unit) => [unit.code, unit]));
  return curriculumPackage.units.map((packageUnit) => {
    const richUnit = richUnitsByCode.get(packageUnit.code);
    if (!richUnit) {
      throw new Error(`${packageUnit.code} için pedagojik felsefe zenginleştirmesi bulunamadı.`);
    }
    const packageOutcomeCodes = packageUnit.outcomes.map((outcome) => outcome.code);
    const richOutcomeCodes = richUnit.outcomes.map((outcome) => outcome.code);
    if (
      richUnit.grade !== packageUnit.grade ||
      richUnit.hours !== packageUnit.durationHours ||
      richUnit.name !== packageUnit.name ||
      packageOutcomeCodes.length !== richOutcomeCodes.length ||
      packageOutcomeCodes.some((code, index) => code !== richOutcomeCodes[index])
    ) {
      throw new Error(`${packageUnit.code} için kanonik paket ve pedagojik zenginleştirme eşleşmiyor.`);
    }
    return {
      ...structuredClone(richUnit),
      code: packageUnit.code,
      name: packageUnit.name,
      hours: packageUnit.durationHours,
      grade: packageUnit.grade as Grade,
      keywords: [...(packageUnit.keywords ?? richUnit.keywords)],
      outcomes: packageUnit.outcomes.map((outcome) => ({
        code: outcome.code,
        description: outcome.description,
        short: richUnit.outcomes.find((candidate) => candidate.code === outcome.code)?.short
          ?? outcome.description,
        processComponents: outcome.processComponents?.map((component) => ({ ...component })) ?? [],
      })),
      competencyFramework: packageUnit.competencyFramework
        ? structuredClone(packageUnit.competencyFramework)
        : structuredClone(richUnit.competencyFramework),
      contentFramework: [...(packageUnit.contentFramework ?? richUnit.contentFramework)],
      canonicalLearningEvidence: packageUnit.canonicalLearningEvidence ?? null,
      learningTeachingExperiences: packageUnit.learningTeachingExperiences
        ? structuredClone(packageUnit.learningTeachingExperiences)
        : structuredClone(richUnit.learningTeachingExperiences),
      differentiation: packageUnit.differentiation
        ? structuredClone(packageUnit.differentiation)
        : structuredClone(richUnit.differentiation),
    };
  });
}


// Psikoloji ve Mantık üretim ders tasarımı adaptörü (aktivasyonun 4. adımı).
//
// Bu iki dersin paketi sınıfsız çıktı kodu taşır (PSK.1.1, MAN.4.6) ve ünite
// kodu sınıf damgalıdır (PSK.10.1). Bu yüzden sosyoloji adaptörünün metin
// kalıpları kullanılamaz: "toplumsal ilişki" dili Psikoloji/Mantık programına
// atfedilmemelidir (öğretmen malzemesi öğrenci metnine atfedilmez kuralı).
//
// Metinler dersin kendi pedagojisinden türetilir; haftaya özgü içerik ise
// haftalık ders içeriği modülünden gelir.
type ProductionPedagogy = {
  strategy: string;
  methods: string[];
  fieldSkill: string;
  keywordFallback: string[];
  enrichment: string;
  support: string;
  basicAssumptions: string;
  preAssessment: string;
  bridging: string;
  inquiry: string;
  discussion: string;
  application: string;
  evidence: string;
};

const productionPedagogy: Readonly<Record<string, ProductionPedagogy>> = Object.freeze({
  psychology: {
    strategy: "Kanıt Temelli Psikolojik Sorgulama",
    methods: ["Gözlem kaydı", "Örnek olay incelemesi", "Ölçüm okuma", "Kavram ayrımı"],
    fieldSkill: "Eleştirel Psikolojik Düşünme",
    keywordFallback: ["psikoloji", "gözlem"],
    enrichment:
      "Yerel gözlem ve okuma parçalarıyla kavram sınırları derinleştirilir.",
    support:
      "Kavram kartları, örnek olaylar ve yapılandırılmış soru dizileri kullanılabilir.",
    basicAssumptions:
      "Öğrencilerin hazırbulunuşluğu ders öncesinde öğretmen tarafından belirlenir.",
    preAssessment:
      "Ünite kavramlarına ilişkin açık uçlu sorular ve kısa gözlem görevleri kullanılabilir.",
    bridging:
      "Öğrencilerin kendi gözlemleri ünite kavramlarıyla ilişkilendirilir.",
    inquiry: "Bu kavram gözlemle nasıl ayırt edilir?",
    discussion: "Bu kavram hangi ölçütlere göre değerlendirilir?",
    application:
      "Bir gözlemini kavram ve kanıt kullanarak yorumlar; tanı koymaz, gizliliği korur.",
    evidence: "Gerekçeli psikolojik gözlem notu",
  },
  logic: {
    strategy: "Mantıksal Çözümleme ve Örnek Denetimi",
    methods: ["Örnek denetimi", "Sembolik çözümleme", "Karşı örnek arama", "Sözlü çıkarım"],
    fieldSkill: "Eleştirel Mantıksal Düşünme",
    keywordFallback: ["mantık", "çıkarım"],
    enrichment:
      "Ek önerme kümeleri ve sahte kanıt denetimleriyle çıkarım kuralları derinleştirilir.",
    support:
      "Kavram kartları, örnek olaylar ve yapılandırılmış soru dizileri kullanılabilir.",
    basicAssumptions:
      "Öğrencilerin hazırbulunuşluğu ders öncesinde öğretmen tarafından belirlenir.",
    preAssessment:
      "Önerme, terim ve çıkarım ayrımına ilişkin açık uçlu sorular kullanılabilir.",
    bridging:
      "Öğrencilerin günlük argümanları ünite çıkarım kurallarıyla ilişkilendirilir.",
    inquiry: "Bu önermenin geçerliliği nasıl denetlenir?",
    discussion: "Geçerli önerme ile doğru önerme nasıl ayrılır?",
    application:
      "Bir argümanı önerme, terim ve çıkarım kurallarına göre çözümler ve karşı örnek arar.",
    evidence: "Gerekçeli mantıksal çözümleme",
  },
});

function productionUnitsFromPackage(curriculumPackage: CurriculumPackage): Unit[] {
  const disciplineCode = curriculumPackage.manifest.discipline.code;
  const pedagogy = productionPedagogy[disciplineCode];
  if (!pedagogy) {
    throw new CurriculumFeatureUnavailableError(
      "Ders tasarımı çalışma zamanı",
      disciplineCode,
      curriculumPackage.manifest.datasetVersion,
    );
  }
  return curriculumPackage.units.map((unit) => {
    const concepts =
      unit.keywords && unit.keywords.length
        ? [...unit.keywords]
        : unit.name
            .toLocaleLowerCase("tr-TR")
            .split(/\s+/u)
            .filter((item) => item.length > 3)
            .slice(0, 4);
    return {
      subjectCode: disciplineCode,
      code: unit.code,
      name: unit.name,
      hours: unit.durationHours,
      grade: unit.grade as Grade,
      keywords: concepts.length ? concepts : [...pedagogy.keywordFallback],
      purpose: unit.outcomes.map((outcome) => outcome.description).join("; "),
      outcomes: unit.outcomes.map((outcome) => ({
        ...outcome,
        short: outcome.description,
        processComponents: outcome.processComponents?.map((component) => ({
          ...component,
        })) ?? [],
      })),
      competencyFramework: unit.competencyFramework
        ? {
            fieldSkills: [...unit.competencyFramework.fieldSkills],
            conceptualSkills: [...unit.competencyFramework.conceptualSkills],
            tendencies: [...unit.competencyFramework.tendencies],
            socialEmotionalLearning: [
              ...unit.competencyFramework.socialEmotionalLearning,
            ],
            values: [...unit.competencyFramework.values],
            literacy: [...unit.competencyFramework.literacy],
            interdisciplinaryRelations: [
              ...unit.competencyFramework.interdisciplinaryRelations,
            ],
            interSkillRelations: [...unit.competencyFramework.interSkillRelations],
          }
        : {
            fieldSkills: [pedagogy.fieldSkill],
            conceptualSkills: [],
            tendencies: [],
            socialEmotionalLearning: [],
            values: [],
            literacy: [],
            interdisciplinaryRelations: [],
            interSkillRelations: [],
          },
      contentFramework: [...(unit.contentFramework ?? [unit.name])],
      canonicalLearningEvidence: unit.canonicalLearningEvidence ?? null,
      pedagogicalEvidence:
        unit.canonicalLearningEvidence ??
        "Öğrenme kanıtı türü, resmî program ve öğretmen kararı birlikte gözetilerek belirlenir.",
      learningTeachingExperiences: unit.learningTeachingExperiences ?? {
        basicAssumptions: pedagogy.basicAssumptions,
        preAssessment: pedagogy.preAssessment,
        bridging: pedagogy.bridging,
      },
      differentiation: unit.differentiation ?? {
        enrichment: pedagogy.enrichment,
        support: pedagogy.support,
      },
      strategy: pedagogy.strategy,
      methods: [...pedagogy.methods],
      opening: `${unit.name} günlük yaşamımızda nerelerde görünür hâle gelir?`,
      inquiry: `${unit.name} ${pedagogy.inquiry}`,
      discussion: `${unit.name} ${pedagogy.discussion}`,
      application: pedagogy.application,
      evidence: pedagogy.evidence,
    };
  });
}

const runtimeUnitAdapters: Readonly<Record<string, RuntimeUnitAdapter>> = Object.freeze({
  philosophy: philosophyUnitsFromPackage,
  sociology: packageUnitsToRuntime,
  psychology: productionUnitsFromPackage,
  logic: productionUnitsFromPackage,
});

function resolveRuntimeUnits(curriculumPackage: CurriculumPackage): Unit[] {
  const disciplineCode = curriculumPackage.manifest.discipline.code;
  const adapter = runtimeUnitAdapters[disciplineCode];
  if (!adapter) {
    throw new CurriculumFeatureUnavailableError(
      "Ders tasarımı çalışma zamanı",
      disciplineCode,
      curriculumPackage.manifest.datasetVersion,
    );
  }
  return adapter(curriculumPackage);
}

export function getCurriculumContext(
  subjectCode: string,
  schoolType?: SchoolType,
  datasetVersion = subjectCode.trim().toLocaleLowerCase("en-US") === "philosophy" ? "2026.2" : "2026.1",
): CurriculumContext {
  const { curriculumPackage } = resolveCurriculumPackage({
    disciplineCode: subjectCode,
    datasetVersion,
  });
  const allPackageUnits = resolveRuntimeUnits(curriculumPackage);
  const applicabilityRules = curriculumPackage.manifest.applicability?.rules ?? [];
  const allowedGrades = schoolType && applicabilityRules.length
    ? new Set(
        applicabilityRules
          .filter((rule) => rule.schoolTypes.includes(schoolType))
          .map((rule) => rule.grade),
      )
    : null;
  const packageUnits = allowedGrades
    ? allPackageUnits.filter((unit) => allowedGrades.has(unit.grade))
    : allPackageUnits;
  if (!packageUnits.length) {
    throw new CurriculumFeatureUnavailableError(
      "Müfredat okul türü uygulanabilirliği",
      curriculumPackage.manifest.discipline.code,
      curriculumPackage.manifest.datasetVersion,
    );
  }
  const supportedGrades = [
    ...new Set(packageUnits.map((unit) => unit.grade)),
  ].sort((left, right) => left - right) as Grade[];
  const defaultGrade = supportedGrades.includes(curriculumPackage.manifest.defaultGrade as Grade)
    ? curriculumPackage.manifest.defaultGrade as Grade
    : supportedGrades[0];
  const restrictedRules = schoolType
    ? applicabilityRules.filter((rule) => !rule.schoolTypes.includes(schoolType))
    : [];
  return {
    subjectCode: curriculumPackage.manifest.discipline.code,
    subjectName: curriculumPackage.manifest.discipline.name,
    datasetVersion: curriculumPackage.manifest.datasetVersion,
    sourceTitle: curriculumPackage.manifest.source.title,
    sourceYear: curriculumPackage.manifest.source.year,
    defaultGrade,
    supportedGrades,
    unitCount: packageUnits.length,
    learningOutcomeCount: packageUnits.flatMap((unit) => unit.outcomes).length,
    schoolType: schoolType ?? null,
    applicabilityNote: restrictedRules.map((rule) => rule.note).filter(Boolean).join(" ") || null,
    units: packageUnits,
  };
}
