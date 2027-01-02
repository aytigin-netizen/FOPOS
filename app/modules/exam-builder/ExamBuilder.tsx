"use client";

import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ChevronDown,
  Download,
  FileCheck2,
  FileQuestion,
  LoaderCircle,
  Plus,
  ShieldAlert,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { downloadBlob } from "../../core/file-download";
import { operationErrorMessage } from "../../core/operation-error";
import { createExamDecision, examRecordId, type ExamDecisionScope } from "../../core/exam-decision";
import { approveRecord, submitForReview, type PedagogicalRecord } from "../../core/pedagogical-record";
import { generateApprovedDocument, toApprovedGenerationDecision } from "../../core/opus-generation-bridge";
import { createId } from "../../core/id.js";
import { examNames, type ExamName } from "../../core/exam-types";
import { examScenarioComputedTotal, examScenarioIsConsistent, getExamScenarios, type ExamScenarioExam, type ExamScenarioSubject } from "./exam-scenarios-2026";
import {
  createExamBlueprintTransfer,
  type ExamBlueprintTransfer,
} from "../../core/exam-blueprint-transfer";
import { activeExamContentEngine, resolveExamContentEngine } from "./exam-content-engine";
import { earlyUnitCriterion } from "./philosophy-early-units-2026.ts";
import { isPlaceholderExamAnswer } from "./exam-answer-validation.ts";
import { planSharedPassages, groupQuestionsByPassage } from "./exam-passage-groups";
import { assertNoExamQuestionRepetitions } from "./exam-question-diversity";
import { buildExamPackageArtifact } from "./export-exam-package";
import { allocateWithinComponentBands, normalizeExamQuestionCount } from "./exam-variant-math.ts";
import { planExamReservation } from "../../core/exam-variant-reservation.ts";



type Grade = 10 | 11 | 12;
type Unit = {
  code: string;
  name: string;
  grade: Grade;
  keywords: string[];
  outcomes: { code: string; description: string; short: string; processComponents?: { step: string; description: string }[] }[];
  inquiry?: string;
  application?: string;
  competencyFramework?: { fieldSkills?: string[]; tendencies?: string[]; values?: string[]; socialEmotionalLearning?: string[]; literacy?: string[]; interdisciplinaryRelations?: string[]; interSkillRelations?: string[] };
};
type PlanMeta = {
  school: string;
  academicYear: string;
  teacher: string;
  principal: string;
};
type ExamMode = "standard" | "bep";
type Level = "understand" | "apply" | "analyze" | "evaluate" | "create";
type BlueprintLevel = Level | "mixed";

// Öğretmen seçimi sabittir; yalnız otomatik satırların soruları beş düzeye dağıtılır.
// Bu bir öğretmen önerisidir, resmî müfredat oranı değildir.
function expandExamBlueprint<T extends { questionCount: number; questionKind: BlueprintKind; cognitiveLevel: BlueprintLevel }>(rows: T[]) {
  const levels: Level[] = ["understand", "apply", "analyze", "evaluate", "create"];
  const counts = Object.fromEntries(levels.map((level) => [level, 0])) as Record<Level, number>;
  for (const row of rows) {
    if (row.cognitiveLevel !== "mixed") counts[row.cognitiveLevel] += row.questionCount;
  }
  return rows.flatMap((row) => Array.from({ length: row.questionCount }, () => {
    const plannedLevel = row.cognitiveLevel === "mixed"
      ? levels.reduce((best, candidate) => counts[candidate] < counts[best] ? candidate : best)
      : row.cognitiveLevel;
    if (row.cognitiveLevel === "mixed") counts[plannedLevel] += 1;
    return { ...row, plannedKind: row.questionKind, plannedLevel };
  }));
}
type Kind = "text" | "short" | "open" | "scenario";
type BlueprintKind = Kind | "mixed";
type Question = {
  id: string;
  sourceQuestionId?: string;
  booklet: "A" | "B";
  unitCode: string;
  outcomeCode: string;
  datasetVersion?: string;
  kind: Kind;
  level: Level;
  passage: string;
  text: string;
  answer: string;
  criterion: string;
  points: number;
  generationLevel?: string;
  scoringCriteria?: [string, string, string];
  contentOrdinal?: number;
  componentStep?: string;
  componentDescription?: string;
  fontSize?: number;
  responseFormat?: 'extended';
};

function rescoreQuestion(question: Question, points: number): Question {
  if (!question.scoringCriteria) return { ...question, points };
  const criterion = earlyUnitCriterion(points, question.scoringCriteria);
  return { ...question, points, criterion };
}

// B retains the identity of its A question even when teachers edit its wording; its content variant (contentOrdinal) may differ.
function questionPairKey(question: Question) {
  return JSON.stringify([
    question.booklet === "B" ? question.sourceQuestionId : question.id,
    question.unitCode, question.outcomeCode, question.kind, question.level,
    question.componentStep, question.componentDescription,
  ]);
}

const levelLabels: Record<Level, string> = {
  understand: "Anlama",
  apply: "Uygulama",
  analyze: "Çözümleme",
  evaluate: "Değerlendirme",
  create: "Oluşturma",
};
const kindLabels: Record<Kind, string> = {
  text: "Alan metni",
  short: "Kısa cevap",
  open: "Açık uçlu",
  scenario: "Senaryo/vaka",
};
const bepProfiles = {
  reading: {
    label: "Okuma güçlüğü",
    note: "Metin kısa paragraflara bölünür; yönerge numaralı adımlarla sunulur.",
  },
  writing: {
    label: "Yazma güçlüğü",
    note: "Maddeleme, cümle başlatıcıları ve sözlü cevap seçeneği sağlanır.",
  },
  attention: {
    label: "Dikkat/odaklanma",
    note: "Sorular adımlara ayrılır; gerektiğinde öğretmenle kısa ara planlanır.",
  },
  cognitive: {
    label: "Bilişsel destek",
    note: "Kavram kutusu, örnek yönerge ve aşamalı görev kullanılır.",
  },
  visual: {
    label: "Görsel erişim",
    note: "Büyük punto, yüksek kontrast ve geniş satır aralığı kullanılır.",
  },
};
type BepKey = keyof typeof bepProfiles;

// Bir çıktının varyant bandı: ceil(soruSayısı / süreç bileşeni sayısı).
// "Sınavı oluştur" her basıldığında A iki sonraki banda geçer; aradaki bantı
// B kitapçığına bırakır, böylece B her zaman A'nın kullanmadığı bir varyant bulur.
type VariantRow = { questionCount: number; processComponents?: unknown[] };
function variantBandOf(row: VariantRow) {
  const components = row.processComponents?.length ?? 0;
  if (components < 1) return 0;
  return Math.ceil(row.questionCount / components);
}
function variantBudgetOf(blueprintRows: VariantRow[], pool: number) {
  const widths = blueprintRows
    .filter((row) => row.questionCount > 0)
    .map(variantBandOf);
  if (!widths.length) return 0;
  const widest = Math.max(...widths);
  if (widest < 1) return 0;
  // k. üretimde A [2k·b, 2k·b + b), B ise hemen ardından gelen [2k·b + b, 2k·b + 2b)
  // aralığını alır. İkisi birlikte havuza sığmalı: 2k·b + 2b <= havuz, yani
  // tur sayısı = floor(havuz / 2b). A/B birlikte sığmıyorsa üretim bütçesi sıfırdır.
  return Math.floor(pool / (2 * widest));
}

