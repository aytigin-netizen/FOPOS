"use client";

import type {Unit} from "../../data/curriculum.ts";
import {createPedagogicalRecord,deriveProduct,type DerivedProduct,type PedagogicalRecord} from "../../core/pedagogical-record.ts";
import {type PhaseDefinition} from "./phase-catalog.ts";
import { phaseCatalogForDataset } from "./phase-catalog-runtime.ts";
import {selectPhaseSequence} from "./phase-selector.ts";
import {getUnitWeekFocus, specializePhasesForWeek} from "./weekly-content-2026.ts";
import {getSociologyUnitWeekFocus, getSociologyWeeklyContent} from "./sociology-weekly-content-2026.ts";
import { getPsychologyUnitWeekFocus, getPsychologyWeeklyContent } from "./psychology-weekly-content-2026.ts";
import { getLogicUnitWeekFocus, getLogicWeeklyContent } from "./logic-weekly-content-2026.ts";
import {getLessonStudioWeekCountByProgramRule} from "./lesson-studio-week-count.ts";
import { buildWeeklyProductVisibility, type WeeklyProductVisibility } from "./product-visibility-2026.ts";
import { buildProcessAlignedAssessment, type FormativeAssessmentStep } from "./formative-assessment-2026.ts";

type OutcomeCode = string;

export type ProfileKey = "balanced" | "quiet" | "support";
export const lessonValidationCheckCount = 5;

export type ResultTab = "official" | "plan" | "decision" | "validation";
export type PlanMeta = { school: string; academicYear: string; date: string; teacher: string; principal: string; specialDays: string };

type Phase = PhaseDefinition & { id: string };

export type PlanResult = {
  pedagogicalRecord:PedagogicalRecord;
  product:DerivedProduct;
  createdAt: string;
  traceId: string;
  unit: Unit;
  week: { number: number; focus: string };
  outcome: { code: OutcomeCode; description: string; processComponents: { step: string; description: string }[] };
  profile: string;
  decision: {
    strategy: string;
    methods: string[];
    rationale: string;
    risks: { title: string; response: string }[];
  };
  phases: Phase[];
  productVisibility: WeeklyProductVisibility;
  formativeAssessment: FormativeAssessmentStep[];
  evidenceProvenance: {
    officialProgramEvidence: string | null;
    foposPedagogicalEvidence: string;
    weeklyPhaseEvidence: { phaseId: string; phaseLabel: string; evidence: string; source: "FOPOS_WEEKLY_PLAN_RECOMMENDATION" }[];
  };
  validation: {
    status: "RULE_CHECKED";
    checks: {code:string;label:string;status:"passed"|"teacher_review";source:string;note:string}[];
  };
};

export const profiles: Record<ProfileKey, { label: string; description: string }> = {
  balanced: {
    label: "Dengeli sınıf",
    description: "Katılım ve hazırbulunuşluk dengeli",
  },
  quiet: {
    label: "Katılım desteği gerekli",
    description: "Sessiz öğrenciler için yapılandırılmış katılım",
  },
  support
: {
    label: "Kavramsal destek gerekli",
    description: "Görsel iskele ve somut örnek ağırlıklı",
  },
};

export function getWeekFocus(unit: Unit, week: number) {
  const sociologyFocus = unit.subjectCode === "sociology"
    ? getSociologyUnitWeekFocus(unit.code, week)
    : null;
  if (sociologyFocus) return sociologyFocus;
  // Psikoloji ve Mantık haftalık içeriği kayıtlıdır ve 4. adımda ders yüzeyi bu
  // branşlara açıldığı için bu yol gerçekten kullanılır.
  if (unit.subjectCode === "psychology") {
    const psychologyFocus = getPsychologyUnitWeekFocus(unit.code, week);
    if (psychologyFocus) return psychologyFocus;
  }
  if (unit.subjectCode === "logic") {
    const logicFocus = getLogicUnitWeekFocus(unit.code, week);
    if (logicFocus) return logicFocus;
  }
  const curriculumFocus = getUnitWeekFocus(unit.code, week);
  if (curriculumFocus) return curriculumFocus;
  throw new Error(
    `${unit.subjectCode} / ${unit.code} / ${week}. hafta için doğrulanmış haftalık içerik odağı bulunamadı. Program-geneli içerik kaydı tamamlanmadan genel anahtar kelimelerden plan üretilemez.`,
  );
}

