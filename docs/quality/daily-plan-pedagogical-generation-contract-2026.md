# Günlük Ders Planı Pedagojik Üretim Sözleşmesi — 2026

**Branch:** `feature/pedagogical-daily-plan-contract-2026`  
**Base:** `main`  
**Durum:** Mimari inceleme ve tasarım sözleşmesi; uygulama değişiklikleri henüz yapılmadı.

## 1. Amaç ve kapsam

Günlük ders planı üretimini tek bir örnek üniteye göre yamamak yerine, etkin TYMM 2026 müfredatındaki bütün ünite ve öğrenme çıktıları için tutarlı, alan-özgü ve doğrulanabilir bir üretim sistemine dönüştürmek.

Felsefe müfredatı sözleşme testlerinde 10. sınıf için 9 ünite, 11. sınıf için 6 ünite; toplam 15 ünite ve 22 öğrenme çıktısı doğrulanmaktadır. Her sınıf düzeyinde 68 öğretim saati ve 4 okul temelli planlama saati bulunur.

## 2. İlk teknik incelemede görülen mevcut mimari

### Üretim çekirdeği
- `app/modules/lesson-studio/lesson-engine.ts` günlük plan sonucunu üretir.
- `makeResult(unit, outcome, profile, week, datasetVersion)` kanonik ünite ve öğrenme çıktısını alır.
- `getWeekFocus` felsefe, sosyoloji, psikoloji ve mantık için haftalık odak çözümlemesi yapar.
- `makePhases` dokuz aşamalı ortak bir ders akışı üretir; aşama süreleri ve eylem dili büyük ölçüde sabittir.
- `phase-catalog-runtime.ts`, `phase-selector.ts` ve haftalık içerik modülleri aşama seçimi/özelleştirmesinde rol alır.
- `product-visibility-2026.ts` günlük plan çıktısına performans ürünü ve rubrik verisi de sağlar.

### DOCX dışa aktarma
- `app/modules/daily-plan/export-daily-plan.ts` günlük plan belgesini üretir.
- Mevcut belge; plan bilgileri, pedagojik karar, öğrenmeye hazırlık, öğrenme kanıtları, metin/performance ürünü/kaynak kaydı, analitik rubrik, 80 dakikalık akış ve farklılaştırma bölümlerini aynı dokümana yerleştirir.
- Bu yapı günlük ders planı ile performans görevi değerlendirme dokümanının sorumluluklarını karıştırmaktadır.

### Müfredat kaynağı
- `app/data/felsefe_curriculum_2026.json` kanonik 2026.1 veri kaynağıdır.
- Kanonik veri; öğrenme çıktıları, süreç bileşenleri, içerik çerçevesi, anahtar kavramlar, beceri/değer/eğilim bileşenleri ve öğrenme-öğretme yaşantısı alanlarını taşır.
- `tests/curriculum-contract.test.mjs` kapsam ve paket bütünlüğünü doğrular.

## 3. Kesin ürün kuralları

1. Günlük ders planında analitik dereceli puanlama rubriği bulunmaz.
2. Analitik rubrik yalnızca performans görevi/performans ödevi gibi tanımlı performans ürünlerinin değerlendirme bağlamında kullanılır.
3. Günlük planda biçimlendirici değerlendirme bulunur. Araç; öğrenme çıktısı ve süreç bileşenlerine göre seçilir: gözlem, tanılayıcı soru, kısa yazılı yanıt, kavram kontrolü, tartışma kaydı, akran dönütü, öz-yansıtma veya çıkış bileti gibi.
4. Öğrenme kanıtı ile ölçme aracı aynı şeymiş gibi sunulmaz. Her kanıtın nasıl toplanacağı ve öğretmenin hangi kararı vereceği açıklanır.
5. Bütün ünitelere aynı pedagojik aşama dizisi zorunlu olarak uygulanmaz. Akış, öğrenme çıktısının eylem fiilleri ve süreç bileşenlerinden türetilir.
6. Süre toplamı seçilen ders süresiyle tam eşleşir; mevcut 80 dakika varsayımı açık ders bağlamına bağlıdır.
7. Resmî müfredat verisi ile FOPOS pedagojik önerisi açıkça ayrılır. Model tarafından üretilen zenginleştirme resmî program bileşeni gibi gösterilmez.
8. Kaynaklı metin, alıntı, parafraz ve öğretmen uyarlaması birbirinden ayrılır; doğrulanmamış düşünür sözü veya niyeti atfedilmez.
9. Farklılaştırma, öğrenme çıktısının kanıt standardını düşürmeden destekleme ve zenginleştirme sunar.
10. Günlük plan çıktısı öğretmenin sınıfta doğrudan uygulayabileceği açıklıkta olmalıdır; planda adı geçen çalışma kâğıdı veya materyal gerçekten üretilmiyorsa varmış gibi gösterilmez.

## 4. Hedef üretim sözleşmesi

Her günlük plan üretimi aşağıdaki girdileri ve çıktıları taşımalıdır.

