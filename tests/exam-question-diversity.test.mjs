import assert from 'node:assert/strict';
import test from 'node:test';
import { assertNoExamQuestionRepetitions, findExamQuestionRepetitions } from '../app/modules/exam-builder/exam-question-diversity.ts';
import { createProductionExamContent } from '../app/modules/exam-builder/production-exam-content-2026.ts';
import { generateSociologyExamContent } from '../app/modules/exam-builder/sociology-exam-content-2026.ts';
import { sociology2026Package } from '../src/curriculum-packages/sociology-2026.ts';
import { psychology2026Package } from '../src/curriculum-packages/psychology-2026.ts';
import { logic2026Package } from '../src/curriculum-packages/logic-2026.ts';
import { psychologyProductionEngine } from '../app/modules/exam-builder/psychology-exam-content-2026.ts';
import { logicProductionEngine } from '../app/modules/exam-builder/logic-exam-content-2026.ts';
import { earlyUnits, earlyUnitTasks } from '../app/modules/exam-builder/philosophy-early-units-2026.ts';
import { readFileSync } from 'node:fs';

test('11. sınıf örneği: farklı ifadelerle yinelenen felsefi soru kurma görevi yakalanır', () => {
  const questions = [
    {
      booklet: 'A',
      passage: 'Akıl ve inanç ilişkisi üzerine ortak kaynak metin.',
      text: 'Tanıklığa güvenin sınırını sorgulayan yeni bir felsefi soru yazınız ve bunun vakadaki problemle bağlantısını açıklayınız.',
    },
    {
      booklet: 'A',
      passage: 'Akıl ve inanç ilişkisi üzerine ortak kaynak metin.',
      text: 'Gündelik durumdaki akıl–inanç problemini bir soru biçiminde belirtiniz ve kişi için neden önemli olduğunu açıklayınız.',
    },
  ];
  const issues = findExamQuestionRepetitions(questions);
  assert.equal(issues.length, 1);
  assert.equal(issues[0].family, 'felsefi-soru-kurma');
  assert.throws(() => assertNoExamQuestionRepetitions(questions), /tekrar eden soru mantığı/u);
});

test('11. sınıf örneği: iki argüman çözümleme sorusu aynı ailede yakalanır', () => {
  const questions = [
    { booklet: 'A', text: 'Bu yazıdaki argümanı öncül, sonuç ve örtük öncül olarak çözümleyiniz.' },
    { booklet: 'A', text: 'İki argüman taslağını karşılaştırın; her birinin öncül ve sonuç ilişkisini açıklayınız.' },
  ];
  assert.equal(findExamQuestionRepetitions(questions)[0]?.family, 'argüman-çözümleme');
});

test('A ve B kitapçıkları birbirleriyle değil, kendi içlerinde karşılaştırılır', () => {
  const questions = [
    { booklet: 'A', text: 'Metindeki argümanı öncül ve sonuç olarak çözümleyiniz.' },
    { booklet: 'B', text: 'Metindeki argümanı öncül ve sonuç olarak çözümleyiniz.' },
  ];
  assert.deepEqual(findExamQuestionRepetitions(questions), []);
});

test('farklı düşünme işlemleri tekrar sayılmaz', () => {
  const questions = [
    { booklet: 'A', text: 'Ali’nin araç kavramıyla neyi kastettiğini metne dayanarak açıklayınız.' },
    { booklet: 'A', text: 'Bir bayram tebriğinin kartla gönderilmesine üç görüşün nasıl yaklaşacağını yazınız.' },
  ];
  assert.deepEqual(findExamQuestionRepetitions(questions), []);
});

test('aynı kökün küçük sözcük değişiklikleriyle yinelenmesi yakalanır', () => {
  const questions = [
    { booklet: 'A', text: 'İki görüşün dayandığı gerekçeleri ayrı ayrı çözümleyiniz.' },
    { booklet: 'A', text: 'İki görüşün dayanaklarını ayrı ayrı çözümleyiniz.' },
  ];
  assert.ok(findExamQuestionRepetitions(questions).length > 0);
});


test('ortak üretim motoru tüm soru türlerinde kaynak metni passage alanında tekilleştirir', () => {
  const engine = createProductionExamContent({
    subjectCode: 'test',
    disciplineName: 'Test',
    datasetVersion: '2026.1',
    units: [{ code: 'U1', name: 'Test ünitesi', durationHours: 1, outcomes: [{ code: 'T.1', description: 'Test çıktısı', processComponents: [{ step: 'a', description: 'Test bileşeni' }] }] }],
    content: {
      'T.1': {
        context: 'Bu ortak kaynak metindir ve soru kökünde tekrar edilmemelidir.',
        answer: 'Test yanıtı.',
        concepts: ['kavram A', 'kavram B'],
        components: [{ step: 'a', answer: 'Bileşen yanıtı.' }],
        facts: ['Birinci dayanak.', 'İkinci dayanak.'],
        counter: 'Karşı örnek.',
        alternative: 'Alternatif açıklama.',
        check: 'Ek veri toplanır.',
        causal: 'Neden sonuç ilişkisi.',
        institution: 'Okul',
        solution: 'Öneri.',
        tymm: [],
      },
    },
    baseOutcomeCode: code => code,
    baseUnitCode: code => code,
  });
  for (const kind of ['text', 'short', 'open', 'scenario']) {
    const result = engine.generate({ unitCode: 'U1', outcomeCode: 'T.1', ordinal: 0, kind, level: 'understand', points: 10, datasetVersion: '2026.1', mode: 'standard', profile: 'reading' });
    assert.equal(result.passage, 'Bu ortak kaynak metindir ve soru kökünde tekrar edilmemelidir.');
    assert.ok(!result.text.includes(result.passage));
  }
});

