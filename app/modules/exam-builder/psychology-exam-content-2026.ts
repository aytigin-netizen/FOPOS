import { psychology2026Package } from "../../../src/curriculum-packages/psychology-2026.ts";
import { baseCurriculumCode } from "../../../src/core/curriculum/grade-stamped-codes.ts";
import { createProductionExamContent } from "./production-exam-content-2026.ts";
import { psychologyProductionContent } from "./psychology-production-content-2026.ts";

// Psikoloji üretim içeriği motoru.
//
// Psikoloji programı sınıfa özgü çıktı kodu içermez; paket aynı içeriği 10/11/12
// için sınıf damgalı kopyalar olarak taşır. Bu yüzden üretim içeriği TEMEL çıktı
// koduyla (PSK.1.1) yazılır, paket koduyla (PSK.11.1.1) eşleştirme motor içinde
// temel koda indirgenerek yapılır.
//
// İçerik öğretmen incelemesine tabidir: onay kaydı
// (app/modules/exam-builder/production-content-approval.ts) dolmadan üretime girmez.

// PSK.10.1 -> PSK.1 ve PSK.10.1.1 -> PSK.1.1
export function psychologyBaseCode(code: string): string {
  return baseCurriculumCode(code, "PSK");
}

export const psychologyProductionEngine = createProductionExamContent({
  subjectCode: "psychology",
  disciplineName: "Psikoloji",
  datasetVersion: psychology2026Package.manifest.datasetVersion,
  units: psychology2026Package.units,
  content: psychologyProductionContent,
  baseOutcomeCode: psychologyBaseCode,
  baseUnitCode: psychologyBaseCode,
});

export const generatePsychologyExamContent = psychologyProductionEngine.generate;
export const psychologyParallelOrdinal = psychologyProductionEngine.parallelOrdinal;
export const validPsychologyExamTrace = psychologyProductionEngine.validTrace;
