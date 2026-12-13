import type {
  CurriculumPackage,
  CurriculumPackageSelector,
} from "./package-types.ts";
import { philosophy2026Package } from "../../curriculum-packages/philosophy-2026.ts";\nimport { philosophy2026_2Package } from "../../curriculum-packages/philosophy-2026-2.ts";
import { validateCurriculumPackage } from "./validation.ts";
import { sociology2026Package } from "../../curriculum-packages/sociology-2026.ts";
import { logic2026Package } from "../../curriculum-packages/logic-2026.ts";
import { psychology2026Package } from "../../curriculum-packages/psychology-2026.ts";
import { runtimePackageActivated, runtimePackageActivationEntry } from "./runtime-activation.ts";

export function curriculumDatasetKey(selector: CurriculumPackageSelector): string {
  if (!selector) {
    throw new Error("Müfredat paketi için branş ve veri seti sürümü gereklidir.");
  }
  const disciplineCode = selector.disciplineCode
    .trim()
    .toLocaleLowerCase("en-US");
  const datasetVersion = selector.datasetVersion.trim();
  if (!disciplineCode || !datasetVersion) {
    throw new Error("Müfredat paketi için branş ve veri seti sürümü gereklidir.");
  }
  return `${disciplineCode}@${datasetVersion}`;
}

// Kayıt, aktivasyon değildir: Psikoloji ve Mantık paketleri de kayıtlıdır ve 4. adımda
// aktivasyon kapısı açık olduğu için loadPackage onları yükler (bkz. runtime-activation.ts).
// Kayıt defteri kapıdan bağımsızdır: kapı kapalı bir paket kayıtlı kalır ama yüklenmez.
const packages: Readonly<Record<string, CurriculumPackage>> = Object.freeze({
  [curriculumDatasetKey({ disciplineCode: "philosophy", datasetVersion: "2026.1" })]: philosophy2026Package,\n  [curriculumDatasetKey({ disciplineCode: "philosophy", datasetVersion: "2026.2" })]: philosophy2026_2Package,
  [curriculumDatasetKey({ disciplineCode: "sociology", datasetVersion: "2026.1" })]: sociology2026Package,
  [curriculumDatasetKey({ disciplineCode: "psychology", datasetVersion: "2026.1" })]: psychology2026Package,
  [curriculumDatasetKey({ disciplineCode: "logic", datasetVersion: "2026.1" })]: logic2026Package,
});

// Kayıtlı paket anahtarları: yüklemeden listeler. Aktivasyon kapısının kapalı olduğu
// branşlarda da kayıt görünür; böylece "kayıt var ama kapı kapalı" durumu ölçülebilir.
// 4. adımda dört paketin de kapısı açıktır.
export function registeredRuntimePackageKeys(): readonly string[] {
  return Object.keys(packages);
}

export function loadPackage(selector: CurriculumPackageSelector): CurriculumPackage {
  const key = curriculumDatasetKey(selector);
  const curriculumPackage = packages[key];
  if (!curriculumPackage) {
    throw new Error(`${key} için müfredat paketi bulunamadı.`);
  }
  // Aktivasyon kapısı: paket kayıtlı olsa da kapı kapalıysa yüklenmez. Bu, ürün
  // yüzeyini (ders seçimi, sınav üretimi, belge üretimi) kapalı tutar.
  if (
    !runtimePackageActivated(
      curriculumPackage.manifest.discipline.code,
      curriculumPackage.manifest.datasetVersion,
    )
  ) {
    throw new Error(
      `${key} çalışma zamanı paketi aktivasyon kapısı kapalı (${runtimePackageActivationEntry(key)}); paket kayıtlı ama ürün yüzeyi açılmadı.`,
    );
  }
  return validateCurriculumPackage(structuredClone(curriculumPackage));
}
