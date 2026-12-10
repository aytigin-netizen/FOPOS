import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { getCurriculumContext } from '../app/data/curriculum-runtime.ts';
import { resolveExamContentEngine } from '../app/modules/exam-builder/exam-content-engine.ts';
import { generatePhilosophyExamReviewContent, philosophyReviewParallelOrdinal, philosophyPoolApproved, philosophyCaseCapacity } from '../app/modules/exam-builder/philosophy-exam-content-2026.ts';
import { grade10PoolContentApproval } from '../app/modules/exam-builder/philosophy-early-units-2026.ts';
import { case1071 } from '../app/modules/exam-builder/philosophy-cases-10-7.ts';
import { grade10Unit71Pool } from '../app/modules/exam-builder/philosophy-grade10-unit7-pool-2026.ts';

// FEL.10.7.1 (Siyaset felsefesi) havuz taslağı: dört bileşende de düzey başına 8 görev
// (şablondan 2 + havuzdan 6). Mevcut 10 şablon görev ve sırası değişmez; vakanın kendi görev
// geçersiz kılmaları (overrides) korunur. Havuz, öğretmen onayı verilene kadar üretime girmez.
const production = resolveExamContentEngine('philosophy');
const engine = { ...production, generate: generatePhilosophyExamReviewContent, parallelOrdinal: philosophyReviewParallelOrdinal };
const LEVELS = ['understand', 'apply', 'analyze', 'evaluate', 'create'];
const CODE = 'FEL.10.7.1';
const unit = getCurriculumContext('philosophy').units.find((u) => u.code === 'F10_U7');
const outcome = unit.outcomes.find((o) => o.code === CODE);
const n = outcome.processComponents.length;
const input = (ordinal, level) => ({ unitCode: 'F10_U7', outcomeCode: CODE, ordinal, level, points: 13, kind: 'open', datasetVersion: '2026.1', mode: 'standard', profile: 'reading' });

// Kanonik program verisi: TYMM izi bu veriyle karşılaştırılır (kendi sabitlerimize göre değil).
const canonical = JSON.parse(readFileSync(new URL('../app/data/felsefe_curriculum_2026.json', import.meta.url), 'utf8'));
const canonicalUnit = canonical.grades['10'].units.find((u) => u.unit_code === 'F10_U7');
const framework = canonicalUnit.competency_framework;