### Girdiler
- Branş ve kanonik veri seti sürümü
- Sınıf, ünite ve hafta
- Öğrenme çıktısı kodu ve resmî açıklaması
- Süreç bileşenleri
- Haftalık odak ve içerik çerçevesi
- Öğrenme-öğretme yaşantısı ve sınıf profili
- Ders süresi ve öğretmenin belirlediği bağlam

### Üretim çıktıları
1. Resmî plan bilgileri ve müfredat eşleştirmesi
2. Öğrenme çıktısına dayalı pedagojik karar ve gerekçe
3. Ön değerlendirme / hazırbulunuşluk
4. Öğrenme süreci: aşama, süre, öğretmen eylemi, öğrenci eylemi
5. Her süreç bileşeni için görünür öğrenci eylemi ve öğrenme kanıtı
6. Biçimlendirici değerlendirme: araç, uygulama yönergesi, başarı göstergesi ve geri bildirim adımı
7. Farklılaştırma: destekleme ve zenginleştirme
8. Araç-gereç ve gerçekten mevcut/üretilmiş materyaller
9. Günlük yaşam ve disiplinler arası bağlantı; yalnızca müfredat veya güvenilir kaynakla desteklendiğinde
10. Öğretmen için uygulama notları ve açık kalan doğrulama noktaları

### Günlük planın dışında tutulacaklar
- Analitik dereceli puanlama rubriği
- Performans ödevinin tam değerlendirme tablosu
- Performans ürünü teslim ve puanlama yönergesi

Bunlar performans görevi/ödevi modülünde, ilgili görev kaydıyla ilişkilendirilir.

## 5. Ünite-özgü pedagojik tasarım ilkesi

Pedagojik kararlar yalnızca ünite adına göre değil, ilgili öğrenme çıktısının süreç bileşenlerine göre verilir. Örnek yönelimler:
- Felsefenin Doğası: felsefi soru kurma, sorgulama ve alanlar arası ilişkiyi gerekçelendirme.
- Mantık ve Argümantasyon: düşünme-dil ilişkisini yapılandırma; argümanı öncül/sonuç bileşenlerine ayırma ve anlamı koruyarak yeniden ifade etme.
- Varlık Felsefesi: ontolojik kavram ve problemleri ayırt etme; düşünce ve argümanları değerlendirme; metin inceleme.
- Ahlak Felsefesi: ahlaki problem, ilke, gerekçe ve karşı görüşleri ilgili resmî süreç bileşenlerine göre ele alma.

Bu örnekler nihai eşleştirme değildir. Her ünite ve öğrenme çıktısı kanonik veriyle tek tek eşleştirilmeden üretim kuralı sayılmaz.

## 6. Uygulama planı

### Aşama A — Müfredat/pedagoji matrisi
- 15 ünitenin tümünü ve 22 öğrenme çıktısını kanonik veriden çıkar.
- Her çıktı için eylem fiili, süreç bileşeni, haftalık içerik, uygun öğrenme yaşantısı, kanıt ve biçimlendirici değerlendirme eşleştir.
- Kanonik veri ile pedagojik zenginleştirmeyi ayrı alanlarda tut.
- Eksik veya yalnızca pilot düzeyde tanımlı içerikleri açıkça işaretle.

### Aşama B — Üretim motoru
- Ortak dokuz aşamalı sabit üretim varsayımını gevşet.
- Aşama seçimini çıktı/süreç bileşeni ve haftalık odak üzerinden kur.
- Süreleri ders süresine göre doğrula.
- Biçimlendirici değerlendirme modelini analitik rubrikten ayır.

### Aşama C — Belge üretimi
- Günlük DOCX'ten performans ürünü/rubrik tablosunu kaldır.
- Günlük planın ölçme bölümünü gerçek biçimlendirici değerlendirme adımlarına bağla.
- Başlık, bölüm ve tablo düzenini öğretmen kullanımına göre sadeleştir.
- Performans görevi dokümanının rubrik bağlantısını koru.

### Aşama D — Test ve kabul
- Her ünite/öğrenme çıktısı için veri kapsama testi.
- Günlük planda analitik rubrik bulunmadığını doğrulayan regresyon testi.
- Performans görevi dokümanında analitik rubriğin korunduğunu doğrulayan test.
- Her planın süre toplamı ve süreç bileşeni kapsama testi.
- Kanonik alanların kaybolmadığı ve öneri alanlarının resmî veri gibi etiketlenmediği testler.
- Temsilî ünite örnekleri ve sonrasında 15 ünitenin tamamı için DOCX içerik/parite testleri.
- Manuel öğretmen kabulü.

## 7. Şu an yapılmayanlar

Bu commit yalnızca inceleme ve tasarım sözleşmesini kaydeder. Üretim motoru, DOCX çıktısı, müfredat verisi veya performans görevi modülü henüz değiştirilmemiştir. Uygulama değişiklikleri matris tamamlanıp onaylandıktan sonra ayrı, test edilebilir commitlerle yapılacaktır.