test('sınav üreticisi A ve B kitapçıklarında tekrar denetimini zorunlu uygular', () => {
  const source = readFileSync(new URL('../app/modules/exam-builder/ExamBuilder.tsx', import.meta.url), 'utf8');
  assert.match(source, /assertNoExamQuestionRepetitions\(created\)/u);
  assert.match(source, /assertNoExamQuestionRepetitions\(bQuestions\)/u);
});


test('Sosyoloji motoru da tüm soru türlerinde ortak bağlamı ayrı passage alanında tutar', () => {
  const unit = sociology2026Package.units.find(item => item.outcomes.some(outcome => outcome.code === 'SOS.11.1.1'));
  assert.ok(unit);
  for (const kind of ['text', 'short', 'open', 'scenario']) {
    const result = generateSociologyExamContent({
      unitCode: unit.code,
      outcomeCode: 'SOS.11.1.1',
      ordinal: 0,
      kind,
      level: 'understand',
      points: 10,
      datasetVersion: sociology2026Package.manifest.datasetVersion,
      mode: 'standard',
      profile: 'reading',
    });
    assert.ok(result.passage.length > 40);
    assert.ok(!result.text.includes(result.passage));
  }
});


test('düzeltilen 11. sınıf soruları farklı düşünme işlemleri ölçer', () => {
  const questions = [
    { booklet: 'A', text: 'Tanıklığa güvenin sınırını sorgulayan yeni bir felsefi soru yazınız ve bunun vakadaki problemle bağlantısını açıklayınız.' },
    { booklet: 'A', text: 'Geçmiş davranışın yeni bir söze duyulan güven açısından neden önemli olduğunu ve akıl ile inanç arasındaki ilişkiyi açıklayınız.' },
    { booklet: 'A', text: 'Bu yazıdaki argümanı öncül, sonuç ve örtük öncül olarak çözümleyiniz.' },
    { booklet: 'A', text: 'Augustinus, Gazali ve Kierkegaard notlarında inanç ile akıl arasındaki ilişkiye verilen rolleri karşılaştırınız. Her düşünürün notundan bir dayanak gösteriniz ve bu kısa notlardan üçünün bütün görüşleri hakkında kesin bir sonuç çıkarılıp çıkarılamayacağını açıklayınız.' },
  ];
  assert.deepEqual(findExamQuestionRepetitions(questions), []);
});


test('Psikoloji ve Mantık gerçek motorları her soru türünde ortak bağlamı ayrı tutar', () => {
  const cases = [
    { pkg: psychology2026Package, engine: psychologyProductionEngine },
    { pkg: logic2026Package, engine: logicProductionEngine },
  ];
  for (const entry of cases) {
    const unit = entry.pkg.units.find(item => item.grade === entry.pkg.manifest.defaultGrade);
    assert.ok(unit);
    const outcome = unit.outcomes[0];
    for (const kind of ['text', 'short', 'open', 'scenario']) {
      const result = entry.engine.generate({
        unitCode: unit.code,
        outcomeCode: outcome.code,
        ordinal: 0,
        kind,
        level: 'understand',
        points: 10,
        datasetVersion: entry.pkg.manifest.datasetVersion,
        mode: 'standard',
        profile: 'reading',
      });
      assert.ok(result.passage.length > 40);
      assert.ok(!result.text.includes(result.passage));
    }
  }
});


test('gerçek 11. sınıf görev bankaları örnek kitapçıktaki tekrarları içerik düzeyinde giderir', () => {
  const faithTasks = earlyUnits['FEL.11.3.1'].flatMap(earlyUnitTasks);
  const historicalTasks = earlyUnits['FEL.11.3.2'].flatMap(earlyUnitTasks);
  const q5 = faithTasks.find(task => task.stem.startsWith('Bir öğrenci, daha önce doğru bilgiler veren arkadaşının okul gezisinin ertelendiğini'));
  const q6 = faithTasks.find(task => task.stem.startsWith('Bir öğrenci grup ödevini zamanında bitireceğine söz verir.'));
  const q7 = historicalTasks.find(task => task.stem.startsWith('Bir okul panosundaki yazı'));
  const q8 = historicalTasks.find(task => task.stem.startsWith('Augustinus, Gazali ve Kierkegaard notlarında'));
  assert.ok(q5 && q6 && q7 && q8);
  assert.deepEqual(findExamQuestionRepetitions([
    { booklet: 'A', text: q5.stem },
    { booklet: 'A', text: q6.stem },
    { booklet: 'A', text: q7.stem },
    { booklet: 'A', text: q8.stem },
  ]), []);
});
