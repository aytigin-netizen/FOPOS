import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

import { grade10Unit31Pool } from '../app/modules/exam-builder/philosophy-grade10-unit3-pool-2026.ts';
import { grade10Unit41Pool } from '../app/modules/exam-builder/philosophy-grade10-unit4-pool-2026.ts';
import { grade10Unit51Pool } from '../app/modules/exam-builder/philosophy-grade10-unit5-pool-2026.ts';
import { grade10Unit61Pool } from '../app/modules/exam-builder/philosophy-grade10-unit6-pool-2026.ts';
import { grade10Unit71Pool } from '../app/modules/exam-builder/philosophy-grade10-unit7-pool-2026.ts';
import { grade10Unit81Pool } from '../app/modules/exam-builder/philosophy-grade10-unit8-pool-2026.ts';
import { grade10Unit91Pool } from '../app/modules/exam-builder/philosophy-grade10-unit9-pool-2026.ts';
import { case1031 } from '../app/modules/exam-builder/philosophy-cases-10-3.ts';
import { case1041 } from '../app/modules/exam-builder/philosophy-cases-10-4.ts';
import { case1051 } from '../app/modules/exam-builder/philosophy-cases-10-5.ts';
import { case1061 } from '../app/modules/exam-builder/philosophy-cases-10-6.ts';
import { case1071 } from '../app/modules/exam-builder/philosophy-cases-10-7.ts';
import { case1081 } from '../app/modules/exam-builder/philosophy-cases-10-8.ts';
import { case1091 } from '../app/modules/exam-builder/philosophy-cases-10-9.ts';

// Görev havuzu sadakat sözleşmesi (10. sınıf, onaylı havuzlar).
//
// Öğrenci kitapçığında YALNIZCA vaka metni (passage = context) ve görev kökü bulunur
// (bkz. philosophy-exam-content-2026.ts generateContent: "Öğrenci kitapçığında yalnızca metin
// ve görev bulunur"). Vakanın düşünce deneyi, gündelik örnek istemi, karşılaştırması,
// tanım eleştirisi, "Not:" satırı, gizli öncül etiketi ve değerlendirme ölçütleri
// ÖĞRETMEN tarafındadır; metinde bulunmaz. Bu sözleşme üç kuralı denetler:
//
//   K1 — Yakın-tekrar: havuz görevi, onaylı şablon bankasının görevini veya vakanın kendi
//        geçersiz kılma (override) görevini yeniden üretmemelidir (4-gram Jaccard < 0.45).
//   K2 — Alıntı sadakati: metne yöneltilen (metindeki/vakadaki ...) alıntı, metinde birebir
//        bulunmalıdır; başka türlü öğrenci metinde aradığını bulamaz.
//   K3 — Metin atfı: havuz görevi, metinde bulunmayan bir öğretmen tarafı malzemeyi
//        ("metindeki düşünce deneyi" gibi) metindeymiş gibi gösteremez.
//   K5 — Uzun uydurma alıntı: metinde birebir bulunmayan dört sözcükten uzun tırnaklı ifade,
//        havuz başına en fazla 2 olabilir (nesne-analiz istisnası); uydurma uzun konuşma
//        dolaylı anlatımla yazılır.
//
// Kural boş bir güvence olmamalıdır: her kuralın "kaç ihlal bulunduğunu" ölçen testleri vardır
// ve mutasyonla sınanmıştır (bkz. docs/quality/pool-fidelity-contract-20261210.md).

const BANK_FILE = new URL('../app/modules/exam-builder/philosophy-exam-content-2026.ts', import.meta.url);
const CASE_FILE = (name) => new URL(`../app/modules/exam-builder/${name}`, import.meta.url);

