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

## 8. 12 Aralık 2026 güncellemesi — 2. adım yapıldı (kapı kapalı)

Sırada aktivasyonun 2. adımı vardı: **alan adaptörü + loader/registry kaydı**. Bu adım
**aktivasyon yapmadan** yapıldı; kapı kapalı kaldı.

- Yeni `src/core/curriculum/runtime-activation.ts`: tek kaynak aktivasyon tablosu
  (`philosophy@2026.1=enabled`, `sociology@2026.1=enabled`, `psychology@2026.1=disabled`,
  `logic@2026.1=disabled`). Tablo hem loader kapısını hem de ürün yüzeyi filtresini besler.
- `package-loader.ts`: Psikoloji ve Mantık paketleri **kayıt altına alındı** (daha önce
  kayıtsızdı; hata "paketi bulunamadı" idi). Loader artık kapıyı uygular: kapı kapalıysa
  "aktivasyon kapısı kapalı" hatasıyla fırlatır.
- `curriculum-registry.ts`: Psikoloji ve Mantık branş kayıtları eklendi (10/11/12). Listeleme
  kapıya göre filtrelenir, böylece **öğretmen ürün yüzeyi değişmez**.
- Yeni `src/core/domain-adapter/psychology-adapter.ts` ve `logic-adapter.ts`: alan adaptörleri
  tanımlandı. Readiness: curriculumCore `official_verified` (paket resmî kaynaktan türeyen
  doğrulanmış veriden geliyor), pedagogicalMapping `teacher_review` (3. adımda üretim içerik
  adaptörü yazılacak), productActivation `disabled`.
- `src/core/domain-adapter/registry.ts`: iki adaptör kaydedildi. Capability artık
  "unknown_domain" değil, **"pedagogical_mapping_not_verified"** gerekçesiyle "disabled"
  döner: branş tanınıyor, ürün yüzeyi açılmıyor.

### Kapının kapalı olduğunun ölçülen kanıtı

| Ölçüm | Değer |
| --- | --- |
| Loader kaydı | `psychology@2026.1` + `logic@2026.1` **VAR** (kayıt var) |
| `loadPackage` | fırlatır: "... aktivasyon kapısı kapalı ..." |
| `resolveCurriculumPackage` | fırlatır (aynı kapı) |
| `listRegisteredDisciplines()` | `[philosophy, sociology]` — **değişmedi** |
| `supportedGradesForDiscipline` | psychology/logic → `[]`; felsefe `[10,11]`; sosyoloji `[11,12]` |
| Capability | `productRuntime: disabled`, `packageInspection: allowed`, reason `pedagogical_mapping_not_verified` |
| Kaynak kayıt defteri | psychology/logic `runtimePackageAvailable: false` — tabloyla **eşit** (sapma sözleşmeyle kırılır) |

Koruyan sözleşme: `tests/psychology-logic-domain-adapter.test.mjs` (5 test) —
`package.json` → `test:contracts` satırına eklendi. Var olan üç sözleşme güncellendi, çünkü
durum bilinçli olarak değişti: paket artık "yok" değil, **"kayıtlı ama kapı kapalı"**:
`tests/curriculum-contract.test.mjs`, `tests/curriculum-core-unification-closure.test.mjs`,
`tests/sociology-domain-adapter.test.mjs`.

Mutasyonla kanıtlandı (5 mutasyon → sözleşmeler kırıldı): loader kaydı kaldırıldı → kayıt testi;
aktivasyon filtresi kaldırıldı → ürün yüzeyi testi; alan adaptörü kaydı kaldırıldı → alan adaptörü
testi; aktivasyon tablosunda "psychology" satırı "enabled" yapıldı → kapı açıldı ve ürün yüzeyi
testleri kırıldı; loader kapısı devre dışı bırakıldı → aynı şekilde kırıldı.

Canlı işaret: `scripts/live-deployment-markers.mjs` → `psychology@2026.1=disabled` ve
`logic@2026.1=disabled` satırları eklendi. Bu iki satırın canlı pakette bulunması, aktivasyon
tablosunun üretimde **kapalı** olduğunun doğrudan kanıtıdır (paket kayıtlı, yüzey açık değil).

Bundle ölçümü: ilk uygulama JS gzip **213.657 → 214.457** bayt (+800); bütçe 307.823 bayt
(`tests/lazy-module-bundle.test.mjs`). Psikoloji/Mantık paketleri önceden yıllık plan katmanında
bulunduğu için ilk yükleme şişmedi.

**Kalan adımlar:** 3. üretim içerik adaptörü (sınav + ders içi; sosyoloji motoru biçemi; içerik
öğretmen incelemesine tabidir) → 4. bayrak açma + kilit testlerini açma → 5. canlı ölçüm.
3. adım yeni öğrenci metni ürettiği için ayrı bir turda ve öğretmen incelemesiyle yürütülmelidir.

