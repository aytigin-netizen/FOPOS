# Psikoloji / Mantık çalışma zamanı paketi — karar belgesi (10 Aralık 2026)

Bu belge, Psikoloji ve Mantık için **çalışma zamanı paketinin (runtime package) yapısını**
ve **aktivasyon kararını** ölçülmüş biçimde öne koyar. Kararın kendisi öğretmenin/
ürün sahibinin; bu belge kararı dayandıran ölçümleri ve seçenekleri içerir.

**Bu turda aktivasyon yapılmadı.** Kapı kapalı kaldı; gerekçesi aşağıda ölçülmüştür.

## 1. Bugünkü durum (ölçüldü)

| Ölçüm | Değer | Kaynak |
| --- | --- | --- |
| Kaynak dosyaları | 4 kaynak (sha256 + textSha256) | `sources/curriculum-2026/manifest.json` |
| `runtimePackageAvailable` | felsefe **true**, sosyoloji **true**, psikoloji **false**, mantık **false** | aynı |
| `src/curriculum-packages/` | yalnız `philosophy-2026.ts`, `sociology-2026.ts` | dizin listesi |
| `package-loader.ts` kayıtları | 2 kayıt (philosophy, sociology) | `src/core/curriculum/package-loader.ts` |
| Psikoloji veri seti | 4 ünite / 13 çıktı / 38 bileşen, 68 saat | `app/modules/annual-plan/psychology-annual-source-2026.json` |
| Mantık veri seti | 4 ünite / 17 çıktı / 53 bileşen, 4 saat ek | `app/modules/annual-plan/logic-annual-source-2026.json` |
| Kaynak doğrulaması | tamam (PDF özeti + metin özeti + tablo paritesi) | `docs/quality/psychology-logic-source-verification-20261210.md` |
| Yıllık plan katmanı | **çalışıyor** (Psikoloji/Mantık yıllık plan üretilebiliyor) | `app/modules/annual-plan/annual-only-curricula.ts` |

Kaynak veri **eksik değil**; eksik olan ürün yüzeyi: çalışma zamanı paketi, alan adaptörü,
sınav/ders üretimi ve aktivasyon bayrağı.

## 2. Asıl engel ölçüldü: paket birimi sınıf kodlu

`CurriculumPackage.units[].grade` **zorunlu** ve doğrulama 1–12 tam sayı sınıf düzeyi
ister (`src/core/curriculum/validation.ts:105`). Psikoloji/Mantık programı ise **sınıfsız
ortak programdır**: ünite kodları `PSK.1` biçimindedir, sınıf taşıyan çıktı kodu yoktur.

Bu engel **yıllık plan katmanında zaten çözülmüştür**:

```ts
// app/modules/annual-plan/annual-only-curricula.ts
const supportedGrades = [10,11,12] as const;
units: supportedGrades.flatMap(grade => source.units.map(unit => ({ ...unit, grade, subjectCode })))
```

Sınıf, öğretmenin ders programındaki yerleşimidir; resmî program sürümü üretmez
(kaynak yorumu: “These programs contain no grade-coded outcomes. Grade is the teacher's
timetable placement; it does not create a new official curriculum version.”).

**Ölçülen sonuç:** sınıfsız program için yeni bir çekirdek tipi gerekmiyor. Aynı
“fan-out” mekanizması çalışma zamanı paketine de taşınabilir: paket, sınıfsız kaynak
ünitelerini 10/11/12 için sınıf damgalı kopyalar olarak üretir.

## 3. Seçenekler

### Seçenek A — Sınıfsız paket şekli (çekirdek tip değişikliği)
`CurriculumUnit.grade` isteğe bağlı yapılır, `gradeScope` / `appliesToGrades` eklenir.