// ---- Ölçüm araçları ----
const normalize = (text) => text
  .toLocaleLowerCase('tr')
  .replace(/[’‘]/g, "'")
  .replace(/[“”"]/g, ' ')
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim();

const tokens = (text) => normalize(text).split(' ').filter(Boolean);

const ngrams = (text, n = 4) => {
  const words = tokens(text);
  const out = new Set();
  for (let i = 0; i + n <= words.length; i++) out.add(words.slice(i, i + n).join(' '));
  return out;
};

const jaccard = (a, b) => {
  if (!a.size || !b.size) return 0;
  let shared = 0;
  for (const gram of a) if (b.has(gram)) shared++;
  return shared / (a.size + b.size - shared);
};

// Şablon bankasının görev kökleri: banka satır bazında okunur; ${...} yer tutucuları çıkarılır
// (yer tutucular kalırsa benzerlik ölçümü yapay olarak düşer).
const templateRoots = readFileSync(BANK_FILE, 'utf8')
  .split('\n')
  .map((line) => {
    const start = line.indexOf('stem:');
    const end = line.indexOf(', key:');
    if (start < 0 || end <= start) return null;
    return line.slice(start + 5, end).replace(/\$\{[^}]*\}/g, ' ').trim();
  })
  .filter((root) => root && root.length > 20);

const templateGrams = templateRoots.map((root) => ngrams(root));

// Vakanın kendi geçersiz kılma (override) görevleri: havuz, bunları da yeniden üretmemelidir.
const overridesOf = (file) => [...readFileSync(CASE_FILE(file), 'utf8')
  .matchAll(/stem:\s*'((?:[^'\\]|\\.){20,})'/g)].map((m) => m[1].replace(/\\'/g, "'"));

const POOLS = [
  { code: 'FEL.10.3.1', label: '10.3.1', pool: grade10Unit31Pool, passage: case1031.context, overrides: overridesOf('philosophy-cases-10-3.ts') },
  { code: 'FEL.10.4.1', label: '10.4.1', pool: grade10Unit41Pool, passage: case1041.context, overrides: overridesOf('philosophy-cases-10-4.ts') },
  { code: 'FEL.10.5.1', label: '10.5.1', pool: grade10Unit51Pool, passage: case1051.context, overrides: overridesOf('philosophy-cases-10-5.ts') },
  { code: 'FEL.10.6.1', label: '10.6.1', pool: grade10Unit61Pool, passage: case1061.context, overrides: overridesOf('philosophy-cases-10-6.ts') },
  { code: 'FEL.10.7.1', label: '10.7.1', pool: grade10Unit71Pool, passage: case1071.context, overrides: overridesOf('philosophy-cases-10-7.ts') },
  { code: 'FEL.10.8.1', label: '10.8.1', pool: grade10Unit81Pool, passage: case1081.context, overrides: overridesOf('philosophy-cases-10-8.ts') },
  { code: 'FEL.10.9.1', label: '10.9.1', pool: grade10Unit91Pool, passage: case1091.context, overrides: overridesOf('philosophy-cases-10-9.ts') },
];

const tasksOf = (pool) => pool.flat();
const inPassage = (passage, phrase) => normalize(passage).includes(normalize(phrase));

// ---- K1: yakın-tekrar ----
test('K1 — havuz görevleri onaylı şablon bankasını veya vaka override görevini yeniden üretmez', () => {
  assert.ok(templateRoots.length >= 30, `şablon kökü okunamadı: ${templateRoots.length}`);
  let worst = { score: 0 };
  for (const { code, label, pool, overrides } of POOLS) {
    const overrideGrams = overrides.map((text) => ngrams(text));
    for (const task of tasksOf(pool)) {
      const grams = ngrams(task.stem);
      const candidates = [...templateGrams, ...overrideGrams];
      const score = Math.max(...candidates.map((candidate) => jaccard(grams, candidate)), 0);
      if (score > worst.score) worst = { score, code, label, stem: task.stem };
      assert.ok(score < 0.45, `${code}: şablona/override'a yakın-tekrar (${score.toFixed(2)}): ${task.stem.slice(0, 90)}`);
    }
  }
  assert.ok(worst.score > 0, 'ölçüm boş çıktı: hiçbir görev şablonla karşılaştırılamadı');
});

