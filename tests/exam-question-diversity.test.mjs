import assert from 'node:assert/strict';
import test from 'node:test';
import { assertNoExamQuestionRepetitions, findExamQuestionRepetitions } from '../app/modules/exam-builder/exam-question-diversity.ts';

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