function makePhases(unit: Unit, week: number): Omit<Phase, "id">[] {
  const weekFocus = getWeekFocus(unit, week);
  const concepts = unit.keywords.slice(0, 5).join(", ");
  const discussionLabel =
    unit.subjectCode === "sociology" ? "Sosyolojik Tartışma" : "Felsefi Tartışma";
  const preparation = week === 1
    ? {
        facilitator: `Ünitenin ilk haftasında “${weekFocus}” odağına ilişkin ön bilgileri ve ilk çağrışımları görünür kılar.`,
        learner: "Konuya ilişkin ön bilgisini, ilk çağrışımını ve merak ettiği bir soruyu yazar.",
      }
    : {
        facilitator: `${week}. haftanın “${weekFocus}” odağını önceki haftanın öğrenme kanıtlarıyla ilişkilendirir.`,
        learner: "Önceki haftanın öğrenme kanıtından bir bağlantı ve bu haftaya ilişkin ilk görüşünü yazar.",
      };
  return [
    { label: "Hazırlık", duration: 5, ...preparation, evidence: "Haftalık başlangıç kaydı" },
    { label: "Merak Uyandırma", duration: 5, facilitator: "Birbiriyle gerilim taşıyan iki kısa örnek veya görüş sunar.", learner: "Örneklerdeki düşünsel gerilimi belirler ve bir soru üretir.", evidence: "Merak sorusu" },
    { label: "Sorgulama", duration: 12, facilitator: `${unit.
inquiry} Soruyu ${weekFocus.toLocaleLowerCase("tr-TR")} odağında sınırlar.`, learner: "Sorunun bu haftaya ait varsayımlarını ve olası yanıtlarını ikili grupta çözümler.", evidence: "Haftalık soru çözümleme notu" },
    { label: "Kavram İnşası", duration: 14, facilitator: `${concepts} kavramlarını örnek ve karşı örneklerle yapılandırır.`, learner: "Kavramlar arasındaki ayrım ve ilişkileri görsel bir ağda gösterir.", evidence: "Kavram ilişkileri ağı" },
    { label: discussionLabel, duration: 18, facilitator: `“${unit.discussion}” sorusu için gerekçe ve itiraz kurallarını yönetir.`, learner: "Bir konum savunur, karşı görüşü adil biçimde yeniden kurar ve yanıtlar.", evidence: "İddia–gerekçe–itiraz kaydı" },
    { label: "Uygulama", duration: 10, facilitator: "Kavramların yeni bir duruma aktarılmasını isteyen görevi açıklar.", learner: unit.application, evidence: unit.evidence },
    { label: "Biçimlendirici Değerlendirme", duration: 8, facilitator: "Kavram, problem ve gerekçe boyutlarını ölçen üç kısa soru uygular.", learner: "Yanıtını bir kavram ve bir gerekçeyle destekler; akran dönütüyle düzeltir.", evidence: "Kısa muhakeme yanıtı" },
    { label: "Yansıtma", duration: 5, facilitator: "Başlangıç görüşünü yeniden gösterir ve değişimi sorgular.", learner: "Görüşündeki değişimi veya sürekliliği öğrenme kanıtıyla açıklar.", evidence: "Öz-yansıtma kaydı" },
    { label: "Kapanış", duration: 3, facilitator: "Ünitenin açık kalan temel problemini vurgular.", learner: "Bir sonuç cümlesi ve araştırmaya değer bir soru teslim eder.", evidence: "Çıkış bileti" },
  ];
}