- **Artı:** kavramsal olarak en doğru şekil; sınıf kopyası üretilmez.
- **Eksik:** en geniş etki alanı. `curriculum-runtime`, `curriculum-registry`, sınıf
  çalışma alanı izolasyonu, sınav ve ders modülleri, doğrulama kuralları ve mevcut
  sözleşme testleri ele alınır. Etki alanı ölçülmediği için risk ölçülemiyor.
- **Ne gerekir:** çekirdek tip + doğrulama + registry + alan adaptörü + aktivasyon.

### Seçenek B — Fan-out paket (önerilen)
`src/curriculum-packages/psychology-2026.ts` ve `logic-2026.ts` dosyaları, sınıfsız kaynak
ünitelerini yıllık plandaki **mevcut** mekanizmayla 10/11/12'ye yayar; paket manifestindeki
`grades` özetleri her sınıf için ayrı ayrı hesaplanır (doğrulama `unitCount` /
`learningOutcomeCount` / `instructionHours` değerlerini sınıf bazında karşılaştırır).

- **Artı:** çekirdek tip değişmez; mevcut ve çalışan yıllık plan kodu yeniden kullanılır;
  paket doğrulaması sınıf başına özet tutarlılığını zaten zorlar.
- **Eksik:** her ünite üç sınıf için kopyalanır (Psikoloji 12 ünite kaydı, Mantık 12).
  Kopyalar tek kaynaktan türer, bu yüzden elle bakım gerektirmez; yine de “hangi sınıfa ait”
  bilgisi paket düzeyinde taşınır (yıllık planla aynı davranış).
- **Ne gerekir:** 2 paket dosyası + `package-loader` kaydı + alan adaptörü + aktivasyon.

### Seçenek C — Aktivasyonu ertele (bugünkü durum)
`runtimePackageAvailable: false` korunur; Psikoloji/Mantık yalnız yıllık plan katmanında
çalışır, sınav üretimi başlamaz.

- **Artı:** sıfır risk; ölçülmüş veri zaten yıllık planda çalışıyor.
- **Eksik:** iki ders, sınav üretimi ve ders içi üretim yüzeylerinde kullanılamaz; kapı
  kapalı kalır ve `tests/curriculum-2026-only-sources.test.mjs` bu bayrağı kilitli tutar
  (kilit açmak ayrı bir karardır).

## 4. Öneri

**Şimdilik Seçenek C (kapı kapalı), geçiş yolu Seçenek B.**

Gerekçe: veri tarafı kaynakla doğrulanmış ve yıllık plan katmanında çalışıyor; eksik olan
şey ürün yüzeyidir. Seçenek B, ölçülmüş olarak en küçük değişiklikle bir çalışma zamanı
paketi üretir (çekirdek tip değişmeden, mevcut fan-out kodu kullanılarak). Seçenek A'nın
kavramsal doğruluğu daha yüksek olsa da etki alanı ölçülmeden kabul edilmemelidir.

**Aktivasyon koşulları (hepsi sağlanmadan bayrak açılmaz):**

1. `src/curriculum-packages/psychology-2026.ts` + `logic-2026.ts` yazıldı ve
   `validateCurriculumPackage` ile geçti.
2. `package-loader.ts` kayıtları eklendi.
3. Alan adaptörü (sınav + ders içi üretim) yazıldı ve sözleşme testleriyle doğrulandı.
4. `manifest.json` → `runtimePackageAvailable: true` **ve**
   `tests/curriculum-2026-only-sources.test.mjs` kilidi aynı PR'da açıldı.
5. Canlı ölçüm: paket yükleniyor, ders seçimi 10/11/12'de çalışıyor, sınav üretimi
   gerçek bir vaka üretiyor.

**Karar gereken:** B veya A yönünde karar verildiğinde 1–5 adımları tek PR'da yürütmek
gerekir; C'de kalınırsa yıllık plan katmanı tek başına çalışmaya devam eder.

## 5. Bu turda ne yapıldı

