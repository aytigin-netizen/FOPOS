import { generatePhilosophyExamReviewContent, philosophyReviewParallelOrdinal } from '../app/modules/exam-builder/philosophy-exam-content-2026.ts';
import assert from 'node:assert/strict';
import test from 'node:test';
import { reviewUnits as earlyUnits, earlyUnitTasks, earlyUnitCriterion } from '../app/modules/exam-builder/philosophy-early-units-2026.ts';
import { grade11CriterionDescriptions, WRITING_CRITERION_LABELS } from '../app/modules/exam-builder/philosophy-grade11-units-2026.ts';
import { resolveExamContentEngine } from '../app/modules/exam-builder/exam-content-engine.ts';
import { getCurriculumContext } from '../app/data/curriculum-runtime.ts';
import { isPlaceholderExamAnswer } from '../app/modules/exam-builder/exam-answer-validation.ts';

const LEVELS = ['understand', 'apply', 'analyze', 'evaluate', 'create'];
const CODES = ['FEL.11.3.1', 'FEL.11.3.2'];
const engine = { ...resolveExamContentEngine('philosophy'), generate: generatePhilosophyExamReviewContent, parallelOrdinal: philosophyReviewParallelOrdinal };
const unit = getCurriculumContext('philosophy', undefined, '2026.1').units.find((u) => u.code === 'F11_U3');
const sum = (c) => [...c.matchAll(/: (\d+) puan\. Tam:/g)].reduce((n, m) => n + Number(m[1]), 0);

test('FEL.11.3: bileşen sayısı müfredatla aynı; her iki çıktının bileşenlerinde 40 görev (11.3.2 havuzu 30 Aralık 2026\'da genişletildi)', () => {
  assert.deepEqual(CODES.map((c) => earlyUnits[c].length), [2, 3]);
  for (const code of CODES) {
    const outcome = unit.outcomes.find((o) => o.code === code);
    assert.equal(earlyUnits[code].length, outcome.processComponents.length);
    earlyUnits[code].forEach((focus, i) => {
      const tasks = earlyUnitTasks(focus);
      const count = 50;
      assert.equal(tasks.length, count, `${code}#${i + 1}`);
      for (const level of LEVELS) assert.equal(tasks.filter((t) => t.level === level).length, count / 5, `${code}#${i + 1} ${level}`);
      assert.equal(new Set(tasks.map((t) => t.stem)).size, count, 'görev kökleri yinelenmemeli');
      assert.equal(new Set(tasks.map((t) => t.key)).size, count, 'cevap anahtarları yinelenmemeli');
      for (const t of tasks) { assert.ok(!isPlaceholderExamAnswer(t.key)); assert.match(t.stem, /[.?]”?$/); assert.equal(new Set(t.criteria).size, 3); }
    });
  }
});

test('FEL.11.3: onaylı gündelik vaka korunur; ikinci çıktı tarihsel bağlam ve düşünür argümanları içerir', () => {
  assert.equal(new Set(earlyUnits['FEL.11.3.1'].map(f => f.context)).size, 1);
  assert.match(earlyUnits['FEL.11.3.1'][0].context, /Derya.*Eren.*Funda/);
  for (const focus of earlyUnits['FEL.11.3.2']) {
    assert.match(focus.context, /Augustinus.*Gazali.*Kierkegaard/);
    assert.match(focus.context, /Antik Çağ.*İslam.*Danimarka/);
    assert.match(focus.context, /Johannes de silentio/);
    assert.doesNotMatch(focus.context, /her gerekçesiz iddia doğrudur/);
  }
});

test('FEL.11.3: her ölçüt etiketinin kendi açıklaması vardır; genel “doğru ve eksiksiz” yedeğine düşülmez', () => {
  for (const code of CODES) earlyUnits[code].forEach((f) => earlyUnitTasks(f).forEach((t) => {
    for (const label of t.criteria) assert.ok(grade11CriterionDescriptions[label], `açıklama yok: ${label}`);
    for (const points of [7, 13, 100]) {
      const criterion = earlyUnitCriterion(points, t.criteria);
      assert.equal(sum(criterion), points);
      assert.doesNotMatch(criterion, /Tam: doğru ve eksiksiz/);
    }
  }));
});

