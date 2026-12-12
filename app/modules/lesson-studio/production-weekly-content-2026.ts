import { baseCurriculumCode } from "../../../src/core/curriculum/grade-stamped-codes.ts";

// Psikoloji ve Mantık için ortak haftalık ders içeriği altyapısı.
//
// Haftalık içerik, ünitenin haftalık ders saati program kuralından türetilen hafta
// sayısı kadar olmalıdır (hafta başına 2 ders saati). Eksik veya fazla hafta
// fail-closed olarak reddedilir.
//
// İçerik sınıfsız (temel) ünite koduyla yazılır: PSK.1 / PSK.2 … ve MAN.1 / MAN.2 …
// Sınıf damgalı kod (PSK.10.1) karşılığı temel kodla eşleştirilir.

export type ProductionWeeklyContent = {
  title: string;
  concepts: string;
  inquiry: string;
  discussion: string;
  application: string;
  evidence: string;
};

export type ProductionWeeklyTuple = readonly [
  string,
  string,
  string,
  string,
  string,
  string,
];

export const productionWeeklyFields = [
  "title",
  "concepts",
  "inquiry",
  "discussion",
  "application",
  "evidence",
] as const;

export function buildProductionWeeklyContent(
  source: Readonly<Record<string, readonly ProductionWeeklyTuple[]>>,
  unitWeekCounts: Readonly<Record<string, number>>,
): Readonly<Record<string, readonly ProductionWeeklyContent[]>> {
  const built: Record<string, readonly ProductionWeeklyContent[]> = {};
  for (const [unitCode, items] of Object.entries(source)) {
    const expected = unitWeekCounts[unitCode];
    if (expected === undefined) {
      throw new Error(`${unitCode} için hafta sayısı tanımlı değil.`);
    }
    if (items.length !== expected) {
      throw new Error(
        `${unitCode} için ${expected} haftalık içerik bekleniyordu; ${items.length} bulundu.`,
      );
    }
    built[unitCode] = Object.freeze(
      items.map(
        ([title, concepts, inquiry, discussion, application, evidence]) =>
          Object.freeze({
            title,
            concepts,
            inquiry,
            discussion,
            application,
            evidence,
          }),
      ),
    );
    for (const [index, content] of built[unitCode].entries()) {
      for (const field of productionWeeklyFields) {
        if (!content[field] || content[field].trim().length === 0) {
          throw new Error(
            `${unitCode} ${index + 1}. haftanın ${field} alanı zorunludur.`,
          );
        }
      }
    }
  }
  for (const unitCode of Object.keys(unitWeekCounts)) {
    if (!built[unitCode]) {
      throw new Error(`${unitCode} için haftalık içerik bulunamadı.`);
    }
  }
  return Object.freeze(built);
}

export function getProductionUnitWeekFocus(
  built: Readonly<Record<string, readonly ProductionWeeklyContent[]>>,
  unitCode: string,
  week: number,
  prefix: string,
): string | null {
  const base = baseCurriculumCode(unitCode, prefix);
  const weeks = built[base] ?? built[unitCode];
  if (!weeks) return null;
  const content = weeks[week - 1];
  if (!content) return null;
  return `${content.title} • ${content.concepts}`;
}

// Çıktı kodundan ünite kodu: PSK.2.1 -> PSK.2, MAN.4.6 -> MAN.4
export function unitCodeOfOutcome(
  outcomeCode: string,
  prefix: string,
): string {
  const base = baseCurriculumCode(outcomeCode, prefix);
  const parts = base.split(".");
  return parts.slice(0, -1).join(".");
}

// Ürün görünürlüğü için: çıktı kodu + ünite içi hafta -> haftalık içerik.
export function getProductionWeeklyContent(
  built: Readonly<Record<string, readonly ProductionWeeklyContent[]>>,
  outcomeCode: string,
  week: number,
  prefix: string,
): ProductionWeeklyContent | null {
  const unitCode = unitCodeOfOutcome(outcomeCode, prefix);
  return built[unitCode]?.[week - 1] ?? null;
}
