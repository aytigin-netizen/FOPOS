#!/usr/bin/env node
// FOPOS — Felsefe sınav kâğıdı soru tekrarı ölçümü.
//
// KÖK NEDEN ÖLÇÜMÜ: Sınav havuzu, seçimdeki çıktıların EN DÜŞÜK varyant kapasitesidir
// (philosophyVariantPoolFor). Bir çıktı düzey başına 2 göreften az taşıyorsa havuz 2'ye
// düşer ve belirtkede yalnız BİR A/B çifti üretilebilir; ikinci kazımada "Önceki sorularla
// sınav oluştur" yolu aynı bandı döndürür ve kâğıt birebir aynı çıkar.
//
// Kullanım: node --experimental-strip-types scripts/measure-question-repetition.mjs
import { resolveExamContentEngine } from '../app/modules/exam-builder/exam-content-engine.ts';
import { getCurriculumContext } from '../app/data/curriculum-runtime.ts';
import { earlyUnits, earlyUnitTasks } from '../app/modules/exam-builder/philosophy-early-units-2026.ts';
import { philosophyCaseCapacity } from '../app/modules/exam-builder/philosophy-exam-content-2026.ts';
import { planExamReservation } from '../app/core/exam-variant-reservation.ts';

const LEVELS = ['understand', 'apply', 'analyze', 'evaluate', 'create'];
const engine = resolveExamContentEngine('philosophy');
if (!engine) throw new Error('Felsefe sınav motoru etkin değil.');

