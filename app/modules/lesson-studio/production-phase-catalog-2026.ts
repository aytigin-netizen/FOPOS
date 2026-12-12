import {
  validatePhaseCatalog,
  type PhaseCatalog,
  type PhaseDefinition,
} from "./phase-catalog.ts";

// Psikoloji ve Mantık için ortak ders içi akış motoru.
//
// Biçim, sosyoloji akışının (app/modules/lesson-studio/phase-catalog-sociology-2026.ts)
// aynısıdır: her çıktı için yedi alanlık akış tanımı (opening, problems, concepts,
// discussion, application, caseFocus, evidence) dokuz aşamalı bir ders akışına dönüşür.
// Aşama süreleri 80 dakikadır ve validatePhaseCatalog ile doğrulanır.
//
// İçerik sınıfsız (temel) çıktı kodlarıyla yazılır: Psikoloji ve Mantık programları
// sınıfa özgü çıktı kodu içermez, paket aynı içeriği 10/11/12 için sınıf damgalı
// kopyalar olarak taşır.

export type ProductionLessonFlow = {
  opening: string;
  problems: string;
  concepts: string;
  discussion: string;
  application: string;
  caseFocus: string;
  evidence: string;
};

export type ProductionLessonLabels = {
  // Tartışma/muhakeme aşamasının etiketi (örn. "Psikolojik Muhakeme").
  discussion: string;
  // Uygulama aşamasının etiketi (örn. "Vaka İncelemesi ve Uygulama").
  application: string;
  // Sorgulama aşamasının öğretmen yönergesi kalıbı.
  inquiry: string;
  // Biçimlendirici değerlendirme aşamasının öğrenci yönergesi kalıbı.
  evaluation: string;
};

export function makeProductionPhases(
  flow: ProductionLessonFlow,
  labels: ProductionLessonLabels,
): PhaseDefinition[] {
  return [
    {
      label: "Hazırlık",
      duration: 5,
      facilitator: `“${flow.opening}” sorusunu görünür kılar ve ilk düşünceleri toplar.`,
      learner: "Soruyla ilgili ilk görüşünü ve dayandığı bir varsayımı yazar.",
      evidence: "İlk görüş ve varsayım",
    },
    {
      label: "Merak Uyandırma",
      duration: 6,
      facilitator: `${flow.problems} bağlamında birbiriyle gerilim taşıyan iki kısa örnek sunar.`,
      learner:
        "Örneklerdeki gerilimi belirler ve araştırmaya değer bir soru üretir.",
      evidence: "Problem fark etme notu",
    },
    {
      label: "Sorgulama",
      duration: 12,
      facilitator: `${flow.problems} problemlerini açığa çıkaran soru zincirini yönetir.`,
      learner: `${labels.inquiry}`,
      evidence: "Problem çözümleme notu",
    },
    {
      label: "Kavram İnşası",
      duration: 14,
      facilitator: `${flow.concepts} kavramlarını örnek, karşı örnek ve ayrımlar üzerinden yapılandırır.`,
      learner:
        "Kavramları tanımlar, aralarındaki ilişkileri kurar ve kavram ağına dönüştürür.",
      evidence: "Kavram ağı",
    },
    {
      label: labels.discussion,
      duration: 17,
      facilitator: `“${flow.discussion}” tartışmasını iddia, gerekçe, itiraz ve yanıt kurallarıyla yönetir.`,
      learner:
        "Bir görüşü somut kanıtlarla gerekçelendirir, karşı görüşü adil biçimde yeniden kurar ve argümanları değerlendirir.",
      evidence: "İddia–gerekçe–itiraz kaydı",
    },
    {
      label: labels.application,
      duration: 10,
      facilitator: `${flow.caseFocus} odağındaki yapılandırılmış örnek ve “${flow.application}” görevini sunar.`,
      learner:
        "Örnekteki kavram, olgu ve ilişkileri belirleyerek yeni duruma aktarır.",
      evidence: flow.evidence,
    },
    {
      label: "Biçimlendirici Değerlendirme",
      duration: 8,
      facilitator:
        "Kavram, olgu, açıklama ve çözümleme boyutlarını ölçen kısa görev uygular.",
      learner: labels.evaluation,
      evidence: "Gerekçeli yanıt",
    },
    {
      label: "Yansıtma",
      duration: 5,
      facilitator:
        "Başlangıç görüşünü yeniden göstererek düşüncedeki değişimin kanıtını sorar.",
      learner:
        "Görüşündeki değişimi veya sürekliliği öğrenme kanıtına dayanarak açıklar.",
      evidence: "Öz-yansıtma kaydı",
    },
    {
      label: "Kapanış",
      duration: 3,
      facilitator:
        "Ünitenin kavram, olgu ve açıklamalarını bağlayan sınıf sentezini tamamlar.",
      learner:
        "Bir sonuç cümlesi ve araştırmaya değer açık bir soru teslim eder.",
      evidence: "Sonuç ve çıkış sorusu",
    },
  ];
}

export function buildProductionPhaseCatalog(
  flows: Readonly<Record<string, ProductionLessonFlow>>,
  labels: ProductionLessonLabels,
  outcomeCodes: readonly string[],
): PhaseCatalog {
  const source: Record<string, PhaseDefinition[]> = {};
  for (const outcomeCode of outcomeCodes) {
    const flow = flows[outcomeCode];
    if (!flow) {
      throw new Error(
        `${outcomeCode} için ders içi akış tanımı bulunamadı.`,
      );
    }
    source[outcomeCode] = makeProductionPhases(flow, labels);
  }
  validatePhaseCatalog(source);
  for (const phases of Object.values(source)) {
    for (const phase of phases) Object.freeze(phase);
    Object.freeze(phases);
  }
  return Object.freeze(source);
}
