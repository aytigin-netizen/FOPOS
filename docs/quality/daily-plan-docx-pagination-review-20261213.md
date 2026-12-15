# PR #344 — günlük plan DOCX sayfa düzeni incelemesi

Tarih: 13 Aralık 2026
Kapanış ve takip notu: 15 Aralık 2026

## İlk yatay render sonucu

CI #923 (run `49098733317`) yapısal sözleşme, typecheck, lint ve build adımlarını geçti. Render testi dört programda da 3 sayfa sınırında kaldı: her biri A4 yatay 4 sayfa üretti. Bu nedenle ilk koşu kırmızı oldu; başarısızlık sayfa koordinatlarında taşma değil, 3 sayfa üst sınırıydı.

İnceleme için CI artefaktındaki dört PDF yerel olarak PNG'ye dönüştürüldü. `pdfinfo` tüm dosyalar için A4 yatay boyutunu doğruladı (841.89 × 595.304 pt). Dört programın her birinde plan bilgileri, pedagojik karar/kanıt bölümleri, biçimlendirici değerlendirme ve ders akışı tabloları dört sayfaya dağılıyor. Son sayfalar boş değil; ilgili plan içeriği ve tabloları içeriyor. Üç sayfa sınırı bu kapsam için gerçekçi değil.

## Karar ve uygulanan düzeltme

- Görsel inceleme sonrasında üst sınır 3'ten 4 sayfaya çıkarıldı.
- Sayfa dışı metin koordinat kontrolü, beklenen bölüm başlıkları ve her PDF sayfası için PNG üretim kontrolü korunuyor.
- Render dokümanındaki yinelenen ifade düzeltildi.
- Üretim DOCX kodunda A4 yatay düzen ve 720 twip kenar boşlukları kullanıldı.
- PR #344 birleştirildi; merge commit `f77335ac8bc51872dd0f33658f55b19c51c61b17`.
- PR CI #926 ve merge sonrası main CI #927 başarılı; Cloudflare Workers Deploy #90 başarılı.

## Sonraki kalite iyileştirmesi — görsel denge

15 Aralık 2026 tarihli güncel main önizlemeleri (CI #988 artefaktı) yeniden kontrol edildi. Dört branşın tamamında belge üretimi ve sayfa yapısı çalışıyor; sayfa sayıları:

| Branş | Sayfa |
|---|---:|
| Felsefe | 4 |
| Mantık | 3 |
| Psikoloji | 3 |
| Sosyoloji | 4 |

Felsefe ve Sosyoloji belgelerinin son sayfalarında içerik bulunuyor; ancak sayfa içi doluluk ve görsel denge önceki sayfalara göre daha seyrek. Bu durum taşma veya içerik kaybı olarak değerlendirilmedi. Bir sonraki DOCX kalite iyileştirmesinde son sayfa yerleşimi, bölüm/tablo bölünmeleri ve dikey boşluk kullanımı incelenmeli. İçerik sırası, pedagojik kapsam ve resmî program verileri korunmalı; yalnızca sayfa kompozisyonu iyileştirilmeli.

**Kayıt türü:** Takip gerektiren görsel kalite iyileştirmesi; üretim hatası veya açık dağıtım engeli değil.

## Doğrulama sınırları

Otomatik kontrol sayfa yönünü, sayfa sayısını, metnin sayfa koordinatları içinde kalmasını, gerekli bölüm başlıklarını ve her sayfanın PNG önizlemesinin üretimini doğrular. Tipografi, satır/sütun okunabilirliği, üst üste binme ve estetik denge otomatik testle tam olarak ölçülmez; PNG önizlemelerinin manuel incelemesini gerektirir.

## Kapanış durumu

PR #344 işi tamamlandı ve birleştirilmiş durumda; yeniden açılmayacak. Sonraki görsel denge çalışması ayrı bir kalite iyileştirmesi olarak ele alınacak. Bu takip notu, mevcut A4 yatay düzenin ve başarılı dağıtımın geri alınması gerektiği anlamına gelmez.
