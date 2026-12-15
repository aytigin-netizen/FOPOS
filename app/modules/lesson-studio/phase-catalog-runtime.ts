import { CurriculumFeatureUnavailableError } from "../../core/curriculum-feature-unavailable.ts";
import { philosophyPhaseCatalog2026 } from "./phase-catalog-2026.ts";
import { philosophyPhaseCatalog2026_2 } from "./phase-catalog-2026-2.ts";
import { sociologyPhaseCatalog2026 } from "./phase-catalog-sociology-2026.ts";
import { psychologyPhaseCatalog2026 } from "./phase-catalog-psychology-2026.ts";
import { logicPhaseCatalog2026 } from "./phase-catalog-logic-2026.ts";
import { runtimePackageActivated } from "../../../src/core/curriculum/runtime-activation.ts";
import { type PhaseCatalog } from "./phase-catalog.ts";

export function phaseCatalogForDataset(
  subjectCode: string,
  datasetVersion: string,
): PhaseCatalog {
  if (subjectCode === "philosophy" && datasetVersion === "2026.1") {
    return philosophyPhaseCatalog2026;
  }
  if (subjectCode === "philosophy" && datasetVersion === "2026.2" && runtimePackageActivated("philosophy", "2026.2")) {
    return philosophyPhaseCatalog2026_2;
  }
  if (
    subjectCode === "philosophy" &&
    datasetVersion === "2026.2" &&
    runtimePackageActivated("philosophy", "2026.2")
  ) {
    return philosophyPhaseCatalog2026;
  }
  if (subjectCode === "sociology" && datasetVersion === "2026.1") {
    return sociologyPhaseCatalog2026;
  }
  // Psikoloji ve Mantık katalogları kayıtlıdır ve 4. adımda kapı açıldığı için
  // ürün yüzeyi açılır; kapı kapalı kalan paket için aşağıdaki hata aynen korunur.
  if (
    subjectCode === "psychology" &&
    datasetVersion === "2026.1" &&
    runtimePackageActivated("psychology", "2026.1")
  ) {
    return psychologyPhaseCatalog2026;
  }
  if (
    subjectCode === "logic" &&
    datasetVersion === "2026.1" &&
    runtimePackageActivated("logic", "2026.1")
  ) {
    return logicPhaseCatalog2026;
  }
  throw new CurriculumFeatureUnavailableError(
    "Ders Tasarım Stüdyosu aşama kataloğu",
    subjectCode,
    datasetVersion,
  );
}
