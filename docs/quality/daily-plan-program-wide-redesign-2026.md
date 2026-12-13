# FOPOS Günlük Plan Sistemi — Program Geneli Yeniden Tasarım

**Sürüm:** 1.0  
**Program referansı:** TYMM 2026  
**Kapsam:** FOPOS günlük plan üretim motoru; tüm sınıflar, üniteler, öğrenme çıktıları, süreç bileşenleri ve program haftaları.

## Amaç

Günlük plan üretimini tekil haftalara özgü düzeltmelerle değil, programın tamamında aynı pedagojik kaliteyi koruyan veri-temelli bir üretim sistemi olarak yeniden kurmak.

Bu belge bir uygulama sözleşmesidir. Buradaki maddeler tamamlanmış özellik olarak yorumlanamaz; her madde kod, test ve üretilen belge incelemesiyle kapatılmalıdır.

## Değişmez ilkeler

1. **Müfredat tek doğruluk kaynağıdır.** Ünite, süre, öğrenme çıktısı, süreç bileşeni ve program bileşenleri kanonik TYMM 2026 paketinden gelir.
2. **Öğrenme çıktısı önce gelir.** Ders akışı, seçilen çıktının ve o çıktının süreç bileşenlerinin gerektirdiği öğrenci eylemlerinden türetilir.
3. **Hafta odağı açık ve doğrulanabilir olmalıdır.** Haftalık içerik kaydı bulunmuyorsa anahtar kelimelerden sahte hafta odağı üretilemez; üretim açıklayıcı hata/öğretmen kararıyla durmalıdır.
4. **Pedagojik karar içerikten önce gelir.** Strateji, yöntem ve etkinlikler çıktı, içerik odağı, öğrenme kanıtı ve sınıf profiliyle gerekçelendirilir.
5. **Öğretmen ve öğrenci eylemleri birlikte tasarlanır.** Her aşamada öğretmen eylemi, öğrenci eylemi, süre ve gözlenebilir kanıt birbiriyle tutarlı olmalıdır.
6. **Biçimlendirici değerlendirme süreç bileşenine özgüdür.** Kanıt, araç, öğretmen sorusu, başarı göstergesi ve geri bildirim eylemi seçilen fiili karşılamalıdır.
7. **Farklılaştırma öğrenme çıktısını düşürmez.** Destek erişim yolunu; zenginleştirme derinliği değiştirir, hedeflenen öğrenme çıktısını ve kanıt standardını korur.
8. **Süre gerçek ders süresine dayanır.** 80 dakika varsayımı sessizce bütün bağlamlara uygulanamaz; okul/öğretmen takvimindeki ders süresi ve program kuralı doğrulanır.
9. **Resmî metin ile FOPOS tasarımı ayrılır.** Programdan gelen bilgi resmî; etkinlik, soru, araç ve pedagojik eşleştirme FOPOS önerisi olarak etiketlenir.
10. **Kaynaklandırılmamış materyal varmış gibi gösterilmez.** Metin, video, görsel veya çalışma kâğıdı gerçekten mevcut değilse planın hazır materyali olarak sunulamaz.

## Günlük planın hedeflenen bütün yapısı

1. Plan kimliği ve sınıf/ünite/hafta bilgileri
2. Kanonik müfredat eşleşmesi
3. Öğrenme çıktısı ve süreç bileşenleri
4. Haftanın konu/içerik odağı
5. Temel kabuller, ön değerlendirme ve köprü kurma
6. Öğretim stratejisi, yöntem ve teknik seçimi; pedagojik gerekçe
7. Öğrenme-öğretme yaşantıları ve gerekli kaynak/materyaller
8. Öğretmen ve öğrenci eylemleriyle süreli ders akışı
9. Süreç bileşenlerine bağlı biçimlendirici değerlendirme
10. Öğrenme kanıtı ve kanıta bağlı geri bildirim/sonraki öğretim kararı
11. Farklılaştırma: destekleme ve zenginleştirme
12. Günlük yaşam ve disiplinler arası bağlantı (yalnızca program verisi destekliyorsa)
13. Öğretmen incelemesi, doğrulama ve onay alanı

