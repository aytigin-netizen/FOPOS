import { logic2026Package } from "../../../src/curriculum-packages/logic-2026.ts";
import { baseCurriculumCode } from "../../../src/core/curriculum/grade-stamped-codes.ts";
import {
  buildProductionPhaseCatalog,
  type ProductionLessonFlow,
} from "./production-phase-catalog-2026.ts";
import { logicLessonFlows } from "./logic-lesson-flows-2026.ts";

// Mantık ders içi akış kataloğu.
//
// Program sınıfa özgü çıktı kodu içermez; paket aynı akışı 10/11/12 için sınıf damgalı
// kopyalar olarak taşır. Akış tanımları TEMEL çıktı koduyla (MAN.1.1) yazılır;
// katalog paket koduyla (MAN.11.1.1) eşleştirilir.
//
// Her akış dokuz aşamalıdır ve toplam 80 dakikadır (validatePhaseCatalog doğrular).

const PREFIX = "MAN";

const flowsByPackageCode: Record<string, ProductionLessonFlow> = {};
for (const unit of logic2026Package.units) {
  for (const outcome of unit.outcomes) {
    const base = baseCurriculumCode(outcome.code, PREFIX);
    const flow = logicLessonFlows[base];
    if (!flow) {
      throw new Error(
        `${outcome.code} için ders içi akış tanımı bulunamadı (${base}).`,
      );
    }
    flowsByPackageCode[outcome.code] = flow;
  }
}

export const logicPhaseCatalog2026 = buildProductionPhaseCatalog(
  flowsByPackageCode,
  {
    discussion: "Mantıksal Çözümleme",
    application: "Örnek Çözümleme ve Uygulama",
    inquiry:
      "Önermeleri birbirine bağlayarak çıkarımın geçerli olup olmadığını sorgular.",
    evaluation:
      "Çözümünü bir kural, bir adım ve bir gerekçeyle destekler; dönütle düzeltir.",
  },
  Object.keys(flowsByPackageCode),
);
