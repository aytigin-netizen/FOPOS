import psychologySource from "../../../app/modules/annual-plan/psychology-annual-source-2026.json" with { type: "json" };
import { psychology2026Package } from "../../../src/curriculum-packages/psychology-2026.ts";
import { baseCurriculumCode } from "../../../src/core/curriculum/grade-stamped-codes.ts";
import {
  buildProductionWeeklyContent,
  getProductionUnitWeekFocus,
  getProductionWeeklyContent,
  type ProductionWeeklyContent,
} from "./production-weekly-content-2026.ts";
import { psychologyWeeklyContentSource } from "./psychology-weekly-content-data-2026.ts";

// Psikoloji haftalık ders içeriği.
//
// Hafta sayısı program kuralından (haftalık 2 ders saati) türetilir; eksik veya fazla
// hafta fail-closed olarak reddedilir. İçerik TEMEL ünite koduyla (PSK.1) yazılır,
// sınıf damgalı kod karşılığı temel kodla eşleştirilir.

const PREFIX = "PSK";
const weeklyHours = psychologySource.weeklyHours;

const unitWeekCounts: Record<string, number> = {};
for (const unit of psychology2026Package.units) {
  if (unit.grade !== psychology2026Package.manifest.defaultGrade) continue;
  unitWeekCounts[baseCurriculumCode(unit.code, PREFIX)] = Math.ceil(
    unit.durationHours / weeklyHours,
  );
}

export const psychologyWeeklyContent: Readonly<
  Record<string, readonly ProductionWeeklyContent[]>
> = buildProductionWeeklyContent(psychologyWeeklyContentSource, unitWeekCounts);

export function getPsychologyUnitWeekFocus(
  unitCode: string,
  week: number,
): string | null {
  return getProductionUnitWeekFocus(psychologyWeeklyContent, unitCode, week, PREFIX);
}

export function getPsychologyWeeklyContent(
  outcomeCode: string,
  week: number,
): ProductionWeeklyContent | null {
  return getProductionWeeklyContent(psychologyWeeklyContent, outcomeCode, week, PREFIX);
}
