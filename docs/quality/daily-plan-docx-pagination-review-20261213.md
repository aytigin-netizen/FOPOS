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

## 15 Aralık örnek plan incelemesi ve uygulanan düzeltme

İncelenen kullanıcı örnekleri:
- 10. sınıf F10_U3, 1. hafta (Varlık Felsefesi): dört sayfa; değerlendirme tablosu sayfa 2–3 arasında tekrar eden başlıkla devam ediyor. Son sayfadaki farklılaştırma/günlük hayat metni üst bölgede toplanıyor ve alt bölümde belirgin boşluk kalıyor.
- 11. sınıf F11_U3, 1. hafta (Akıl ve İnanç): dört sayfa; 80 dakikalık akış korunuyor. Biçimlendirici değerlendirme aşamasının öğretmen eyleminde tamamlanmamış üç nokta yer tutucuları bulunuyor: “Güçlü kanıtın …; geliştireceğin ölçüt …; revizyonda görünür kılacağın değişiklik …”. Bu ifade üretim kaynağından geliyor; DOCX dışa aktarımı metni olduğu gibi basıyor.

### Kök neden ve sorumlu bileşenler

1. **İçerik kök nedeni:** `app/modules/lesson-studio/pilot-quality-contract-2026.ts` içindeki `shared.feedbackPattern` ve `shared1B.feedbackPattern` değerleri, tamamlanmamış yer tutucu cümlelerdi. `weekly-content-2026.ts`, kalite sözleşmesindeki `feedbackPattern` değerini doğrudan biçimlendirici değerlendirme aşamasının öğretmen eylemine ekliyor. `phase-catalog-2026.ts` F11_U3/FEL.11.3.1 haftalık aşama iskeletini sağlıyor; eksik metnin kaynağı değil.
2. **Belge yerleşimi sorumlusu:** `app/modules/daily-plan/export-daily-plan.ts`, “Farklılaştırma ve Günlük Hayatla Bağlantı” içeriğini tek, sıkışık paragrafta birleştiriyordu. İçerik kaybı veya taşma yok; görsel hiyerarşi ve son sayfa dengesi iyileştirme alanı.

### Uygulanan düzeltmeler

- 1A ve 1B kalite sözleşmelerindeki üç nokta yer tutucuları, öğrencinin güçlü kanıtını, geliştireceği ölçütü ve revizyonda yaptığı değişikliği sorgulayan tamamlanmış öğretmen sorularıyla değiştirildi.
- İlk uygulamadaki iki sütunlu tablo, Felsefe programının uzun günlük hayat bağlantısı metnini dar hücreye sıkıştırarak CI #994 görsel render'ında belgeyi 6 sayfaya çıkardı; imza satırı altıncı sayfaya taştı. Bu yaklaşım reddedildi.
- Düzeltme: dört başlık, tablo yerine tam sayfa genişliğinde ve 17 punto metin kullanan ayrı paragraflara dönüştürüldü. Böylece uzun metinler normal sayfa akışında satır kırar; dar hücre kaynaklı gereksiz dikey büyüme oluşmaz. İçerik kısaltılmadı veya çıkarılmadı.
- Kalite sözleşmesi testi, yer tutucu karakterlerin bulunmamasını ve FEL.11.3.1 için tamamlanmış yönergeyi doğruluyor.
- DOCX yerleşim testi, dört başlığın tam genişlikli bölümde korunmasını ve FEL.11.3.1 üretilen öğretmen yönergesinin tamamlanmış olmasını doğruluyor.

### Doğrulama ölçütleri

A4 yatay sayfa yönü, 720 twip kenar boşlukları, 80 dakikalık dokuz aşama, resmî süreç bileşenleri, değerlendirme ve ders akışı tabloları korunmalıdır. Render doğrulaması dört branş için en fazla dört sayfa, sayfa dışına taşmayan metin ve her sayfaya PNG önizleme koşullarını sürdürmelidir. Sayfa sayısını azaltmak amacıyla yazı puntosu küçültülmemeli; yeni iki sütunlu son bölümün dört sayfa sınırını aşmadığı gerçek LibreOffice render ile kontrol edilmelidir.

**Durum:** Kod ve regresyon testleri için ayrı PR açıldı; CI ve görsel render sonucu bekleniyor. PR birleştirilmeden ve render önizlemeleri incelenmeden iş tamamlandı sayılmayacaktır.


### CI #994 kök neden analizi ve düzeltme

- CI #994 (run 49636683250) aşamalarında ürün sözleşmeleri, typecheck, lint ve build başarılıydı; tam test paketinde 1.286 test geçti, 2 test başarısız olarak raporlandı. İki başarısızlık, görsel render testindeki Felsefe alt testinin başarısızlığı ve onu saran üst testin başarısızlık kaydıdır.
- Kesin hata: `tests/daily-plan-docx-visual-render-2026.test.mjs` Felsefe planının en fazla dört sayfa olmasını beklerken altı sayfa ölçtü. CI artefaktı incelendi: 4. sayfada farklılaştırma tablosu başlıyor, 5. sayfada uzun sağ hücre devam ediyor, 6. sayfada yalnız imza satırı kalıyor.
- Kök neden `app/modules/daily-plan/export-daily-plan.ts` içindeki 2 sütunlu farklılaştırma tablosudur; Felsefe uygulama metninin uzunluğu dar sütunda aşırı satır sarımına neden oldu. Sayfa sınırını gevşetmek yerine tablo kaldırıldı, içerik tam genişlikte dört başlıklı paragraflara alındı.
- Yeniden doğrulama koşulu: dört programın tamamında gerçek LibreOffice PDF render en fazla dört sayfa olmalı; 80 dakikalık akış ve bütün farklılaştırma içerikleri korunmalı; imza bölümü son sayfada kalmalı. Yeni CI çalışması bu ölçütleri doğrulamadan PR birleştirilmeyecek.
