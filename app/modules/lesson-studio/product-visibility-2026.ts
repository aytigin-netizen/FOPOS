import { getWeeklyContent } from "./weekly-content-2026.ts";
import { LessonStudioContentUnavailableError } from "./weekly-content-2026.ts";
import { getSociologyWeeklyContent } from "./sociology-weekly-content-2026.ts";
import { getPsychologyWeeklyContent } from "./psychology-weekly-content-2026.ts";
import { getLogicWeeklyContent } from "./logic-weekly-content-2026.ts";

export type RubricLevel = Readonly<{ score: 4 | 3 | 2 | 1; description: string }>;
export type RubricCriterion = Readonly<{
  label: string;
  weight: number;
  levels: readonly RubricLevel[];
}>;

export type WeeklyProductVisibility = Readonly<{
  textStudy: Readonly<{ context: string; usageType: string; sourceRule: string }>;
  performanceProduct: Readonly<{ purpose: string; delivery: string; evidence: string }>;
  sourceRecord: Readonly<{ required: boolean; fields: readonly string[]; verification: string }>;
  rubric: Readonly<{ title: string; totalPoints: 100; criteria: readonly RubricCriterion[] }>;
}>;

const levels = (label: string): readonly RubricLevel[] => Object.freeze([
  Object.freeze({ score: 4, description: `${label} eksiksiz, doğru ve kanıtla temellendirilmiştir.` }),
  Object.freeze({ score: 3, description: `${label} büyük ölçüde doğru; küçük bir geliştirme gerektirir.` }),
  Object.freeze({ score: 2, description: `${label} kısmen görünür; önemli bağlantılar eksiktir.` }),
  Object.freeze({ score: 1, description: `${label} henüz gözlenebilir ve doğrulanabilir değildir.` }),
]);

const criteria = (items: readonly [string, number][]): readonly RubricCriterion[] =>
  Object.freeze(items.map(([label, weight]) => Object.freeze({ label, weight, levels: levels(label) })));

const defaultCriteria = criteria([
  ["Kavram doğruluğu", 20], ["Felsefi problem bağlantısı", 20], ["Tez ve gerekçelendirme", 20],
  ["Kanıt ve kaynak kullanımı", 15], ["Karşı görüşe adil yanıt", 15], ["Dil, düzen ve revizyon", 10],
]);

const scienceCriteria = criteria([
  ["Bilimsel ve felsefi kavram ayrımları", 15], ["Problemin açık kurulması", 15],
  ["Tez, gerekçe ve çıkarım tutarlılığı", 20], ["Metin kanıtı ve kaynak doğruluğu", 20],
  ["İtiraz veya karşı örnek geliştirme", 15], ["Atıf, dil ve revizyon bütünlüğü", 15],
]);

const lawCriteria = criteria([
  ["Hukuk ve felsefe kavram doğruluğu", 15], ["Yasallık, meşruiyet ve adalet ayrımı", 15],
  ["Tez ve en az iki gerekçenin gücü", 20], ["İki güvenilir kaynağın kanıt olarak kullanımı", 20],
  ["Adil karşı görüş ve yanıt", 15], ["Mahremiyet, dil ve revizyon bütünlüğü", 15],
]);

const sociologyCriteria = criteria([
  ["Sosyolojik kavram doğruluğu", 20], ["Toplumsal problem bağlantısı", 20],
  ["Tez, gerekçe ve çıkarım tutarlılığı", 20], ["Veri, vaka ve kaynak kullanımı", 15],
  ["Karşı görüşe adil yanıt", 15], ["Dil, düzen ve revizyon", 10],
]);

const psychologyCriteria = criteria([
  ["Psikolojik kavram doğruluğu", 20], ["Gözlem ile yorum ayrımı", 20], ["Kanıt temelli açıklama", 20],
  ["Etik, gizlilik ve etiketleme sınırına uygunluk", 15], ["Karşı görüşe adil yanıt", 15], ["Dil, düzen ve revizyon", 10],
]);

const logicCriteria = criteria([
  ["Mantıksal kavram doğruluğu", 20], ["Önerme, terim ve çıkarım ayrımı", 20], ["Geçerlilik ile doğruluk ayrımının gözetimi", 20],
  ["Karşı örnek ve sahte kanıt denetimi", 15], ["Adil karşı görüş ve yanıt", 15], ["Dil, düzen ve revizyon", 10],
]);

