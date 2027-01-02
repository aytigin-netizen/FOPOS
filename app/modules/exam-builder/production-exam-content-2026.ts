import { applyExamBepPresentation } from "./exam-bep-presentation.ts";
import { nextParallelOrdinal } from "./exam-variant-math.ts";

// Psikoloji ve Mantık için ortak "üretim içerik" motoru.
//
// Biçim, sosyoloji motorunun (app/modules/exam-builder/sociology-exam-content-2026.ts)
// aynısıdır:
//   • çıktı düzeyinde bağlam metni (context) ve anahtar kavramlar,
//   • bileşen düzeyinde özgün beklenen yanıtlar,
//   • karşı örnek, alternatif açıklama, sınama yolu ve neden–sonuç kanıtı,
//   • beş bilişsel düzey için görev şablonları ve 20 varyant.
//
// Tek fark: içerik sınıfsız (temel) çıktı kodlarıyla yazılır. Psikoloji ve Mantık
// programları sınıfa özgü çıktı kodu içermez; paket aynı içeriği 10/11/12 için sınıf
// damgalı kopyalar olarak taşır. Bir içerik kümesi böylece üç sınıfa da hizmet eder.
//
// İçerik öğretmen incelemesine tabidir: onay kaydı (production-content-approval.ts)
// dolmadan üretime girmez.

export type ProductionComponentAnswer = {
  step: string;
  answer: string;
};

export type ProductionOutcomeContent = {
  // Öğrenciye gösterilen bağlam/durum metni (öğretmen incelemesine sunulmuş özgün örnek).
  context: string;
  // Çıktı düzeyinde beklenen yanıt.
  answer: string;
  // Anahtar kavramlar (BEP kavram desteği ve kavram ilişkisi görevleri bunu kullanır).
  concepts: readonly string[];
  // Her süreç bileşeni için özgün beklenen yanıt (bileşen sırası paketle aynıdır).
  components: readonly ProductionComponentAnswer[];
  // İki dayanak.
  facts: readonly [string, string];
  // Koşulsuz genellemeyi sınırlayan karşı örnek.
  counter: string;
  // Alternatif açıklama.
  alternative: string;
  // Sınama/kanıt toplama yolu.
  check: string;
  // Neden–sonuç ilişkisi.
  causal: string;
  // İlgili kurum veya bağlam (kurum etkisi görevlerinde kullanılır).
  institution: string;
  // Çözüm/öneri.
  solution: string;
  // Program kazanım (TYMM) izi: ünitenin resmî çerçevesinden seçilen kodlar
  // (biri sosyal-duygusal, biri değer, biri okuryazarlık). Sözleşme testi bu
  // kodları resmî ünite verisiyle karşılaştırır.
  tymm: readonly string[];
};

export type ProductionPackageOutcome = {
  code: string;
  description: string;
  processComponents?: readonly { step: string; description: string }[];
};

export type ProductionPackageUnit = {
  code: string;
  name: string;
  durationHours: number;
  outcomes: readonly ProductionPackageOutcome[];
};

export type ProductionSubjectSpec = {
  subjectCode: string;
  disciplineName: string;
  datasetVersion: string;
  units: readonly ProductionPackageUnit[];
  // Temel (sınıfsız) çıktı koduyla yazılmış içerik.
  content: Readonly<Record<string, ProductionOutcomeContent>>;
  // Sınıf damgasını ayıran işlevler (PSK.10.1.1 -> PSK.1.1, PSK.10.1 -> PSK.1).
  baseOutcomeCode: (code: string) => string;
  baseUnitCode: (code: string) => string;
};

export type ProductionExamInput = {
  unitCode: string;
  outcomeCode: string;
  ordinal: number;
  kind: string;
  level: string;
  points: number;
  datasetVersion: string;
  mode: string;
  profile: string;
};

export type ProductionExamOutput = {
  passage: string;
  text: string;
  answer: string;
  criterion: string;
  contentOrdinal: number;
  componentStep: string;
  componentDescription: string;
  fontSize: number;
};

