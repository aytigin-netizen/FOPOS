import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { resolveExamContentEngine } from '../app/modules/exam-builder/exam-content-engine.ts';
import { getCurriculumContext } from '../app/data/curriculum-runtime.ts';
import { planExamReservation } from '../app/core/exam-variant-reservation.ts';
import { grade10PoolContentApproval } from '../app/modules/exam-builder/philosophy-early-units-2026.ts';

// Sınav kâğıdı soru tekrarı sözleşmesi.
//
// ÖLÇÜLEN KÖK NEDEN (bkz. scripts/measure-question-repetition.mjs): Sınav havuzu, seçimdeki
// çıktıların EN DÜŞÜK varyant kapasitesidir. Düzey başına 2 görevi olan bir çıktı (FEL.10.1.1,
// FEL.10.2.2, FEL.11.3.2) havuzu 2'ye düşürür ve belirtkede yalnız BİR A/B çifti üretilebilir.
// Havuz tükenince "Önceki sorularla sınav oluştur" yolu aynı bandı döndürür: ikinci kazımada
// 16/16 soru birebir aynı çıkar (ölçüm 30 Aralık 2026).
//
// SÖZLEŞME:
//   S1 — Hiçbir felsefe çıktısı tek A/B çiftine düşmez; her çıktı en az 4 farklı A/B kâğıdı sağlar.
//   S2 — Bir kapsamın havuzu, o kapsamdaki en dar çıktının kapasitesidir; dar çıktı kapsamdan
//        çıkarılınca kapasite artar (öğretmenin çözüm yolu).
//   S3 — Havuz tükendiğinde yeniden kullanım "birebir aynı" kâğıdı sessizce vermez; durum bildirilir.
//   S4 — Dört farklı A/B kâğıdı, birbirinin birebir aynı sorusunu içermez.

