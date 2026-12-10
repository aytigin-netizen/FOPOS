# Psikoloji ve Mantık: kaynak doğrulama durumu ve kalan iş (10 Aralık 2026)

Bu kayıt, Psikoloji/Mantık paralel işinin ölçümünü tutar. Her satır bir ölçüme dayanır.

## 1. Ölçülen mevcut durum

| Ölçüm | Psikoloji | Mantık |
| --- | --- | --- |
| Kayıt | `sources/curriculum-2026/manifest.json` (sha256 + textSha256) | aynı |
| PDF sayfası | 34 | 32 |
| Program ünitesi | 4 | 4 |
| Öğrenme çıktısı | 13 | 17 |
| Süreç bileşeni | 38 | 53 |
| Ders saati (resmî tablo) | 10 + 18 + 20 + 20 = 68 | 10 + 16 + 16 + 26 = 68 |
| Okul temelli planlama | 4 | 4 |
| Yıllık toplam | 72 | 72 |
| Haftalık | 2 ders saati | 2 ders saati |
| Depodaki veri | `app/modules/annual-plan/psychology-annual-source-2026.json` (14,8 KB) | `logic-annual-source-2026.json` |
| Mevcut doğrulama | `tests/annual-only-curricula.test.mjs` (çıktı, süreç bileşeni, zenginleştirme, konu, TYMM metinleri + PDF/metin özeti) | aynı |

**Ölçülen bulgu:** Psikoloji ve Mantık verisi **zaten resmî kaynakla doğrulanmış**; 20 Ekim denetimindeki
"yalnız yıllık plan düzeyinde" tespiti veri boşluğunu değil, **ürün kapsamını** tarif ediyor.

## 2. Bu turda kapatılan doğrulama boşluğu

Mevcut parite sözleşmesi çıktı metinlerini, süreç bileşenlerini, zenginleştirme önerilerini, konu
çerçevesini ve TYMM kodlarını denetliyor; **ünite adı, ders saati, çıktı sayısı ve resmî tablo satırı**
denetlenmiyordu. Yeni sözleşme `tests/annual-only-source-table-parity.test.mjs` bu tabloyu resmî program
metninden ayrıştırıp karşılaştırıyor:

- resmî "ÜNİTE / Öğrenme Çıktısı Sayısı / Ders Saati / Yüzde Oranı" tablosu metinden okunuyor,
- her satırın ünite adı, çıktı sayısı ve ders saati depodaki veriyle birebir karşılaştırılıyor,
- öğretim saati + okul temelli planlama saati = 72, ünite yüzdeleri + planlama yüzdesi = 100 denetleniyor,
- JSON içindeki `sourcePdfSha256`, manifest özeti ve **dosyanın kendi özeti** üçü eşleşiyor,
- haftalık ders saati resmî metinde geçiyor.

**Mutasyonla kanıt:** ders saati 18→17 bozulduğunda 2 testten 1 i kırılıyor; ünite adı bir harf
kısaltılınca (gerçek program metninde geçen "Uygulamaları" → "Uygulamalar") yine 1 test kırılıyor;
her iki mutasyon geri alınınca 2/2 yeşil.

### TUZAK — Türkçe büyük harf kuralı (ölçülen hata)

İlk karşılaştırma varsayılan `upper()` ile yapıldı ve **Mantık 4. ünitesi "eşleşmiyor" göründü**.
Gerçekte veri doğruydu: "Çeşitleri" → "ÇEŞITLERI" (ASCII I) çevirisi resmî metindeki "ÇEŞİTLERİ"
(dotted İ) ile karşılaştırılamıyordu. Karşılaştırma `toLocaleUpperCase("tr")` ile yapılınca dört ünite
de birebir eşleşti. **Türkçe arayüz yapan her projede** büyük harf karşılaştırması yerel kuralla
yapılmalı; bu testte tuzak notu olarak bırakıldı.

## 3. Kalan iş (kapı kapalı, karar gerektiriyor)

Psikoloji ve Mantık için eksik olan veri değil, **ürün yüzeyidir**. AGENTS.md: "Kaynak kaydı, çalışma
timesi paketi ve tamamlanmış üretim modülü farklı durumlardır. Psikoloji ve Mantık PDF leri kayıtlıdır;
modüller doğrulanmadan etkinleştirilmez."

| Adım | Ne gerekir | Karar |
| --- | --- | --- |
| 1. Çalışma zamanı paketi | `src/curriculum-packages/psychology-2026.ts` (paket tipi: `CurriculumPackage`) | Bu turda yapılmadı: paket ünitesi sınıf kodlu (`CurriculumUnit.grade`), Psikoloji programı ise sınıfsız ortak program (yıllık plan kodu bunu `supportedGrades: [10,11,12]` ile çözüyor) |
| 2. Alan adaptörü | `src/core/domain-adapter/psychology-adapter.ts` + registry kaydı | `productActivation` kapalı kalırsa `resolveDomainCapability("psychology")` → `product_runtime: disabled`, `reason: product_activation_disabled` |
| 3. Aktivasyon | `manifest.json` → `runtimePackageAvailable` ve adaptör `productActivation: "enabled"` | **Ayrı karardır**; `tests/curriculum-2026-only-sources.test.mjs` bayrağı kilitliyor (psikoloji/mantık için `false` bekliyor) |
| 4. Sınav üretimi | Felsefe/sosyoloji ile aynı üretim motoru (vaka, havuz, TYMM izi, faz kataloğu) | Psikoloji/Mantık için ürün kararı; şu an kasıtlı olarak kapsam dışı |

Bu turda 1-4 adımlarının **hiçbiri** yapılmadı: kapı kapalı kaldı, `runtimePackageAvailable: false`
korunuyor, mevcut sözleşmeler yeşil. Psikoloji/Mantık ürün yüzeyinin açılması öğretmenin kararıyla
ayrı bir çalışma turunda ele alınmalı.

## 4. Sıradaki adım

FEL.10.7.1 havuz taslağı → havuz onayı → merge + deploy + canlı ölçüm (içerik hattı).
Psikoloji/Mantık tarafında 1. adım (çalışma zamanı paketi) öğretmen kararı bekler.

Yerel: 10 Aralık 2026 · gönderen: MCode