const levelTasks: Readonly<Record<string, string>> = Object.freeze({
  understand: "İlgili kavramları açıklayınız.",
  apply: "Kavramları bu örneğe uygulayınız.",
  analyze: "İlişkileri ve dayanaklarını çözümleyiniz.",
  evaluate: "Kanıtın yeterliğini ve alternatif açıklamayı değerlendiriniz.",
  create:
    "Bu konuda kanıtla sınanabilecek bir araştırma sorusu ve veri toplama planı oluşturunuz.",
});

const variations: readonly string[] = Object.freeze([
  "Örnekten iki dayanak seçiniz.",
  "Olası bir karşı örnekle açıklamanızın sınırını belirtiniz.",
  "Bir alternatif açıklama ve onu sınayacak kanıt belirtiniz.",
  "Bir neden ile bir sonucu ayırarak açıklayınız.",
  "Örneğin başka bir bağlama taşınmasını tartışınız.",
  "Bir iddia ile gözlem bilgisini ayırınız.",
  "Eksik bilgiyi ve onu toplama yolunu belirtiniz.",
  "Sonucun hangi koşullarda değişebileceğini tartışınız.",
  "İki kavram arasındaki ilişkiyi bir örnekle açıklayınız.",
  "Bir varsayımı açıkça belirtip verilerle karşılaştırınız.",
  "Farklı bir grubun ya da durumun bakış açısını gerekçelendiriniz.",
  "Örnekteki değişim ile sürekliliği ayırt ediniz.",
  "Bireysel açıklama ile yapısal açıklamayı karşılaştırınız.",
  "Bir kurumun etkisini somut kanıtla tartışınız.",
  "İddianızı destekleyen ve sınırlayan birer bilgi seçiniz.",
  "Kısa vadeli ve uzun vadeli etkileri ayırt ediniz.",
  "Kullanılabilecek iki bilgi kaynağını güvenilirlik açısından karşılaştırınız.",
  "Bir genellemenin geçerli olabileceği koşulları belirtiniz.",
  "Bir çözüm önerisini olası etkileriyle değerlendiriniz.",
  "Örneğe ilişkin bir soru oluşturup onu yanıtlama yolunu açıklayınız.",
]);