const passages: Record<string, string[]> = {
  F10_U1: [
    "İnsan, yalnızca çevresinde olup bitenleri bilmekle yetinmez; bildiklerinin anlamını ve dayanaklarını da sorgular. Bir cevap bulduğunda araştırması sona ermez, çünkü her cevap yeni bir sorunun kapısını açar. Felsefi düşünce bu nedenle merak, hayret, kuşku ve gerekçelendirme ile ilerleyen; insanın kendisiyle ve dünyayla ilişkisini yeniden değerlendirmesini sağlayan kesintisiz bir arayıştır.",
  ],
  F10_U2: [
    "Bir düşüncenin etkileyici biçimde söylenmesi, onun doğru ya da geçerli olduğunu tek başına göstermez. Bir iddiayı değerlendirebilmek için hangi gerekçelere dayandığını, bu gerekçelerin sonucu gerçekten destekleyip desteklemediğini ve karşı örneklerin bulunup bulunmadığını incelemek gerekir. Argümantasyon, düşünceleri yalnız savunma değil; gerektiğinde düzeltme ve daha tutarlı hâle getirme etkinliğidir.",
  ],
  F10_U3: [
    "Bir ağaç yıllar içinde büyür, dalları kırılır ve yaprakları sürekli değişir; yine de ona aynı ağaç demeye devam ederiz. Bu durum, değişen özelliklerin ardında kalıcı bir şey bulunup bulunmadığı sorusunu doğurur. Varlık felsefesi, gerçekliğin temelinin madde, düşünce, oluş ya da başka bir ilke olup olmadığını araştırırken gündelik kabullerimizi de sorgular.",
  ],
  F10_U4: [
    "Bir kişi sosyal medyada çok kez paylaşılan bir iddiayı doğru kabul edebilir. Oysa yaygın inanış, güvenilir bilgiyle aynı şey değildir. Bilgi iddiası; doğruluk, gerekçe ve kanıt bakımından sınanmalıdır. Bununla birlikte kanıtların nasıl yorumlandığı ve hangi kaynağın güvenilir sayıldığı da ayrıca sorgulanmalıdır. Bilgi felsefesi, bildiğimizi sandığımız şeylerin sınırlarını görünür kılar.",
  ],
  F10_U5: [
    "Bir eylemin ahlaki değerini belirlemek her zaman kolay değildir. İyi niyetle yapılan bir davranış kötü sonuçlara yol açabilir; yararlı görünen bir sonuç ise adil olmayan bir ilkeye dayanabilir. Bu yüzden ahlaki karar verirken niyet, sonuç, ödev, erdem, özgürlük ve sorumluluk arasındaki ilişkileri birlikte düşünmek gerekir.",
  ],
  F10_U6: [
    "Bir sanat eseri bazı izleyicilerde hayranlık, bazılarında rahatsızlık uyandırabilir. Bu farklılık estetik yargıların bütünüyle kişisel olduğu anlamına mı gelir? Sanatçı niyeti, eserin biçimi, kültürel bağlamı ve izleyicinin yorumu bir eserin değerinde farklı ölçülerde rol oynar. Estetik düşünme, beğeniyi gerekçeli bir yargıya dönüştürmeye çalışır.",
  ],
  F10_U7: [
    "Bir toplum herkese aynı kuralları uyguladığında eşitlik sağladığını düşünebilir. Ancak insanların başlangıç koşulları ve ihtiyaçları birbirinden farklıysa aynı uygulama adaletsiz sonuçlar üretebilir. Siyaset felsefesi; özgürlük, eşitlik, adalet, iktidar ve devlet arasındaki gerilimi inceler ve ortak yaşamın hangi ilkelere dayanması gerektiğini sorgular.",
  ],
  F10_U8: [
    "İnanç, insanın yaşamına anlam ve yön verebilir; fakat bir inancın akılla temellendirilip temellendirilemeyeceği ayrı bir felsefi problemdir. Din felsefesi belirli bir inancı benimsetmek yerine Tanrı, vahiy, iman, kötülük ve özgür irade gibi kavramlara ilişkin iddiaların anlamını, gerekçelerini ve sınırlarını sorgular.",
  ],
  F10_U9: [
    "Bilimsel bir iddia yalnızca gözlemlerle uyumlu olduğu için kesinleşmiş sayılmaz. İddianın sınanabilir olması, hangi durumda yanlış kabul edileceğinin gösterilmesi ve sonuçların başkalarınca denetlenebilmesi gerekir. Bilim felsefesi, bilimsel bilginin yöntemini ve sınırlarını incelerken bilimsel değişimin birikimle mi yoksa köklü paradigma dönüşümleriyle mi gerçekleştiğini de tartışır.",
  ],
  F11_U1: [
    "Bir ormanın yalnız insanlara sağladığı yarar nedeniyle mi, yoksa insanlardan bağımsız olarak mı değerli olduğu çevre etiğinin temel sorularındandır. İnsan merkezci yaklaşım doğayı insan ihtiyaçları açısından değerlendirirken canlı ve çevre merkezci yaklaşımlar ahlaki değerin kapsamını genişletir. Bu ayrım, çevre sorunlarında sorumluluğun nasıl dağıtılacağını da değiştirir.",
  ],
  F11_U2: [
    "Teknoloji yalnızca amaçlarımızı gerçekleştiren tarafsız bir araç değildir; neyi mümkün, gerekli ve değerli gördüğümüzü de biçimlendirebilir. Dijital araçlar zaman ve mekân deneyimimizi dönüştürürken dikkatimizi, ilişkilerimizi ve kararlarımızı etkiler. Bu nedenle teknolojiyi değerlendirmek, yararlarını saymanın yanında insan yaşamını hangi yönde değiştirdiğini sorgulamayı gerektirir.",
  ],
  F11_U3: [
    "Akıl ile inanç bazen birbirine rakip iki kaynak gibi düşünülür. Oysa bazı yaklaşımlar aklın inancı temellendirdiğini, bazıları inancın aklın sınırlarını aştığını, bazılarıysa ikisinin farklı sorulara cevap verdiğini savunur. Felsefi inceleme, bu görüşlerden birini peşinen kabul etmek yerine kavramların anlamını ve ileri sürülen gerekçeleri karşılaştırır.",
  ],
  F11_U4: [
    "Bir roman, kahramanların yaşadığı çatışmaları göstererek özgürlük, sorumluluk ve kimlik üzerine düşündürebilir. Edebî metin çoğu zaman kavramları doğrudan tanımlamaz; onları olay, karakter, metafor ve anlatıcı aracılığıyla deneyimletir. Bu yönüyle edebiyat felsefi düşünceyi somutlaştırabilir, fakat örtük görüşlerin yorumlanmasını da gerekli kılar.",
  ],
  F11_U5: [
    "İnsan hayatın anlamını hazır bir cevap olarak bulamayabilir. Kimi düşünürler anlamın evrensel bir amaçtan geldiğini, kimileri insanın seçimleri ve sorumluluklarıyla kurulduğunu savunur. Ölüm, kaygı, yabancılaşma ve saçma deneyimleri bu arayışı zorlaştırsa da kişinin kendi yaşamını sorgulamasına ve nasıl yaşamak istediğine karar vermesine imkân verir.",
  ],
  F11_U6: [
    "Bir karar yasalara uygun olduğu hâlde adaletsiz bulunabilir. Çünkü hukuk, yürürlükteki kurallardan ibaret görülse bile bu kuralların meşruiyeti, ahlakla ilişkisi ve insan haklarına uygunluğu ayrıca tartışılır. Hakkaniyet, soyut kuralın somut olayın özellikleri dikkate alınarak yorumlanmasını gerektirir ve yasa ile adalet arasındaki gerilimi görünür kılar.",
  ],
};

function allocate(total: number, count: number) {
  if (!count) return [];
  const base = Math.floor(total / count);
  return Array.from(
    { length: count },
    (_, i) => base + (i < total - base * count ? 1 : 0),
  );
}
const textSkills: { level: Level; prompt: (unit: Unit) => string }[] = [
  {
    level: "understand",
    prompt: () =>
      "Metnin ana düşüncesini, metindeki iki temel kavramı kullanarak açıklayınız.",
  },
  {
    level: "analyze",
    prompt: () =>
      "Metindeki temel iddiayı ve bu iddiayı destekleyen iki gerekçeyi ayrı ayrı yazınız.",
  },
  {
    level: "analyze",
    prompt: (unit) =>
      `Metinde ${unit.name} ile ilgili kurulan kavramsal ilişkiyi çözümleyiniz.`,
  },
  {
    level: "apply",
    prompt: () =>
      "Metindeki görüşü günlük yaşamdan özgün bir örneğe uygulayınız; örneğinizle görüş arasındaki bağlantıyı belirtiniz.",
  },
  {
    level: "evaluate",
    prompt: () =>
      "Metindeki görüşün güçlü ve sınırlı yönlerini değerlendirerek kendi yargınızı gerekçelendirin.",
  },
  {
    level: "create",
    prompt: () =>
      "Metindeki problemden hareketle özgün bir alan sorusu oluşturup bu soruya gerekçeli bir cevap veriniz.",
  },
  {
    level: "analyze",
    prompt: () =>
      "Metinden açıkça söylenmeyen fakat gerekçeli olarak çıkarılabilecek bir sonucu yazınız ve dayanağını gösteriniz.",
  },
  {
    level: "evaluate",
    prompt: () =>
      "Metindeki görüşe yöneltilebilecek bir karşı görüş oluşturunuz ve hangi gerekçeyle savunulabileceğini açıklayınız.",
  },
];
function passageVariant(unit: Unit, index: number) {
  const base =
    passages[unit.code]?.[index % (passages[unit.code]?.length || 1)] ||
    `${unit.name}, bireylerin gündelik deneyimleri ile toplumsal yapıların karşılıklı ilişkisi içinde incelenebilir. Bir olguyu yalnız kişisel tercihlerle açıklamak, tarihsel koşulları, kurumları, kültürel örüntüleri ve güç ilişkilerini görünmez kılabilir. Bu nedenle alan incelemesi; kavram, gözlem, karşılaştırma ve kanıta dayalı gerekçelendirmeyi birlikte gerektirir.`;
  // Okuma yönergeleri ("... kavramına dikkat ediniz" gibi) metne eklenmez: metnin dışında bir kavramı işaret ettiklerinde
  // yanlış yönlendirir ve aynı metni her soruda farklı görünür kılıp tekrar izlenimi yaratır. Metin yalnız metindir.
  return base;
}
function textQuestion(unit: Unit, index: number) {
  return textSkills[index % textSkills.length].prompt(unit);
}
function ordinaryQuestion(unit: Unit, index: number, kind: Kind, level: Level) {
  const concept = unit.keywords[index % unit.keywords.length] || unit.name;
  if (kind === "scenario")
    return `${concept} kavramıyla ilişkili gündelik bir durumu ${levelLabels[level].toLocaleLowerCase("tr-TR")} düzeyinde inceleyip gerekçeli bir sonuca ulaşınız.`;
  if (kind === "short")
    return `${concept} kavramını ${unit.name} bağlamında tanımlayınız ve kısa bir örnek veriniz.`;
  return `${unit.name} alanındaki “${concept}” problemini açıklayınız; bir görüş geliştirip en az iki gerekçeyle savununuz.`;
}

