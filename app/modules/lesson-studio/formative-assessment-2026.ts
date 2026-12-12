export type ProcessComponent = Readonly<{ step: string; description: string }>;

export type FormativeAssessmentStep = Readonly<{
  processStep: string;
  processDescription: string;
  evidence: string;
  tool: string;
  teacherPrompt: string;
  successIndicator: string;
  feedbackAction: string;
}>;

type AssessmentPattern = Omit<FormativeAssessmentStep, "processStep" | "processDescription">;

const patterns: readonly { test: RegExp; pattern: AssessmentPattern }[] = [
  {
    test: /merak eder|şüphe duyar|soru sorar|soru üretir/iu,
    pattern: {
      evidence: "Öğrencinin oluşturduğu soru ve ilk gerekçesi",
      tool: "Merak sorusu kartı",
      teacherPrompt: "Bu soruyu felsefi yapan özelliği ve dayandığı varsayımı belirt.",
      successIndicator: "Soru açık, tartışılabilir ve kavramsal bir problem içerir.",
      feedbackAction: "Soruyu kapsamı daraltacak ve varsayımı görünür kılacak biçimde yeniden kurdur.",
    },
  },
  {
    test: /açıklar|inceler|ayırt eder|ifade eder/iu,
    pattern: {
      evidence: "Kavram ayrımı ve örnek–karşı örnek gerekçesi",
      tool: "Kavram kontrol kartı",
      teacherPrompt: "Kavramı kendi cümlenle açıkla; bir örnek ve sınır örneği ver.",
      successIndicator: "Tanım, örnek ve karşı örnek birbiriyle tutarlıdır.",
      feedbackAction: "Karıştırılan kavramları karşılaştırmalı örnekle yeniden ele al.",
    },
  },
  {
    test: /ilişki kurar|yapılandırır|bütün oluşturur|model oluşturur/iu,
    pattern: {
      evidence: "Kavramlar veya değişkenler arasındaki ilişkiyi gösteren şema",
      tool: "İlişki şeması kontrolü",
      teacherPrompt: "İlişkinin yönünü ve dayanağını açıkla; mümkünse bir sınır durumu göster.",
      successIndicator: "Şema tutarlı ilişkiler kurar ve nedensellik iddiasını gerekçelendirir.",
      feedbackAction: "Eksik veya yönü belirsiz bağlantıları öğrenciye yeniden düzenlet.",
    },
  },
  {
    test: /çözümler|değerlendirir|karşılaştırır|eleştirel yaklaşır|muhakeme eder/iu,
    pattern: {
      evidence: "İddia, gerekçe, kanıt ve karşı görüş çözümlemesi",
      tool: "Argüman / karşılaştırma çizelgesi",
      teacherPrompt: "Sonuca hangi gerekçeyle ulaşıldığını ve hangi karşı örneğin görüşü sınayacağını göster.",
      successIndicator: "Değerlendirme ölçüt kullanır; gerekçe ile sonucu birbirine bağlar.",
      feedbackAction: "Eksik gerekçe, kanıt veya karşı görüş için hedefli dönüt ver ve yanıtı revize ettir.",
    },
  },
  {
    test: /tartışır|sunar|savunur|görüş oluşturur/iu,
    pattern: {
      evidence: "Görüş, gerekçe ve karşı görüşe verilen yanıt",
      tool: "Tartışma gözlem kaydı",
      teacherPrompt: "Görüşünü bir gerekçeyle savun ve karşı görüşü çarpıtmadan yeniden ifade et.",
      successIndicator: "Görüş gerekçelendirilir; karşı görüş adil biçimde ele alınır.",
      feedbackAction: "Dönütü katılım miktarına değil, gerekçe ve karşı görüşün niteliğine odakla.",
    },
  },
  {
    test: /yazar|oluşturur|tasarlar|geliştirir|dönüştürür|yeniden ifade eder/iu,
    pattern: {
      evidence: "Öğrenci taslağı ve revizyon izi",
      tool: "Taslak–akran dönütü–revizyon formu",
      teacherPrompt: "Ürününün öğrenme çıktısındaki eylemi nerede gösterdiğini işaretle.",
      successIndicator: "Ürün, ilgili süreç eylemini görünür kılar ve dönüt sonrası geliştirilir.",
      feedbackAction: "Bir güçlü yön ve bir sonraki somut geliştirme adımını belirt.",
    },
  },
];

export function buildProcessAlignedAssessment(
  components: readonly ProcessComponent[],
): FormativeAssessmentStep[] {
  if (components.length === 0) {
    throw new Error("Biçimlendirici değerlendirme için en az bir resmî süreç bileşeni gerekir.");
  }

  return components.map((component) => {
    const match = patterns.find(({ test }) => test.test(component.description));
    const fallback: AssessmentPattern = {
      evidence: "Süreç bileşenine ilişkin kısa öğrenci açıklaması veya çalışma izi",
      tool: "Öğretmen gözlem ve kısa yanıt kaydı",
      teacherPrompt: "Bu eylemi hangi düşünme adımlarıyla gerçekleştirdiğini açıkla.",
      successIndicator: "Öğrenci, süreç bileşenindeki eylemi gözlenebilir bir kanıtla gösterir.",
      feedbackAction: "Kanıttaki eksik adımı belirle ve aynı eylemi yeniden denetleyecek kısa bir görev ver.",
    };
    return Object.freeze({
      processStep: component.step,
      processDescription: component.description,
      ...(match?.pattern ?? fallback),
    });
  });
}