function specializeProgramWeeklyPhases(
  subjectCode: string,
  outcomeCode: string,
  week: number,
  phases: readonly PhaseDefinition[],
): PhaseDefinition[] {
  const weeklyContent =
    subjectCode === "sociology"
      ? getSociologyWeeklyContent(outcomeCode, week)
      : subjectCode === "psychology"
        ? getPsychologyWeeklyContent(outcomeCode, week)
        : subjectCode === "logic"
          ? getLogicWeeklyContent(outcomeCode, week)
          : null;

  if (!weeklyContent) {
    throw new Error(
      `${subjectCode} / ${outcomeCode} / ${week}. hafta için çıktı ile eşleşen doğrulanmış haftalık içerik kaydı bulunamadı.`,
    );
  }

  if (phases.length !== 9) {
    throw new Error(`${outcomeCode} için dokuz aşamalı ders akışı bekleniyordu.`);
  }

  const updated = structuredClone(phases) as PhaseDefinition[];
  updated[0] = {
    ...updated[0],
    facilitator: `“${weeklyContent.title}” odağını önceki öğrenme kanıtları ve ön bilgilerle ilişkilendirir.`,
    learner: "Ön bilgisini, ilk varsayımını ve haftanın odağına ilişkin merak sorusunu kaydeder.",
    evidence: `${weeklyContent.title} başlangıç ve ön bilgi kaydı`,
  };
  updated[1] = {
    ...updated[1],
    facilitator: `“${weeklyContent.inquiry}” sorusunu gündelik veya alanla ilgili iki karşıt örnekle görünür kılar.`,
    learner: "Örneklerdeki ortak problemi belirler ve araştırılabilir bir soru oluşturur.",
    evidence: `${weeklyContent.title} problem fark etme notu`,
  };
  updated[2] = {
    ...updated[2],
    facilitator: `${weeklyContent.inquiry} Soruyu haftanın kavramları ve bağlamıyla sınırlar.`,
    learner: "Sorunun varsayımlarını, olası yanıtlarını ve dayanaklarını çözümler.",
    evidence: `${weeklyContent.title} sorgulama zinciri`,
  };
  updated[3] = {
    ...updated[3],
    facilitator: `${weeklyContent.concepts} kavramlarını tanım, örnek, karşı örnek ve ilişkileriyle yapılandırır.`,
    learner: "Kavramlar arasındaki ayrım ve ilişkileri şema veya karşılaştırma tablosuyla gösterir.",
    evidence: `${weeklyContent.title} kavram ve ilişki şeması`,
  };
  updated[4] = {
    ...updated[4],
    facilitator: `“${weeklyContent.discussion}” sorusu etrafında gerekçe, itiraz ve karşılaştırmayı yönetir.`,
    learner: "Görüşünü gerekçelendirir; karşı görüşü adil biçimde yeniden kurup değerlendirir.",
    evidence: `${weeklyContent.title} görüş ve gerekçe kaydı`,
  };
  updated[5] = {
    ...updated[5],
    facilitator: "Haftanın uygulamasını açık görev, kaynak ve ürün ölçütleriyle sunar.",
    learner: weeklyContent.application,
    evidence: weeklyContent.evidence,
  };
  updated[6] = {
    ...updated[6],
    facilitator: "Öğrenme çıktısının süreç bileşenlerine bağlı kısa kanıtları toplar ve anlık dönüt verir.",
    learner: "Haftanın kavram, problem veya uygulama görevine ilişkin yanıtını kanıtla destekleyerek geliştirir.",
    evidence: `${weeklyContent.title} biçimlendirici değerlendirme kanıtı`,
  };
  updated[7] = {
    ...updated[7],
    facilitator: "Başlangıç düşüncesiyle son yanıtı karşılaştırır; kanıta dayalı öz değerlendirme yaptırır.",
    learner: "Öğrenme sürecindeki değişimi, bir kanıt ve bir sonraki öğrenme ihtiyacıyla açıklar.",
    evidence: `${weeklyContent.title} öz değerlendirme ve sonraki adım`,
  };
  updated[8] = {
    ...updated[8],
    facilitator: "Haftanın temel kavram, problem ve kanıt ilişkisini kısa bir sentezle tamamlar.",
    learner: "Bir sonuç cümlesi ve ileride araştırılabilecek yeni bir soru teslim eder.",
    evidence: `${weeklyContent.title} sonuç ve çıkış sorusu`,
  };
  return updated;
}