test('FEL.11.3.2 c: yazım görevleri programın 7 ölçütünün 32/32/36 gruplamasını kullanır; sınav toplamı 100', () => {
  const tasks = earlyUnitTasks(earlyUnits['FEL.11.3.2'][2]);
  const writing = tasks.filter((t) => t.criteria[1] === WRITING_CRITERION_LABELS[1]);
  assert.equal(writing.length, 8); assert.ok(writing.every((t) => t.level === 'create'));
  assert.ok(writing.every((t) => t.stem.includes('en az 8 cümlelik')));
  assert.ok(writing.every((t) => /Tek bir doğru metin yoktur/.test(t.key) && /küçültülmüş/.test(t.key)));
  const lines = earlyUnitCriterion(100, writing[0].criteria).split('\n');
  assert.match(lines[0], /: 32 puan\. Tam:/); assert.match(lines[1], /: 32 puan\. Tam:/); assert.match(lines[2], /: 36 puan\. Tam:/);
  for (const points of [1, 7, 13, 25, 100]) assert.equal(sum(earlyUnitCriterion(points, writing[0].criteria)), points);
});

test('FEL.11.3: dört görev kökü bileşen sırasıyla üretilir; B aynı düzeyde farklı görevdir', () => {
  const input = (code, ordinal, level) => ({ unitCode: 'F11_U3', outcomeCode: code, ordinal, level, points: 20, kind: 'text', datasetVersion: '2026.1', mode: 'standard', profile: 'reading' });
  for (const code of CODES) {
    const n = unit.outcomes.find((o) => o.code === code).processComponents.length;
    for (let c = 0; c < n; c++) for (const level of LEVELS) {
      const a = engine.generate(input(code, c, level));
      const ordinal = engine.parallelOrdinal('F11_U3', code, c, [c], a.level, a.generationLevel);
      const b = engine.generate(input(code, ordinal, level));
      assert.equal(a.level, level); assert.equal(b.level, level);
      assert.notEqual(a.text, b.text); assert.notEqual(a.answer, b.answer);
      assert.ok(a.passage.length > 100); assert.equal(a.passage, b.passage);
    }
  }
});

test('FEL.11.3: öğrencinin kurmadığı argümana ya da seçmediği görüşe gönderme yapan görev yok', () => {
  const dangling = /Kurduğunuz argüman|Kendi argümanınız|argümanınızın|Seçtiğiniz görüş|görüşünüz(?!ü)/;
  for (const code of CODES) {
    earlyUnits[code].forEach((focus, i) => {
      for (const t of earlyUnitTasks(focus)) {
        if (!dangling.test(t.stem)) continue;
        // gönderme yalnız aynı görevde önce kurdurulan/yazdırılan bir şeye yapılabilir
        assert.match(t.stem, /(yazınız|kurunuz|seçiniz)[^.]*\./, `${code}#${i + 1}: ${t.stem}`);
        const before = t.stem.split(dangling.exec(t.stem)[0])[0];
        assert.match(before, /yazınız|kurunuz|seçiniz/, `${code}#${i + 1} gönderme öncesinde kurdurma yok: ${t.stem}`);
      }
    });
  }
});

test('FEL.11.3.2 b: oluşturulan argüman aynı görevde kurulur ve tarihsel notla ilişkilendirilir', () => {
  const tasks = earlyUnitTasks(earlyUnits['FEL.11.3.2'][1]);
  for (const task of tasks.filter(t => ['analyze', 'evaluate', 'create'].includes(t.level))) {
    assert.match(task.stem, /öncül ve bir sonuç/);
    assert.match(task.key, /Öncül(?: [12])?:/);
    assert.match(task.key, /Sonuç:/);
    assert.match(task.stem, /Augustinus|Gazali|Kierkegaard|Bergson|İbn Rüşd|Hegel|bilgi not/);
  }
});

