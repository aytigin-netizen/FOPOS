import logicSource from "../../../app/modules/annual-plan/logic-annual-source-2026.json" with { type: "json" };
import { logic2026Package } from "../../../src/curriculum-packages/logic-2026.ts";
import { baseCurriculumCode } from "../../../src/core/curriculum/grade-stamped-codes.ts";
import {
  buildProductionWeeklyContent,
  getProductionUnitWeekFocus,
  getProductionWeeklyContent,
  type ProductionWeeklyContent,
} from "./production-weekly-content-2026.ts";
import { logicWeeklyContentSource } from "./logic-weekly-content-data-2026.ts";

// Mantık haftalık ders içeriği.
//
// Hafta sayısı program kuralından (haftalık 2 ders saati) türetilir; eksik veya fazla
// hafta fail-closed olarak reddedilir. İçerik TEMEL ünite koduyla (MAN.1) yazılır,
// sınıf damgalı kod karşılığı temel kodla eşleştirilir.

const PREFIX = "MAN";
const weeklyHours = logicSource.weeklyHours;

const unitWeekCounts: Record<string, number> = {};
for (const unit of logic2026Package.units) {
  if (unit.grade !== logic2026Package.manifest.defaultGrade) continue;
  unitWeekCounts[baseCurriculumCode(unit.code, PREFIX)] = Math.ceil(
    unit.durationHours / weeklyHours,
  );
}

export const logicWeeklyContent: Readonly<
  Record<string, readonly ProductionWeeklyContent[]>
> = buildProductionWeeklyContent(logicWeeklyContentSource, unitWeekCounts);

export function getLogicUnitWeekFocus(
  unitCode: string,
  week: number,
): string | null {
  return getProductionUnitWeekFocus(logicWeeklyContent, unitCode, week, PREFIX);
}

export function getLogicWeeklyContent(
  outcomeCode: string,
  week: number,
): ProductionWeeklyContent | null {
  return getProductionWeeklyContent(logicWeeklyContent, outcomeCode, week, PREFIX);
}