export function makeResult(unit: Unit, outcome: OutcomeCode, profile: ProfileKey, week: number, datasetVersion: string): PlanResult {
  const lessonStudioWeekCount = getLessonStudioWeekCountByProgramRule(unit.hours, unit.subjectCode);
  if (!Number.isInteger(week) || week < 1 || week > lessonStudioWeekCount) {
    throw new Error(`${week}. hafta ${unit.code} ünitesinin 1-${lessonStudioWeekCount} haftalık ders tasarımı kapsamı dışında.`);
  }
  const selectedOutcome=unit.outcomes.find(item=>item.code===outcome);
  if(!selectedOutcome)throw new Error(`${outcome} kodlu öğrenme çıktısı ${unit.code} ünitesinde bulunamadı.`);
  const profileInfo = profiles[profile];
  const phaseCatalog = phaseCatalogForDataset(unit.subjectCode, datasetVersion);
  const basePhases = selectPhaseSequence(phaseCatalog, outcome, () => makePhases(unit, week));
  const selectedPhases = unit.subjectCode === "philosophy"
    ? specializePhasesForWeek(outcome, week, basePhases)
    : specializeProgramWeeklyPhases(unit.subjectCode, outcome, week, basePhases);
  const pedagogicalRecord=createPedagogicalRecord({unit,outcomeCode:outcome,week,profile:profileInfo.label,datasetVersion});
  const product=deriveProduct(pedagogicalRecord,"lesson_design");
  const profileAdaptation =
    profile === "quiet"
      ? "Düşün–eşleş–paylaş ve yazılı hazırlık süreleri, katılım baskısını azaltırken her öğrencinin düşüncesini görünür kılmak için seçildi."
      : profile === "support"
        ? "Kavram ağı, örnek–karşı örnek ve yapılandırılmış argüman kartları soyut kavramları aşamalı biçimde somutlaştırmak için seçildi."
        : "Bireysel düşünme, ikili çalışma ve büyük grup tartışması dengeli bir katılım döngüsü kurmak için birlikte kullanıldı.";

  return {
    pedagogicalRecord,product,
    createdAt: new Intl.DateTimeFormat("tr-TR", {
      dateStyle: "long",
      timeStyle: "short",
    }).format(new Date()),
    traceId: product.productId,
    unit,
    week: { number: week, focus: getWeekFocus(unit, week) },
    outcome: { code: outcome, description: selectedOutcome.description, processComponents: selectedOutcome.processComponents },
    profile: profileInfo.label,
    decision: {
      strategy: unit.strategy,
      methods: unit.methods,
      rationale: `“${unit.name}” ünitesinin öğrenme çıktısı, öğrencinin hazır bilgiyi tekrar etmesini değil; temel kavramları ayırt etmesini, problemleri çözümlemesini ve görüşleri gerekçeleriyle muhakeme etmesini gerektirir. ${profileAdaptation}`,
      risks: [
        {
          title: "Kavramların tanım ezberine dönüşmesi",
          response: `“${unit.keywords.slice(0, 3).join(", ")}” kavramları örnek, karşı örnek ve yeni duruma transferle işlenir.`,
        },
        {
          title: "Tartışmada birkaç öğrencinin baskın olması",
          response: "Konuşma öncesi yazılı hazırlık ve rol dağılımı zorunlu tutulur.",
        },
      ],
    },
    phases: selectedPhases.map((phase, index) => ({
      ...phase,
      id: `P${String(index + 1).padStart(2, "0")}`,
    })),
    productVisibility: buildWeeklyProductVisibility(outcome, week, unit.subjectCode),
    formativeAssessment: buildProcessAlignedAssessment(selectedOutcome.processComponents),
    evidenceProvenance: {
      officialProgramEvidence: unit.canonicalLearningEvidence,
      foposPedagogicalEvidence: unit.pedagogicalEvidence,
      weeklyPhaseEvidence: selectedPhases.map((phase, index) => ({
        phaseId: `P${String(index + 1).padStart(2, "0")}`,
        phaseLabel: phase.label,
        evidence: phase.evidence,
        source: "FOPOS_WEEKLY_PLAN_RECOMMENDATION" as const,
      })),
    },
    validation: {
      status: "RULE_CHECKED",
      checks: [
        {code:"CUR-OK",label:"Kanonik müfredat eşleşmesi",status:"passed",source:datasetVersion,note:`${unit.code}, ${outcome} ve ${week}/${lessonStudioWeekCount}. hafta kanonik veri setinde bulundu.`},
        {code:"TIME-OK",label:"Süre bütünlüğü",status:"passed",source:"Aşama süreleri toplamı",note:`Ders akışı ${selectedPhases.reduce((sum,phase)=>sum+phase.duration,0)} dakika olarak hesaplandı.`},
        {code:"TRACE-OK",label:"Ürün izlenebilirliği",status:"passed",source:pedagogicalRecord.recordId,note:`Ürün revizyon ${pedagogicalRecord.revision} kaydına bağlı.`},
        {code:"SUBJECT-REVIEW",label:"Alan içeriği doğruluğu",status:"teacher_review",source:"Öğretmen incelemesi",note:"Kavram, görüş, veri ve olası kaynak atıfları öğretmen incelemesi gerektirir."},
        {code:"PED-REVIEW",label:"Pedagojik ve sınıf uygunluğu",status:"teacher_review",source:"Öğretmen incelemesi",note:"Yöntem, kanıt ve farklılaştırma gerçek sınıf bağlamında öğretmen değerlendirmesi gerektirir."},
      ],
    },
  };
}