test('FEL.11.3.2 c: A/B yazma yönergeleri kısa cevap ve BEP modunda çelişmez; ölçüt konu dışı çevre kavramı istemez', () => {
  for (const mode of ['standard', 'bep']) for (const profile of ['reading', 'writing', 'attention', 'cognitive', 'visual']) for (const kind of ['text', 'short', 'open', 'scenario']) {
    const input = { unitCode: 'F11_U3', outcomeCode: 'FEL.11.3.2', ordinal: 2, level: 'create', points: 100, kind, datasetVersion: '2026.1', mode, profile };
    const a = engine.generate(input);
    const ordinal = engine.parallelOrdinal(input.unitCode, input.outcomeCode, input.ordinal, [input.ordinal], a.level, a.generationLevel);
    const b = engine.generate({ ...input, ordinal });
    for (const q of [a, b]) {
      assert.match(q.text, /en az 8 cümlelik/);
      assert.doesNotMatch(q.text, /Kısa ve öz yanıt veriniz/);
      assert.doesNotMatch(q.criterion, /çevre sorun|doğa|çevre etiği|kamera|teknoloji/);
      assert.match(q.criterion, /en az ikisini/);
      assert.equal(sum(q.criterion), 100);
      assert.match(q.criterion, /: 32 puan\. Tam:/);
    }
    assert.notEqual(a.text, b.text);
  }
});

test('FEL.11.3: gündelik vaka görüşlerinin gerekçe yükü korunur', () => {
  for (const f of earlyUnits['FEL.11.3.1']) for (const t of earlyUnitTasks(f)) {
    if (t.level === 'evaluate' && /(Derya|Eren|Funda)’(?:nın|in)/.test(t.stem))
      assert.match(t.key, /zayıf|çıkmaz|yetersiz|yük|sakınca|sınır/i);
  }
});

test('FEL.11.3.1: üretim ve inceleme aynı on varyantı sunar; A/B kapasitesi dolunca seçim durur', () => {
  const production = resolveExamContentEngine('philosophy');
  assert.equal(production.variantPoolFor(['FEL.11.3.1']), 10);
  assert.equal(production.variantPoolFor(['FEL.11.3.1', 'FEL.11.3.2']), 10);
  for (const mode of ['standard', 'bep']) for (const kind of ['text', 'short', 'open', 'scenario']) {
    for (let component = 0; component < 2; component++) for (const level of LEVELS) {
      const generated = [];
      for (let variant = 0; variant < 10; variant++) {
        const input = { unitCode: 'F11_U3', outcomeCode: 'FEL.11.3.1', ordinal: component + variant * 2, level, points: 25, kind, datasetVersion: '2026.1', mode, profile: 'reading' };
        const question = production.generate(input);
        assert.deepEqual(question, engine.generate(input));
        assert.equal(question.componentStep, unit.outcomes[0].processComponents[component].step);
        assert.equal(sum(question.criterion), 25);
        generated.push(question);
      }
      assert.equal(new Set(generated.map(q => q.text)).size, 10);
      assert.equal(new Set(generated.map(q => q.answer)).size, 10);
      assert.throws(() => production.parallelOrdinal('F11_U3', 'FEL.11.3.1', component + 18, Array.from({ length: 10 }, (_, v) => component + v * 2), level, level), /farklı B sorusu kalmadı/);
    }
  }
});

test('FEL.11.3.1: söylenti sorusunda diğer soruya ayrılan puan yönergede açıkça istenir', () => {
  const task = earlyUnitTasks(earlyUnits['FEL.11.3.1'][0]).find(t => t.stem.includes('söylentiyi kimseye sormadan'));
  assert.ok(task);
  assert.match(task.stem, /diğer felsefi sorunun.*neden.*hangi ek koşulda/);
  assert.ok(task.criteria.some(label => label.includes('Diğer sorunun ayrıca ele alınması')));
});
