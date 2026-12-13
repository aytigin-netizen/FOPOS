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
    // Metin inceleme, genel "inceler" fiilinden önce eşleştirilmelidir.
    test: /metin(?:lerde|de|leri|i)?.*(?:kavram|problem|argüman)|metin.*inceler/iu,
    pattern: {
      evidence: "Metinden seçilen kavram, problem, tez, gerekçe ve sonuç; her seçim için metin kanıtı",
      tool: "Felsefi metin inceleme formu",
      teacherPrompt: "Metindeki temel problemi ve savunulan iddiayı belirle. İddianı destekleyen ifadeyi göster; alıntı ile kendi açıklamanı ayır.",
      successIndicator: "Kavram, problem ve argüman metne dayanarak doğru belirlenir; gerekçe ve sonuç birbirine karıştırılmaz.",
      feedbackAction: "Metin kanıtı bulunmayan çıkarımı yeniden kontrol ettir; eksik kavram veya argüman basamağı için metne dönük ipucu ver.",
    },
  },
  {
    test: /argüman(?:ları|ı|ları) değerlendirir|değerlendirir|çözümler|karşılaştırır|eleştirel yaklaşır|muhakeme eder/iu,
    pattern: {
      evidence: "İddia, gerekçe, kanıt, varsayım ve karşı görüş çözümlemesi",
      tool: "Argüman çözümleme ve karşılaştırma çizelgesi",
      teacherPrompt: "Sonuca hangi gerekçeyle ulaşıldığını göster. Hangi karşı örnek veya itiraz bu görüşü sınayabilir?",
      successIndicator: "Öğrenci değerlendirme ölçütü kullanır; gerekçe, kanıt ve sonuç arasındaki bağı açıklar.",
      feedbackAction: "Eksik gerekçe, kanıt veya karşı görüş için hedefli dönüt ver; yanıtı kanıta dayalı biçimde revize ettir.",
    },
  },
  {
    test: /problemler(?:ini|i)? açıklar|felsefi problemi açıklar|temel problemleri açıklar/iu,
    pattern: {
      evidence: "Problem tanımı, temel soru, olası yanıtlar ve problem sınırını gösteren örnek",
      tool: "Felsefi problem haritası ve soru kontrol listesi",
      teacherPrompt: "Bu problem hangi temel soruyu soruyor? Onu benzer bir sorudan ayıran varsayım veya kavram nedir?",
      successIndicator: "Problem açık bir felsefi soruya dönüştürülür; kapsamı ve ilişkili kavramları doğru belirlenir.",
      feedbackAction: "Sorunun kapsamını daralt; kavram karışıklığı varsa karşılaştırmalı örnekle yeniden kurdur.",
    },
  },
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
    test: /açıklar|ayırt eder|tanımlar|ifade eder/iu,
    pattern: {
      evidence: "Kavram açıklaması, örnek ve karşı örnek gerekçesi",
      tool: "Kavram kontrol kartı",
      teacherPrompt: "Kavramı kendi cümlenle açıkla; bir örnek ve kavramın sınırını gösteren karşı örnek ver.",
      successIndicator: "Açıklama doğru; örnek ve karşı örnek kavramın kapsamıyla tutarlıdır.",
      feedbackAction: "Karıştırılan kavramları karşılaştırmalı örnekle yeniden ele al ve kısa bir yeni örnekle kontrol et.",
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
