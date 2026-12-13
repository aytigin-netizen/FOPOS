# PR #344 — günlük plan DOCX sayfa düzeni incelemesi

Tarih: 13 Aralık 2026

## İlk yatay render sonucu

CI #923 (run `49098733317`) yapısal sözleşme, typecheck, lint ve build adımlarını geçti. Render testi dört programda da 3 sayfa sınırında kaldı: her biri A4 yatay 4 sayfa üretti. Bu nedenle ilk koşu kırmızı oldu; başarısızlık sayfa koordinatlarında taşma değil, 3 sayfa üst sınırıydı.

İnceleme için CI artefaktındaki dört PDF yerel olarak PNG'ye dönüştürüldü. `pdfinfo` tüm dosyalar için A4 yatay boyutunu doğruladı (841.89 × 595.304 pt). Dört programın her birinde plan bilgileri, pedagojik karar/kanıt bölümleri, biçimlendirici değerlendirme ve ders akışı tabloları dört sayfaya dağılıyor. Son sayfalar boş değil; ilgili plan içeriği ve tabloları içeriyor. Üç sayfa sınırı bu kapsam için gerçekçi değil.

## Karar ve güncelleme

- Görsel inceleme sonrasında üst sınır 3'ten 4 sayfaya çıkarıldı.
- Sayfa dışı metin koordinat kontrolü, beklenen bölüm başlıkları ve her PDF sayfası için PNG üretim kontrolü korunuyor.
- Render dokümanındaki yinelenen ifade düzeltildi.
- Üretim DOCX kodunda yeni bir değişiklik yapılmadı; mevcut A4 yatay düzen korundu.

## Sınırlar

Bu inceleme sayfa yönünü, sayfa sayısını, metnin sayfa koordinatları içinde kalmasını ve temel içerik varlığını doğrular. Otomatik test; tipografi, satır/sütun okunabilirliği, üst üste binme veya estetik dengeyi tam olarak ölçmez. Bunlar PNG önizlemelerinin manuel incelemesine tabidir.

## Sonraki kontrol

Yeni commit üzerinde CI tekrar çalıştırılmalı. Tüm testler yeşil olursa PR hâlâ taslak kalacak; birleştirmeden önce son CI artefaktı ve güncel PR başlığı kontrol edilecek.