export function buildWeeklyProductVisibility(outcomeCode: string, week: number, subjectCode: string = "philosophy"): WeeklyProductVisibility {
  if (subjectCode === "psychology" || subjectCode === "logic") {
    const content = subjectCode === "psychology"
      ? getPsychologyWeeklyContent(outcomeCode, week)
      : getLogicWeeklyContent(outcomeCode, week);
    if (!content) {
      throw new Error(`${outcomeCode} ${week}. hafta için üretim içeriği görünürlüğü bulunamadı.`);
    }
    const productionRequiresSource = /kaynak|metin|alıntı|parafraz|eser|rapor|görüşme|ölçüm|deney|inceleme/iu.test(
      `${content.application} ${content.evidence}`,
    );
    const productionLabel = subjectCode === "psychology" ? "psikolojik" : "mantıksal";
    return Object.freeze({
      textStudy: Object.freeze({
        context: content.title,
        usageType: productionRequiresSource
          ? `Kaynak ve gözlem temelli ${productionLabel} inceleme`
          : `Haftalık ${productionLabel} problem ve kavram incelemesi`,
        sourceRule:
          "Alıntı, parafraz, sadeleştirme ve öğretmen uyarlaması açıkça ayrılır; anlam ve bağlam korunur; kişisel veri toplanmaz.",
      }),
      performanceProduct: Object.freeze({
        purpose: content.inquiry,
        delivery: content.application,
        evidence: content.evidence,
      }),
      sourceRecord: Object.freeze({
        required: productionRequiresSource,
        fields: Object.freeze(["Yazar/düşünür/kaynak", "Eser, belge, gözlem veya araştırma", "Yayın/erişim bilgisi", "Kullanım türü", "Doğrulama tarihi"]),
        verification: productionRequiresSource
          ? "Kaynak, veri ve bağlam öğretmen tarafından üretim öncesinde doğrulanır."
          : "Kaynak kullanılırsa aynı kayıt alanları zorunludur.",
      }),
      rubric: Object.freeze({
        title: `${content.title} analitik rubriği`,
        totalPoints: 100,
        criteria: subjectCode === "psychology" ? psychologyCriteria : logicCriteria,
      }),
    });
  }
  if (subjectCode === "sociology") {
    const sociologyContent = getSociologyWeeklyContent(outcomeCode, week);
    if (!sociologyContent) throw new Error(`${outcomeCode} ${week}. hafta için sosyolojik ürün görünürlüğü bulunamadı.`);
    const sociologyRequiresSource = /kaynak|metin|alıntı|eser|rapor|araştırma|dernek|röportaj/iu.test(`${sociologyContent.application} ${sociologyContent.evidence}`);
    return Object.freeze({
      textStudy: Object.freeze({
        context: sociologyContent.title,
        usageType: sociologyRequiresSource ? "Kaynak ve saha verisi temelli sosyolojik inceleme" : "Haftalık sosyolojik problem ve kavram incelemesi",
        sourceRule: "Alıntı, parafraz, sadeleştirme ve öğretmen uyarlaması açıkça ayrılır; anlam ve bağlam korunur; kişisel veri toplanmaz.",
      }),
      performanceProduct: Object.freeze({
        purpose: sociologyContent.inquiry,
        delivery: sociologyContent.application,
        evidence: sociologyContent.evidence,
      }),
      sourceRecord: Object.freeze({
        required: sociologyRequiresSource,
        fields: Object.freeze(["Yazar/düşünür/kaynak", "Eser, belge veya araştırma", "Yayın/erişim bilgisi", "Kullanım türü", "Doğrulama tarihi"]),
        verification: sociologyRequiresSource ? "Kaynak, veri ve bağlam öğretmen tarafından üretim öncesinde doğrulanır." : "Kaynak kullanılırsa aynı kayıt alanları zorunludur.",
      }),
      rubric: Object.freeze({
        title: `${sociologyContent.title} analitik rubriği`,
        totalPoints: 100,
        criteria: sociologyCriteria,
      }),
    });
  }
  if (subjectCode !== "philosophy") {
    throw new LessonStudioContentUnavailableError(subjectCode);
  }
  const content = getWeeklyContent(outcomeCode, week);
  if (!content) throw new Error(`${outcomeCode} ${week}. hafta için yapılandırılmış ürün görünürlüğü bulunamadı.`);
  const isSciencePerformance = outcomeCode === "FEL.10.9.1" && week === 3;
  const isLawPerformance = outcomeCode === "FEL.11.6.2" && week === 5;
  const requiresSource = /kaynak|metin|alıntı|parafraz|filozof|eser/iu.test(`${content.application} ${content.evidence}`);
  return Object.freeze({
    textStudy: Object.freeze({
      context: content.title,
      usageType: requiresSource ? "Kaynaklı metin inceleme ve gerekçeli kullanım" : "Haftalık felsefi problem ve kavram incelemesi",
      sourceRule: "Alıntı, parafraz, sadeleştirme ve öğretmen uyarlaması açıkça ayrılır; anlam ve bağlam korunur.",
    }),
    performanceProduct: Object.freeze({
      purpose: content.inquiry,
      delivery: content.application,
      evidence: content.evidence,
    }),
    sourceRecord: Object.freeze({
      required: requiresSource,
      fields: Object.freeze(["Yazar/düşünür", "Eser veya belge", "Yayın/erişim bilgisi", "Kullanım türü", "Doğrulama tarihi"]),
      verification: requiresSource ? "Kaynak ve bağlam öğretmen tarafından üretim öncesinde doğrulanır." : "Kaynak kullanılırsa aynı kayıt alanları zorunludur.",
    }),
    rubric: Object.freeze({
      title: isSciencePerformance ? "Bilim felsefesi kaynaklı metin analitik rubriği" : isLawPerformance ? "Hukuk felsefesi kaynaklı performans analitik rubriği" : `${content.title} analitik rubriği`,
      totalPoints: 100,
      criteria: isSciencePerformance ? scienceCriteria : isLawPerformance ? lawCriteria : defaultCriteria,
    }),
  });
}
