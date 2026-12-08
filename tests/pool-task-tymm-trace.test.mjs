import assert from 'node:assert/strict';
import test from 'node:test';
import { grade10Unit31Pool } from '../app/modules/exam-builder/philosophy-grade10-unit3-pool-2026.ts';
import { resolveExamContentEngine } from '../app/modules/exam-builder/exam-content-engine.ts';

// Havuz görevlerine TYMM izi eklenebilir; alan isteğe bağlıdır. Mevcut onaylı FEL.10.3.1 havuzu
// iz taşımaz ve üretimde olduğu gibi çalışır (geriye uyumluluk sözleşmesi).
test('iz alanı isteğe bağlıdır: iz taşımayan onaylı havuz üretimde değişmeden çalışır', () => {
  const production = resolveExamContentEngine('philosophy');
  const tasks = grade10Unit31Pool.flat();
  assert.equal(tasks.length, 120);
  assert.ok(tasks.every((task) => task.trace === undefined), 'Mevcut onaylı havuz iz taşımaz');
  assert.equal(production.variantPoolFor(['FEL.10.3.1']), 8);
});