export default function ExamBuilder({
  baseMeta,
  units,
  subjectName,
  subjectCode,
  datasetVersion,
  defaultGrade,
  onTransferToAnalysis,
}: {
  baseMeta: PlanMeta;
  units: Unit[];
  subjectName: string;
  subjectCode: string;
  datasetVersion: string;
  defaultGrade: Grade;
  onTransferToAnalysis: (transfer: ExamBlueprintTransfer) => void;
}) {
  const supportedGrades = [...new Set(units.map((unit) => unit.grade))].sort(
    (left, right) => left - right,
  );
  const [grade, setGrade] = useState<Grade>(defaultGrade);
  const gradeUnits = useMemo(
    () => units.filter((u) => u.grade === grade),
    [grade, units],
  );
  const [selectedUnits, setSelectedUnits] = useState<string[]>(() => {
    const first = units.find((unit) => unit.grade === defaultGrade);
    if (!first)
      throw new Error(
        `${defaultGrade}. sınıf için doğrulanmış ünite bulunamadı.`,
      );
    return [first.code];
  });
  const availableOutcomes = useMemo(
    () =>
      gradeUnits
        .filter((u) => selectedUnits.includes(u.code))
        .flatMap((u) => u.outcomes.map((o) => ({ ...o, unitCode: u.code }))),
    [gradeUnits, selectedUnits],
  );
  const [selectedOutcomes, setSelectedOutcomes] = useState<string[]>([]);
  const [blueprintCounts, setBlueprintCounts] = useState<
    Record<string, number>
  >({});
  const [blueprintKinds, setBlueprintKinds] = useState<
    Record<string, BlueprintKind>
  >({});
  const [blueprintLevels, setBlueprintLevels] = useState<
    Record<string, BlueprintLevel>
  >({});
  const [mode, setMode] = useState<ExamMode>("standard");
  const [bep, setBep] = useState<BepKey>("reading");
  const [bepGoals, setBepGoals] = useState("");
  const [countInput, setCountInput] = useState("8");
  const count = normalizeExamQuestionCount(Number(countInput));
  const [duration, setDuration] = useState(40);
  const [kind, setKind] = useState<Kind>("text");
  const supportsLevelDistribution = resolveExamContentEngine(subjectCode)?.supportsLevelDistribution ?? false;
  const [level, setLevel] = useState<BlueprintLevel>(supportsLevelDistribution ? "mixed" : "analyze");
  const [textRatio, setTextRatio] = useState(75);
  const [examName, setExamName] = useState<ExamName>(examNames[0]);
  const [officialScenarioId, setOfficialScenarioId] = useState("");
  const [school, setSchool] = useState(baseMeta.school);
  const [year, setYear] = useState(baseMeta.academicYear);
  const [teacher, setTeacher] = useState(baseMeta.teacher);
  const [principal, setPrincipal] = useState(baseMeta.principal);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [booklet, setBooklet] = useState<"A" | "B">("A");
  // "Sınavı oluştur" her basıldığında bir sonraki varyant bandına geçilir; 0 ilk üretimdir.
  const [history, setHistory] = useState<{ key: string; round: number; reuseRound: number } | null>(null);
  const [generatedWithReuse, setGeneratedWithReuse] = useState(false);
  const [generatedIdentical, setGeneratedIdentical] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [teacherReviewConfirmed, setTeacherReviewConfirmed] = useState(false);
  const [approvedExamRecord, setApprovedExamRecord] = useState<PedagogicalRecord | null>(null);
  const [approvingExam, setApprovingExam] = useState(false);
  const [bepPlanConfirmed, setBepPlanConfirmed] = useState(false);
  const [exportingAudience, setExportingAudience] = useState<
    "student" | "teacher" | null
  >(null);
  const [operationMessage, setOperationMessage] = useState("");
  const resultsRef = useRef<HTMLElement>(null);
  const scope = selectedOutcomes.length
    ? availableOutcomes.filter((o) => selectedOutcomes.includes(o.code))
    : availableOutcomes;
  const scenarioExam: ExamScenarioExam | null = examName === examNames[0] ? "term1_exam1" : examName === examNames[1] ? "term1_exam2" : null;
  const scenarioSubject = (["philosophy", "psychology", "sociology", "logic"] as string[]).includes(subjectCode) ? subjectCode as ExamScenarioSubject : null;
  const officialScenarios = scenarioExam && scenarioSubject && (grade === 10 || grade === 11) ? getExamScenarios({ subject: scenarioSubject, grade, exam: scenarioExam }) : [];
  const selectedOfficialScenario = officialScenarios.find((scenario) => scenario.id === officialScenarioId) ?? null;
  const engine = activeExamContentEngine(subjectCode, datasetVersion, scope.map((outcome) => outcome.code));
  const variantPool = engine?.variantPoolFor?.(scope.map(o => o.code)) ?? engine?.variantPool ?? 0;
  // Havuz, seçimdeki en dar çıktının kapasitesidir. Havuz 2 ise belirtkede yalnız BİR A/B
  // çifti üretilebilir; öğretmene hangi çıktının dar olduğunu söylemek gerekir (aksi hâlde
  // "havuz tükendi" mesajı sebebi göstermez).
  const limitingOutcomes = engine && variantPool <= 2
    ? scope.filter((outcome) => (engine.variantPoolFor?.([outcome.code]) ?? 0) === variantPool).map((outcome) => outcome.code)
    : [];
  const engineAvailableButUncovered = !engine && resolveExamContentEngine(subjectCode) !== null;
  const pendingContentApproval = scope.filter(outcome => resolveExamContentEngine(subjectCode)?.awaitsContentApproval(outcome.code, datasetVersion));
  // Öneri, A+B birlikte sığan kapasiteyi aşmaz (çıktı kapasitesi = bileşen sayısı × varyant havuzu / 2);
  // iki bileşenli bir çıktıya üç soru verilip B kitapçığının boşuna reddedilmesi önlenir.
  const suggestedBlueprint = engine
    ? allocateWithinComponentBands(count, scope.map((outcome) => outcome.processComponents?.length ?? 0), variantPool)
    : allocate(count, scope.length);
  const blueprintRows = scope.map((outcome, index) => ({
    ...outcome,
    questionCount:
      blueprintCounts[outcome.code] ?? suggestedBlueprint[index] ?? 0,
    questionKind: blueprintKinds[outcome.code] ?? "mixed",
    cognitiveLevel: blueprintLevels[outcome.code] ?? level,
  }));
  const blueprintTotal = blueprintRows.reduce(
    (sum, row) => sum + row.questionCount,
    0,
  );
  const blueprintValid = blueprintTotal === count && count > 0;
  const variantBudget =
    engine ? variantBudgetOf(blueprintRows, variantPool) : 0;
  const historyCodes = blueprintRows.filter(row => row.questionCount > 0).map(row => row.code).sort();
  const historyKey = JSON.stringify([subjectCode, datasetVersion, historyCodes]);
  const historyReady = history?.key === historyKey;
  const effectiveVariantRound = historyReady ? history.round : 0;
  useEffect(() => {
    const [subject, dataset, codes] = JSON.parse(historyKey) as [string, string, string[]];
    if (!engine || !codes.length) return;
    const controller = new AbortController();
    const params = new URLSearchParams({ subject, dataset });
    codes.forEach(code => params.append("code", code));
    fetch(`/api/exam-history?${params}`, { signal: controller.signal })
      .then(async response => {
        const data = await response.json() as { round?: number; reuseRound?: number; error?: string };
        if (!response.ok || !Number.isSafeInteger(data.round) || (data.round ?? -1) < 0 || !Number.isSafeInteger(data.reuseRound) || (data.reuseRound ?? -1) < 0) throw new Error(data.error ?? "Hesap üretim geçmişi okunamadı.");
        setHistory({ key: historyKey, round: data.round!, reuseRound: data.reuseRound! });
      })
      .catch(error => { if (!controller.signal.aborted) setOperationMessage(operationErrorMessage(error, "Hesap üretim geçmişi okunamadı.")); });
    return () => controller.abort();
  }, [historyKey, engine]);
  const unsupportedOutcomes = scope.filter(o => {
    const registered = resolveExamContentEngine(subjectCode);
    return !registered?.covers(o.code, datasetVersion) || registered.awaitsContentApproval(o.code, datasetVersion);
  });
  const variantWidth = Math.max(1, ...blueprintRows.filter(row => row.questionCount > 0).map(variantBandOf));
  const variantRoundsLeft = Math.max(0, Math.floor((Math.floor(variantPool / 2) - effectiveVariantRound) / variantWidth));
  const shown = groupQuestionsByPassage(questions.filter((q) => q.booklet === booklet));
  const total = shown.reduce((s, q) => s + q.points, 0);
  const invalidateApproval = () => {
    setTeacherReviewConfirmed(false);
    setApprovedExamRecord(null);
  };
  const examDecisionScope = (): ExamDecisionScope => ({
    academicYear: year.trim(),
    subjectCode,
    datasetVersion,
    grade,
    examName,
    mode,
    unitCodes: [...selectedUnits].sort(),
    outcomeCodes: blueprintRows.filter((row) => row.questionCount > 0).map((row) => row.code).sort(),
    questionCount: count,
    durationMinutes: duration,
    totalPoints: 100,
    adaptationKey: mode === "bep" ? bep : null,
  });
  const approvedScopeMatches = (() => {
    if (!approvedExamRecord) return false;
    try {
      return approvedExamRecord.recordId === examRecordId(examDecisionScope());
    } catch {
      return false;
    }
  })();
  function changeGrade(g: Grade) {
    const first = units.find((u) => u.grade === g);
    if (!first)
      throw new Error(`${g}. sınıf için doğrulanmış ünite bulunamadı.`);
    setGrade(g);
    setOfficialScenarioId("");
    setSelectedUnits([first.code]);
    setSelectedOutcomes([]);
    setBlueprintCounts({});
    setBlueprintKinds({});
    setBlueprintLevels({});
    setQuestions([]);
    setBooklet("A");
    invalidateApproval();
  }
  function generate(currentVariantRound = effectiveVariantRound, commit = true) {
    if (!engine) throw new Error("Seçilen çıktıların soru–cevap içeriği tamamlanmamış. Hazır olmayan çıktıları seçimden çıkarınız.");
    if (!scope.length)
      throw new Error("Seçime uygun doğrulanmış öğrenme çıktısı bulunamadı.");
    if (!blueprintValid)
      throw new Error(
        `Belirtke tablosundaki soru toplamı ${count} olmalıdır. Mevcut toplam: ${blueprintTotal}.`,
      );
    if (!historyReady) throw new Error("Soru üretim geçmişi henüz okunamadı. Üretimi tekrar deneyiniz.");
    const variantBudget = variantBudgetOf(blueprintRows, variantPool);
    if (variantBudget === 0)
      throw new Error("Bu belirtkede A ve B kitapçıkları için aynı bilişsel düzeyde yeterli soru yok. Bir çıktıdaki soru sayısını azaltınız veya kapsamı genişletiniz.");
    if (currentVariantRound + Math.max(...blueprintRows.filter(row => row.questionCount > 0).map(variantBandOf)) > Math.floor(variantPool / 2))
      throw new Error(`Bu çıktı için farklı varyant kalmadı (toplam ${variantBudget} üretim). Daha fazla varyant için bir çıktıdaki soru sayısını azaltın.`);
    const chosen = expandExamBlueprint(blueprintRows);
    const pts = allocate(100, count),
      textCount = Math.round((count * textRatio) / 100),
      used = new Set<string>();
    const outcomeOrdinals = new Map<string, number>();
    const created = Array.from({ length: count }, (_, i) => {
      const o = chosen[i % chosen.length];
      const u = gradeUnits.find((x) => x.code === o.unitCode);
      if (!u)
        throw new Error(`“${o.unitCode}” kodlu doğrulanmış ünite bulunamadı.`);
      const base = outcomeOrdinals.get(o.code) ?? 0;
      outcomeOrdinals.set(o.code, base + 1);
      // A kendi bandına, hemen ardından gelen bandı B'ye bırakır; iki üretim
      // arasında iki varyant bandı tüketilir, B de her zaman boş varyant bulur.
      const components = o.processComponents?.length ?? 0;
      const roundOffset =
        engine && components > 0
          ? 2 * currentVariantRound * components
          : 0;
      const ordinal = base + roundOffset;
      const isText =
          o.plannedKind === "text" ||
          (o.plannedKind === "mixed" && i < textCount),
        k: Kind =
          o.plannedKind === "mixed"
            ? isText
              ? "text"
              : kind
            : o.plannedKind,
        plannedLevel = o.plannedLevel,
        skill = textSkills[i % textSkills.length],
        passage = isText ? passageVariant(u, i) : "";
      let text = isText
        ? textQuestion(u, i)
        : ordinaryQuestion(u, i, k, plannedLevel);
      let key = `${passage}|${text}`.toLocaleLowerCase("tr-TR");
      if (used.has(key)) {
        text += ` Cevabınızda “${u.keywords[(i + 1) % Math.max(u.keywords.length, 1)] || u.name}” kavramına da yer veriniz.`;
        key = `${passage}|${text}`.toLocaleLowerCase("tr-TR");
      }
      used.add(key);
      return {
        id: createId(),
        booklet: "A" as const,
        unitCode: u.code,
        outcomeCode: o.code,
        datasetVersion,
        kind: k,
        level: !engine && isText && o.plannedKind === "mixed" ? skill.level : plannedLevel,
        passage,
        text,
        answer: isText
          ? `Yanıt, soruda istenen okuma becerisini göstermeli; ${u.keywords.slice(0, 3).join(", ")} kavramlarından uygun olanları doğru kullanmalı ve çıkarımını metinden kanıtla desteklemelidir.`
          : `Yanıt ${u.name} bağlamındaki kavramı doğru açıklamalı ve görüşünü gerekçelendirmelidir.`,
        criterion:
          "Metni/kavramı anlama %30 • Çıkarım ve çözümleme %30 • Alan gerekçelendirmesi %30 • Dil ve bütünlük %10",
        points: pts[i],
        ...(engine ? engine.generate({ unitCode: u.code, outcomeCode: o.code, ordinal, kind: k, level: plannedLevel, points: pts[i], datasetVersion, mode, profile: bep }) : {}),
      };
    });
    assertNoExamQuestionRepetitions(created);
    if (created.some((q, i) => q.level !== chosen[i % chosen.length].plannedLevel)) {
      throw new Error("Seçilen bilişsel düzey için soru kapasitesi aşıldı. Soru sayısını azaltınız veya kapsamı genişletiniz.");
    }
    // Preflight B before reserving both books. A failed content pair never consumes history.
    const usedByOutcome = new Map<string, number[]>();
    for (const q of created) usedByOutcome.set(q.outcomeCode, [...(usedByOutcome.get(q.outcomeCode) ?? []), q.contentOrdinal!]);
    for (const q of [...created].reverse()) {
      const used = usedByOutcome.get(q.outcomeCode)!;
      const ordinal = engine.parallelOrdinal(q.unitCode, q.outcomeCode, q.contentOrdinal!, used, q.level, q.generationLevel);
      used.push(ordinal);
      engine.generate({ unitCode: q.unitCode, outcomeCode: q.outcomeCode, ordinal, kind: q.kind, level: q.generationLevel ?? q.level, points: q.points, datasetVersion, mode, profile: bep });
    }
    if (!commit) return created;
    setQuestions(created);
    setBooklet("A");
    invalidateApproval();
    window.setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth" });
      resultsRef.current?.focus();
    }, 60);
    return created;
  }
  async function generateAndReserve(allowReuse = false) {
    if (generating) return;
    if (selectedOfficialScenario && !examScenarioIsConsistent(selectedOfficialScenario)) { setOperationMessage("Seçilen resmî senaryonun kaynak toplamı ile öğrenme çıktısı dağılımı uyuşmuyor; üretim engellendi."); return; }
    setGenerating(true);
    try {
      const width = Math.max(...blueprintRows.filter(row => row.questionCount > 0).map(variantBandOf));
      const planned = planExamReservation(effectiveVariantRound, history?.reuseRound ?? 0, width, Math.floor(variantPool / 2), allowReuse);
      generate(planned.start, false); // A and B are checked before history is consumed.
      const response = await fetch("/api/exam-history", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ subject: subjectCode, dataset: datasetVersion, codes: historyCodes, width, maxRound: Math.floor(variantPool / 2), allowReuse }),
      });
      const reservation = await response.json() as { start?: number; next?: number; reused?: boolean; reuseRound?: number; identical?: boolean; error?: string };
      if (!response.ok) {
        // Another device may have used the last fresh band after our GET.
        // Refresh the action label; never silently turn a fresh request into reuse.
        const params = new URLSearchParams({ subject: subjectCode, dataset: datasetVersion });
        historyCodes.forEach(code => params.append("code", code));
        const refreshed = await fetch(`/api/exam-history?${params}`).then(async r => r.ok ? r.json() : null).catch(() => null) as { round?: number; reuseRound?: number } | null;
        if (refreshed && Number.isSafeInteger(refreshed.round) && Number.isSafeInteger(refreshed.reuseRound)) setHistory({ key: historyKey, round: refreshed.round!, reuseRound: refreshed.reuseRound! });
        throw new Error(reservation.error ?? "Hesap geçmişi kaydedilemedi.");
      }
      if (!Number.isSafeInteger(reservation.start) || !Number.isSafeInteger(reservation.next) || !Number.isSafeInteger(reservation.reuseRound) || typeof reservation.reused !== "boolean" || typeof reservation.identical !== "boolean") throw new Error("Üretim kaydı doğrulanamadı. Sayfayı yenileyiniz.");
      setHistory({ key: historyKey, round: reservation.next!, reuseRound: reservation.reuseRound! });
      // Concurrent tabs may reserve a later band. Use the server's atomic result.
      generate(reservation.start!);
      setGeneratedWithReuse(reservation.reused);
      // Tek bantlı havuzda yeniden kullanım aynı kâğıdı üretir; öğretmen bunu bilmelidir.
      setGeneratedIdentical(reservation.reused && reservation.identical);
    } finally { setGenerating(false); }
  }
  function update(id: string, patch: Partial<Question>) {
    const current = questions.find(q => q.id === id);
    if (engine && (patch.kind || patch.level) && (!Number.isSafeInteger(current?.contentOrdinal) || (current?.contentOrdinal ?? -1) < 0)) {
      setOperationMessage("Bu eski sorunun varyant kaydı yok. Tür veya düzey değiştirmek için sınavı yeniden oluşturunuz.");
      return;
    }
    const next = questions.map((q) => {
      if (q.id !== id) return q;
      const changed = rescoreQuestion({ ...q, ...patch, ...(patch.criterion !== undefined ? { scoringCriteria: undefined } : {}) }, patch.points ?? q.points);
      if (engine && (patch.kind || patch.level)) {
        const ordinal = q.contentOrdinal!;
        return { ...changed, ...engine.generate({ unitCode: q.unitCode, outcomeCode: q.outcomeCode, ordinal, kind: changed.kind, level: changed.level, points: changed.points, datasetVersion, mode, profile: bep }) };
      }
      return changed;
    });
    try {
      assertNoExamQuestionRepetitions(next);
    } catch (error) {
      setOperationMessage(operationErrorMessage(error, "Düzenleme soru tekrarına yol açıyor."));
      return;
    }
    setQuestions(next);
    invalidateApproval();
  }
  function remove(id: string) {
    setQuestions((qs) => qs.filter((q) => q.id !== id));
    invalidateApproval();
  }
  function move(id: string, delta: number) {
    setQuestions((qs) => {
      const same = qs.filter((q) => q.booklet === booklet),
        i = same.findIndex((q) => q.id === id),
        target = same[i + delta];
      if (i < 0 || !target) return qs;
      const a = [...qs],
        x = a.findIndex((q) => q.id === id),
        y = a.findIndex((q) => q.id === target.id);
      [a[x], a[y]] = [a[y], a[x]];
      return a;
    });
    invalidateApproval();
  }
  function add() {
    const o = scope.at(0);
    if (!o)
      throw new Error("Seçime uygun doğrulanmış öğrenme çıktısı bulunamadı.");
    const u = gradeUnits.find((x) => x.code === o.unitCode);
    if (!u)
      throw new Error(`“${o.unitCode}” kodlu doğrulanmış ünite bulunamadı.`);
    const i = shown.length,
      skill = textSkills[i % textSkills.length];
    const usedOrdinals = new Set(questions.filter(q => q.booklet === booklet && q.outcomeCode === o.code).map(q => q.contentOrdinal));
    let ordinal = 0;
    while (usedOrdinals.has(ordinal)) ordinal += 1;
    const added: Question = {
      id: createId(),
      booklet,
      unitCode: u.code,
      outcomeCode: o.code,
      datasetVersion,
      kind: "text",
      level: skill.level,
      passage: passageVariant(u, i),
      text: textQuestion(u, i),
      answer: "Beklenen cevabı buraya yazınız.",
      criterion: "Metni anlama, çıkarım ve alan gerekçelendirmesi birlikte değerlendirilir.",
      points: 0,
      ...(engine ? engine.generate({unitCode:u.code, outcomeCode:o.code, ordinal, kind:"text", level:skill.level, points:0, datasetVersion, mode, profile:bep}) : {}),
    };
    const next = [...questions, added];
    try {
      assertNoExamQuestionRepetitions(next);
    } catch (error) {
      setOperationMessage(operationErrorMessage(error, "Yeni soru mevcut sınavda tekrar oluşturuyor."));
      return;
    }
    setQuestions(next);
    invalidateApproval();
  }
  function balance() {
    setQuestions((qs) => {
      const a = qs.filter((q) => q.booklet === "A");
      const b = qs.filter((q) => q.booklet === "B");
      const pointsByQuestion = new Map<string, number[]>();
      const aPoints = allocate(100, a.length);
      a.forEach((q, index) => {
        const values = pointsByQuestion.get(questionPairKey(q)) ?? [];
        values.push(aPoints[index]);
        pointsByQuestion.set(questionPairKey(q), values);
      });
      const bPoints = b.map((q) => pointsByQuestion.get(questionPairKey(q))?.shift());
      if (a.length > 0 && a.length === b.length && bPoints.every((value) => value !== undefined)) {
        let ai = 0;
        let bi = 0;
        return qs.map((q) => rescoreQuestion(q, q.booklet === "A" ? aPoints[ai++] : bPoints[bi++]!));
      }
      const pts = allocate(100, qs.filter((q) => q.booklet === booklet).length);
      let i = 0;
      return qs.map((q) => q.booklet === booklet ? rescoreQuestion(q, pts[i++]) : q);
    });
    invalidateApproval();
  }
  function makeB() {
    // Paralel varyant üretimi kapasite sınırına takılabilir. B soruları tamamen
    // hazır olmadan hiçbir durum değişmediği için hata yakalanıp öğretmene
    // gösterilebilir; aksi halde düğmeye basıldığında hiçbir geri bildirim kalmazdı.
    try {
      const a = questions.filter((q) => q.booklet === "A").reverse();
      const usedByOutcome = new Map<string, number[]>();
      if (engine)
        for (const q of a) {
          if (q.contentOrdinal === undefined)
            throw new Error("Soruda varyant numarası eksik; soruları yeniden üretiniz.");
          usedByOutcome.set(q.outcomeCode, [...(usedByOutcome.get(q.outcomeCode) ?? []), q.contentOrdinal]);
        }
      const bQuestions = a.map((q) => {
        const copy = { ...q, id: createId(), sourceQuestionId: q.id, booklet: "B" as const };
        if (!engine) return copy;
        const used = usedByOutcome.get(q.outcomeCode)!;
        const ordinal = engine.parallelOrdinal(q.unitCode, q.outcomeCode, q.contentOrdinal!, used, q.level, q.generationLevel);
        used.push(ordinal);
        return { ...copy, ...engine.generate({ unitCode: q.unitCode, outcomeCode: q.outcomeCode, ordinal, kind: q.kind, level: q.generationLevel ?? q.level, points: q.points, datasetVersion, mode, profile: bep }) };
      });
      assertNoExamQuestionRepetitions(bQuestions);
      setQuestions((qs) => [...qs.filter((q) => q.booklet !== "B"), ...bQuestions]);
      setBooklet("B");
      invalidateApproval();
    } catch (error) {
      setOperationMessage(operationErrorMessage(error, "B kitapçığı oluşturulamadı."));
    }
  }
  async function persistExamRecord(record: PedagogicalRecord) {
    const response = await fetch("/api/pedagogical-records", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(record),
    });
    const payload = (await response.json()) as { error?: string };
    if (!response.ok) throw new Error(payload.error ?? "Sınav paketi kararı saklanamadı.");
  }
  async function approveExamDecision() {
    if (!structuralReady || !teacherReviewConfirmed) {
      setOperationMessage("Önce sınav paketinin yapısal kontrollerini ve öğretmen incelemesini tamamlayın.");
      return;
    }
    setApprovingExam(true);
    setOperationMessage("Sınav paketi kararı onaylanıyor…");
    try {
      const scope = examDecisionScope();
      const response = await fetch("/api/pedagogical-records");
      const payload = (await response.json()) as { records?: PedagogicalRecord[]; error?: string };
      if (!response.ok || !payload.records) throw new Error(payload.error ?? "Karar geçmişi açılamadı.");
      const recordId = examRecordId(scope);
      const latest = payload.records
        .filter((record) => record.recordId === recordId)
        .sort((left, right) => right.revision - left.revision)[0];
      if (latest && latest.status !== "approved") {
        throw new Error("Bu sınav paketinin tamamlanmamış karar revizyonu var; Kayıt Arşivi’nden denetlenmelidir.");
      }
      if (latest) {
        await persistExamRecord({ ...latest, status: "superseded", updatedAt: new Date().toISOString() });
      }
      const draft = createExamDecision({
        scope,
        revision: latest ? latest.revision + 1 : 1,
        previousRevision: latest?.revision ?? null,
      });
      await persistExamRecord(draft);
      const inReview = submitForReview(draft);
      await persistExamRecord(inReview);
      const approved = approveRecord(
        inReview,
        "Soru kâğıdı, cevap anahtarı, puanlama ölçütleri, belirtke tablosu, müfredat bağlantıları ve varsa BEP eğitimsel uyarlamasını kontrol ettim; sınav paketinin üretimini onaylıyorum." + (generatedWithReuse ? " Havuz tükendiği için önceki sınavlarda kullanılmış olabilecek soruların yeniden kullanımını seçtim." : ""),
      );
      await persistExamRecord(approved);
      setApprovedExamRecord(approved);
      setOperationMessage(`OPUS sınav paketi kararı onaylandı • Revizyon ${approved.revision}`);
    } catch (error) {
      setOperationMessage(operationErrorMessage(error, "Sınav paketi kararı onaylanamadı."));
    } finally {
      setApprovingExam(false);
    }
  }
  async function docx(audience: "student" | "teacher") {
    if (!exportReady)
      throw new Error(
        "Sınav öğretmen tarafından kontrol edilmeden dışa aktarılamaz.",
      );
    const {
      Document,
      Packer,
      Paragraph,
      TextRun,
      HeadingLevel,
      ShadingType,
      BorderStyle,
      Table,
      TableCell,
      TableRow,
      WidthType,
    } = await import("docx");
    const examInfoBorder = {
      style: BorderStyle.SINGLE,
      size: 2,
      color: "94A3B8",
    };
    const studentInfoCell = (label: string, width: number) =>
      new TableCell({
        width: { size: width, type: WidthType.PERCENTAGE },
        borders: {
          top: examInfoBorder,
          bottom: examInfoBorder,
          left: examInfoBorder,
          right: examInfoBorder,
        },
        children: [
          new Paragraph({
            spacing: { before: 90, after: 300 },
            children: [new TextRun({ text: label, bold: true })],
          }),
        ],
      });
    const blueprintCell = (text: string, width: number, bold = false) =>
      new TableCell({
        width: { size: width, type: WidthType.PERCENTAGE },
        borders: {
          top: examInfoBorder,
          bottom: examInfoBorder,
          left: examInfoBorder,
          right: examInfoBorder,
        },
        children: [
          new Paragraph({
            children: [new TextRun({ text, bold, size: 18 })],
          }),
        ],
      });
    const distributionCodes = Array.from(
      new Set(shown.map((question) => question.outcomeCode)),
    );
    const teacherBlueprintTable = new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          cantSplit: true,
          children: [
            blueprintCell("Öğrenme çıktısı", 22, true),
            blueprintCell("Ünite", 14, true),
            blueprintCell("Soru türü", 23, true),
            blueprintCell("Bilişsel düzey", 23, true),
            blueprintCell("Soru / Puan", 18, true),
          ],
        }),
        ...distributionCodes.map((code) => {
          const matching = shown.filter(
            (question) => question.outcomeCode === code,
          );
          const kinds = Array.from(
            new Set(matching.map((question) => kindLabels[question.kind])),
          ).join(", ");
          const levels = Array.from(
            new Set(matching.map((question) => levelLabels[question.level])),
          ).join(", ");
          return new TableRow({
            cantSplit: true,
            children: [
              blueprintCell(code, 22, true),
              blueprintCell(matching[0]?.unitCode || "—", 14),
              blueprintCell(kinds, 23),
              blueprintCell(levels, 23),
              blueprintCell(
                `${matching.length} / ${matching.reduce((sum, question) => sum + question.points, 0)}`,
                18,
              ),
            ],
          });
        }),
      ],
    });
    const passageSlots = planSharedPassages(shown);
    const children = [
      new Paragraph({
        text: `${school}\n${year} EĞİTİM-ÖĞRETİM YILI\n${grade}. SINIF ${subjectName.toLocaleUpperCase("tr-TR")} ${examName} — ${booklet} KİTAPÇIĞI`,
        heading: HeadingLevel.TITLE,
      }),
      new Paragraph({
        text: `Süre: ${duration} dakika • Toplam: ${total} puan`,
      }),
      ...(audience === "student"
        ? [
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              rows: [
                new TableRow({
                  cantSplit: true,
                  children: [
                    studentInfoCell("Adı Soyadı:", 50),
                    studentInfoCell("Okul No:", 25),
                    studentInfoCell("Aldığı Puan:", 25),
                  ],
                }),
              ],
            }),
          ]
        : []),
      ...(audience === "teacher"
        ? [
            new Paragraph({
              text: "BELİRTKE TABLOSU",
              heading: HeadingLevel.HEADING_1,
            }),
            teacherBlueprintTable,
            new Paragraph({
              text: "Tablodaki dağılım, öğretmenin onayladığı sınav kitapçığındaki soru ve puanlardan oluşturulmuştur.",
            }),
          ]
        : []),
      ...(audience === "teacher" && mode === "bep"
        ? [
            new Paragraph({
              children: [
                new TextRun({
                  text: `BEP uyarlaması: ${bepProfiles[bep].label} — `,
                  bold: true,
                }),
                new TextRun(bepProfiles[bep].note),
              ],
            }),
            new Paragraph({
              text: `BEP hedefleri/notu: ${bepGoals || "Öğrencinin onaylı BEP'iyle eşleştirilmelidir."}`,
            }),
          ]
        : []),
      ...shown.flatMap((q, i) => [
        ...(q.passage && passageSlots[i].show
          ? [
              new Paragraph({
                shading: { type: ShadingType.CLEAR, fill: "EEF3F8" },
                border: {
                  top: { style: BorderStyle.SINGLE, size: 4, color: "94A3B8" },
                  bottom: {
                    style: BorderStyle.SINGLE,
                    size: 4,
                    color: "94A3B8",
                  },
                  left: { style: BorderStyle.SINGLE, size: 4, color: "94A3B8" },
                  right: {
                    style: BorderStyle.SINGLE,
                    size: 4,
                    color: "94A3B8",
                  },
                },
                spacing: { before: 180, after: 100 },
                children: [
                  new TextRun({
                    text: `${subjectName} metni${passageSlots[i].label ? ` — ${passageSlots[i].label}` : ""}\n`,
                    bold: true,
                    color: "0B5C8E",
                  }),
                  new TextRun({ text: q.passage, italics: true }),
                ],
              }),
            ]
          : []),
        new Paragraph({
          children: [
            new TextRun({
              text: `${i + 1}. ${q.text} (${q.points} puan)`,
              bold: true,
            }),
          ],
        }),
        new Paragraph({
          text: "........................................................................................................\n........................................................................................................\n........................................................................................................",
        }),
      ]),
      ...(audience === "teacher"
        ? [
            new Paragraph({
              text: "CEVAP ANAHTARI VE DERECELİ PUANLAMA ANAHTARI",
              heading: HeadingLevel.HEADING_1,
            }),
            ...shown.flatMap((q, i) => [
              new Paragraph({
                children: [
                  new TextRun({
                    text: `${i + 1}. soru — ${q.points} puan`,
                    bold: true,
                  }),
                ],
              }),
              new Paragraph({ text: q.answer }),
              new Paragraph({ text: q.criterion }),
            ]),
            new Paragraph({
              text: "SINAV ANALİZ FORMU",
              heading: HeadingLevel.HEADING_1,
            }),
            new Paragraph({
              text: "Sınıf ortalaması: ........  En yüksek: ........  En düşük: ........  Başarı oranı: ........",
            }),
            new Paragraph({
              text: "Metni anlama/yorumlama güçlüğü görülen sorular: ........................................................",
            }),
            new Paragraph({
              text: "Eksik öğrenmeler ve iyileştirme kararı: ................................................................................",
            }),
            new Paragraph({
              text: `\n${teacher || "................................"} — Ders Öğretmeni                    ${principal || "................................"} — Okul Müdürü`,
            }),
          ]
        : []),
    ];
    void Packer;
    void new Document({ creator: "FOPOS v47", sections: [{ children }] });
    const tymmByUnit = Object.fromEntries(units.flatMap((unit) => unit.competencyFramework
      ? [[unit.code, { fieldSkills: unit.competencyFramework.fieldSkills ?? [], tendencies: unit.competencyFramework.tendencies ?? [], values: unit.competencyFramework.values ?? [], socialEmotionalLearning: unit.competencyFramework.socialEmotionalLearning ?? [], literacy: unit.competencyFramework.literacy ?? [], interdisciplinaryRelations: unit.competencyFramework.interdisciplinaryRelations ?? [], interSkillRelations: unit.competencyFramework.interSkillRelations ?? [] }]]
      : []));
    return buildExamPackageArtifact({
      school,
      academicYear: year,
      grade,
      subjectName,
      examName,
      booklet,
      durationMinutes: duration,
      mode,
      bepLabel: bepProfiles[bep].label,
      bepNote: bepProfiles[bep].note,
      bepGoals,
      teacher,
      principal,
      tymmByUnit,
      questions: shown.map((question) => ({
        outcomeCode: question.outcomeCode,
        unitCode: question.unitCode,
        kindLabel: kindLabels[question.kind],
        levelLabel: levelLabels[question.level],
        passage: question.passage,
        text: question.text,
        points: question.points,
        answer: question.answer,
        criterion: question.criterion,
        componentStep: question.componentStep,
        componentDescription: question.componentDescription,
        fontSize: question.fontSize,
        responseFormat: question.responseFormat,
      })),
    }, audience);
  }
  async function downloadExam(audience: "student" | "teacher") {
    setExportingAudience(audience);
    setOperationMessage(
      audience === "student"
        ? "Öğrenci kitapçığı hazırlanıyor…"
        : "Öğretmen paketi hazırlanıyor…",
    );
    try {
      if (!approvedExamRecord || !approvedScopeMatches) {
        throw new Error("Sınav paketi OPUS öğretmen onayı tamamlanmadan dışa aktarılamaz.");
      }
      const decision = toApprovedGenerationDecision(approvedExamRecord, "exam");
      const generated = await generateApprovedDocument(
        decision,
        {
          id: `${approvedExamRecord.recordId}:r${approvedExamRecord.revision}:exam:${audience}`,
          decisionId: decision.id,
          documentType: "exam",
        },
        async () => docx(audience),
      );
      const traceResponse = await fetch("/api/document-generations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(generated.provenance),
      });
      const tracePayload = (await traceResponse.json()) as { error?: string };
      if (!traceResponse.ok) throw new Error(tracePayload.error ?? "OPUS sınav üretim izi kaydedilemedi.");
      downloadBlob(generated.artifact.blob, generated.artifact.fileName);
      setOperationMessage(`Sınav paketi indirildi • OPUS üretim olayı ${generated.provenance.eventId}`);
    } catch (error) {
      setOperationMessage(
        operationErrorMessage(error, "Sınav dosyası indirilemedi."),
      );
    } finally {
      setExportingAudience(null);
    }
  }
  const duplicateCount =
    shown.length -
    new Set(
      shown.map((q) =>
        `${q.passage}|${q.text}`.trim().toLocaleLowerCase("tr-TR"),
      ),
    ).size;
  const validOutcomeCodes = new Set(
    availableOutcomes.map((outcome) => outcome.code),
  );
  const outcomeTraceValid =
    shown.length > 0 &&
    shown.every((question) => validOutcomeCodes.has(question.outcomeCode) && (!engine || engine.validTrace({ ...question, datasetVersion: question.datasetVersion ?? datasetVersion })));
  const answersComplete = shown.every(
    (question) => question.answer.trim() && question.criterion.trim()
      && !isPlaceholderExamAnswer(question.answer),
  );
  const aQuestions = questions.filter((question) => question.booklet === "A");
  const bQuestions = questions.filter((question) => question.booklet === "B");
  const signature = (question: Question) =>
    `${questionPairKey(question)}|${question.points}`;
  const bookletEquivalent =
    bQuestions.length === 0 ||
    (aQuestions.length === bQuestions.length &&
      aQuestions
        .map(signature)
        .sort()
        .every(
          (value, index) => value === bQuestions.map(signature).sort()[index],
        ));
  // Sosyoloji B kitapçığı A'nın kopyası değil paralel formudur: karşılık gelen soru aynı çıktı/bileşen/tür/düzey/puanı korur, farklı varyant taşır.
  const bookletParallel =
    !engine ||
    bQuestions.every(
      (b) =>
        b.contentOrdinal !== undefined &&
        aQuestions.some((a) => a.id === b.sourceQuestionId) &&
        !aQuestions.some(
          (a) => a.outcomeCode === b.outcomeCode && a.contentOrdinal === b.contentOrdinal,
        ),
    );
  const bepReady =
    mode !== "bep" || (bepGoals.trim().length > 0 && bepPlanConfirmed);
  const structuralReady =
    engine !== null &&
    total === 100 &&
    shown.every(q => Number.isInteger(q.points) && q.points > 0) &&
    duplicateCount === 0 &&
    outcomeTraceValid &&
    answersComplete &&
    bookletEquivalent &&
    bookletParallel &&
    bepReady;
  const exportReady = structuralReady && teacherReviewConfirmed && approvedScopeMatches;
  function transferToAnalysis() {
    if (!exportReady)
      throw new Error(
        "Sınav öğretmen tarafından kontrol edilmeden analize aktarılamaz.",
      );
    onTransferToAnalysis(
      createExamBlueprintTransfer({
        grade,
        examName,
        questions: shown.map((question) => ({
          outcomeCode: question.outcomeCode,
          unitCode: question.unitCode,
          maxPoints: question.points,
          componentStep: question.componentStep || undefined,
        })),
      }),
    );
  }
  return (
    <section className="exam-module" id="top">
      {operationMessage && (
        <div className="calendar-note" role="status" aria-live="polite">
          <ShieldAlert size={18} /> <span>{operationMessage}</span>
        </div>
      )}
      <section className="annual-hero exam-hero">
        <div>
          <span className="eyebrow">
            <FileQuestion size={15} /> FOPOS v47 • Tekrarsız Metin Temelli
            Sınav
          </span>
          <h1>
            Metni anlayan,
            <br />
            <em>yorumlayan öğrenciyi</em> ölçün.
          </h1>
          <p>
            {subjectName} metinlerinden hareketle ana düşünce, kavram, çıkarım,
            çözümleme ve gerekçeli değerlendirme becerilerini ölçen sorular
            hazırlayın.
          </p>
        </div>
        <div className="builder-card">
          <div className="mode-switch">
            <button
              className={mode === "standard" ? "active" : ""}
              onClick={() => {
                if (mode === "standard") return;
                setMode("standard");
                              setQuestions([]);
                setBooklet("A");
                setBepPlanConfirmed(false);
                invalidateApproval();
              }}
            >
              Standart
            </button>
            <button
              className={mode === "bep" ? "active" : ""}
              onClick={() => {
                if (mode === "bep") return;
                setMode("bep");
                              setQuestions([]);
                setBooklet("A");
                invalidateApproval();
              }}
            >
              BEP uyarlamalı
            </button>
          </div>
          <div className="field-grid compact-grid">
            <label className="field">
              <span>Sınıf</span>
              <select
                value={grade}
                onChange={(e) => changeGrade(+e.target.value as Grade)}
              >
                {supportedGrades.map((item) => (
                  <option value={item} key={item}>
                    {item}. Sınıf
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Süre</span>
              <select
                value={duration}
                onChange={(e) => {
                  setDuration(+e.target.value);
                  invalidateApproval();
                }}
              >
                <option>40</option>
                <option>50</option>
                <option>60</option>
                <option>80</option>
              </select>
            </label>
          </div>
          <label className="field">
            <span>Sınav adı</span>
            <select value={examName} onChange={(e) => { setExamName(e.target.value as ExamName); setOfficialScenarioId(""); setBlueprintCounts({}); setSelectedOutcomes([]); setQuestions([]); setBooklet("A"); invalidateApproval(); }}>
              {examNames.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          {officialScenarios.length > 0 && (
            <label className="field">
              <span>2026-2027 resmî konu-soru dağılım senaryosu</span>
              <select value={officialScenarioId} onChange={(e) => {
                const nextId = e.target.value;
                setOfficialScenarioId(nextId);
                setQuestions([]); setBooklet("A"); invalidateApproval();
                const scenario = officialScenarios.find((item) => item.id === nextId);
                if (!scenario) { setSelectedOutcomes([]); setBlueprintCounts({}); return; }
                const matching = gradeUnits.filter((unit) => unit.outcomes.some((outcome) => scenario.outcomes.some((row) => row.outcomeCode === outcome.code)));
                const mappedCodes = new Set(matching.flatMap((unit) => unit.outcomes.map((outcome) => outcome.code)));
                if (scenario.outcomes.some((row) => !mappedCodes.has(row.outcomeCode))) { setOperationMessage("Resmî senaryodaki bazı öğrenme çıktıları etkin müfredat verisinde bulunamadı; dağılım uygulanmadı."); setOfficialScenarioId(""); return; }
                setSelectedUnits(matching.map((unit) => unit.code));
                setSelectedOutcomes(scenario.outcomes.map((row) => row.outcomeCode));
                setBlueprintCounts(Object.fromEntries(scenario.outcomes.map((row) => [row.outcomeCode, row.questionCount])));
                setCountInput(String(examScenarioComputedTotal(scenario)));
                setOperationMessage("");
              }}>
                <option value="">Manuel dağılım</option>
                {officialScenarios.map((scenario) => <option key={scenario.id} value={scenario.id}>Senaryo {scenario.scenarioNumber} • {examScenarioComputedTotal(scenario)} soru</option>)}
              </select>
              {selectedOfficialScenario && <small role="status">Kaynak: {selectedOfficialScenario.source}. {examScenarioIsConsistent(selectedOfficialScenario) ? "Dağılım doğrulandı." : "UYARI: Kaynak toplamı ile çıktı satırları uyuşmuyor; üretim engellendi."}</small>}
            </label>
          )}
          <label className="field">
            <span>Üniteler (çoklu seçim)</span>
            <select
              multiple
              disabled={!!selectedOfficialScenario}
              value={selectedUnits}
              onChange={(e) => {
                setSelectedUnits(
                  Array.from(e.target.selectedOptions, (o) => o.value),
                );
                setSelectedOutcomes([]);
                setBlueprintCounts({});
                setBlueprintKinds({});
                setBlueprintLevels({});
                            setQuestions([]);
                setBooklet("A");
                invalidateApproval();
              }}
            >
              {gradeUnits.map((u) => (
                <option key={u.code} value={u.code}>
                  {u.code} • {u.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Öğrenme çıktıları (seçilmezse tümü)</span>
            <select
              multiple
              disabled={!!selectedOfficialScenario}
              value={selectedOutcomes}
              onChange={(e) => {
                setSelectedOutcomes(
                  Array.from(e.target.selectedOptions, (o) => o.value),
                );
                setBlueprintCounts({});
                setBlueprintKinds({});
                setBlueprintLevels({});
                            setQuestions([]);
                setBooklet("A");
                invalidateApproval();
              }}
            >
              {availableOutcomes.map((o) => (
                <option key={o.unitCode + o.code} value={o.code}>
                  {o.code} • {o.short}
                </option>
              ))}
            </select>
          </label>
          <div className="field-grid compact-grid">
            <label className="field">
              <span>Soru sayısı</span>
              <input
                type="number"
                min="1"
                max="20"
                disabled={!!selectedOfficialScenario}
                value={countInput}
                onBlur={() => setCountInput(String(count))}
                onChange={(e) => {
                  setCountInput(e.target.value);
                  setBlueprintCounts({});
                                invalidateApproval();
                }}
              />
            </label>
            <label className="field">
              <span>Metin temelli soru oranı</span>
              <select
                value={textRatio}
                onChange={(e) => {
                  setTextRatio(+e.target.value);
                                invalidateApproval();
                }}
              >
                <option value="50">%50</option>
                <option value="75">%75 (Önerilen)</option>
                <option value="100">%100</option>
              </select>
            </label>
            <label className="field">
              <span>Diğer soru türü</span>
              <select
                value={kind}
                onChange={(e) => {
                  setKind(e.target.value as Kind);
                                invalidateApproval();
                }}
              >
                {Object.entries(kindLabels)
                  .filter(([k]) => k !== "text")
                  .map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
              </select>
            </label>
            <label className="field">
              <span>Bilişsel düzey</span>
              <select
                value={level}
                onChange={(e) => {
                  setLevel(e.target.value as BlueprintLevel);
                                invalidateApproval();
                }}
              >
                {supportsLevelDistribution && <option value="mixed">Otomatik düzey dağılımı</option>}
                {Object.entries(levelLabels).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <section className="exam-blueprint" aria-labelledby="blueprint-title">
            <div className="exam-blueprint-heading">
              <div>
                <strong id="blueprint-title">Belirtke tablosu</strong>
                <span>
                  Her öğrenme çıktısına ayrılacak soru sayısını sınavdan önce
                  belirleyin.
                </span>
              </div>
              <button
                type="button"
                className="secondary-button"
                disabled={!!selectedOfficialScenario}
                onClick={() => {
                  setBlueprintCounts({});
                  setBlueprintKinds({});
                  setBlueprintLevels({});
                                invalidateApproval();
                }}
              >
                Eşit dağıt
              </button>
            </div>
            <div className="exam-blueprint-table" role="table">
              <div className="exam-blueprint-row exam-blueprint-header" role="row">
                <span role="columnheader">Öğrenme çıktısı</span>
                <span role="columnheader">Ünite</span>
                <span role="columnheader">Soru</span>
                <span role="columnheader">Soru türü</span>
                <span role="columnheader">Bilişsel düzey</span>
                <span role="columnheader">Yaklaşık puan</span>
              </div>
              {blueprintRows.map((row) => (
                <div className="exam-blueprint-row" role="row" key={`${row.unitCode}-${row.code}`}>
                  <span role="cell">
                    <b>{row.code}</b>
                    <small>{row.short}</small>
                  </span>
                  <span role="cell">{row.unitCode}</span>
                  <label role="cell">
                    <span className="sr-only">{row.code} soru sayısı</span>
                    <input
                      aria-label={`${row.code} soru sayısı`}
                      disabled={!!selectedOfficialScenario}
                      type="number"
                      min="0"
                      max={count}
                      value={row.questionCount}
                      onChange={(event) => {
                        setBlueprintCounts((current) => ({
                          ...Object.fromEntries(
                            blueprintRows.map((item) => [
                              item.code,
                              item.questionCount,
                            ]),
                          ),
                          ...current,
                          [row.code]: Math.max(0, +event.target.value || 0),
                        }));
                                            invalidateApproval();
                      }}
                    />
                  </label>
                  <label role="cell">
                    <span className="sr-only">{row.code} soru türü</span>
                    <select
                      aria-label={`${row.code} soru türü`}
                      value={row.questionKind}
                      onChange={(event) => {
                        setBlueprintKinds((current) => ({
                          ...current,
                          [row.code]: event.target.value as BlueprintKind,
                        }));
                                            invalidateApproval();
                      }}
                    >
                      <option value="mixed">Otomatik karışım</option>
                      {Object.entries(kindLabels).map(([key, label]) => (
                        <option key={key} value={key}>{label}</option>
                      ))}
                    </select>
                  </label>
                  <label role="cell">
                    <span className="sr-only">{row.code} bilişsel düzeyi</span>
                    <select
                      aria-label={`${row.code} bilişsel düzeyi`}
                      value={row.cognitiveLevel}
                      onChange={(event) => {
                        setBlueprintLevels((current) => ({
                          ...current,
                          [row.code]: event.target.value as BlueprintLevel,
                        }));
                                            invalidateApproval();
                      }}
                    >
                      {supportsLevelDistribution && <option value="mixed">Otomatik düzey dağılımı</option>}
                      {Object.entries(levelLabels).map(([key, label]) => (
                        <option key={key} value={key}>{label}</option>
                      ))}
                    </select>
                  </label>
                  <span role="cell">
                    {count > 0
                      ? Math.round((row.questionCount / count) * 100)
                      : 0} puan
                  </span>
                </div>
              ))}
            </div>
            <div
              className={`blueprint-total ${blueprintValid ? "valid" : "invalid"}`}
              role="status"
            >
              Planlanan: {blueprintTotal} / {count} soru • Toplam puan üretimde
              100’e dengelenir.
            </div>
            {supportsLevelDistribution && (
              <p>
                Önerilen düzey dağılımı: {Object.entries(levelLabels).map(([key, label]) =>
                  `${label}: ${expandExamBlueprint(blueprintRows).filter((question) => question.plannedLevel === key).length}`,
                ).join(" • ")}.
                {" "}Bu dağılım öğretmen önerisidir; çıktıların gerektirdiği zihinsel işlemlere göre satır düzeylerini değiştirebilirsiniz. A/B karşılıkları aynı düzeyde üretilir.
              </p>
            )}
          </section>
          {mode === "bep" && (
            <>
              <label className="field">
                <span>BEP profili</span>
                <select
                  value={bep}
                  onChange={(e) => {
                    setBep(e.target.value as BepKey);
                                  setBepPlanConfirmed(false);
                    setQuestions([]);
                    setBooklet("A");
                    invalidateApproval();
                  }}
                >
                  {Object.entries(bepProfiles).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Öğrencinin BEP hedefleri / birim kararı</span>
                <textarea
                  value={bepGoals}
                  onChange={(e) => {
                    setBepGoals(e.target.value);
                    setBepPlanConfirmed(false);
                    invalidateApproval();
                  }}
                />
              </label>
              <label className="teacher-check">
                <input
                  type="checkbox"
                  checked={bepPlanConfirmed}
                  onChange={(event) => {
                    setBepPlanConfirmed(event.target.checked);
                    invalidateApproval();
                  }}
                />{" "}
                Uyarlamaları öğrencinin onaylı BEP hedefleri ve birim kararıyla
                karşılaştırdım
              </label>
              <div className="calendar-note meeting-warning">
                <ShieldAlert size={18} />
                <div>
                  <strong>Mahremiyet uyarısı</strong>
                  <span>
                    Öğrenci adı, tanı, sağlık bilgisi veya bireysel BEP belgesi
                    bu alana yazılmamalıdır.
                  </span>
                </div>
              </div>
            </>
          )}
          <details className="official-fields">
            <summary>
              Resmî bilgiler <ChevronDown size={16} />
            </summary>
            <label className="field">
              <span>Okul</span>
              <input
                value={school}
                onChange={(e) => setSchool(e.target.value)}
              />
            </label>
            <label className="field">
              <span>Öğretim yılı</span>
              <input value={year} onChange={(e) => {
                  setYear(e.target.value);
                  invalidateApproval();
                }} />
            </label>
            <label className="field">
              <span>Ders öğretmeni</span>
              <input
                value={teacher}
                onChange={(e) => setTeacher(e.target.value)}
                placeholder="Sonradan eklenebilir"
              />
            </label>
            <label className="field">
              <span>Okul müdürü</span>
              <input
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
                placeholder="Sonradan eklenebilir"
              />
            </label>
          </details>
          <button
            className="primary-button"
            onClick={async () => { try { await generateAndReserve(variantRoundsLeft === 0); setOperationMessage(""); } catch (error) { setOperationMessage(operationErrorMessage(error, "Sınav oluşturulamadı.")); } }}
            disabled={!blueprintValid || !engine || !historyReady || variantBudget === 0 || generating}
          >
            <Sparkles size={18} /> {historyReady && variantRoundsLeft === 0 && variantBudget > 0 ? "Önceki sorularla sınav oluştur" : "Sınavı oluştur"}
          </button>
          {engine && blueprintValid && !historyReady && <p role="status">Öğretmen hesabının üretim geçmişi yükleniyor. Hata varsa sayfayı yenileyiniz.</p>}
          {engine && blueprintValid && (
            <p className="variant-budget-note">
              {variantRoundsLeft > 0
                ? `Bu belirtkede A ve B için aynı bilişsel düzey korunur. Kalan farklı üretim: ${variantRoundsLeft}. Öğretmen hesabınızda A/B geçmişi korunur.`
                : variantBudget === 0
                  ? "A/B kapasitesi yetersiz. Bir çıktıdaki soru sayısını azaltın veya kapsamı genişletin."
                  : limitingOutcomes.length
                  ? `Kullanılmamış soru havuzu tükendi. Kapsamı sınırlayan çıktı: ${limitingOutcomes.join(", ")} — bu çıktılarda düzey başına yalnız 2 görev var, bu yüzden belirtkede yalnız BİR A/B çifti üretilebiliyor. "Önceki sorularla sınav oluştur" seçeneği bu kâğıdı önceki kâğıtla BİREBİR aynı üretir; farklı bir kâğıt için bu çıktıyı kapsamdan çıkarın veya soru havuzunun genişletilmesini isteyin.`
                  : "Kullanılmamış soru havuzu tükendi. Önceki sorularla sınav oluşturabilirsiniz; sorular önceki sınavlarınızda yer almış olabilir. A ve B kitapçıkları birbirinden farklı kalır, üretim geçmişiniz silinmez."}
            </p>
          )}
          {engineAvailableButUncovered && blueprintValid && (
            <p className="variant-budget-note">
              {pendingContentApproval.length > 0 && <>Yeni soru içerikleri öğretmen içerik onayı bekliyor: {pendingContentApproval.map(o => o.code).join(", ")}. </>}
              Hazır olmayan çıktılar: {unsupportedOutcomes.map(o => o.code).join(", ")}. Bu seçimdeki çıktıların tamamı için doğrulanmış varyant içeriği henüz yok; bu seçimle nihai sınav oluşturulamaz.
              Varyantlı üretim için yalnızca içeriği hazır çıktıları seçiniz.
            </p>
          )}
        </div>
      </section>
      {questions.length > 0 && (
        <section
          className="results-section exam-results"
          ref={resultsRef}
          tabIndex={-1}
        >
          <div className="results-header">
            <div>
              <span className="approved-pill">
                <CheckCircle2 size={15} />{" "}
                {structuralReady ? "YAPISAL KONTROLLER TAMAM" : "DÜZENLEME GEREKİYOR"}
              </span>
              <h2>{examName}</h2>
              <p>
                {shown.filter((q) => q.passage).length} metin temelli soru •{" "}
                {shown.length} toplam soru • {total} puan •{" "}
                {duplicateCount === 0
                  ? "Bu kitapçıkta soru tekrarı yok"
                  : `${duplicateCount} tekrar var`}
              </p>
              {generatedWithReuse && <p role="status">{generatedIdentical
                ? "Bu sınav, belirtkede tek bir A/B çifti bulunduğu için önceki kâğıtla BİREBİR aynı sorularla oluşturuldu. Farklı bir kâğıt için kapsamı değiştirin (dar çıktıyı çıkarın) veya soru havuzunun genişletilmesini isteyin."
                : "Bu sınav, önceki sınavlarda kullanılmış olabilecek sorularla oluşturuldu. Yeniden kullanım kaydedildi; yeni soru üretildiği anlamına gelmez."}</p>}
            </div>
            <div className="result-actions">
              <button className="secondary-button" onClick={balance}>
                100 puana dengele
              </button>
              <button className="secondary-button" onClick={makeB}>
                B kitapçığı
              </button>
              <button
                className="download-button"
                disabled={!exportReady || exportingAudience !== null}
                onClick={() => void downloadExam("student")}
              >
                <Download size={16} /> Öğrenci kitapçığı
              </button>
              <button
                className="download-button"
                disabled={!exportReady || exportingAudience !== null}
                onClick={() => void downloadExam("teacher")}
              >
                <Download size={16} /> Öğretmen paketi
              </button>
              <button
                type="button"
                className="secondary-button"
                disabled={!exportReady}
                onClick={transferToAnalysis}
              >
                Sınav analizine aktar
              </button>
            </div>
          </div>
          <div
            className="record-approval-bar"
            role="region"
            aria-label="Sınav öğretmen onayı"
          >
            <div>
              <strong>
                {structuralReady
                  ? "Yapısal kontroller tamamlandı"
                  : "Düzeltme gerekiyor"}
              </strong>
              <span>
                Öğrenci kitapçığında cevap anahtarı ve BEP profili bulunmaz.
                Nihai soru ve puanlama kararı öğretmene aittir.
              </span>
            </div>
            <label>
              <input
                type="checkbox"
                disabled={!structuralReady}
                checked={teacherReviewConfirmed}
                onChange={(event) => {
                  setTeacherReviewConfirmed(event.target.checked);
                  setApprovedExamRecord(null);
                }}
              />{" "}
              Soruları, cevapları, puanları ve müfredat bağlantılarını kontrol
              ettim
            </label>
            <button
              type="button"
              className="primary-button"
              disabled={!structuralReady || !teacherReviewConfirmed || approvingExam || approvedScopeMatches}
              onClick={() => void approveExamDecision()}
            >
              {approvingExam ? <LoaderCircle className="spin" size={17} /> : <FileCheck2 size={17} />}
              {approvedScopeMatches
                ? `OPUS kararı onaylandı • Revizyon ${approvedExamRecord?.revision}`
                : approvingExam
                  ? "Onaylanıyor…"
                  : "OPUS öğretmen onayı ver"}
            </button>
          </div>
          <div className="mode-switch booklet-switch">
            <button
              className={booklet === "A" ? "active" : ""}
              onClick={() => setBooklet("A")}
            >
              A Kitapçığı
            </button>
            <button
              className={booklet === "B" ? "active" : ""}
              onClick={() => setBooklet("B")}
            >
              B Kitapçığı
            </button>
          </div>
          <div className="distribution-table">
            <b>Konu–soru dağılımı</b>
            {Array.from(new Set(shown.map((q) => q.outcomeCode))).map(
              (code) => (
                <span key={code}>
                  {code}: {shown.filter((q) => q.outcomeCode === code).length}{" "}
                  soru /{" "}
                  {shown
                    .filter((q) => q.outcomeCode === code)
                    .reduce((s, q) => s + q.points, 0)}{" "}
                  puan •{" "}
                  {Array.from(
                    new Set(
                      shown
                        .filter((q) => q.outcomeCode === code)
                        .map((q) => levelLabels[q.level]),
                    ),
                  ).join(", ")} •{" "}
                  {Array.from(
                    new Set(
                      shown
                        .filter((q) => q.outcomeCode === code)
                        .map((q) => kindLabels[q.kind]),
                    ),
                  ).join(", ")}
                </span>
              ),
            )}
          </div>
          <div className="question-editor-list">
            {shown.map((q, i) => (
              <article className="question-editor" key={q.id} style={q.fontSize === 32 ? { fontSize: "16pt", lineHeight: 1.8, color: "#000", background: "#fff" } : undefined}>
                {q.componentStep && <p>{q.outcomeCode} / {q.componentStep}) {q.componentDescription}</p>}
                <div className="question-toolbar">
                  <b>{i + 1}. soru</b>
                  <select
                    aria-label={`Soru ${i + 1} türü`}
                    value={q.kind}
                    onChange={(e) =>
                      update(q.id, {
                        kind: e.target.value as Kind,
                        passage:
                          e.target.value === "text"
                            ? q.passage || passages[q.unitCode]?.[0] || ""
                            : "",
                      })
                    }
                  >
                    {Object.entries(kindLabels).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label={`Soru ${i + 1} bilişsel düzeyi`}
                    value={q.level}
                    onChange={(e) =>
                      update(q.id, { level: e.target.value as Level })
                    }
                  >
                    {Object.entries(levelLabels).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                  <input
                    aria-label={`Soru ${i + 1} puanı`}
                    className="points-input"
                    type="number"
                    min="0"
                    value={q.points}
                    onChange={(e) => update(q.id, { points: +e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() => move(q.id, -1)}
                    aria-label={`Soru ${i + 1} yukarı taşı`}
                  >
                    <ArrowUp size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(q.id, 1)}
                    aria-label={`Soru ${i + 1} aşağı taşı`}
                  >
                    <ArrowDown size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(q.id)}
                    aria-label={`Soru ${i + 1} sil`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                {q.kind === "text" && (
                  <label className="field passage-field">
                    <span>{subjectName} metni</span>
                    <textarea
                      style={q.fontSize === 32 ? { fontSize: "16pt", lineHeight: 1.8, color: "#000", background: "#fff" } : undefined}
                      value={q.passage}
                      onChange={(e) =>
                        update(q.id, { passage: e.target.value })
                      }
                    />
                  </label>
                )}
                <label className="field">
                  <span>Soru</span>
                  <textarea
                    style={q.fontSize === 32 ? { fontSize: "16pt", lineHeight: 1.8, color: "#000", background: "#fff" } : undefined}
                    value={q.text}
                    onChange={(e) => update(q.id, { text: e.target.value })}
                  />
                </label>
                <label className="field">
                  <span>Beklenen cevap</span>
                  <textarea
                    value={q.answer}
                    onChange={(e) => update(q.id, { answer: e.target.value })}
                  />
                </label>
                <label className="field">
                  <span>Dereceli puanlama ölçütü</span>
                  <textarea
                    value={q.criterion}
                    onChange={(e) =>
                      update(q.id, { criterion: e.target.value })
                    }
                  />
                </label>
              </article>
            ))}
          </div>
          <button className="secondary-button add-question" onClick={add} disabled={!!engine} title={engine ? "Yeni banka soruları yalnız hesap geçmişiyle A/B birlikte oluşturulur." : undefined}>
            <Plus size={16} /> Metin temelli soru ekle
          </button>
          {mode === "bep" && (
            <div className="calendar-note">
              <CheckCircle2 size={18} />
              <div>
                <strong>
                  Hedef eşdeğerliği:{" "}
                  {bepReady && outcomeTraceValid
                    ? "Öğretmen kontrolü kaydedildi"
                    : "Kontrol gerekli"}
                </strong>
                <span>
                  Öğrenme çıktısı korunur; metnin sunumu, süre, ortam ve cevap
                  biçimi uyarlanır.
                </span>
              </div>
            </div>
          )}
        </section>
      )}
    </section>
  );
}
