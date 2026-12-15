# FOPOS 2026.2 Kaynak ve Pedagojik Doğrulama — Birinci Aşama

Tarih: 2026-12-15  
Dal: `fix/2026-2-source-audit-reconciliation`  
Durum: Özgün MEB PDF kaynak kimliği hash düzeyinde doğrulandı. 45 katalog bulgusu aday veri katmanlarında PDF esas alınarak uzlaştırıldı, 16 kontrol doğrulanmış durumda. 2026.2'nin genel pedagojik doğrulaması tamamlanmış veya etkinleştirmeye hazır değildir.

## 1. Kaynak dosyası kimlik kontrolü

Kullanıcının yüklediği özgün kaynak dosyası: `2026518151339111-felsefedöp(1).pdf`  
Sayfa sayısı: 76  
Hesaplanan SHA-256:

```text
26ada7a42aea65c5e2b1155a0b49c4fbf9d2fa30a59df46bfeeeaaf4cbb8b55f
```

Bu değer, özgün MEB PDF için önceki bağımsız denetim raporunda kayıtlı SHA-256 ile birebir eşleşti. Böylece kaynak dosyasının kimliği hash düzeyinde doğrulandı. MEB TTKB'nin resmî PDF metin görüntüleyicisinde basılı 13, 38, 54 ve 70. sayfalar da içerik düzeyinde kontrol edilmişti.

Önceki `Ogretim_programi.pdf` dosyası PDFium ile yeniden oluşturulmuş farklı bir kopyadır; SHA-256 değeri `fb2e941aba266f5b6ae6f479e1ad5d299cc6108ddf0ee78b39d055275eba2199` olarak ayrı tarihsel kayıt altında tutulur. Bu eski kopyanın farklı hash taşıması, yeni yüklenen özgün kaynak dosyasının doğrulanmasını etkilemez.

**Sonuç:** Kaynak dosyası kimliği doğrulandı. Ancak bu, 2026.2'nin pedagojik doğrulamasının tamamlandığı anlamına gelmez. Paket genel doğrulama durumu `UNVERIFIED`, yaşam döngüsü `CANDIDATE` ve aktivasyon dışı kalır.
## 2. Yüksek öncelikli bileşen bulguları

Resmî PDF'nin ünite açılış tabloları ve aday katalogdaki üç veri katmanı karşılaştırıldı:
- `grades.<grade>.units[].competency_framework.cross_program_components`
- `unit_components`
- `unit_component_links`

| Sınıf / ünite | Bileşen | PDF sayfası | Kaynakta doğrulanan kodlar |
|---|---|---:|---|
| 10 / 1 | Değer | 13 | D3, D4, D6, D14, D16 |
| 10 / 7 | Sosyal-duygusal öğrenme | 38 | SDB2.2 |
| 11 / 2 | Sosyal-duygusal öğrenme | 54 | SDB1.1, SDB1.2, SDB2.2 |

Her üç katmanda da kodlar birbiriyle ve sağlanan PDF ile uyumludur. X08 kapsamındaki iki ve X20 kapsamındaki üç yüksek öncelikli bulgu aday katalog bakımından `Katalogda uzlaştırıldı` olarak işaretlenmiştir.

Önemli sınır: Denetim raporunda karşılaştırılan çalışma kitabının kendisi bu değişiklik kapsamında düzenlenmemiştir. Katalogdaki kanonik veri PDF esas alınarak doğrulanmıştır; çalışma kitabındaki tarihsel tablo tutarsızlıkları kaynak raporunda izlenebilir durumda tutulmuştur.

## 3. Katalogda uzlaştırılan diğer bulgular

X14, X15, X16, X18 ve X19 kapsamındaki 40 bulgunun katalog karşılıkları da PDF esas alınarak uzlaştırıldı:
- X14: 2 ön değerlendirme metni; PDF satır yerleşiminden doğan "Süreci" ara yerleşimi temizlendi.
- X15: 15 ünitenin destekleme ve zenginleştirme metinleri ayrı alanlarda tutuldu; 16 bulgu kapatıldı.
- X16: 11. sınıfın altı ünite sayfa aralığı PDF'deki sınırlarla eşitlendi.
- X18: 11. sınıf 6. ünite içerik çerçevesindeki dış parantez, PDF sayfa 70'teki köşeli parantezle düzeltildi.
- X19: 15 ünitenin anahtar kavramları, öğrenme kanıtları ve ünite gövdesi metinlerinden ayrıştırıldı.

Aday katalog bulgularının son durumu: 16 `Doğrulandı`, 45 `Katalogda uzlaştırıldı`, 0 `Açık`. Bu durum katalogdaki kayıtların uzlaştırıldığını gösterir; çalışma kitabının kendisi bu PR kapsamında değiştirilmemiştir.

## 4. Aktivasyon güvenlik koşulları

- 2026.2 paket yaşam döngüsü `CANDIDATE` kalır.
- Doğrulama durumu `UNVERIFIED` kalır.
- `philosophy@2026.2` aktivasyon kapısı kapalı kalır.
- Varsayılan Felsefe çalışma zamanı 2026.1 olarak kalır.
- Kaynak checksum uzlaştırması, pedagojik doğrulama tamamlandı anlamına gelmez.

## 5. Test beklentileri

Bu aşama için sözleşme testleri:
1. Özgün MEB PDF için önceki raporda kayıtlı hash ile yüklenen PDFium kopyasının yeniden hesaplanan hash'inin ayrı tutulması.
2. Yüklenen kopya hash'inin bağımsız denetimdeki yerel dosya hash'iyle eşitliği ve bayt özdeşliğinin doğrulanmadığının korunması.
3. Üç yüksek öncelikli ünite bileşen grubunda üç veri katmanının eşitliği.
4. X14, X15, X16, X18 ve X19 kayıtlarının PDF sayfaları, ünite aralıkları ve ayrıştırılmış katalog alanlarıyla uyumu.
5. 61 bulgunun 16 doğrulanmış, 45 katalogda uzlaştırılmış ve 0 açık olarak sayılması.
6. 2026.2'nin etkin olmaması ve 2026.1 varsayılanının korunması.