// --- Ölçüm yardımcıları ---
const normalize = (text) => text
  .toLocaleLowerCase('tr')
  .replace(/[’‘]/g, "'")
  .replace(/[“”"]/g, ' ')
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim();
const tokens = (text) => normalize(text).split(' ').filter(Boolean);
const similarity = (a, b) => {
  const A = new Set(tokens(a));
  const B = new Set(tokens(b));
  if (!A.size || !B.size) return 0;
  let shared = 0;
  for (const t of A) if (B.has(t)) shared++;
  return shared / Math.max(A.size, B.size);
};

// Sınav üretiminin çekirdeği: ExamBuilder.generate() + makeB() ile aynı ordinal matematiği.
function produce(round, plan) {
  const usedByOutcome = new Map();
  const A = [];
  const baseByOutcome = new Map();
  for (const row of plan) {
    const outcome = row.outcome;
    const components = outcome.processComponents?.length ?? 0;
    for (let i = 0; i < row.count; i++) {
      const base = baseByOutcome.get(outcome.code) ?? 0;
      baseByOutcome.set(outcome.code, base + 1);
      const ordinal = base + 2 * round * components;
      const generated = engine.generate({
        unitCode: outcome.unitCode, outcomeCode: outcome.code, ordinal, kind: 'text',
        level: row.level, points: 20, datasetVersion: '2026.1', mode: 'standard', profile: 'reading',
      });
      A.push({ unitCode: outcome.unitCode, outcomeCode: outcome.code, ordinal, contentOrdinal: generated.contentOrdinal, text: generated.text, level: generated.level, generationLevel: generated.generationLevel });
      usedByOutcome.set(outcome.code, [...(usedByOutcome.get(outcome.code) ?? []), generated.contentOrdinal]);
    }
  }
  const B = [];
  for (const q of [...A].reverse()) {
    const used = usedByOutcome.get(q.outcomeCode);
    const ordinal = engine.parallelOrdinal(q.unitCode, q.outcomeCode, q.contentOrdinal, used, q.level, q.generationLevel);
    used.push(ordinal);
    const generated = engine.generate({
      unitCode: plan.find((row) => row.outcome.code === q.outcomeCode).outcome.unitCode,
      outcomeCode: q.outcomeCode, ordinal, kind: 'text', level: q.level, points: 20,
      datasetVersion: '2026.1', mode: 'standard', profile: 'reading',
    });
    B.push({ outcomeCode: q.outcomeCode, ordinal, text: generated.text });
  }
  return { A, B };
}

const ctx = getCurriculumContext('philosophy', undefined, '2026.1');
const outcomeOf = (code) => {
  const unit = ctx.units.find((u) => u.outcomes.some((o) => o.code === code));
  const outcome = unit?.outcomes.find((o) => o.code === code);
  if (!unit || !outcome) throw new Error('Çıktı bulunamadı: ' + code);
  return { ...outcome, unitCode: unit.code };
};

// --- 1) Çıktı başına kapasite ---
console.log('=== 1) FELSEFE ÇIKTI BAŞINA VARYANT KAPASİTESİ (düzey başına görev sayısı) ===');
const capacities = [];
for (const unit of ctx.units) {
  for (const outcome of unit.outcomes) {
    const focuses = earlyUnits[outcome.code];
    const perLevel = focuses?.length
      ? focuses.map((focus) => LEVELS.map((level) => earlyUnitTasks(focus).filter((task) => task.level === level).length).join('/')).join(' | ')
      : 'vaka kapasitesi=' + philosophyCaseCapacity(outcome.code);
    const pool = engine.variantPoolFor([outcome.code]);
    capacities.push({ code: outcome.code, pool, rounds: Math.floor(pool / 2) });
    const flag = pool <= 2 ? '  <== DAR: yalnız BİR A/B çifti' : '';
    console.log(outcome.code.padEnd(13), 'bileşen=' + String(outcome.processComponents?.length ?? 0).padEnd(2), 'havuz=' + String(pool).padEnd(2), 'farklı kâğıt=' + Math.floor(pool / 2), '|', perLevel, flag);
  }
}
const narrow = capacities.filter((c) => c.pool <= 2);
console.log('\nDAR çıktılar (' + narrow.length + '):', narrow.map((c) => c.code).join(', ') || 'yok');

// --- 2) Kapsam başına kaç farklı kâğıt üretilebilir ---
const SCOPES = [
  { label: '10-A öğretmen kâğıdı (ekli kitapçık: 10.2.1×2, 10.2.2×3, 10.3.1×3)', codes: ['FEL.10.2.1', 'FEL.10.2.2', 'FEL.10.3.1'], counts: [2, 3, 3] },
  { label: '10. sınıf tam kapsam (10.1.1–10.9.1)', codes: capacities.filter((c) => c.code.startsWith('FEL.10.')).map((c) => c.code), counts: null },
  { label: '11. sınıf tam kapsam', codes: capacities.filter((c) => c.code.startsWith('FEL.11.')).map((c) => c.code), counts: null },
  { label: 'yalnız 10.3.1', codes: ['FEL.10.3.1'], counts: [3] },
];
console.log('\n=== 2) KAPSAM BAŞINA FARKLI KÂĞIT SAYISI ===');
for (const scope of SCOPES) {
  const pool = engine.variantPoolFor(scope.codes);
  const maxRound = Math.floor(pool / 2);
  const limiting = scope.codes.filter((code) => engine.variantPoolFor([code]) === pool);
  console.log(scope.label);
  console.log('   havuz=' + pool, 'farklı kâğıt=' + maxRound, 'dar çıktı=' + (pool <= 2 ? limiting.join(', ') : 'yok'));
  const plan = scope.codes.map((code, index) => ({ outcome: outcomeOf(code), count: scope.counts ? scope.counts[index] : 1, level: 'understand' }));
  const first = produce(0, plan);
  const reuse = planExamReservation(maxRound, 0, 1, maxRound, true);
  const second = produce(reuse.start, plan);
  const firstTexts = [...first.A, ...first.B].map((q) => q.text);
  const secondTexts = [...second.A, ...second.B].map((q) => q.text);
  const repeated = firstTexts.filter((text) => secondTexts.includes(text)).length;
  console.log('   1. kazımadan sonraki üretim: ' + (reuse.reused ? 'YENİDEN KULLANIM' : 'taze') + ' | 1. kâğıtla birebir aynı soru=' + repeated + '/' + firstTexts.length);
  console.log('   ' + (reuse.identical
    ? 'Havuzda TEK bant var: yeni bir kâğıt üretilemiyor, dönen kâğıt önceki kâğıdın BİREBİR aynısı.'
    : 'Havuzda birden çok bant var: yeniden kullanım daha önce basılmış bir bant döndürür, kâğıt yeni değildir.'));
  const pairs = first.A.map((a) => {
    let best = 0;
    for (const b of first.B) best = Math.max(best, similarity(a.text, b.text));
    return { code: a.outcomeCode, score: best };
  });
  const near = pairs.filter((p) => p.score >= 0.6);
  console.log('   A/B yakın-ayni soru çifti (>=%60): ' + near.length + '/' + pairs.length + (near.length ? ' → ' + near.map((p) => p.code + ' %' + Math.round(p.score * 100)).join(', ') : ''));
}
console.log('\nÖlçüm tamam.');
