import { generateSociologyExamContent, sociologyParallelOrdinal, validSociologyExamTrace } from "./sociology-exam-content-2026.ts";
import { sociology2026Package } from "../../../src/curriculum-packages/sociology-2026.ts";
import { PHILOSOPHY_VARIANT_POOL, philosophyCaseCapacity, generatePhilosophyExamContent, philosophyCoversOutcome, philosophyParallelOrdinal, validPhilosophyExamTrace } from "./philosophy-exam-content-2026.ts";
import { pendingPhilosophyOutcomes, earlyUnits, earlyUnitTasks } from './philosophy-early-units-2026.ts';
import { psychologyProductionEngine, psychologyBaseCode } from "./psychology-exam-content-2026.ts";
import { logicProductionEngine, logicBaseCode } from "./logic-exam-content-2026.ts";
import { awaitsProductionContentApproval } from "./production-content-approval.ts";
import { runtimePackageActivated } from "../../../src/core/curriculum/runtime-activation.ts";

// Sınav Oluşturucu ders-bağımsızdır: derse özgü her şey bu sözleşmenin arkasındadır.
// Bir ders içerik üreticisi (engine) kaydettiğinde sınav akışı ek kod gerektirmeden
// şunları kazanır: her "Sınavı oluştur" basışında yeni varyant, A'dan farklı paralel B kitapçığı,
// tür/düzey değişiminde içeriğin yeniden üretimi, varyant bütçesi ve süreç bileşeni izi doğrulaması.
// Üretici kaydı olmayan derslerde akış şablon tabanlı üretimle çalışmaya devam eder.
export type ExamContentInput = {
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

export type ExamContentOutput = {
  responseFormat?: 'extended';
  level?: "understand" | "apply" | "analyze" | "evaluate" | "create";
  generationLevel?: string;
  scoringCriteria?: [string, string, string];
  passage: string;
  text: string;
  answer: string;
  criterion: string;
  contentOrdinal: number;
  componentStep: string;
  componentDescription: string;
  fontSize: number;
};

export type ExamTraceInput = {
  unitCode: string;
  outcomeCode: string;
  datasetVersion?: string;
  componentStep?: string;
  componentDescription?: string;
};

export type ExamContentEngine = {
  // Öğretmenin değiştirebildiği otomatik bilişsel düzey dağılımı önerisi.
  supportsLevelDistribution: boolean;
  // Bir çıktının (çıktı × süreç bileşeni) için ayırabileceği toplam varyant sayısı.
  variantPool: number;
  // Seçimdeki en dar çıktı bankasının aynı düzeydeki kapasitesi.
  variantPoolFor?(outcomeCodes: readonly string[]): number;
  generate(input: ExamContentInput): ExamContentOutput;
  // A'daki bir sorunun paralel B karşılığı: aynı çıktı/bileşen, kullanılmamış başka varyant.
  parallelOrdinal(unitCode: string, outcomeCode: string, ordinal: number, usedOrdinals: Iterable<number>, level?: string, generationLevel?: string): number;
  // Sorunun izlediği çıktı/süreç bileşeni müfredatta gerçekten var mı.
  validTrace(question: ExamTraceInput): boolean;
  // Üretici bu çıktı için doğrulanmış içerik taşıyor mu. Kısmen kapsanan derslerde (içerik yazımı sürerken)
  // yalnızca tamamen kapsanan seçimler üretici akışına girer; diğerleri şablon akışında kalır.
  covers(outcomeCode: string, datasetVersion: string): boolean;
  awaitsContentApproval(outcomeCode: string, datasetVersion: string): boolean;
};

const sociologyExamEngine: ExamContentEngine = Object.freeze({
  awaitsContentApproval: () => false,
  supportsLevelDistribution: false,
  variantPool: 20,
  generate: generateSociologyExamContent,
  parallelOrdinal: sociologyParallelOrdinal,
  validTrace: (question: ExamTraceInput) =>
    validSociologyExamTrace(question.unitCode, question.outcomeCode, question.componentStep, question.componentDescription),
  covers: (outcomeCode: string, datasetVersion: string) =>
    datasetVersion === sociology2026Package.manifest.datasetVersion
    && sociology2026Package.units.some((unit) => unit.outcomes.some((outcome) => outcome.code === outcomeCode)),
});

// A/B kapasitesi, seçimin en dar bileşenindeki aynı düzey görev sayısıdır.
// Sayıyı havuz genişletmelerinden bağımsız bir sabite bağlamak kullanılmamış görevleri kapatır.
function philosophyVariantPoolFor(codes: readonly string[]): number {
  const levels = ['understand', 'apply', 'analyze', 'evaluate', 'create'];
  if (!codes.length) return 2;
  const capacity = Math.min(...codes.flatMap(code => {
    const focuses = earlyUnits[code];
    if (!focuses?.length) return [philosophyCaseCapacity(code) ?? 2];
    return focuses.flatMap(focus => {
      const tasks = earlyUnitTasks(focus);
      return levels.map(level => tasks.filter(task => task.level === level).length);
    });
  }));
  return 2 * Math.floor(capacity / 2);
}

const philosophyExamEngine: ExamContentEngine = Object.freeze({
  awaitsContentApproval: (code: string, datasetVersion: string) => ['2026.1', '2026.2'].includes(datasetVersion) && (pendingPhilosophyOutcomes as readonly string[]).includes(code),
  supportsLevelDistribution: true,
  variantPoolFor: philosophyVariantPoolFor,
  variantPool: Math.min(PHILOSOPHY_VARIANT_POOL, 2), // Aynı düzeyde iki görev: A ve paralel B için birer görev.
  generate: generatePhilosophyExamContent,
  parallelOrdinal: philosophyParallelOrdinal,
  validTrace: (question: ExamTraceInput) =>
    validPhilosophyExamTrace(question.unitCode, question.outcomeCode, question.componentStep, question.componentDescription, question.datasetVersion),
  covers: philosophyCoversOutcome,
});

// Psikoloji ve Mantık motorları kayıtlıdır ve 4. adımda kapı açıldığı için ürün
// yüzeyine sunulur; resolveExamContentEngine yine de kapıyı denetler. Kayıt,
// aktivasyondan ayrı bir katmandır: aynı ilke package-loader kayıtları için de geçerlidir.
//
// İçerik kapısı ayrıdır: yeni yazılan üretim metinleri öğretmen onayı olmadan
// üretime girmez (awaitsContentApproval).
const psychologyExamEngine: ExamContentEngine = Object.freeze({
  awaitsContentApproval: (code: string, datasetVersion: string) =>
    datasetVersion === "2026.1" && awaitsProductionContentApproval(psychologyBaseCode(code)),
  supportsLevelDistribution: false,
  variantPool: psychologyProductionEngine.variantPool,
  generate: psychologyProductionEngine.generate,
  parallelOrdinal: psychologyProductionEngine.parallelOrdinal,
  validTrace: (question: ExamTraceInput) =>
    psychologyProductionEngine.validTrace(
      question.unitCode,
      question.outcomeCode,
      question.componentStep,
      question.componentDescription,
    ),
  covers: psychologyProductionEngine.covers,
});

const logicExamEngine: ExamContentEngine = Object.freeze({
  awaitsContentApproval: (code: string, datasetVersion: string) =>
    datasetVersion === "2026.1" && awaitsProductionContentApproval(logicBaseCode(code)),
  supportsLevelDistribution: false,
  variantPool: logicProductionEngine.variantPool,
  generate: logicProductionEngine.generate,
  parallelOrdinal: logicProductionEngine.parallelOrdinal,
  validTrace: (question: ExamTraceInput) =>
    logicProductionEngine.validTrace(
      question.unitCode,
      question.outcomeCode,
      question.componentStep,
      question.componentDescription,
    ),
  covers: logicProductionEngine.covers,
});

const engines: Readonly<Record<string, ExamContentEngine>> = Object.freeze({
  sociology: sociologyExamEngine,
  philosophy: philosophyExamEngine,
  psychology: psychologyExamEngine,
  logic: logicExamEngine,
});

// Her motorun ait olduğu veri seti sürümü (aktivasyon kapısı bu sürümle eşleşir).
const engineDatasetVersions: Readonly<Record<string, string>> = Object.freeze({
  philosophy: "2026.1",
  sociology: "2026.1",
  psychology: "2026.1",
  logic: "2026.1",
});

export function resolveExamContentEngine(subjectCode: string): ExamContentEngine | null {
  const normalized = subjectCode.trim().toLocaleLowerCase("en-US");
  const engine = engines[normalized];
  if (!engine) return null;
  // Aktivasyon kapısı: motor kayıtlı olabilir ama kapı kapalıyken ürün yüzeyine sunulmaz.
  if (!runtimePackageActivated(normalized, engineDatasetVersions[normalized])) return null;
  return engine;
}

// Sınav akışında kullanılacak üretici: ders kaydı varsa VE seçimdeki her çıktı doğrulanmış içerikle kapsanıyorsa.
// Aksi hâlde null döner ve akış şablon üretimiyle çalışır. Bileşen ve testler aynı kuralı kullanır.
export function activeExamContentEngine(subjectCode: string, datasetVersion: string, outcomeCodes: readonly string[]): ExamContentEngine | null {
  const engine = resolveExamContentEngine(subjectCode);
  if (!engine || !outcomeCodes.length) return null;
  return outcomeCodes.every((code) => engine.covers(code, datasetVersion) && !engine.awaitsContentApproval(code, datasetVersion)) ? engine : null;
}
