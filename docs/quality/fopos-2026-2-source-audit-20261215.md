# FOPOS 2026.2 Kaynak ve Pedagojik Doğrulama — Birinci Aşama

Tarih: 2026-12-15  
Dal: `fix/2026-2-source-audit-reconciliation`  
Durum: Kaynak checksum uzlaştırıldı; yüksek öncelikli bileşen bulguları aday katalog katmanlarında uzlaştırıldı. 2026.2 doğrulaması tamamlanmış veya etkinleştirmeye hazır değildir.

## 1. Kaynak dosyası kimlik kontrolü

İncelenen dosya: `Ogretim_programi.pdf`  
Sayfa sayısı: 76  
Yeniden hesaplanan SHA-256:

```text
fb2e941aba266f5b6ae6f479e1ad5d299cc6108ddf0ee78b39d055275eba2199
```

Bu değer `independent_audit.source_file_sha256` ile birebir eşleşmektedir. Aday katalogdaki önceki `source.sha256` değeri `26ada7a42aea65c5e2b1155a0b49c4fbf9d2fa30a59df46bfeeeaaf4cbb8b55f` idi ve Minimax raporunda yer alan değerle aynıydı; yüklenen kaynak PDF'nin hesaplanan özeti değildi. Eski rapor özeti izlenebilirlik için `minimax_report_source_sha256` alanında korunmuş, kanonik `source.sha256` doğrulanmış dosya özetiyle hizalanmıştır.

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

Her üç katmanda da kodlar birbiriyle ve sağlanan PDF ile uyumludur. Böylece X08 kapsamındaki iki ve X20 kapsamındaki üç yüksek öncelikli bulgu aday katalog bakımından `Katalogda uzlaştırıldı` olarak işaretlenmiştir.

Önemli sınır: Denetim raporunda karşılaştırılan çalışma kitabının kendisi bu değişiklik kapsamında düzenlenmemiştir. Katalogdaki kanonik veri PDF esas alınarak doğrulanmıştır; çalışma kitabındaki tarihsel tablo tutarsızlıkları kaynak raporunda izlenebilir durumda tutulmuştur.

## 3. Açık kalan doğrulama bulguları

Aday katalogda yüksek öncelikli beş bulgu katalog katmanlarında uzlaştırıldı. Diğer 40 bulgu açık kalmaktadır:
- X14: 2 öğrenme-öğretme yaşantısı metni karşılaştırması.
- X15: 16 farklılaştırma metni karşılaştırması.
- X16: 6 adet 11. sınıf ünite sayfa aralığı karşılaştırması.
- X18: 1 adet 11. sınıf 6. ünite içerik çerçevesi karşılaştırması.
- X19: 15 üniteye ait anahtar kavram karşılaştırması.

Bu bulguların tamamı kaynak PDF'nin ilgili sayfa ve metinleriyle ayrı ayrı denetlenmeden kapatılmamalıdır.

## 4. Aktivasyon güvenlik koşulları

- 2026.2 paket yaşam döngüsü `CANDIDATE` kalır.
- Doğrulama durumu `UNVERIFIED` kalır.
- `philosophy@2026.2` aktivasyon kapısı kapalı kalır.
- Varsayılan Felsefe çalışma zamanı 2026.1 olarak kalır.
- Kaynak checksum uzlaştırması, pedagojik doğrulama tamamlandı anlamına gelmez.

## 5. Test beklentileri

Bu aşama için sözleşme testleri:
1. Kaynak PDF SHA-256 değeri ile bağımsız denetim dosya hash'inin eşitliği.
2. Rapor hash'inin kaynak PDF hash'inden ayrı tutulması.
3. Üç yüksek öncelikli ünite bileşen grubunda üç veri katmanının eşitliği.
4. Beş yüksek öncelikli bulgunun yalnızca katalog uzlaştırması olarak işaretlenmesi.
5. 2026.2'nin etkin olmaması ve 2026.1 varsayılanının korunması.