Yerel: 12 Aralık 2026 · gönderen: MCode

### Canlı ölçüm (PR #325 merge sonrası)

| Ölçüm | Değer |
| --- | --- |
| PR | #325 → merge `b343776` (main) |
| CI (main push) | başarılı (koşu `48980962320`) |
| Deploy | başarılı (koşu `48980962354`) — canlı Workers sürümü `749c51b0-4f23-4e54-8446-9aeaf2e48d61` |
| Canlı doğrulama | **tüm işaretler VAR** (21 standart + 4 × #318 + 4 onay + 2 × #325), 58 JS parçası, 0 erişilemeyen aday |
| Aktivasyon tablosu (canlı) | `philosophy@2026.1=enabled`, `sociology@2026.1=enabled`, **`psychology@2026.1=disabled`**, **`logic@2026.1=disabled`** — canlı `assets/curriculum-resolver-*.js` parçasında birebir |
| Kapı hata mesajı | "aktivasyon kapısı kapalı" canlı pakette VAR → loader kapısı üretimde çalışıyor |
| Psikoloji/Mantık paketleri | canlı pakette **VAR** (`Psikoloji Dersi`, `Mantık Dersi` literal'leri bulundu) — önceden tree-shaken idi; kayıt sonucu |
| `PSK.10.1.1` / `MAN.10.1.1` | literal olarak **YOK**: sınıf damgalı kodlar çalışma zamanında hesaplanıyor (gradeStampedCode) |
| `https://foposophos.com` / `www` / workers.dev | **200** / **200** / **200** |

Kanıt yorumu: aktivasyon kanıtı artık "paket tree-shaken, kod yok" yerine **tablo satırı** üzerinden
veriliyor: canlı paket açıkça `disabled` durumunu taşıyor. Bu daha güçlü bir kanıttır, çünkü
durum kodun içinden okunur; ürün yüzeyi açılmamıştır.

Sürüm temeli: acceptedMainCommit → `b343776`, acceptedLiveVersion → `749c51b0` (contractBaseline 1088).

## 9. 12 Aralık 2026 güncellemesi — 3. adım yapıldı: üretim içeriği adaptörü (kapı kapalı)

Kullanıcı kararı: içerik **sosyoloji motoru biçiminde** olsun (felsefe vaka+havuz modeli
değil): çıktı başına bağlam + bileşen başına beklenen yanıt + düzey şablonları.

**Yazılanlar**

- Ortak sınav motoru: `app/modules/exam-builder/production-exam-content-2026.ts`
  (sosyoloji motorunun paylaşılan üretim çekirdeği: bağlam + bileşen yanıtları + karşı örnek
  / alternatif açıklama / sınama yolu / neden–sonuç kanıtı + beş bilişsel düzey şablonu +
  20 varyant; A/B paraleli ortak `exam-variant-math.ts` üzerinden).
- Psikoloji içeriği: `psychology-production-content-2026.ts` — 4 ünite, **13 çıktı, 38
  bileşen**. Mantık içeriği: `logic-production-content-2026.ts` — 4 ünite, **17 çıktı, 53
  bileşen**.
- Ders içi: `production-phase-catalog-2026.ts` (paylaşılan akış üreticisi),
  `phase-catalog-psychology-2026.ts` / `phase-catalog-logic-2026.ts` (çıktı başına yedi
  alan → dokuz aşama, 80 dakika), `psychology-weekly-content-data-2026.ts` /
  `logic-weekly-content-data-2026.ts` (**34 + 34 hafta**; haftalık 2 ders saati kuralından
  türetildi).
- Onay defteri: `production-content-approval.ts` — **boş**; yeni öğrenci metni öğretmen
  onayı olmadan üretime giremez.
- Fan-out çözümleyici: `src/core/curriculum/grade-stamped-codes.ts` (PSK.10.1.1 → PSK.1.1).
  İçerik temel kodla yazılır; paket 10/11/12 için aynı içeriği taşır, onay da bir kez verilir.
- TYMM izi: her çıktı bir sosyal-duygusal öğrenme, bir değer ve bir okuryazarlık kodu taşır;
  kodlar resmî ünite çerçevesinden gelir ve sözleşmeyle karşılaştırılır.

**İki kapı ayrıdır.** Aktivasyon tablosu (`psychology@2026.1=disabled`,
`logic@2026.1=disabled`) motorların ürün yüzeyine sunulmasını denetler;
`resolveExamContentEngine` bu tabloyu okuduğu için kapı kapalıyken
`resolveExamContentEngine('psychology')` **null** döner ve `activeExamContentEngine` null
döner. Ders içi tarafta `phaseCatalogForDataset` aynı kapıya bağlandı: kapı kapalıyken
bugünkü `CurriculumFeatureUnavailableError` hatası aynen atılır. Onay defteri boş olduğu için
kapı 4. adımda açılsa bile bu metinler üretime girmez.

**Ölçüm (yerel, 12 Aralık 2026):** tip denetimi 0 hata · sözleşme **1096/1096**
(contractBaseline 1088 → 1096) · lint 0 hata (9 uyarı) · derleme başarılı · ilk uygulama JS
gzip 214.457 → **232.741** bayt (bütçe 307.823; ders içi metin ilk pakete, sınav metni
ertelenmiş ExamBuilder parçasına girdi) · **9 mutasyonun 9'u** sözleşmeleri kırdı.

**Öğretmen incelemesi:** `docs/quality/psychology-logic-production-content-review-20261212.md`
— 30 çıktının tamamı için öğrenciye gösterilen durum cümlesi, bağlamın kurumu ve TYMM izi.

**Kalan adımlar:** 3b. içerik onayı (öğretmen kararı) → 4. adım bayrak açma + kilit testlerini
açma → 5. adım canlı ölçüm. Ayrı açık madde: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni
(onaylı içerik; ayrı öğretmen incelemesi).

### Canlı ölçüm (PR #327 merge sonrası)

| Ölçüm | Değer |
| --- | --- |
| PR | #327 → merge `ba8eda62` (main) |
| CI (main push) | başarılı (koşu `48989070484`) |
| Deploy | başarılı (koşu `48989070520`) — canlı Workers sürümü `cdcf6e1c-51ad-41dd-b2a0-ee9416337f58` |
| Canlı doğrulama | **tüm işaretler VAR** (21 standart + 4 × #318 + 4 onay + 2 × #325 + **5 × #327**), 59 JS parçası, 0 erişilemeyen aday |
| Yeni içerik işaretleri | "Psikolojik Muhakeme" ve "Mantıksal Çözümleme" → `assets/ClientApp-*.js`; "Program kazanım izi:" ve "Okul rehberlik servisine gelen bir öğrenci" → `assets/ExamBuilder-*.js`; "Geçerli bir çıkarım her zaman doğru bir sonuca ulaştırır mı?" → `assets/ClientApp-*.js` |
| Aktivasyon tablosu (canlı) | `philosophy@2026.1=enabled`, `sociology@2026.1=enabled`, **`psychology@2026.1=disabled`**, **`logic@2026.1=disabled`** — canlı `assets/curriculum-resolver-*.js` parçasında birebir → **kapı üretimde kapalı** |
| Kapı hata mesajı | "aktivasyon kapısı kapalı" canlı pakette VAR → loader kapısı çalışıyor |
| `https://foposophos.com` / `www` / workers.dev | **200** / **200** / **200** |

Kanıt yorumu: 3. adımın canlı kanıtı **iki ayrı ölçüm** üzerinden verilir. Birincisi, yeni
metnin canlı pakette bulunduğu (5 yeni işaret VAR → içerik üretime girdi). İkincisi, kapının
kapalı kaldığı (aktivasyon tablosu birebir `disabled` → ürün yüzeyi açılmadı). Yeni öğrenci
metni pakette olmasına rağmen üretime giremez, çünkü onay defteri boştur ve kapı kapalıdır.

Sürüm temeli: acceptedMainCommit → `ba8eda62`, acceptedLiveVersion → `cdcf6e1c` (contractBaseline 1096).

## 10. 4. adım hazırlığı: bayrak açılırsa hangi sözleşmeler kilitlidir (ölçüldü)

Bayrak **yerelde geçici olarak** açıldı (aktivasyon tablosunda `psychology@2026.1=enabled`,
`logic@2026.1=enabled`), tam sözleşme paketi çalıştırıldı, sonra geri alındı. Ölçüm:
**13 sözleşme kırıldı**, 7 dosyada. Bu liste, 4. adımın "kilit testlerini açma" adımının
tamamıdır; 4. adım mekanik olarak ilerleyebilir:

| Dosya | Kırılan sözleşme (13) |
| --- | --- |
| `tests/psychology-logic-domain-adapter.test.mjs` | aktivasyon tablosu tek kaynaktan… (kapalı → açık) · Psikoloji ve Mantık paketleri kayıtlıdır ama yüklenmez · kapı kapalıyken öğretmen ürün yüzeyi değişmez · aktivasyon tablosu kaynak kayıt defteri bayrağıyla aynı kapıyı gösterir |
| `tests/psychology-logic-production-content.test.mjs` | aktivasyon kapısı kapalıyken öğretmen ürün yüzeyi açılmaz |
| `tests/psychology-logic-runtime-packages.test.mjs` | aktivasyon kapısı bu turda kapalı kalır: bayrak false, loadPackage fırlatır |
| `tests/curriculum-2026-only-sources.test.mjs` | Psikoloji ve Mantık kaynak kaydı tamamlanmış runtime paketi anlamına gelmez |
| `tests/curriculum-contract.test.mjs` | müfredat kayıt defteri felsefe ve resmî sosyoloji paketlerini açar · paket yükleyici felsefe ve sosyolojiyi aynı sözleşmeden çözer · çözümleyici branş ve veri seti sürümünü açıkça ister, fallback yapmaz · kayıt girdisi değişiklikleri listeleme ve çözümlemeyi bozamıyor |
| `tests/curriculum-core-unification-closure.test.mjs` | felsefe ve sosyoloji aynı paket yükleyici ve runtime adaptör sınırından geçer |
| `tests/sociology-exam-parity.test.mjs` | P4: üretici kaydı sözleşmeyi sağlar (satır 628: psychology/logic null → motor) |

Bayrağın yanında 4. adımın değiştirmesi gereken **üç yer** daha var (sözleşme dışı ama ürün
davranışını belirleyen):

1. `sources/curriculum-2026/manifest.json` → `runtimePackageAvailable` bayrakları (false → true).
   Tablo ile manifest eşitliği sözleşmeyle denetlendiği için ikisi **birlikte** değişir.
2. Alan adaptörleri (`src/core/domain-adapter/{psychology,logic}-adapter.ts`):
   `pedagogicalMapping: "teacher_review"` → `"official_verified"` ve
   `productActivation: "disabled"` → `"enabled"`. Felsefe ve sosyoloji adaptörleri bu
   değerleri taşıyor; capability gerekçesi `pedagogical_mapping_not_verified` → `ready` olur.
   **Bu değişim içerik onayından sonra yapılır**: onay kaydı boşken pedagojik eşleme
   doğrulanmış sayılmaz (kapı üretimde kapalıyken öğretmen metni onaylamamış demektir).
3. Onay kaydı (`app/modules/exam-builder/production-content-approval.ts`): 30 çıktı için tarihli
   kayıt. Kayıt boşken motor kayıtlı olsa da `awaitsContentApproval` true kalır ve sınav akışı
   şablon tabanlı üretime devam eder — yani **bayrak açmak tek başına yeni metni üretime
   sokmaz**.

Ders içi tarafta 4. adımda açılması gereken tek bağlantı: `buildWeeklyProductVisibility`
şu an yalnız felsefe ve sosyoloji için dallanıyor (`product-visibility-2026.ts`);
psikoloji/mantık dalı eklenmeden ders tasarım stüdyosu bu branşlarda ürün görünürlüğü
üretemez. Besleme, haftalık içerik dosyalarından (`{psychology,logic}-weekly-content-2026.ts`)
yapılmalıdır.

### Canlı ölçüm (PR #331 merge sonrası)

| Ölçüm | Değer |
| --- | --- |
| PR | #331 → merge `6adb3fe` (main) |
| CI (main push) | başarılı (koşu `49000208088`) |
| Deploy | başarılı (koşu `49000208121`) — canlı Workers sürümü `42629e3a-cc57-4cd0-8bc7-f7a6576db6bc` |
| Canlı doğrulama | **tüm işaretler VAR** (21 standart + 4 × #318 + 4 onay + **2 × #331**), 59 JS parçası, 0 erişilemeyen aday |
| Aktivasyon tablosu (canlı) | `psychology@2026.1=enabled`, `logic@2026.1=enabled` → canlı `assets/curriculum-resolver-*.js` parçasında birebir → **kapı üretimde açık** |
| Onay kaydı (canlı, doğrudan ölçüm) | `productionContentApproval` kaydının kendisi canlı `assets/ExamBuilder-*.js` parçasında: `"PSK.1.1":{approvedBy:"Aytekin YILMAZ",approvedAt:"2026-12-12"}` biçimi; `2026-12-12` toplam **32** geçiş (30 Psikoloji/Mantık çıktısı + 2 havuz onayı) — aynı gün kuralı gereği yeni işaret yazılmadı, kanıt doğrudan ölçümle verildi |
| `https://foposophos.com` / `www` / workers.dev | **200** / **200** / **200** |

Kanıt yorumu: 4. adımın canlı kanıtı **iki kapının ikisinde birden** verilir. Birincisi,
aktivasyon tablosu canlı pakette `enabled` (#331 işaretleri VAR → ürün yüzeyi açıldı).
İkincisi, onay defteri canlı pakette dolu (30 çıktılık kayıt birebir VAR → sınav motoru yeni
metni üretmeye sokabilir). İki kapı ayrı kalır; ikisinin kanıtı ayrı ölçümlerdir.

**Kalan adım yok.** Psikoloji/Mantık aktivasyonu tamamlandı. Ayrı açık madde: FEL.10.3.1
havuzundaki 74 benzer tırnak deseni (onaylı içerik; ayrı öğretmen incelemesi).
