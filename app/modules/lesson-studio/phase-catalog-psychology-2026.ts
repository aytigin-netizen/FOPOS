import { psychology2026Package } from "../../../src/curriculum-packages/psychology-2026.ts";
import { baseCurriculumCode } from "../../../src/core/curriculum/grade-stamped-codes.ts";
import {
  buildProductionPhaseCatalog,
  type ProductionLessonFlow,
} from "./production-phase-catalog-2026.ts";
import { psychologyLessonFlows } from "./psychology-lesson-flows-2026.ts";

// Psikoloji ders içi akış kataloğu.
//
// Program sınıfa özgü çıktı kodu içermez; paket aynı akışı 10/11/12 için sınıf damgalı
// kopyalar olarak taşır. Akış tanımları TEMEL çıktı koduyla (PSK.1.1) yazılır;
// katalog paket koduyla (PSK.11.1.1) eşleştirilir.
//
// Her akış dokuz aşamalıdır ve toplam 80 dakikadır (validatePhaseCatalog doğrular).

const PREFIX = "PSK";

const flowsByPackageCode: Record<string, ProductionLessonFlow> = {};
for (const unit of psychology2026Package.units) {
  for (const outcome of unit.outcomes) {
    const base = baseCurriculumCode(outcome.code, PREFIX);
    const flow = psychologyLessonFlows[base];
    if (!flow) {
      throw new Error(
        `${outcome.code} için ders içi akış tanımı bulunamadı (${base}).`,
      );
    }
    flowsByPackageCode[outcome.code] = flow;
  }
}

export const psychologyPhaseCatalog2026 = buildProductionPhaseCatalog(
  flowsByPackageCode,
  {
    discussion: "Psikolojik Muhakeme",
    application: "Vaka İncelemesi ve Uygulama",
    inquiry:
      "Sorunun temel varsayımlarını, olası yanıtlarını ve bu yanıtların etkilerini sorgular.",
    evaluation:
      "Yanıtını bir kavram, bir gözlem ve bir gerekçeyle destekler; dönütle düzeltir.",
  },
  Object.keys(flowsByPackageCode),
);
