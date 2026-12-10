import assert from 'node:assert/strict';
import test from 'node:test';
import { readdirSync, readFileSync } from 'node:fs';
import { resolveExamContentEngine } from '../app/modules/exam-builder/exam-content-engine.ts';
import { grade10CaseContentApproval, grade10PoolContentApproval } from '../app/modules/exam-builder/philosophy-early-units-2026.ts';

const production = resolveExamContentEngine('philosophy');
const unitCodeFor = (outcomeCode) => {
  const [, grade, unit] = outcomeCode.split('.');
  return `F${grade}_U${unit}`;
};

// 8 Aralık 2026: FEL.10.4.1 ve FEL.10.6.1 vakaları; 9 Aralık 2026: FEL.10.5.1 vakası incelendi ve
// onaylandı; 10 Aralık 2026: FEL.10.7.1 (siyaset felsefesi) vakası inceleme paketi üzerinden
// onaylandı; 11 Aralık 2026: FEL.10.8.1 (din felsefesi) ve FEL.10.9.1 (bilim felsefesi) vakaları
// inceleme paketleri üzerinden onaylandı.
// Vaka onayı, görev havuzu onayından ayrı bir kayıttır: grade10PoolContentApproval havuzu
// açar, bu harita vaka metnini onaylar.
test('vaka onay kaydı FEL.10.4.1, FEL.10.5.1, FEL.10.6.1, FEL.10.7.1, FEL.10.8.1 ve FEL.10.9.1 için yazılıdır', () => {
  assert.deepEqual(grade10CaseContentApproval['FEL.10.4.1'], { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-08' });
  assert.deepEqual(grade10CaseContentApproval['FEL.10.5.1'], { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-09' });
  assert.deepEqual(grade10CaseContentApproval['FEL.10.6.1'], { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-08' });
  assert.deepEqual(grade10CaseContentApproval['FEL.10.7.1'], { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-10' });
  assert.deepEqual(grade10CaseContentApproval['FEL.10.8.1'], { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-11' });
  assert.deepEqual(grade10CaseContentApproval['FEL.10.9.1'], { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-11' });
  assert.deepEqual(Object.keys(grade10CaseContentApproval).sort(), ['FEL.10.4.1', 'FEL.10.5.1', 'FEL.10.6.1', 'FEL.10.7.1', 'FEL.10.8.1', 'FEL.10.9.1']);
});

test('onaylanan her vaka üretimde kapsanır ve içerik üretir', () => {
  for (const code of Object.keys(grade10CaseContentApproval)) {
    assert.equal(production.covers(code, '2026.1'), true, code);
    const question = production.generate({ unitCode: unitCodeFor(code), outcomeCode: code, ordinal: 0, level: 'analyze', points: 10, kind: 'text', datasetVersion: '2026.1', mode: 'standard', profile: 'reading' });
    assert.ok(question.text.length > 0, code);
    assert.ok(question.answer.length > 0, code);
    assert.ok(question.criterion.length > 0, code);
  }
});

test('hiçbir vaka dosyası "öğretmen incelemesi bekliyor" notu taşımaz', () => {
  const dir = new URL('../app/modules/exam-builder/', import.meta.url);
  const files = readdirSync(dir).filter((name) => /^philosophy-cases-.*\.ts$/.test(name));
  const pending = files.filter((name) => /öğretmen incelemesi bekliyor/i.test(readFileSync(new URL(name, dir), 'utf8')));
  assert.deepEqual(pending, [], 'İnceleme bekleyen vaka notu kalmamalı; her vaka onay kaydına bağlanmalı');
});

test('havuz kapısı yalnız havuz onay haritasıyla açılır; vaka onayı onun yerine geçmez', () => {
  assert.equal(Object.hasOwn(grade10PoolContentApproval, 'FEL.10.3.1'), true);
  assert.equal(production.variantPoolFor(['FEL.10.3.1']), 8);
  const saved = grade10PoolContentApproval['FEL.10.3.1'];
  delete grade10PoolContentApproval['FEL.10.3.1'];
  try {
    assert.equal(production.variantPoolFor(['FEL.10.3.1']), 2, 'Havuz onayı kalkınca kapasite düşmeli');
  } finally {
    grade10PoolContentApproval['FEL.10.3.1'] = saved;
  }
  assert.equal(production.variantPoolFor(['FEL.10.3.1']), 8);
});