test('K1 — ölçüm gerçekten karşılaştırıyor: en yakın havuz görevi şablondan en az 0.20 benzer', () => {
  let best = 0;
  for (const { pool } of POOLS) {
    for (const task of tasksOf(pool)) {
      const grams = ngrams(task.stem);
      for (const candidate of templateGrams) best = Math.max(best, jaccard(grams, candidate));
    }
  }
  assert.ok(best >= 0.2, `ölçüm eşiği çok gevşek: ${best.toFixed(2)}`);
});

// ---- K2: alıntı sadakati ----
// Metne yöneltme işareti: görev kökünde alıntıdan ÖNCE "metindeki" / "vakadaki" biçimi.
// "metinde" gibi belirsiz biçimler kullanılmaz: "metinde 'oluş' ile 'fenomen' kavramlarını
// kullanınız" örneğinde "metinde" yazılacak metni gösterir, vaka metnini değil.
const PASSAGE_MARKER = /(?:metindeki|vakadaki)/iu;

const directedQuotes = (stem) => {
  const out = [];
  for (const match of stem.matchAll(/“([^”]+)”/g)) {
    const before = stem.slice(0, match.index);
    const clause = before.split(/[.;:!?]/).pop() ?? '';
    if (PASSAGE_MARKER.test(clause)) out.push(match[1]);
  }
  return out;
};

test('K2 — metne yöneltilen alıntılar vaka metninde birebir bulunur', () => {
  let checked = 0;
  for (const { code, pool, passage } of POOLS) {
    for (const task of tasksOf(pool)) {
      for (const quote of directedQuotes(task.stem)) {
        checked++;
        assert.ok(inPassage(passage, quote), `${code}: metne yöneltilmiş alıntı metinde yok: “${quote}”`);
      }
    }
  }
  assert.ok(checked >= 10, `denetim kapsamı çok dar: ${checked} alıntı denetlendi`);
});

// ---- K3: metin atfı ----
// Öğretmen tarafı malzeme: vakanın kendi alanları. Metinde bulunmuyorsa görev kökü onu
// "metinde" diye gösteremez. Bulunuyorsa kural kendiliğinden gevşer.
const TEACHER_SIDE_TERMS = ['düşünce deneyi', 'gündelik örnek istemi', 'tanım eleştirisi', 'kavram haritası', 'eleştiri', 'karşılaştırma', 'Not:'];
// Çok sözcüklü terimlerde işaret ile terim arasında daha geniş pencere; tek sözcüklülerde dar.
const WIDE_TERMS = new Set(['düşünce deneyi', 'gündelik örnek istemi', 'tanım eleştirisi', 'kavram haritası']);
// Öğrenci terimi kendisi kuruyorsa atıf yanlış değildir ("metindeki tartışmayı sınayan bir
// düşünce deneyi kurunuz" — deneyi öğrenci yazar).
const CREATION = /(?:kurunuz|kurul|yazınız|yazın|üretiniz|oluşturunuz|genişletiniz|öneriniz)/iu;

const teacherSideClaims = (text, passage) => {
  const out = [];
  const haystack = normalize(text);
  for (const term of TEACHER_SIDE_TERMS) {
    if (inPassage(passage, term)) continue;
    const needle = normalize(term);
    let from = 0;
    for (;;) {
      const at = haystack.indexOf(needle, from);
      if (at < 0) break;
      from = at + needle.length;
      const window = haystack.slice(Math.max(0, at - 45), at);
      const markerAt = window.search(/(?:metindeki|metinde|vakadaki|vakada)\b/u);
      if (markerAt < 0) continue;
      const gap = haystack.slice(Math.max(0, at - 45) + markerAt + 1, at);
      if (!WIDE_TERMS.has(term) && gap.trim().split(/\s+/).filter(Boolean).length > 1) continue;
      if (CREATION.test(haystack.slice(at, at + 40))) continue;
      out.push(term);
    }
  }
  return out;
};

