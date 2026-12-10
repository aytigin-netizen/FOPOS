import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { earlyUnits, earlyUnitTasks, genericEarlyUnitTasks } from '../app/modules/exam-builder/philosophy-early-units-2026.ts';

// Görev yuvası envanterinin tabanı sözleşmesi.
//
// 10 Aralık 2026'ya kadar envanter betiği tabanı `earlyUnitTasks({ ...focus, tasks: undefined })`
// ile kuruyordu; bu çağrı odak başına özel görevleri ve incelenmiş çiftleri de uyguladığı için
// taban, gerçekte üretilen görevlerin aynısıydı. Sonuç: üretimdeki 160 yuvanın tamamı
// "jenerik" sayıldı ve üç çıktı (FEL.10.1.1, FEL.10.2.1, FEL.10.2.2) bekleyen iş olarak
// listelendi. Ölçüm tabanı artık SAF jenerik bankadır (genericEarlyUnitTasks).
//
// Ölçülen sonuç: 1270 yuvanın 0'ı jenerik; bekleyen çıktı listesi boş.
// Bu sözleşme, ölçümün yeniden kaymamasını ve tabanın yeniden hatalı kurulmasını engeller.

const upper = (value) => value.charAt(0).toLocaleUpperCase('tr') + value.slice(1);
const LEVELS = ['understand', 'apply', 'analyze', 'evaluate', 'create'];
const PREVIOUSLY_PENDING = ['FEL.10.1.1', 'FEL.10.2.1', 'FEL.10.2.2'];

test('sablon tabani: saf jenerik banka 10 görev verir (her düzeyde 2)', () => {
  for (const [code, focuses] of Object.entries(earlyUnits)) {
    for (const focus of focuses) {
      const bank = genericEarlyUnitTasks(focus);
      assert.equal(bank.length, 10, `${code}: jenerik banka 10 olmalı`);
      for (const level of LEVELS) assert.equal(bank.filter((task) => task.level === level).length, 2, `${code}/${level}`);
      for (const task of bank) {
        assert.ok(task.stem.length > 30 && task.key.length > 30, `${code}: jenerik görev eksik`);
        assert.equal(task.criteria.length, 3);
      }
    }
  }
});

test('uretimde hicbir yuva saf jenerik sablonun kopyasi degildir (jenerik yuva kalmadi)', () => {
  let compared = 0;
  for (const [code, focuses] of Object.entries(earlyUnits)) {
    for (const focus of focuses) {
      const bank = genericEarlyUnitTasks(focus);
      const produced = earlyUnitTasks(focus);
      for (const [slot, task] of produced.entries()) {
        if (slot >= bank.length) continue; // havuz yuvalari (onayli ekler) tabanla karsilastirilmaz
        compared++;
        const base = bank[slot];
        assert.ok(
          task.stem !== upper(base.stem) || task.key !== base.key,
          `${code} yuva ${slot} saf jenerik sablonun kopyasi`,
        );
      }
    }
  }
  assert.ok(compared >= 400, `denetim kapsamı dar: ${compared} yuva`);
});

test('daha once bekleyen sayilan uc cikti jenerik yuva icermiyor', () => {
  for (const code of PREVIOUSLY_PENDING) {
    const focuses = earlyUnits[code];
    assert.ok(focuses.length > 0, `${code}: odak yok`);
    for (const focus of focuses) {
      const bank = genericEarlyUnitTasks(focus);
      const produced = earlyUnitTasks(focus);
      const generic = produced.filter((task, slot) => slot < bank.length && task.stem === upper(bank[slot].stem));
      assert.equal(generic.length, 0, `${code}: ${generic.length} jenerik yuva kaldı`);
    }
  }
});

test('olcum araci saf jenerik tabani kullanir (taban kaymasi olursa envanter yaniltir)', () => {
  const script = readFileSync(new URL('../scripts/inventory-early-exam-templates.mjs', import.meta.url), 'utf8');
  assert.match(script, /genericEarlyUnitTasks\(focus\)/, 'envanter tabanı genericEarlyUnitTasks olmalı');
  assert.doesNotMatch(script, /earlyUnitTasks\(\{ \.\.\.focus, tasks: undefined \}\)/, 'eski hatalı taban kullanılmamalı');
});
