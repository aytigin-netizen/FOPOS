import { logic2026Package } from "../../../src/curriculum-packages/logic-2026.ts";
import { baseCurriculumCode } from "../../../src/core/curriculum/grade-stamped-codes.ts";
import { createProductionExamContent } from "./production-exam-content-2026.ts";
import { logicProductionContent } from "./logic-production-content-2026.ts";

// Mantık üretim içeriği motoru.
//
// Mantık programı sınıfa özgü çıktı kodu içermez; paket aynı içeriği 10/11/12 için
// sınıf damgalı kopyalar olarak taşır. Üretim içeriği TEMEL çıktı koduyla (MAN.1.1)
// yazılır; paket koduyla eşleştirme motor içinde temel koda indirgenerek yapılır.
//
// İçerik öğretmen incelemesine tabidir: onay kaydı
// (app/modules/exam-builder/production-content-approval.ts) dolmadan üretime girmez.

// MAN.10.1 -> MAN.1 ve MAN.10.1.1 -> MAN.1.1
export function logicBaseCode(code: string): string {
  return baseCurriculumCode(code, "MAN");
}

export const logicProductionEngine = createProductionExamContent({
  subjectCode: "logic",
  disciplineName: "Mantık",
  datasetVersion: logic2026Package.manifest.datasetVersion,
  units: logic2026Package.units,
  content: logicProductionContent,
  baseOutcomeCode: logicBaseCode,
  baseUnitCode: logicBaseCode,
});

export const generateLogicExamContent = logicProductionEngine.generate;
export const logicParallelOrdinal = logicProductionEngine.parallelOrdinal;
export const validLogicExamTrace = logicProductionEngine.validTrace;