function expectedVariation(
  index: number,
  evidence: ProductionOutcomeContent,
  baseAnswer: string,
): string {
  const [first, second] = evidence.facts;
  const [conceptA, conceptB] = evidence.concepts;
  const responses = [
    `İki dayanak: (1) ${first}; (2) ${second}. Bu bilgiler şu açıklamayı destekler: ${evidence.causal}`,
    `Karşı örnek: ${evidence.counter} Bu nedenle açıklama bütün durumlara koşulsuz genellenemez.`,
    `Alternatif açıklama: ${evidence.alternative} Sınama: ${evidence.check}`,
    `Neden–sonuç ilişkisi: ${evidence.causal} Dayanak: ${first}; ${second}. Bu bağın kesin nedensellik sayılması ek kanıt gerektirir.`,
    `Başka bir bağlam için karşılaştırma: ${evidence.counter} Bu örnek, ${first} bilgisinden çıkarılan sonucun farklı koşullarda sınırlandırılması gerektiğini gösterir.`,
    `Gözlem bilgisi: ${first}. Açıklayıcı iddia: ${evidence.causal} İddia, gözlemin aktarılmasından farklıdır; doğrulanması için ${evidence.check}`,
    `Eksik bilgi: ${evidence.alternative} açıklamasını diğer açıklamadan ayıracak veriler örnekte verilmemiştir. Toplama yolu: ${evidence.check}`,
    `Sonucu değiştirebilecek koşul: ${evidence.counter} Bu koşulda ilk genelleme daraltılır; ${evidence.alternative} açıklaması ayrıca incelenir.`,
    `Kavram ilişkisi (${conceptA} – ${conceptB}): ${baseAnswer} Somut örnek: ${first}; ${second}.`,
    `Varsayım: ${evidence.alternative} Veriyle karşılaştırma: ${evidence.check} Varsayım veri desteklemezse değiştirilir; başlangıçta doğrulanmış olgu sayılmaz.`,
    `Farklı bir grubun deneyimi için karşılaştırma: ${evidence.counter} Bu deneyim, ${first} bilgisinin herkes için aynı sonuç doğurmadığını gösteren bir bakış açısıdır.`,
    `Değişim ve süreklilik için ilk değerlendirme: ${baseAnswer} ${first} ile ${second} birlikte ele alınır. Zaman içindeki devamlılığı kesinleştirmek için dönem karşılaştırması gerekir: ${evidence.check}`,
    `Bireysel açıklama kişinin tercihini merkeze alır; yapısal açıklama ${evidence.institution} koşullarını da içerir. Örnekteki yapısal ilişki: ${evidence.causal} Tek kişilik açıklamanın sınırı: ${evidence.counter}`,
    `Kurum etkisi (${evidence.institution}): ${evidence.causal} Somut dayanak: ${first}; ${second}. Kurumun etkisi yalnız kişisel özelliklere indirgenemez.`,
    `Destekleyen bilgi: ${first}. Sınırlayan karşı örnek: ${evidence.counter} Destek belirli bağlamı açıklarken karşı örnek koşulsuz genellemeyi sınırlar.`,
    `İlk gözlenen etki ${first} ile ilgilidir. Daha uzun süreçte sınanacak olası etki: ${evidence.causal} Uzun dönem sonucu örnekten kesinleştirilemez; ${evidence.check}`,
    `İki kaynak: ${first} hakkında birincil kayıt/deneyim bilgisi ve ${second} hakkında bağımsız karşılaştırma verisi. Birincil kaynak doğrudan bağlam sağlar ama temsil sınırı olabilir; bağımsız kaynak denetim sağlar ama farklı yöntem kullanabilir. Tarih, yöntem ve örneklem açıklığı karşılaştırılır. Sınama yolu: ${evidence.check}`,
    `Genelleme, örneklemin ilgili grupları temsil ettiği ve benzer koşulların bulunduğu durumlarla sınırlandırılmalıdır. Sınır örneği: ${evidence.counter} Kapsamı denetleme: ${evidence.check}`,
    `Çözüm önerisi ve etki değerlendirmesi: ${evidence.solution} Kanıt yolu: ${evidence.check}`,
    `Araştırma sorusu: Bu örnekte ${conceptA} ile ${conceptB} arasındaki ilişki hangi koşullarda değişir? Yanıtlama yolu: ${evidence.check} Önerilen açıklama: ${evidence.alternative}`,
  ];
  const response = responses[index];
  if (!response) throw new Error("Soru varyantına ait cevap anahtarı bulunamadı.");
  return response;
}

export type ProductionExamContent = {
  generate(input: ProductionExamInput): ProductionExamOutput;
  parallelOrdinal(
    unitCode: string,
    outcomeCode: string,
    ordinal: number,
    usedOrdinals: Iterable<number>,
  ): number;
  validTrace(
    unitCode: string,
    outcomeCode: string,
    step?: string,
    description?: string,
  ): boolean;
  covers(outcomeCode: string, datasetVersion: string): boolean;
  variantPool: number;
};