const engine = resolveExamContentEngine('philosophy');
assert.ok(engine, 'felsefe sınav motoru etkin olmalı');
const ctx = getCurriculumContext('philosophy', undefined, '2026.1');
const source = readFileSync(new URL('../app/modules/exam-builder/ExamBuilder.tsx', import.meta.url), 'utf8');
const prefix = stripTypeScriptTypes(source.slice(0, source.indexOf('export default function')).replace(/import[\s\S]*?from\s+"[^"]+";/g, ''));
const generate = stripTypeScriptTypes(source.slice(source.indexOf('  function generate('), source.indexOf('  function update(')));
const makeB = stripTypeScriptTypes(source.slice(source.indexOf('  function makeB()'), source.indexOf('  async function approveExamDecision(')));

const outcomeOf = (code) => {
  const unit = ctx.units.find((u) => u.outcomes.some((o) => o.code === code));
  const outcome = unit?.outcomes.find((o) => o.code === code);
  assert.ok(unit && outcome, 'çıktı bulunamadı: ' + code);
  return { ...outcome, unitCode: unit.code };
};

// Üretimin çekirdeği (ExamBuilder.generate + makeB) birebir çalıştırılır.
function produce(round, plan) {
  const selectedRows = plan.map((row) => ({ ...row.outcome, unitCode: row.outcome.unitCode, questionCount: row.count, questionKind: 'text', cognitiveLevel: 'mixed' }));
  const total = plan.reduce((sum, row) => sum + row.count, 0);
  let questions;
  const bindings = {
    scope: selectedRows, blueprintRows: selectedRows, blueprintValid: true, blueprintTotal: total, count: total,
    textRatio: 100, gradeUnits: ctx.units, kind: 'text', engine,
    variantPool: engine.variantPoolFor(selectedRows.map((row) => row.code)),
    historyReady: true, effectiveVariantRound: round,
    setQuestions: (value) => { questions = value; }, setBooklet() {}, invalidateApproval() {},
    window: { setTimeout() {} }, resultsRef: { current: null },
    createId: () => crypto.randomUUID(), datasetVersion: '2026.1', mode: 'standard', bep: 'reading',
  };
  new Function(...Object.keys(bindings), prefix + '\n' + generate + '\ngenerate();')(...Object.values(bindings));
  const parallel = {
    questions, engine, createId: bindings.createId, datasetVersion: '2026.1', mode: 'standard', bep: 'reading',
    setQuestions: (fn) => { questions = fn(questions); }, setBooklet() {}, invalidateApproval() {},
    setOperationMessage: (message) => { throw new Error(message); }, operationErrorMessage: (error) => error.message,
  };
  new Function(...Object.keys(parallel), prefix + '\n' + makeB + '\nmakeB();')(...Object.values(parallel));
  return questions;
}

const philosophyOutcomes = ctx.units.flatMap((unit) => unit.outcomes.map((outcome) => outcome.code));

test('S1 — hiçbir felsefe çıktısı tek A/B çiftine düşmez; her çıktı en az 4 farklı kâğıt sağlar', () => {
  const narrow = philosophyOutcomes.filter((code) => engine.variantPoolFor([code]) < 8);
  assert.deepEqual(narrow, [], 'dar çıktılar (düzey başına 2 görev) havuzu 2\'ye düşürüyor: ' + narrow.join(', '));
  for (const code of philosophyOutcomes) {
    assert.ok(engine.variantPoolFor([code]) >= 8, code + ' havuzu yetersiz: ' + engine.variantPoolFor([code]));
  }
});

test('11. sınıf örnek senaryo havuzu her hedef çıktıda en az 5 farklı A/B turu sağlar', () => {
  for (const code of ['FEL.11.1.1', 'FEL.11.1.2', 'FEL.11.2.1', 'FEL.11.2.2', 'FEL.11.3.1', 'FEL.11.3.2']) {
    assert.ok(engine.variantPoolFor([code]) >= 10, code + ' ek havuz sonrası kapasite 10 altında: ' + engine.variantPoolFor([code]));
  }
});

test('S2 — havuz, seçimdeki en dar çıktının kapasitesidir; dar çıktı kapsamdan çıkarılınca kapasite artar', () => {
  // Onay kapısı kalkınca FEL.10.3.1 daralır: "en dar çıktı belirler" kuralı ölçülür.
  const saved = grade10PoolContentApproval['FEL.10.3.1'];
  delete grade10PoolContentApproval['FEL.10.3.1'];
  try {
    assert.equal(engine.variantPoolFor(['FEL.10.3.1']), 2);
    assert.equal(engine.variantPoolFor(['FEL.10.3.1', 'FEL.10.4.1']), 2, 'dar çıktı kapasiteyi düşürmeli');
    assert.equal(engine.variantPoolFor(['FEL.10.4.1']), 8, 'dar çıktı kapsamdan çıkarılınca kapasite artar');
  } finally {
    grade10PoolContentApproval['FEL.10.3.1'] = saved;
  }
  // Öğretmenin kâğıdı artık dar çıktı içermiyor: dört A/B kâğıdı.
  assert.equal(engine.variantPoolFor(['FEL.10.2.1', 'FEL.10.2.2', 'FEL.10.3.1']), 8);
});

test('S3 — tek bantlı havuzda yeniden kullanım "birebir aynı" durumunu bildirir', () => {
  const single = planExamReservation(1, 0, 1, 1, true);
  assert.equal(single.reused, true);
  assert.equal(single.identical, true, 'tek bantta yeniden kullanım aynı kâğıdı üretir; bu bildirilmelidir');
  const wide = planExamReservation(4, 0, 1, 4, true);
  assert.equal(wide.reused, true);
  assert.equal(wide.identical, false, 'havuzda birden çok bant varken dönüşüm mümkündür');
  const fresh = planExamReservation(0, 0, 1, 4, false);
  assert.equal(fresh.reused, false);
  assert.equal(fresh.identical, false);
});

test('S4 — dört farklı A/B kâğıdı birbirinin birebir aynı sorusunu içermez', () => {
  const plan = [
    { outcome: outcomeOf('FEL.10.2.1'), count: 2 },
    { outcome: outcomeOf('FEL.10.2.2'), count: 3 },
    { outcome: outcomeOf('FEL.10.3.1'), count: 3 },
  ];
  const texts = [];
  for (let round = 0; round < 4; round++) {
    const questions = produce(round, plan);
    assert.equal(questions.length, 16, 'A + B kitapçığı 16 soru olmalı');
    for (const booklet of ['A', 'B']) {
      const shown = questions.filter((question) => question.booklet === booklet);
      assert.equal(shown.length, 8);
      assert.equal(shown.reduce((sum, question) => sum + question.points, 0), 100);
    }
    texts.push(...questions.map((question) => question.text));
  }
  assert.equal(new Set(texts).size, texts.length, '64 sorunun hepsi farklı olmalı');
});