test('K3 — görev kökü, metinde bulunmayan öğretmen tarafı malzemeyi metindeymiş gibi göstermez', () => {
  let checked = 0;
  for (const { code, pool, passage } of POOLS) {
    for (const task of tasksOf(pool)) {
      for (const term of teacherSideClaims(task.stem, passage)) {
        checked++;
        assert.fail(`${code}: “${term}” metinde yok ama görev kökü metinde olarak sunuyor: ${task.stem.slice(0, 110)}`);
      }
    }
  }
  assert.ok(checked === 0, `${checked} öğretmen tarafı atıfı bulundu`);
});

// ---- K4: havuz köklerinin bütün havuzda benzersizliği ----
// Bileşenler arası tekrar, üretimde aynı sorunun iki kez sorulmasına yol açar: kapasite 160
// ordinalde beklenen farklı soru sayısı düşer. 12 Aralık 2026'da FEL.10.8.1 havuzunda 5 kök iki
// bileşende birebir aynı yazılmıştı; K1 yalnız şablon ve override karşılaştırdığı için bunu
// yakalamadı. Kural bu boşluğu kapatır.
test('K4 — havuz kökleri ve anahtarları tüm havuzda (bileşenler arası dahil) benzersizdir', () => {
  for (const { code, pool } of POOLS) {
    const stems = tasksOf(pool).map((task) => task.stem);
    assert.equal(new Set(stems).size, stems.length, `${code}: havuz kökü tekrarlanıyor`);
    const keys = tasksOf(pool).map((task) => task.key);
    assert.equal(new Set(keys).size, keys.length, `${code}: havuz anahtarı tekrarlanıyor`);
  }
});

test('K3 — anahtar metin de aynı yanılgıyı taşımaz (anahtar öğretmen içindir ama metni varmış gibi göstermemelidir)', () => {
  let checked = 0;
  for (const { code, pool, passage } of POOLS) {
    for (const task of tasksOf(pool)) {
      for (const term of teacherSideClaims(task.key, passage)) {
        checked++;
        assert.fail(`${code}: anahtar metinde “${term}” metin atfı: ${task.key.slice(0, 110)}`);
      }
    }
  }
  assert.ok(checked === 0, `${checked} anahtar atıfı bulundu`);
});

// ---- K5: uzun uydurma alıntı ----
// Metinde birebir bulunmayan tırnaklı ifade, öğrencide "bu söz metinden" izlenimi bırakır.
// Kısa terim/adlandırma bahsi ve kısa sahne sözü ("aynı nehir", "var mı?", "10-A") serbesttir;
// dört sözcüğü aşan uydurma alıntı ise dolaylı anlatıma çevrilir. 12 Aralık 2026'da FEL.10.3.1
// havuzunda bu desenden 63 görev ölçüldü (ilk ölçüm 8 Aralık 2026: 74 görev) ve düzeltildi.
// Nesne-analiz alıntısı ("...tanımını eleştiriniz" biçiminde, görevin kendi inceleme malzemesi)
// istisnadır; bugün yalnız FEL.10.5.1 ve FEL.10.6.1'de birer tane kayıtlıdır. Sınır 2'dir.
const longForeignQuotes = (pool, passage) => {
  let count = 0;
  for (const task of tasksOf(pool)) {
    for (const quote of task.stem.matchAll(/[“"]([^“”"]+)[”"]/g)) {
      if (!inPassage(passage, quote[1]) && tokens(quote[1]).length > 4) count++;
    }
  }
  return count;
};

test('K5 — metinde bulunmayan dört sözcükten uzun tırnaklı ifade havuz başına en fazla 2 olabilir', () => {
  for (const { code, pool, passage } of POOLS) {
    const count = longForeignQuotes(pool, passage);
    assert.ok(count <= 2, `${code}: ${count} uzun uydurma alıntı var (sınır 2)`);
  }
  const total = POOLS.reduce((n, { pool, passage }) => n + longForeignQuotes(pool, passage), 0);
  assert.ok(total >= 2, `ölçüm boş dönüyor: ${total} uzun alıntı bulundu (bilinen 2 istisna ölçülmeli)`);
});