Performans görevi ve analitik dereceli puanlama rubriği günlük planın içine otomatik eklenmez; ilgili program çıktısında gerekli olduğunda ayrı performans ürünü olarak yönetilir.

## Program-geneli kapsam matrisi

Her kanonik program için aşağıdaki boyutlar tüm kayıtlar üzerinde denetlenir:

- Sınıf ve ünite sayısı; yıllık öğretim saati ve okul temelli planlama ayrımı
- Her ünitenin haftalık ders saati ve planlanabilir hafta sayısı
- Her öğrenme çıktısının süreç bileşenleri
- Her süreç bileşeni için öğrenci eylemi, öğrenme yaşantısı, kanıt, araç ve geri bildirim
- Her hafta için özgün odak, soru, kavram kümesi, uygulama ve kanıt
- Ders aşamalarının toplam süre ve pedagojik sıra bütünlüğü
- Ünite/çıktı/hafta değiştiğinde DOCX ve ekran çıktısının doğru veriyi göstermesi
- Felsefe, psikoloji, mantık ve sosyoloji veri paketlerinin aynı kalite kapılarından geçmesi

## Uygulama fazları

### Faz 1 — Kapsam ve veri denetimi
- Tüm etkin program paketlerini ve ders stüdyosunun kullandığı veri kaynaklarını listele.
- Ünite/çıktı/süreç bileşeni/hafta kapsamını sayısal olarak doğrula.
- Eksik, fazla, yinelenen veya genel fallback ile kapatılan kayıtları raporla.
- Kaynak sürümü ve müfredat yılı tutarlılığını denetle.

### Faz 2 — Üretim motoru
- Haftalık odağı outcome-aware ve process-component-aware hale getir.
- Genel 12 aşamalı haftalık dizi ve anahtar kelime fallback'lerini kaldır; yerlerine doğrulanmış hafta içeriği ve çıktı rolü tabanlı seçim koy.
- Aşama üretimini sabit şablon yerine seçili süreç bileşenlerinin eylemlerine göre kur.
- Süre toplamını bağlamın ders süresine göre doğrula.

### Faz 3 — Pedagojik kalite
- Temel kabuller, ön değerlendirme, köprü kurma, farklılaştırma ve kanıt alanlarını bütün programlarda gerçek veriyle besle.
- Biçimlendirici değerlendirmeyi fiil eşleştirmesinden daha ileri taşıyarak ünite/çıktı bağlamına göre özelleştir.
- Kanıta bağlı geri bildirim ve öğretim kararı üret.

### Faz 4 — Belge ve kullanıcı deneyimi
- DOCX ve ekran önizlemesini aynı plan veri modelinden üret.
- Resmî program verisi ile FOPOS pedagojik önerisini görsel ve metinsel olarak ayır.
- Eksik kaynak, öğretmen kararı veya doğrulama gerektiren noktaları açıkça göster.
- Öğretmenin planı düzenlemesine ve kendi sınıf koşullarına uyarlamasına izin ver.

### Faz 5 — Doğrulama ve yayın kapısı
- Bütün sınıf/ünite/çıktı/hafta kombinasyonları için kapsama testleri.
- Bütün programlar için süre, kanıt, farklılaştırma ve kaynak tutarlılığı testleri.
- DOCX çıktılarının temsili ve sınır durum örnekleriyle incelenmesi.
- Typecheck, lint, build, ürün sözleşmeleri ve tam test paketi yeşil olmadan birleştirme/yayın yok.

## Tamamlanma ölçütü

Sistem, desteklenen her programdaki her geçerli ünite–öğrenme çıktısı–hafta kombinasyonu için:
- doğru kanonik kaydı seçmeli,
- o haftanın doğrulanmış odağını göstermeli,
- süreç bileşenlerini görünür öğrenci eylemine dönüştürmeli,
- uygulanabilir ve süreleri tutarlı bir ders akışı üretmeli,
- süreçle uyumlu kanıt ve geri bildirim sunmalı,
- farklılaştırmayı program verisine dayandırmalı,
- resmî içerik ile tasarım önerisini ayırmalı,
- eksik veri olduğunda uydurmak yerine üretimi güvenli biçimde durdurmalıdır.

Bu ölçütler tüm program kapsamı için test edilmeden çalışma tamamlanmış sayılmaz.