- Kaynak doğrulaması tamamlandı (`docs/quality/psychology-logic-source-verification-20261210.md`).
- Kaynak tablo paritesi sözleşmeye bağlandı (`tests/annual-only-source-table-parity.test.mjs`).
- `runtimePackageAvailable` bayrakları **false** olarak korundu; paket dosyası **yazılmadı**;
  `package-loader.ts` **değiştirilmedi**. Aktivasyon yönünde hiçbir kod yolu açılmadı.

Yerel: 10 Aralık 2026 · gönderen: MCode

## 6. 11 Aralık 2026 güncellemesi — 1. adım yapıldı (kapı kapalı)

Öğretmen kararıyla Seçenek B'ye geçildi; bu turda **yalnız 1. adım** (çalışma zamanı paketi)
yapıldı, 2–5. adımlar sonraki tura bırakıldı:

- `src/curriculum-packages/psychology-2026.ts` ve `logic-2026.ts` yazıldı. Üniteler, yıllık plan
  katmanındaki mekanizmayla aynı kuralı izleyerek sınıfsız kaynak ünitelerini
  (`app/modules/annual-plan/*-annual-source-2026.json`) 10/11/12 için sınıf damgalı kopyalara
  türer: `PSK.1.1` → `PSK.10.1.1` biçimi (SOS.11.1.1 konvansiyonuyla uyumlu). Kopyalar tek
  kaynaktan gelir; elle bakım gerektirmez.
- Koruyan sözleşme: `tests/psychology-logic-runtime-packages.test.mjs` (4 test) —
  `validateCurriculumPackage` geçişi, fan-out türetiminin kaynak JSON'la birebir paritesi,
  manifest `grades` özetlerinin kaynak toplamlarıyla tutarlılığı, aktivasyon kapısının kapalı
  kalması. `package.json` → `test:contracts` listesine eklendi.
- **Kapı kapalı kaldı:** `runtimePackageAvailable` **false**; `package-loader.ts`
  **değiştirilmedi**; domain adapter kaydı **yapılmadı**;
  `tests/curriculum-2026-only-sources.test.mjs` kilidi bozulmadı (paketler `loadPackage`
  üzerinden erişilemez, yalnız kendi sözleşme testiyle doğrudan doğrulanır).
- Kalan adımlar (tek PR'da, aktivasyon kararıyla): 2. alan adaptörü + loader/registry kaydı →
  3. üretim içerik adaptörü (sınav + ders içi; sosyoloji motoru biçemi) → 4. bayrak açma +
  kilit testini açma → 5. canlı ölçüm.

Yerel: 11 Aralık 2026 · gönderen: Vibe

## 7. 12 Aralık 2026 - canlı ölçüm (kapı hâlâ kapalı)

PR #318 merge `6d921c6` -> canlı Workers sürümü `e2a73a4a-5580-4b3c-bedd-c93d1eb5f96e`.
Canlı paket ölçüldü:

| Sorgu | Sonuç | Yorum |
| --- | --- | --- |
| `PSK.10.1.1` | **YOK** | Sınıf damgalı paket kodu canlı pakette yok: loader/adapter değişmediği için paket tree-shaken, ürün yüzeyi açılmadı. **Beklenen davranış.** |
| `MAN.10.1.1` | **YOK** | Aynı ölçüm, mantık için. |
| `PSK.1.1` | VAR | Sınıfsız yıllık plan kaynağı canlıda (mevcut yüzey, yeni değil). |
| `FEL.10.8.1` / `FEL.10.9.1` / `FEL.10.7.1` | VAR | Onaylı vaka içerikleri canlıda. |

Aktivasyonun 2-5. adımları (alan adaptörü + loader/registry kaydı -> üretim içerik adaptörü ->
bayrak açma -> kilit testini açma -> canlı ölçüm) **yapılmadı**. `runtimePackageAvailable` false
kalır; karar öğretmendir.

Yerel: 12 Aralık 2026 · gönderen: MCode
