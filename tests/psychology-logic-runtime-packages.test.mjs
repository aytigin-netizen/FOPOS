import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { validateCurriculumPackage } from '../src/core/curriculum/validation.ts';
import { loadPackage } from '../src/core/curriculum/package-loader.ts';
import { psychology2026Package } from '../src/curriculum-packages/psychology-2026.ts';
import { logic2026Package } from '../src/curriculum-packages/logic-2026.ts';

// Psikoloji ve Mantık çalışma zamanı paketleri (Seçenek B, 1. adım): sınıfsız ortak program
// (PSK.1.1 / MAN.1.1 biçimindeki kodlar) yıllık plan katmanındaki fan-out mekanizmasıyla
// 10/11/12 için sınıf damgalı kopyalara türer (PSK.10.1.1 biçimi). Kopyalar tek kaynaktan
// gelir: app/modules/annual-plan/*-annual-source-2026.json.
//
// Bu sözleşme yalnız PAKETİ ölçer. Aktivasyon kapısı ayrıdır ve kapalı kalmalıdır:
// manifest.json → runtimePackageAvailable false ve loadPackage psikoloji/mantık için
// fırlatmalıdır (alan adaptörü ve aktivasyon ayrı kararlı turda açılır).
//
// Ölü assertion ölçütü: fan-out türetimi kaldırılırsa (paket elle yazılsa ya da kod damgası
// kaldırılsa) 2. test kırılır; kaynak JSON'dan koparsa 3. test kırılır; kapı açılırsa 4. test kırılır.

const ROOT = new URL('../', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('sources/curriculum-2026/manifest.json', ROOT), 'utf8'));

const cases = [
  {
    disciplineCode: 'psychology',
    prefix: 'PSK',
    annualSource: JSON.parse(readFileSync(new URL('app/modules/annual-plan/psychology-annual-source-2026.json', ROOT), 'utf8')),
    pkg: psychology2026Package,
  },
  {
    disciplineCode: 'logic',
    prefix: 'MAN',
    annualSource: JSON.parse(readFileSync(new URL('app/modules/annual-plan/logic-annual-source-2026.json', ROOT), 'utf8')),
    pkg: logic2026Package,
  },
];

const gradeStamped = (code, prefix, grade) => `${prefix}.${grade}.${code.split('.').slice(1).join('.')}`;

test('her iki paket validateCurriculumPackage sözleşmesinden geçer ve fan-out biçimi doğrudur', () => {
  for (const { disciplineCode, prefix, pkg } of cases) {
    validateCurriculumPackage(structuredClone(pkg));
    const grades = [10, 11, 12];
    assert.deepEqual([...new Set(pkg.units.map((unit) => unit.grade))].sort(), grades, disciplineCode);
    for (const grade of grades) {
      const gradeUnits = pkg.units.filter((unit) => unit.grade === grade);
      assert.equal(gradeUnits.length, 4, `${disciplineCode}/${grade}`);
      assert.deepEqual(gradeUnits.map((unit) => unit.code), gradeUnits.map((unit, index) => `${prefix}.${grade}.${index + 1}`), disciplineCode);
    }
  }
});

test('paket üniteleri ve çıktıları sınıfsız kaynak koddan türer; içerik birebir korunur', () => {
  for (const { disciplineCode, prefix, annualSource, pkg } of cases) {
    for (const sourceUnit of annualSource.units) {
      for (const grade of [10, 11, 12]) {
        const unit = pkg.units.find((candidate) => candidate.code === gradeStamped(sourceUnit.code, prefix, grade));
        assert.ok(unit, `${disciplineCode}/${grade}/${sourceUnit.code}`);
        assert.equal(unit.grade, grade);
        assert.equal(unit.name, sourceUnit.name);
        assert.equal(unit.durationHours, sourceUnit.hours);
        assert.deepEqual(unit.contentFramework, sourceUnit.contentFramework);
        for (const sourceOutcome of sourceUnit.outcomes) {
          const outcome = unit.outcomes.find((candidate) => candidate.code === gradeStamped(sourceOutcome.code, prefix, grade));
          assert.ok(outcome, `${disciplineCode}/${grade}/${sourceOutcome.code}`);
          assert.equal(outcome.description, sourceOutcome.description);
          assert.deepEqual(outcome.processComponents, sourceOutcome.processComponents);
        }
        assert.equal(unit.outcomes.length, sourceUnit.outcomes.length);
      }
    }
  }
});

test('manifest grades özeti her sınıf için kaynak toplamlarıyla tutarlıdır', () => {
  for (const { disciplineCode, annualSource, pkg } of cases) {
    const unitCount = annualSource.units.length;
    const outcomeCount = annualSource.units.reduce((sum, unit) => sum + unit.outcomes.length, 0);
    const instructionHours = annualSource.units.reduce((sum, unit) => sum + unit.hours, 0);
    assert.equal(instructionHours, annualSource.instructionHours, disciplineCode);
    for (const grade of ['10', '11', '12']) {
      assert.deepEqual(pkg.manifest.grades[grade], {
        unitCount,
        learningOutcomeCount: outcomeCount,
        instructionHours,
        schoolBasedPlanningHours: annualSource.schoolBasedPlanningHours,
      }, `${disciplineCode}/${grade}`);
      assert.equal(instructionHours + annualSource.schoolBasedPlanningHours, instructionHours + 4);
    }
    assert.equal(pkg.manifest.datasetVersion, annualSource.datasetVersion);
    assert.equal(pkg.manifest.discipline.code, disciplineCode);
  }
});

test('aktivasyon kapısı 4. adımda açıldı: bayrak true, loadPackage yükler', () => {
  for (const disciplineCode of ['psychology', 'logic']) {
    assert.equal(manifest.sources.find((source) => source.disciplineCode === disciplineCode).runtimePackageAvailable, true);
    const pkg = loadPackage({ disciplineCode, datasetVersion: '2026.1' });
    assert.equal(pkg.manifest.discipline.code, disciplineCode);
    assert.ok(pkg.units.length > 0, disciplineCode);
  }
});