export function createProductionExamContent(
  spec: ProductionSubjectSpec,
): ProductionExamContent {
  function findUnit(unitCode: string): ProductionPackageUnit | undefined {
    const exact = spec.units.find((unit) => unit.code === unitCode);
    if (exact) return exact;
    const base = spec.baseUnitCode(unitCode);
    return spec.units.find((unit) => spec.baseUnitCode(unit.code) === base);
  }

  function findOutcome(
    unit: ProductionPackageUnit,
    outcomeCode: string,
  ): ProductionPackageOutcome | undefined {
    const exact = unit.outcomes.find((outcome) => outcome.code === outcomeCode);
    if (exact) return exact;
    const base = spec.baseOutcomeCode(outcomeCode);
    return unit.outcomes.find(
      (outcome) => spec.baseOutcomeCode(outcome.code) === base,
    );
  }

  function generate(input: ProductionExamInput): ProductionExamOutput {
    if (input.datasetVersion !== spec.datasetVersion) {
      throw new Error(
        `${spec.disciplineName} sınavı için doğrulanmış ${spec.datasetVersion} gerekir.`,
      );
    }
    if (
      !["text", "short", "open", "scenario"].includes(input.kind) ||
      !["standard", "bep"].includes(input.mode)
    ) {
      throw new Error("Geçersiz soru türü veya sınav modu.");
    }
    const unit = findUnit(input.unitCode);
    const outcome = unit ? findOutcome(unit, input.outcomeCode) : undefined;
    const components = outcome?.processComponents;
    const baseCode = spec.baseOutcomeCode(input.outcomeCode);
    const content = spec.content[baseCode];
    if (
      !components?.length ||
      !content ||
      !Number.isInteger(input.ordinal) ||
      input.ordinal < 0
    ) {
      throw new Error(
        `Geçersiz ${spec.disciplineName} ünite/çıktı/bileşen eşleşmesi.`,
      );
    }
    const componentIndex = input.ordinal % components.length;
    const component = components[componentIndex];
    const expectedComponent = content.components[componentIndex]?.answer;
    if (
      content.components.length !== components.length ||
      !expectedComponent ||
      content.components[componentIndex]?.step !== component.step
    ) {
      throw new Error(
        `${baseCode} için bileşen başına beklenen yanıt eksik veya sırası uyuşmuyor.`,
      );
    }
    const variationIndex = Math.floor(input.ordinal / components.length);
    const variation = variations[variationIndex];
    if (!variation) {
      throw new Error(
        "Bu çıktı için tekrarsız soru kapasitesi aşıldı. Soru kapsamını genişletiniz.",
      );
    }
    const task = levelTasks[input.level];
    if (!task) throw new Error("Geçersiz bilişsel düzey.");
    const expectedTask = expectedVariation(variationIndex, content, content.answer);
    const levelEvidence: Readonly<Record<string, string>> = {
      understand: `Kavram açıklaması: ${content.answer}`,
      apply: `Örnek uygulaması: ${expectedComponent}`,
      analyze: `Çözümleme: ${content.causal} Dayanaklar: ${content.facts.join("; ")}.`,
      evaluate: `Değerlendirme: ${content.facts.join("; ")} açıklamayı destekler. Sınır: ${content.counter} Alternatif: ${content.alternative}`,
      create: `Araştırma örneği: ${content.concepts[0]} ile ${content.concepts[1]} ilişkisi hangi koşullarda değişir? Veri planı: ${content.check} Farklı durumlar karşılaştırılır; kişilerden veri toplanıyorsa gönüllülük, anonimlik ve mahremiyet korunur.`,
    };
    const scenarioTasks: Readonly<Record<string, string>> = {
      understand: `Örnekte ${content.institution} ile ilgili durumu açıklayınız ve metinden bir kanıt seçiniz. Öneri: “${content.solution}” Hangi ihtiyaca yanıt verdiğini belirtiniz.`,
      apply: `Örnekte ${content.institution} ile ilgili duruma uygun kavramı uygulayınız; somut kanıt kullanarak uygulanabilecek bir öneri belirtiniz.`,
      analyze: `Örnekte ${content.institution} ile ilgili durumu neden ve sonuçlarıyla çözümleyiniz; somut kanıt kullanarak bir önerinin hangi ilişkiyi etkileyebileceğini açıklayınız.`,
      evaluate: `Örneğe ilişkin şu öneriyi inceleyiniz: “${content.solution}” Somut kanıt kullanarak önerinin güçlü yönünü, sınırını ve etkisini değerlendirmek için gereken bilgiyi belirtiniz.`,
      create: `Örnekte ${content.institution} ile ilgili duruma somut kanıt kullanarak bir öneri geliştiriniz; olası etkisini ve bu etkiyi sınayacak veri toplama yolunu tasarlayınız.`,
    };
    const scenarioTask = input.kind === "scenario" ? `Vaka görevi: ${scenarioTasks[input.level]}` : "";
    const scenarioAnswer =
      input.kind === "scenario"
        ? `\nVaka değerlendirmesi: ${expectedComponent} Dayanaklar: ${content.facts.join("; ")}. İlişki: ${content.causal}\nÖneri ve olası etkileri: ${content.solution} Değerlendirmenin sınırı: ${content.counter} Etkiyi sınama yolu: ${content.check}`
        : "";
    const focus = `İnceleme odağı: ${component.description}`;
    // Kaynak bağlam soru türünden bağımsızdır; soru kökü yalnızca görevi taşır.
    // Aksi hâlde short/open/scenario türlerinde aynı bağlam her sorunun içine gömülür.
    const passage = content.context;
    let text = `${focus}\n${task} Yanıtınızı örnekteki bilgilerle gerekçelendiriniz. ${variation}${input.kind === "short" ? " Kısa ve öz yanıt veriniz." : ""}`;
    if (scenarioTask) text += `\n${scenarioTask}`;
    const fontSize = 22;
    const conceptsForBep = content.concepts.join(", ");
    let presentation = { passage, text, fontSize };
    presentation = applyExamBepPresentation(
      input.mode,
      input.profile,
      presentation,
      conceptsForBep,
    );
    const trace = content.tymm;
    const traceNote = trace?.length
      ? ` • Program kazanım izi: ${trace.join(", ")}`
      : "";
    return {
      passage: presentation.passage,
      text: presentation.text,
      answer: `Bileşen ${component.step} için örnek yanıt: ${expectedComponent}\n${levelEvidence[input.level]}\nVaryant görevi için beklenen yanıt: ${expectedTask}${scenarioAnswer}`,
      criterion: `${focus} • Kavram ve örnek kanıtı: %40 • Bileşene ve bilişsel göreve ilişkin gerekçeli açıklama${scenarioTask ? `; ${scenarioTask}` : ""}: %40 • Varyant görevinin (${variation}) gerekçeli tamamlanması: %20${traceNote}. Eşdeğer gerekçeli yanıtlar kabul edilir; sunum biçimi ayrıca puan kaybettirmez.`,
      contentOrdinal: input.ordinal,
      componentStep: component.step,
      componentDescription: component.description,
      fontSize: presentation.fontSize,
    };
  }

  function parallelOrdinal(
    unitCode: string,
    outcomeCode: string,
    ordinal: number,
    usedOrdinals: Iterable<number>,
  ): number {
    const unit = findUnit(unitCode);
    const outcome = unit ? findOutcome(unit, outcomeCode) : undefined;
    return nextParallelOrdinal(outcome?.processComponents?.length ?? 0, ordinal, usedOrdinals);
  }

  function validTrace(
    unitCode: string,
    outcomeCode: string,
    step?: string,
    description?: string,
  ): boolean {
    const unit = findUnit(unitCode);
    const outcome = unit ? findOutcome(unit, outcomeCode) : undefined;
    return (
      outcome?.processComponents?.some(
        (component) =>
          component.step === step && component.description === description,
      ) ?? false
    );
  }

  function covers(outcomeCode: string, datasetVersion: string): boolean {
    if (datasetVersion !== spec.datasetVersion) return false;
    const base = spec.baseOutcomeCode(outcomeCode);
    if (!spec.content[base]) return false;
    return spec.units.some((unit) =>
      unit.outcomes.some((outcome) => spec.baseOutcomeCode(outcome.code) === base),
    );
  }

  return {
    generate,
    parallelOrdinal,
    validTrace,
    covers,
    variantPool: variations.length,
  };
}