const poolStems = [...readFileSync(new URL('../app/modules/exam-builder/philosophy-grade10-unit7-pool-2026.ts', import.meta.url), 'utf8')
  .matchAll(/t\('[a-z]+',\s*'([^']{25,})'/g)].map((m) => m[1]);
const isPoolStem = (text) => poolStems.some((s) => text.includes(s));

test('FEL.10.7.1 havuzu: dört bileşen × 30 görev, her bileşende düzey başına 6; vakaya bağlı', () => {
  assert.equal(n, 4);
  assert.equal(grade10Unit71Pool.length, 4);
  assert.equal(case1071.pool, grade10Unit71Pool);
  for (const pool of grade10Unit71Pool) {
    assert.equal(pool.length, 30);
    for (const level of LEVELS) assert.equal(pool.filter((task) => task.level === level).length, 6, level);
  }
});

test('FEL.10.7.1 havuzu: kök ve anahtarlar bütün üretilebilir havuzda benzersizdir; yer tutucu sızmaz', () => {
  for (let component = 0; component < n; component++) {
    const stems = new Set(); const keys = new Set(); let count = 0;
    for (const level of LEVELS) for (let v = 0; v < 8; v++) {
      const q = engine.generate(input(v * n + component, level));
      assert.ok(!/undefined|\[object|NaN/.test(q.text + q.answer + q.criterion + q.passage), `${component}/${level}/${v}`);
      stems.add(q.text); keys.add(q.answer); count++;
    }
    assert.equal(count, 40);
    assert.equal(stems.size, 40, `bileşen ${component}: 40 farklı kök`);
    assert.equal(keys.size, 40, `bileşen ${component}: 40 farklı anahtar`);
  }
});

test('FEL.10.7.1 havuzu: düşünür adı, program cümlesi ve bilimsel bulgu iddiası yoktur; kökler soru/emir cümlesidir', () => {
  for (const task of grade10Unit71Pool.flat()) {
    const text = `${task.stem} ${task.key}`;
    assert.doesNotMatch(text, /Platon|Aristoteles|Herakleitos|Parmenides|Descartes|Kant\b|Hegel|Locke|Berkeley|Plutarkhos/, task.stem);
    assert.doesNotMatch(task.stem, /bileşen|kazanım|ortaya koyar|inceler\b.*çerçevesi/i, task.stem);
    assert.doesNotMatch(text, /araştırmalar (göster|kanıtla)|bilim insanları kanıtladı/i, task.stem);
    assert.match(task.stem, /[.?][”)]*$/, task.stem);
    assert.ok(task.stem.length > 40 && task.key.length > 60, task.stem);
  }
});

// Alıntı sadakati (PR #301): havuz kökündeki tırnaklı her ifade (>=25 karakter) vaka metninde
// birebir aynen geçmeli. Kural boş bir güvence değildir: bir alıntı bozulursa kural kırılır
// (mutasyonla sınandı).
test('FEL.10.7.1 havuzu: köklerdeki uzun tırnaklı ifadeler vaka metninde birebir geçer', () => {
  let quoted = 0;
  for (const task of grade10Unit71Pool.flat()) {
    for (const [, text] of task.stem.matchAll(/“([^”]+)”/g)) {
      if (text.length < 25) continue;
      quoted++;
      assert.ok(case1071.context.includes(text), `alıntı vaka metninde yok: ${text}`);
    }
  }
  assert.ok(quoted > 0, 'havuzda en az bir uzun alıntı bulunmalı; kural aksi hâlde boş kalır');
});

// Uygulama görevleri kendi malzemesini kökte taşır: ya "uygula/ayır" kalıbıyla kendi durumunu yazar
// (kalıptan sonra en az iki içerik kelimesi), ya da metne açıkça atıf yapar. Kural boş bir güvence değildir:
// görevin durumu silinirse kural kırılır (mutasyonla sınandı).
const APPLY_VERB = /uygulay[ıi]n[ıi]z|ayır[ıi]n[ıi]z/u;
const APPLY_FILLER = /^(kavram(larını)?|problem(leri)?|ölçüt(ü|ünü)?|görüş(ü|ünü)?|sonucunu|sorunu|şu|bu|ve|ile|için|olarak|şöyle|neye|örneğe|durum(da|uma)?|metindeki|uygulayınız|ayırınız|şeklinde|nasıl|ne|veya)$/u;
const contentWords = (text) => text.split(/\s+/).map((w) => w.replace(/[.,;:?!“”"()’]/gu, '').toLocaleLowerCase('tr')).filter((w) => w.length >= 5 && !APPLY_FILLER.test(w));
function carriesMaterial(stem) {
  const idx = stem.search(APPLY_VERB);
  if (idx >= 0) {
    const after = stem.slice(idx);
    const colon = after.indexOf(':');
    if (colon >= 0 && contentWords(after.slice(colon + 1)).length >= 2) return true;
    return contentWords(stem.slice(Math.max(0, idx - 80), idx)).length >= 2;
  }
  return /Metindeki/u.test(stem) || /“[^”]{25,}”/u.test(stem);
}

test('FEL.10.7.1 havuzu: uygulama görevlerinde uygulanan malzeme kökte kendi içinde verilir', () => {
  for (const task of grade10Unit71Pool.flat().filter((t) => t.level === 'apply')) {
    assert.ok(carriesMaterial(task.stem), `uygulama görevi malzemesini kökte vermiyor: ${task.stem.slice(0, 60)}`);
  }
});

test('FEL.10.7.1 havuzu: değerlendirme görevleri gerekçeli alternatif yanıtı kabul eder', () => {
  for (const task of grade10Unit71Pool.flat().filter((task) => task.level === 'evaluate')) {
    assert.match(task.key, /alternatif yanıtlar kabul edilir|eşdeğer yanıtlar kabul edilir|Her iki yanıt da gerekçeliyse kabul edilir|Gerekçeli değerlendirmeler kabul edilir/, task.stem);
  }
});

test('FEL.10.7.1 havuzu: her görev TYMM izi taşır ve iz kanonik F10_U7 program verisiyle eşleşir', () => {
  const steps = outcome.processComponents.map((component) => component.step);
  assert.deepEqual(steps, ['a', 'b', 'c', 'ç']);
  for (let component = 0; component < n; component++) {
    for (const task of grade10Unit71Pool[component]) {
      assert.ok(task.trace, `bileşen ${component}: ${task.stem.slice(0, 40)} izi yok`);
      assert.equal(task.trace.fieldSkill, framework.field_skills[0]);
      assert.ok(framework.tendencies.includes(task.trace.tendency), task.trace.tendency);
      assert.ok(framework.cross_program_components.values.includes(task.trace.value), task.trace.value);
      assert.ok(framework.cross_program_components.literacy.includes(task.trace.literacy), task.trace.literacy);
      assert.equal(task.trace.processStep, steps[component]);
    }
  }
});

test('FEL.10.7.1 havuzu: TYMM izi dengelidir — dört eğilim, dört değer, iki okuryazarlık becerisi kullanılır', () => {
  const all = grade10Unit71Pool.flat();
  const used = (field) => new Set(all.map((task) => task.trace[field]));
  for (const tendency of framework.tendencies) assert.ok(used('tendency').has(tendency), tendency);
  for (const value of framework.cross_program_components.values) assert.ok(used('value').has(value), value);
  for (const literacy of framework.cross_program_components.literacy) assert.ok(used('literacy').has(literacy), literacy);
  for (let component = 0; component < n; component++) {
    const tasks = grade10Unit71Pool[component];
    assert.ok(new Set(tasks.map((task) => task.trace.tendency)).size >= 2, `bileşen ${component}: eğilim`);
    assert.ok(new Set(tasks.map((task) => task.trace.value)).size >= 2, `bileşen ${component}: değer`);
    assert.ok(new Set(tasks.map((task) => task.trace.literacy)).size >= 2, `bileşen ${component}: okuryazarlık`);
  }
});

// Havuz kapısı: onay kaydı (grade10PoolContentApproval) yazılana kadar havuz üretime girmez.
// FEL.10.7.1 için onay kaydı YOKTUR; üretimde A/B kapasitesi 2'de kalır ve üretilen hiçbir soru
// havuz kökü içermez. (Kapı: tests/philosophy-grade10-pool-approval-gate.test.mjs)
test('FEL.10.7.1 havuzu: kapı kapalı — onay kaydı yok, üretimde A/B kapasitesi 2’de kalır', () => {
  assert.equal(Object.hasOwn(grade10PoolContentApproval, CODE), false, 'havuz onay kaydı yazılmamalı; bu dosya taslaktır');
  assert.equal(philosophyPoolApproved(CODE), false);
  assert.equal(philosophyCaseCapacity(CODE), 2);
  assert.equal(production.variantPoolFor([CODE]), 2);
  for (const level of LEVELS) for (let ordinal = 0; ordinal < 40; ordinal++) {
    assert.equal(isPoolStem(production.generate(input(ordinal, level)).text), false, `${level} ordinal ${ordinal}`);
  }
});

test('FEL.10.7.1 havuzu: onay kaydı eklendiğinde kapı açılır, kaldırılınca yeniden kapanır (kapı bozulmamış)', () => {
  const saved = grade10PoolContentApproval[CODE];
  delete grade10PoolContentApproval[CODE];
  try {
    grade10PoolContentApproval[CODE] = { approvedBy: 'AYTIGIN TEST', approvedAt: '2026-12-10' };
    assert.equal(philosophyPoolApproved(CODE), true);
    assert.equal(philosophyCaseCapacity(CODE), 8);
    assert.equal(production.variantPoolFor([CODE]), 8);
    let seen = 0;
    for (const level of LEVELS) for (let ordinal = 0; ordinal < 160; ordinal++) if (isPoolStem(production.generate(input(ordinal, level)).text)) seen++;
    assert.ok(seen > 0, 'onaylı havuzun görevleri üretimde görünmeli');
  } finally {
    delete grade10PoolContentApproval[CODE];
    if (saved) grade10PoolContentApproval[CODE] = saved;
  }
  assert.equal(philosophyPoolApproved(CODE), false);
  assert.equal(philosophyCaseCapacity(CODE), 2);
  assert.equal(production.variantPoolFor([CODE]), 2);
});

test('FEL.10.7.1 havuzu: inceleme aracı onay bekleyen havuzu öğretmene gösterir', () => {
  const draft = [0, 1, 2, 3].map((component) => engine.generate(input(component * 8 + 8, 'analyze')).text).filter(isPoolStem);
  assert.ok(draft.length >= 1, 'İnceleme üreticisi taslak havuzu göstermeli');
});