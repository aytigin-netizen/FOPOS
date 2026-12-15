#!/usr/bin/env node
// 10. sınıf ve 11. sınıf görev yuvası envanteri.
//
// Amaç: hangi görev yuvası hâlâ JENERİK şablon kökünü kullanıyor, hangisi
// bileşene özgü? "Havuz tükendi"nin kök nedeni budur: aynı soru kökü iki kez
// üretilir, öğrenciye yeni içerik sunulmaz.
//
// Çalıştırma: node --experimental-strip-types scripts/inventory-early-exam-templates.mjs
// Çıktı: docs/quality/early-exam-template-inventory-<tarih>.json + .md
//
// Ölçüm yöntemi: her odak (focus) için "ilk yuva" karşılaştırması.
// earlyUnitTasks() bir odak için iki şey yapabilir: odak kendi görevlerini
// taşıyorsa onları, taşımıyorsa jenerik 10 şablon görevini üretir.
// Baseline, odak görevleri olmadan çağrıldığında üretilen jenerik bankadır;
// yani "havuz yazılmamış olsaydı bu yuva ne olurdu" sorusunun yanıtı.
// Karşılaştırma yalnız ilk harfin Türkçe büyük harfe çevrilmesi normalleştirilerek
// yapılır; anahtar/ölçüt ayrıca sayılır.

import { writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { earlyUnits, earlyUnitTasks, genericEarlyUnitTasks } from '../app/modules/exam-builder/philosophy-early-units-2026.ts';
import { getCurriculumContext } from '../app/data/curriculum-runtime.ts';
import { resolveExamContentEngine } from '../app/modules/exam-builder/exam-content-engine.ts';

const SOURCE_PATH = 'app/modules/exam-builder/philosophy-early-units-2026.ts';
const DATE = process.argv[2] || new Date().toISOString().slice(0, 10).replace(/-/g, '');
const upper = (value) => value.charAt(0).toLocaleUpperCase('tr') + value.slice(1);
const labels = { understand: 'Anlama', apply: 'Uygulama', analyze: 'Çözümleme', evaluate: 'Değerlendirme', create: 'Oluşturma' };

// Taban, SAF jenerik şablon bankasıdır: odak özel görevleri ve incelenmiş çiftler uygulanmamış hâli.
// (Eski taban aynı odakla çağrıldığı için özel geçersiz kılmaları da içeriyordu; özgün görevleri de "jenerik" diye sayıyordu.)
const genericBank = (focus) => genericEarlyUnitTasks(focus);
const curriculum = getCurriculumContext('philosophy');
const engine = resolveExamContentEngine('philosophy');

const rows = [];
for (const [code, focuses] of Object.entries(earlyUnits)) {
  const unit = curriculum.units.find((candidate) => candidate.outcomes.some((outcome) => outcome.code === code));
  if (!unit) throw new Error(`${code}: müfredatta karşılığı yok`);
  const outcome = unit.outcomes.find((candidate) => candidate.code === code);
  if (outcome.processComponents.length !== focuses.length) {
    throw new Error(`${code}: süreç bileşeni sayısı (${outcome.processComponents.length}) odak sayısıyla (${focuses.length}) uyuşmuyor`);
  }
  for (const [componentIndex, focus] of focuses.entries()) {
    const finalTasks = earlyUnitTasks(focus);
    const baseline = genericBank(focus);
    if (baseline.length !== 10) throw new Error(`${code}: jenerik bank 10 görev olmalı, ${baseline.length} bulundu`);
    for (const [slot, task] of finalTasks.entries()) {
      const base = baseline[slot % baseline.length];
      const poolSlot = slot >= baseline.length;
      const genericStem = !poolSlot && task.stem === upper(base.stem);
      const genericKey = !poolSlot && task.key === base.key;
      const genericCriteria = !poolSlot && JSON.stringify(task.criteria) === JSON.stringify(base.criteria);
      const givesExample = genericStem && slot === 2;
      const givesJudgment = genericStem && slot === 6;
      const ordered = [...finalTasks.filter((item) => item.level === task.level), ...finalTasks.filter((item) => item.level !== task.level)];
      const ordinal = ordered.indexOf(task) * focuses.length + componentIndex;
      const actual = engine.generate({
        unitCode: unit.code,
        outcomeCode: code,
        ordinal,
        level: task.level,
        points: 13,
        kind: 'text',
        datasetVersion: curriculum.datasetVersion,
        mode: 'standard',
        profile: 'reading',
      });
      if (!actual.text.includes(task.stem)) throw new Error(`${code}: yuva üreticide erişilemiyor (${slot})`);
      if (actual.componentStep !== outcome.processComponents[componentIndex].step) {
        throw new Error(`${code}: üretilen bileşen adımı eşleşmiyor (${actual.componentStep})`);
      }
      if (actual.level !== task.level) throw new Error(`${code}: üretilen düzey eşleşmiyor`);
      const points = [...actual.criterion.matchAll(/: (\d+) puan\. Tam:/g)].reduce((sum, match) => sum + Number(match[1]), 0);
      if (points !== 13) throw new Error(`${code}: ölçüt puan toplamı 13 değil (${points})`);
      rows.push({
        id: `${code}/${outcome.processComponents[componentIndex].step}/T${slot}`,
        unitCode: unit.code,
        outcomeCode: code,
        componentIndex,
        componentStep: outcome.processComponents[componentIndex].step,
        focus: focus.focus,
        slot,
        poolSlot,
        level: task.level,
        genericStem,
        genericKey,
        genericCriteria,
        givesExample,
        givesJudgment,
        stem: task.stem,
      });
    }
  }
}

const pending = rows.filter((row) => row.genericStem);
const poolRows = rows.filter((row) => row.poolSlot);
const digest = createHash('sha256').update(
  (await import('node:fs')).readFileSync(SOURCE_PATH, 'utf8'),
).digest('hex');
const revision = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();

const summary = {
  total: rows.length,
  genericStem: pending.length,
  customStem: rows.length - pending.length,
  poolSlots: poolRows.length,
  genericKey: rows.filter((row) => row.genericKey).length,
  genericCriteria: rows.filter((row) => row.genericCriteria).length,
  withFocusPhrase: pending.filter((row) => row.stem.toLocaleLowerCase('tr').includes(row.focus)).length,
  genericEvaluationWithGivenJudgment: pending.filter((row) => row.givesJudgment).length,
  genericApplicationWithGivenExample: pending.filter((row) => row.givesExample).length,
  outcomesWithPendingSlots: [...new Set(pending.map((row) => row.outcomeCode))].sort(),
};

const perOutcome = Object.entries(
  rows.reduce((accumulator, row) => {
    const entry = accumulator[row.outcomeCode] ??= { total: 0, generic: 0, pool: 0, componentSteps: [] };
    entry.total += 1;
    if (row.poolSlot) entry.pool += 1;
    else if (row.genericStem) entry.generic += 1;
    if (!entry.componentSteps.includes(row.componentStep)) entry.componentSteps.push(row.componentStep);
    accumulator[row.outcomeCode] = entry;
    return accumulator;
  }, {}),
).map(([outcomeCode, entry]) => ({ outcomeCode, ...entry }));

const jsonPath = `docs/quality/early-exam-template-inventory-${DATE}.json`;
const mdPath = `docs/quality/early-exam-template-inventory-${DATE}.md`;
writeFileSync(jsonPath, JSON.stringify({
  revision,
  path: SOURCE_PATH,
  sourceSha256: digest,
  method: 'Exact final-versus-generic slot comparison; uppercase normalized only',
  summary,
  perOutcome,
  rows: pending,
}, null, 2) + '\n');

let md = `# Görev yuvası envanteri — jenerik kök ile bileşene özgü kök ayrımı\n\n`;
md += `Tarih: ${DATE}\nKaynak commit: ${revision}\nKaynak: \`${SOURCE_PATH}\`\nKaynak SHA-256: \`${digest}\`\n\n`;
md += `## Sonuç\n\n`;
md += `Toplam **${summary.total} görev yuvasının ${summary.genericStem}'i jenerik şablon kökünü aynen kullanıyor; ${summary.customStem - summary.poolSlots}'i bileşene özgü köke sahip.**\n\n`;
md += `Havuz (onaylı görev bankası) yuvası: **${summary.poolSlots}**.\n\n`;
md += `- Genel kök ve bileşen ifadesi taşıyan: ${summary.withFocusPhrase}.\n`;
md += `- Bileşen ifadesi yerine hazır değerlendirme yargısı taşıyan genel kök: ${summary.genericEvaluationWithGivenJudgment}.\n`;
md += `- Genel uygulama kökünde hazır örnek verilen: ${summary.genericApplicationWithGivenExample}.\n`;
md += `- Başlangıç anahtarını aynen kullanan yuva: ${summary.genericKey}.\n`;
md += `- Başlangıç ölçüt etiketlerini aynen kullanan yuva: ${summary.genericCriteria}.\n\n`;
md += `Anahtar/ölçüt sayıları genel kök sayısına eklenmez. Ortak etiket ya da anahtar kullanımı tek başına\n`;
md += `içerik hatası kanıtı değildir; bu ölçüm şablon kökenini saptar.\n\n`;
md += `## Hâlâ jenerik yuva bulunan çıktılar\n\n`;
md += `${summary.outcomesWithPendingSlots.length ? summary.outcomesWithPendingSlots.join(', ') : '(yok)'}\n\n`;
md += `## Bileşen ve düzey dağılımı\n\n`;
md += `| Öğrenme çıktısı / bileşen | Odak | Anlama | Uygulama | Çözümleme | Değerlendirme | Oluşturma | Kalan |\n|---|---|---:|---:|---:|---:|---:|---:|\n`;
for (const [code, focuses] of Object.entries(earlyUnits)) {
  for (const [index, focus] of focuses.entries()) {
    const own = rows.filter((row) => row.outcomeCode === code && row.componentIndex === index);
    const generic = own.filter((row) => row.genericStem);
    md += `| ${code} / ${own[0]?.componentStep ?? '-'} | ${focus.focus} | ${Object.keys(labels).map((level) => generic.filter((row) => row.level === level).length).join(' | ')} | ${generic.length} |\n`;
  }
}
md += `| **Toplam** | | ${Object.keys(labels).map((level) => pending.filter((row) => row.level === level).length).join(' | ')} | **${pending.length}** |\n\n`;
md += `## Kalan her yuvanın soru kökü\n\n`;
md += `T0–T9 yuva kimliğidir; kitapçık soru numarası değildir. T numarasıyla gerçek ordinal eşleşmez:\n`;
md += `gerçek ordinal, istenen düzeye göre yeniden sıralandığı için hesaplanır.\n\n`;
md += `| Kimlik | Düzey | Görev / risk odağı | Soru kökü |\n|---|---|---|---|\n`;
for (const row of pending) {
  const risk = row.givesJudgment ? 'Hazır değerlendirme yargısı'
    : row.givesExample ? 'Hazır örneği uygulama'
    : row.level === 'create' ? 'Genel yeni ürün yönergesi'
    : row.level === 'understand' ? 'Genel bilgi/özet yönergesi'
    : row.level === 'evaluate' ? 'Genel sonuç/genelleme yönergesi'
    : 'Genel örnek yönergesi';
  md += `| ${row.id} | ${labels[row.level]} | ${risk} | ${row.stem.replaceAll('|', '\\|')} |\n`;
}
md += `\n## Sonraki paketin kapsamı\n\n`;
md += `Jenerik yuva sayısı yüksek çıktılar, bileşene özgü görev yazımının hedefidir. Yönerge–bilişsel\n`;
md += `işlem–anahtar–ölçüt birlikte incelenmelidir; uygulamada verilen örneğin ilişkiyi önceden açıklayıp\n`;
md += `açıklamadığı ve değerlendirmede sonuç yargısının öğrenciye hazır verilip verilmediği öncelikli kontrol\n`;
md += `noktalarıdır. Bu envanter tek başına içerik geliştirmesi ya da canlı dağıtım gerektirmez.\n`;
writeFileSync(mdPath, md);

console.log(JSON.stringify(summary, null, 2));
console.log(`Yazıldı: ${jsonPath}, ${mdPath}`);
