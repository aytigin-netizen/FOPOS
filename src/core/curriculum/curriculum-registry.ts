import { loadPackage } from "./package-loader.ts";
import { runtimePackageActivated } from "./runtime-activation.ts";
import type { CurriculumPackage, Discipline } from "./package-types.ts";

export type CurriculumRegistration = {
  discipline: Discipline;
  datasetVersion: string;
  supportedGrades: Array<10 | 11 | 12>;
  load: () => CurriculumPackage;
};

const registrations = new Map<string, CurriculumRegistration>([
  [
    "philosophy@2026.2",
    {
      discipline: { code: "philosophy", name: "Felsefe" },
      datasetVersion: "2026.2",
      supportedGrades: [10, 11],
      load: () => loadPackage({ disciplineCode: "philosophy", datasetVersion: "2026.2" }),
    },
  ],
  [
    "philosophy@2026.1",
    {
      discipline: { code: "philosophy", name: "Felsefe" },
      datasetVersion: "2026.1",
      supportedGrades: [10, 11],
      load: () => loadPackage({ disciplineCode: "philosophy", datasetVersion: "2026.1" }),
    },
  ],
  [
    "sociology@2026.1",
    {
      discipline: { code: "sociology", name: "Sosyoloji" },
      datasetVersion: "2026.1",
      supportedGrades: [11, 12],
      load: () => loadPackage({ disciplineCode: "sociology", datasetVersion: "2026.1" }),
    },
  ],
  // Psikoloji ve Mantık 4. adımda kayıtlı VE kapısı açıktır:
  // listRegisteredDisciplines() ve supportedGradesForDiscipline() yalnız kapısı açık
  // branşları döndürür; bu yüzden dört ders de öğretmen ürün yüzeyinde görünür.
  [
    "psychology@2026.1",
    {
      discipline: { code: "psychology", name: "Psikoloji" },
      datasetVersion: "2026.1",
      supportedGrades: [10, 11, 12],
      load: () => loadPackage({ disciplineCode: "psychology", datasetVersion: "2026.1" }),
    },
  ],
  [
    "logic@2026.1",
    {
      discipline: { code: "logic", name: "Mantık" },
      datasetVersion: "2026.1",
      supportedGrades: [10, 11, 12],
      load: () => loadPackage({ disciplineCode: "logic", datasetVersion: "2026.1" }),
    },
  ],
]);

// Kapısı açık olan kayıtlar: ürün yüzeyinde görünen branşlar.
function activatedRegistrations(): CurriculumRegistration[] {
  return [...registrations.values()].filter(({ discipline, datasetVersion }) =>
    runtimePackageActivated(discipline.code, datasetVersion),
  );
}

export function listRegisteredDisciplines(): Discipline[] {
  return [...new Map(
    activatedRegistrations().map(({ discipline }) => [discipline.code, discipline]),
  ).values()].map((discipline) => ({ ...discipline }));
}

export function supportedGradesForDiscipline(code: string): Array<10 | 11 | 12> {
  const normalized = code.trim().toLocaleLowerCase("en-US");
  return [...new Set(
    activatedRegistrations()
      .filter(({ discipline }) => discipline.code === normalized)
      .flatMap(({ supportedGrades }) => supportedGrades),
  )].sort((left, right) => left - right) as Array<10 | 11 | 12>;
}

export function getCurriculumRegistration(code: string, datasetVersion: string) {
  const registration = registrations.get(
    `${code.trim().toLocaleLowerCase("en-US")}@${datasetVersion.trim()}`,
  );
  return registration
    ? {
        discipline: { ...registration.discipline },
        datasetVersion: registration.datasetVersion,
        supportedGrades: [...registration.supportedGrades],
        load: registration.load,
      }
    : null;
}
