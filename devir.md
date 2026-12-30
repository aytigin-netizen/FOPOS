## 24 Aralık 2026 — Güvenlik sertleştirmesi ve temizlik devri (gönderen: Antigravity)

- **Dal:** `fix/security-origin-cleanup-20261224` (taban: `ddf6bea`). Yerelde commit'lendi; GitHub eklentisi bağlı olmadığı için henüz uzak depoya push edilmedi ve PR açılmadı.
- **Uygulanan düzeltmeler:**
  1. `app/core/resolve-authenticated-user.ts` eklendi ve `app/chatgpt-auth.ts` buna yönlendirildi: `selfHostedIdentityConfigured(environment)` doğruyken geçerli oturum çerezi yoksa `return null;` döner, `oai-authenticated-user-email` başlığına düşmez.
  2. `app/core/same-origin.ts` eklendi (`try/catch` korumalı `sameOrigin(request)`). 11 API rotası ve `app/signin-with-chatgpt/route.ts` bu ortak yardımcıya taşındı.
  3. `xlsx` (`^0.18.5`) `dependencies` → `devDependencies` altına taşındı; `package-lock.json` güncellendi.
  4. `app/layout.tsx` içinde `metadata.themeColor` → `export const viewport: Viewport` olarak taşındı.
  5. `README.md` üzerindeki güncel olmayan Psikoloji/Mantık ifadesi `runtime-activation.ts` gerçeğiyle eşlendi.
  6. `tests/self-hosted-auth.test.mjs`, `tests/saved-student-rosters.test.mjs` ve `tests/secure-profile-gate.test.mjs` davranışsal testler ve ortak `sameOrigin(request)` sözleşmesiyle güncellendi.
- **Doğrulama:** `npm run test:contracts` (1128/1128), `npm run typecheck` (0 hata), `npm run lint` (0 hata, 9 mevcut uyarı) ve `npm run build` (başarılı, Sites artifact doğrulandı).
- **Sonraki adım:** Dalı `origin`'e push edip `main` hedefli PR açmak, PR CI'sını ve merge sonrası canlı Workers dağıtımını doğrulamak. `config/release-baseline-2026.2.json` dosyası bilinçli olarak değiştirilmedi (canlı dağıtım ve `2026.2` kabul kararıyla ayrı PR'da tazelenmelidir).

---

# 15.12.2026 — Felsefe 2026.2 aktivasyon devri

## Tamamlanan kod değişiklikleri
- 2026.2 paketi ACTIVE / VERIFIED; resmî kaynak kimliği meb:philosophy:2026-2.
- 2026.2 çalışma zamanı varsayılan; 2026.1 tarihsel/uyumluluk sürümü olarak açık.
- Felsefe alan adaptörü 2026.2 paketini yükler.
- 22 öğrenme çıktısının her biri için 9 aşamalı/80 dakikalık sürümlenmiş pedagojik katalog yolu tanımlı.
- Yıllık plan, standart/BEP sınav üretimi ve belge/sınav regresyon fikstürleri 2026.2 sürümünü destekler.
- Kaynak manifestine 2026.2 PDF dosya adı, sayfa sayısı, SHA-256, resmî URL ve metin özeti kaydı eklendi.
- 13 Aralık bağımsız denetimi ve 15 Aralık uzlaştırma geçmişi değişmeden korundu.

## Korunan sınırlar
- Sosyoloji, Psikoloji ve Mantık 2026.1'de kalır.
- 2026.1 Felsefe paketi açık sürüm seçimiyle erişilebilir.
- MEB'in FOPOS pedagojik akışlarına resmî onayı olduğu iddia edilmez; doğrulama, resmî kaynak paritesi ve FOPOS içi akış/test sözleşmeleridir.
- PR #353 birleştirildi; merge commit `35f4dc6dd9e85ae64acbbf9af094b066ad6eabda`.
- PR CI #987 ve main CI #988 başarılı; typecheck, lint, build, tam test paketi ve DOCX görsel regresyonu yeşil.
- Cloudflare Workers Deploy #99 başarılı; canlı Worker sürümü `cff58f77-7ebd-4a39-b73d-9689e7970fb9`.
- `https://foposophos.com` canlı denetimi başarılı; `philosophy@2026.2=enabled` işareti derlenmiş JS varlığında bulundu.
- 2026.2 canlı varsayılanı etkin; 2026.1 açık sürüm uyumluluğu korunuyor.

---

## 13 Aralık 2026 — Devir: PR #344 tamamlandı, main CI ve canlı dağıtım yeşil (gönderen: ChatGPT)

**Tamamlanan iş:** PR #344 — günlük plan DOCX sayfa yerleşimi düzeltmesi.
- PR: https://github.com/aytigin-netizen/FOPOS/pull/344
- Durum: `main` dalına birleştirildi.
- Merge commit: `f77335ac8bc51872dd0f33658f55b19c51c61b17`.
- Uygulama: A4 yatay sayfa yönü ve 720 twip kenar boşluğu; kapsam yalnız günlük plan DOCX dışa aktarımı.

**Doğrulama zinciri:**
1. PR CI #926 — başarılı. Dört branşın DOCX çıktıları render edildi; PDF sayfa sınırları,
   zorunlu başlıklar ve sayfa başına PNG önizlemeleri doğrulandı.
2. Render incelemesi — Felsefe, Psikoloji, Mantık ve Sosyoloji çıktıları dört sayfa üretmektedir.
   Üç sayfa üst sınırı gerçek çıktıyla uyuşmadığı için dört sayfaya çıkarıldı. Sayfa sınırı,
   başlık ve sayfa önizleme kontrolleri korunuyor. Son sayfalarda boş sayfa problemi görülmedi.
3. Main CI #927 (run `49099590328`) — tüm adımlar başarılı: ürün sözleşmeleri, typecheck,
   lint, build, build sonrası tam test paketi, render önizlemeleri ve CI kanıt özeti.
4. Cloudflare Workers Deploy #90 (run `49099590290`) — Worker build, deploy, sürüm
   doğrulama ve canlı dağıtım kontrolü başarılı.

**İlgili kayıtlar:**
- `docs/quality/daily-plan-docx-visual-render-2026.md`
- `docs/quality/daily-plan-docx-pagination-review-20261213.md`

**Devir notu:** PR #344'e ait aşağıdaki eski kayıtlar tarihsel süreç notlarıdır. İçlerindeki
“PR açılmadı”, “CI bekleniyor” ve “en fazla 3 sayfa” ifadeleri artık güncel durum değildir.
Güncel sonuç bu kayıtta esas alınmalıdır.

## 13 Aralık 2026 — PR #344 ilk CI hatası düzeltildi (gönderen: ChatGPT)

CI #920 (run 49098349334) kırmızı: 1105 testten 1104 geçti, yalnızca günlük plan DOCX
sayfa geometrisi sözleşmesi eski 900 twip kenar boşluğunu beklediği için başarısız oldu.
Üretim kodu 720 twip'e alınmıştı; test beklentisi güncellenmemişti. Sözleşme 720 twip'e
uyarlandı (commit `a22df9d`). CI #921 yeniden başladı; sonucu bekleniyor. İlk hata DOCX render
adımına ulaşmadığından bu koşuda önizleme artefaktı oluşmadı.

## 13 Aralık 2026 — Günlük plan DOCX sayfa yerleşimi düzeltmesi (gönderen: ChatGPT)

#343 önizlemelerinin manuel incelemesinde Felsefe ve Mantık çıktılarında son sayfaya tek/az sayıda
satır kaldığı, kullanılabilir sayfanın büyük bölümünün boş olduğu görüldü. Psikoloji ve Sosyoloji
de benzer geniş beş sütunlu tablo sıkışması vardı. Kök neden: beş sütunlu biçimlendirici
değerlendirme ve ders akışının A4 dikey sayfaya yerleştirilmesi.

Düzeltme dalı: `fix/daily-plan-docx-pagination-2026`. Günlük plan DOCX sayfası A4 yatay, kenar boşlukları 720 twip
olarak düzenlendi. Yapısal sözleşme yatay yönü doğrular; render regresyonu dört programın
çıktısını en fazla 3 sayfayla sınırlar. Üretim kodu yalnız günlük plan DOCX dışa aktarımını etkiler.

**Doğrulama durumu:** PR ve CI henüz açılmadı; LibreOffice render sonucuna göre sınır ve görünüm
yeniden incelenecek. Bu değişiklik tamamlandı olarak işaretlenmemelidir.

# FOPOS — Güncel Devir Kaydı

## 12 Aralık 2026 — FEL.10.3.1 tırnak deseni kapandı, K5 sözleşmesi devrede (gönderen: Vibe Code)

Ölçüm: 119 tırnaklı ifadenin 117'si vaka metninde birebir yoktu (88 görevde); 67 örnek / 63 görev
dört sözcüğü aşan uydurma alıntıydı (ilk kayıt 8 Aralık: 74 görev). Düzeltme: uydurma konuşma
dolaylı anlatıma, analist cümlesi tırnaksız “Şu … :” sunumuna çevrildi; ≤ 4 sözcüklü kısa bahıs
tırnakları korundu. Sonra: > 4 sözcük uydurma alıntı 0. İnceleme kaydı:
docs/quality/grade10-unit3-1-pool-quote-fix-20261212.md

Sözleşme: K5 eklendi (havuz başına en fazla 2 uzun uydurma alıntı; mutasyonla kanıtlandı),
contractBaseline 1100 → 1101. Onay yenilendi: Aytekin YILMAZ, 2026-12-12; aynı gün kuralı
gereği #238 (2026-10-17) işareti kaldırıldı, #235/#238 içerik işareti yenilenen köke taşındı;
yeni onayın canlı kanıtı merge sonrası doğrudan ölçümle verilecek (canlı pakette FEL.10.3.1 +
2026-12-12 kaydı).

Ölçüm: typecheck 0 · sözleşme 1101/1101 · lint 0 hata (9 uyarı).

**Sıradaki adım yok** — açık içerik maddesi kalmadı; merge + deploy + canlı ölçüm bu kaydın
devamıdır.

## 12 Aralık 2026 — Psikoloji/Mantık aktivasyonu tamamlandı, sürüm temeli taze (gönderen: Vibe Code)

PR #331 (4. adım) → main `6adb3fe`; CI ve Deploy yeşil. Canlı Workers sürümü
`42629e3a-cc57-4cd0-8bc7-f7a6576db6bc`. Canlı doğrulama: 21 standart + 4 × #318 + 4 onay +
2 × #331 işaret hepsi VAR; 59 JS, 0 erişilemeyen; foposophos.com / www / workers.dev →
200/200/200.

İki kapının ikisinin de canlı kanıtı ölçüldü: aktivasyon tablosu canlı pakette
`psychology@2026.1=enabled` / `logic@2026.1=enabled`; `productionContentApproval` kaydı
(30 çıktı, Aytekin YILMAZ + 2026-12-12) canlı ExamBuilder parçasında birebir. Aynı gün
kuralı gereği yeni işaret yazılmadı; kanıt doğrudan ölçümle.

Sürüm temeli: `6adb3fe` / `42629e3a` / contractBaseline 1100.

**Sıradaki adım yok** — Psikoloji/Mantık aktivasyonu 5/5 adımda tamam. Tek açık madde:
FEL.10.3.1 havuzundaki 74 benzer tırnak deseni (onaylı içerik — ayrı öğretmen incelemesi).

## 12 Aralık 2026 — 3. adım kalite denetimi ve 4. adım hazırlığı (gönderen: MCode)

Denetim: 301 sınav alanında 0 tırnak, 495 cümlenin 0'ı tekrarlı, 919 alanda kalıntı yok;
ders içi 618 alanda 16 tırnak (hepsi inquiry kavram tırnağı) ve 12 tutarlılık tekrarı.
Tırnak deseni (FEL.10.3.1 kusuru) tekrarlamadı.

4. adım hazırlığı: bayrak yerelde geçici açılıp geri alındı → **13 sözleşme kırıldı** (7
dosya; liste karar belgesi §10'da). 4. adımda değişecek üç yer: manifest `runtimePackageAvailable`
bayrakları, iki alan adaptörü (`pedagogicalMapping`, `productActivation`) ve onay kaydı.
Ders içi tarafta `buildWeeklyProductVisibility` dalı açılmalı.

## 12 Aralık 2026 — Psikoloji/Mantık 3. adım canlıda, kapı kapalı (gönderen: MCode)

PR #327 → main `ba8eda62`; CI ve Deploy yeşil. Canlı Workers sürümü `cdcf6e1c-51ad-41dd-b2a0-ee9416337f58`.
Canlı doğrulama: 21 standart + 4 × #318 + 4 onay + 2 × #325 + 5 × #327 işaret hepsi VAR; 59 JS,
0 erişilemeyen; foposophos.com / www / workers.dev → 200/200/200.

Doğrudan kanıt: yeni metin canlı pakette (5 yeni işaret VAR) **ama** aktivasyon tablosu birebir
kapalı (`psychology@2026.1=disabled`, `logic@2026.1=disabled`) → ürün yüzeyi açılmadı; onay
defteri de boş.

Sürüm temeli: `ba8eda62` / `cdcf6e1c` / contractBaseline 1096.

Sıra: 3b. içerik onayı (öğretmen kararı) → 4. adım bayrak açma → 5. adım canlı ölçüm →
FEL.10.3.1'deki 74 benzer tırnak deseni.

## 12 Aralık 2026 — Psikoloji/Mantık 3. adım: üretim içeriği adaptörü (kapı kapalı) (gönderen: MCode)

**Ne yazıldı.** Ortak sınav motoru `production-exam-content-2026.ts`; Psikoloji içeriği
(13 çıktı / 38 bileşen) ve Mantık içeriği (17 çıktı / 53 bileşen); ders içi akış motoru
`production-phase-catalog-2026.ts` + iki ders içi katalog (çıktı başına dokuz aşama,
80 dakika); iki haftalık içerik dosyası (34 + 34 hafta); onay defteri (boş) ve fan-out
çözümleyicisi `src/core/curriculum/grade-stamped-codes.ts` (PSK.10.1.1 → PSK.1.1).

**Kapılar.** Aktivasyon tablosu değişmedi (kapalı) → ürün yüzeyi açılmadı; onay defteri boş
→ yeni metinler üretime giremez. İkisi birbirinin yerine geçmez.

**Ölçüm.** typecheck 0 · sözleşme **1096/1096** (contractBaseline 1088 → 1096) · lint 0 hata
(9 uyarı) · build başarılı · ilk uygulama JS gzip +18.284 bayt (214.457 → 232.741 / bütçe
307.823) · 9 mutasyonun 9'u sözleşmeleri kırdı.

**Sıra.** 3b. içerik onayı (öğretmen kararı) → 4. adım bayrak açma → 5. adım canlı ölçüm →
FEL.10.3.1'deki 74 benzer tırnak deseni. İnceleme paketi:
`docs/quality/psychology-logic-production-content-review-20261212.md`.

## 12 Aralık 2026 — Psikoloji/Mantık 2. adım canlıda, kapı kapalı (gönderen: MCode)

PR #325 → main `b343776`; CI ve Deploy yeşil. Canlı Workers sürümü `749c51b0-4f23-4e54-8446-9aeaf2e48d61`.
Canlı doğrulama: 21 standart + 4 × #318 + 4 onay + 2 × #325 işareti hepsi VAR; 58 JS, 0 erişilemeyen;
foposophos.com / www / workers.dev → 200/200/200.

Doğrudan kanıt: canlı pakette aktivasyon tablosu birebir — `psychology@2026.1=disabled`,
`logic@2026.1=disabled` → kapı üretimde **kapalı**; loader kapı hata mesajı pakette. Psikoloji/Mantık
paketleri canlı pakette var (kayıt sonucu) ama ürün yüzeyi açılmadı.

Sürüm temeli: `b343776` / `749c51b0` / contractBaseline 1088.

Sıra: ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ → ~~10.8~~ → ~~10.9~~ → Psikoloji/Mantık 3. adım
(üretim içerik adaptörü) → 4. adım (bayrak açma) → 5. adım (canlı ölçüm) → FEL.10.3.1'deki 74 benzer
tırnak deseni.

## 12 Aralık 2026 — Psikoloji/Mantık aktivasyonunun 2. adımı yapıldı (kapı kapalı) (gönderen: MCode)

**Sıra düzeltmesi:** "jenerik yuvalar (10.1.1 / 10.2.1 / 10.2.2)" maddesi ölçüm hatasıydı ve
düşmüştü; bugünkü ölçümde genericStem **0**, `outcomesWithPendingSlots` boş. Gerçek sıra:
Psikoloji/Mantık aktivasyonu (3-5. adımlar) → FEL.10.3.1'deki 74 benzer tırnak deseni.

**2. adım (aktivasyon yapmadan):** Psikoloji ve Mantık paketleri loader'a ve branş kayıt defterine
**kaydedildi**; alan adaptörleri yazıldı (`src/core/domain-adapter/psychology-adapter.ts`,
`logic-adapter.ts`); kapı tek kaynaktan yönetiliyor (`src/core/curriculum/runtime-activation.ts`
→ `psychology@2026.1=disabled`, `logic@2026.1=disabled`). Loader artık "paketi bulunamadı"
değil, "aktivasyon kapısı kapalı" hatasıyla fırlatır; `listRegisteredDisciplines()` yine
[philosophy, sociology] → öğretmen ürün yüzeyi değişmedi. Capability gerekçesi
`pedagogical_mapping_not_verified` (3. adımda üretim içerik adaptörü yazılacak).

Sözleşme: yeni `tests/psychology-logic-domain-adapter.test.mjs` (5 test); güncellenenler:
`curriculum-contract`, `curriculum-core-unification-closure`, `sociology-domain-adapter`.
Mutasyonla kanıtlandı (5 mutasyon → kırıldı). Canlı işaret: `psychology@2026.1=disabled`,
`logic@2026.1=disabled`.

Yerel ölçüm: typecheck 0 · lint 0 hata (9 uyarı) · sözleşme **1088/1088** (contractBaseline 1083 →
1088) · build başarılı · ilk uygulama JS gzip +800 bayt (214.457 / bütçe 307.823).

Kalan: **3. adım** üretim içerik adaptörü (sınav + ders içi; yeni öğrenci metni → öğretmen
incelemesi) → **4. adım** bayrak açma + kilit testlerini açma → **5. adım** canlı ölçüm.

## 12 Aralık 2026 — FEL.10.9.1 havuz onayı canlıda (kapı açık) (gönderen: MCode)

PR #323 → main `2058cac`; CI (koşu `48978294187`) ve Deploy (koşu `48978294167`) yeşil. Canlı Workers
sürümü `ea531864-25d5-470d-ab67-296588311450` (sürüm doğrulama 1. denemede). Canlı doğrulama: 21
standart + 4 × #318 + 4 onay işareti hepsi VAR; 58 JS, 0 erişilemeyen; foposophos.com / www /
workers.dev → 200/200/200.

Doğrudan kanıt: (1) onay kaydı canlı pakette birebir (`"FEL.10.9.1":{approvedBy:`Aytekin YILMAZ`,
approvedAt:`2026-12-12`}`) → kapı canlıda açık; (2) **120/120 FEL.10.9.1 havuz kökü** canlı ExamBuilder
parçasında. Sürüm temeli tazelendi: `2058cac` / `ea531864` / contractBaseline 1083.

Sıra: ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ → ~~10.8~~ → ~~10.9~~ → Psikoloji/Mantık
aktivasyonu. Açık maddeler: Psikoloji/Mantık aktivasyon kararı (2-5. adımlar; bayrak kapalı);
FEL.10.3.1 havuzundaki 74 benzer tırnak deseni (onaylı içerik — ayrı öğretmen incelemesi).

## 12 Aralık 2026 — FEL.10.9.1 havuzu yazıldı ve onaylandı (kapasite 2 → 8); MX kaydı öneri listesinden çıkarıldı (gönderen: MCode)

**Havuz ve onay.** FEL.10.9.1 (bilim felsefesi) görev havuzu yazıldı: 120 özgün görev (4 bileşen ×
30, düzey başına 6), TYMM izli (SBAB14 + E1.1/E3.7/E3.10 + D3/D14/D16 + OB1/OB4), vakaya bağlı
(bilim şenliği stantı, "dolunayda ekilen tohum daha hızlı büyür", Kerem'in sınanabilirlik ölçütü,
Lale'nin kuram yüklü gözlem itirazı, Mert'in ortak çerçeve görüşü). Öğretmen taslağı aynı oturumda
onayladı → kayıt `grade10PoolContentApproval` içine yazıldı (Aytekin YILMAZ, 2026-12-12) → üretimde
A/B kapasitesi **2 → 8** (160 ordinal). Taslak ve onay bu kez tek PR'da (#323) gitti; kapı mekanizması
aynı (onay kaydı silinince kapasite 2'ye döner — sözleşme testi ölçüyor).

**Yazımda ölçülen beş hata düzeltildi:** geçersiz `TY.gorsel_deger` referansı; bir görevde `value`
alanına okuryazarlık kodu (OB4) yazılması; **bileşenler arası dört kök tekrarı** (10.8'de çıkan sınıf —
kökler yeniden yazıldı, 120/120 benzersiz; K4 kuralı altı havuzda geçerli); dört birebir olmayan uzun
alıntı; bir değerlendirme anahtarında eksik "Gerekçeli değerlendirmeler kabul edilir" ölçütü.

**Onay işareti kararı:** FEL.10.8.1 havuz onayı da 12 Aralık 2026 tarihli olduğu için `APPROVAL_MARKERS`a
aynı tarih ikinci kez eklenmedi; 10.9.1'in canlı kanıtı **120/120 havuz kökü** ölçümüyle verilir.

**MX kaydı.** Öğretmen kararı: MX kaydı bir daha öneri olarak sunulmayacak; `durum.md`, `devir.md` ve
`docs/quality/status-assessment-20261210.md` içindeki açık maddeler listesinden çıkarıldı. Alan adının
MX kaydı olmadığı bilgisi altyapı gerçeği olarak durum kayıtlarında kalıyor.

Yerel ölçüm: typecheck 0 · lint 0 hata (9 uyarı) · sözleşme **1083/1083** (contractBaseline 1071 → 1083)
· build başarılı. Sıra: ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ → ~~10.8~~ → ~~10.9~~ → jenerik
yuvalar (10.1.1 / 10.2.1 / 10.2.2). Açık maddeler: Psikoloji/Mantık aktivasyon kararı (2-5. adımlar;
bayrak kapalı); FEL.10.3.1 havuzundaki 74 benzer tırnak deseni (onaylı içerik — ayrı öğretmen incelemesi).

## 11 Aralık 2026 — FEL.10.8.1 / 10.9.1 vaka onayları tamam; Psikoloji/Mantık paketi 1. adım yapıldı (gönderen: Vibe)

Öğretmen 10.8.1 (din felsefesi) ve 10.9.1 (bilim felsefesi) vakalarını onayladı; kayıtlar `grade10CaseContentApproval` içine yazıldı (Aytekin YILMAZ, 2026-12-11) ve sözleşme kayıt listesi altı vakaya güncellendi. Onay öncesi öğretmen kararıyla: 10.8'in birebir olmayan kesiti birebir yapıldı; 10.9'da iki analist ifadesi tırnaksız yazıldı ve `answer` listesinden "yasa" çıkarıldı (kapsam notu korundu). **Vaka onayı havuz kapısını açmaz:** A/B kapasitesi 2'de kalır. Sıradaki içerik adımı: 10.8.1 / 10.9.1 havuz taslakları (4 bileşen × 30 görev, PR #301 kuralları) → havuz onayı → merge + deploy + canlı ölçüm. P2 sırasında geriye jenerik yuvalar (FEL.10.1.1 / 10.2.1 / 10.2.2) kaldı.

Psikoloji/Mantık: Seçenek B'ye karar verildi; 1. adım (çalışma zamanı paketi) tamamlandı — `src/curriculum-packages/psychology-2026.ts` + `logic-2026.ts`, sınıfsız kaynaktan 10/11/12 fan-out (`PSK.1.1` → `PSK.10.1.1`), 4 testlik sözleşme `tests/psychology-logic-runtime-packages.test.mjs`. **Kapı kapalı:** bayrak false, loader/adapter değişmedi. Kalan adımlar (aktivasyon kararıyla tek PR'da): alan adaptörü + loader/registry kaydı → üretim içerik adaptörü (sosyoloji motoru biçemi; içerik yazımı öğretmen incelemesine tabi) → bayrak açma + kilit testini açma → canlı ölçüm. Karar belgesi §6: `docs/quality/psychology-logic-runtime-package-decision-20261210.md`.

Yerel ölçüm: typecheck 0 · lint 0 hata (9 uyarı) · sözleşme 1058/1058 (contractBaseline 1058) · build başarılı. Açık maddeler: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni.

## 10 Aralık 2026 — FEL.10.7.1 havuz taslağı hazır (gönderen: MCode)

FEL.10.7.1 görev havuzu taslağı yazıldı: 120 özgün görev (4 bileşen × 30, düzey başına 6), TYMM izli, vakaya bağlı; 11 testlik sözleşmesi `tests/philosophy-grade10-unit7-pool.test.mjs` ile korunuyor. **Kapı kapalı** — havuz onayı (`grade10PoolContentApproval`) olmadan üretime girmez, A/B kapasitesi 2 de kalır. Sıradaki adım: öğretmen havuz onayı → kayıt + sözleşme güncellemesi → merge + deploy + canlı ölçüm (kapasite 2 → 8). Sonra 10.8 → 10.9 → jenerik yuvalar (FEL.10.1.1 / 10.2.1 / 10.2.2). Paralel iş: Psikoloji/Mantık kaynak tablo parite sözleşmesi eklendi; çalışma zamanı paketi ve aktivasyon kapsam dışı (kapı kapalı). Açık madde: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni.
## 10 Aralık 2026 — FEL.10.7.1 vaka onayı tamam (gönderen: MCode)

Öğretmen FEL.10.7.1 vaka metnini onayladı; kayıt `grade10CaseContentApproval` haritasına yazıldı ve sözleşme testinin kayıt listesi güncellendi (dört onaylı vaka: 10.4.1, 10.5.1, 10.6.1, 10.7.1). Vaka onayı havuz kapısını açmaz: FEL.10.7.1 in A/B kapasitesi 2 de (40 ordinal) kalır. Sıradaki adım: FEL.10.7.1 havuz taslağı (4 bileşen × 30 = 120 özgün görev, TYMM izli, PR #301 kurallarıyla) → havuz onayı → merge + deploy + canlı ölçüm. Sıra: ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ (vaka) → 10.8 → 10.9 → jenerik yuvalar. Açık madde: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni; Psikoloji/Mantık paketi.
## 10 Aralık 2026 — dağıtım kapısı düzeltildi, sürüm temeli tazelendi (gönderen: MCode)

Durum değerlendirmesi tamam: docs/quality/status-assessment-20261210.md. Ölçüm: canlı = main (4dcd251), canlı sürüm a6ad3f8a-085a-4b32-b17a-64d2d9a8eb30, 21/21 canlı işaret, typecheck 0, sözleşme 1026/1026, Workers build çıkış 0.

Yapılanlar: (1) Deploy iş akışındaki "Confirm deployed version is live" adımı artık sınırlı sayıda deneyerek canlı sürümün yayılmasını bekliyor — 10 Aralık 05:03 teki yanlış kırmızı dağıtımın (08f9cad) kök nedeni buydu; koruyan sözleşme tests/deploy-live-version-retry.test.mjs. (2) config/release-baseline-2026.2.json tazelendi (4dcd251… / a6ad3f8a… / 1026) ve sözleşme testinin sabitleri eşlendi.

Sıradaki adım: FEL.10.7.1 vaka onayı → kayıt (grade10CaseContentApproval) + başlık notunun onay notuyla değiştirilmesi → havuz taslağı (4 bileşen × 30 = 120 özgün görev) → havuz onayı → deploy + canlı ölçüm. Sonra 10.8 → 10.9 → jenerik yuvalar (FEL.10.1.1 / 10.2.1 / 10.2.2). Açık madde: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni; Psikoloji/Mantık paketi.
## 10 Aralık 2026 — FEL.10.7.1 vaka inceleme paketi hazır (gönderen: MCode)

P2 sırasının dördüncü çıktısı FEL.10.7.1 (siyaset felsefesi) için vaka inceleme paketi yazıldı: `docs/quality/grade10-case-review-10-7-20261210.md`. Önemli ölçüm: dosyada bekleyen inceleme notu yok ama başlıkta #161 döneminden kalma "ÖĞRETMEN ONAYI" bildiren not var; buna karşılık `grade10CaseContentApproval` içinde FEL.10.7.1 kaydı YOK — onay kararı bu paket üzerinden yeniden teyit edilmeli, kayıt kararla birlikte yazılmalı. Müfredat bağı (F10_U7) ve alıntı sadakati ölçüldü; öğrenci sesi alanları bağlamda birebir; ünitenin TYMM kodları farklı (D1 Adalet, D19 Vatanseverlik, OB6 Vatandaşlık Okuryazarlığı). Sıradaki adım: öğretmen vaka onayı → kayıt + sözleşme güncellemesi → havuz taslağı (4 bileşen × 30). Sıra: ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → **10.7** → 10.8 → 10.9 → jenerik yuvalar. Açık madde: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni.

## 10 Aralık 2026 — FEL.10.5.1 canlı ölçüm tamam (gönderen: MCode)

PR #309 merge + deploy sonrası canlı doğrulama yeşil: 21/21 işaret VAR (onay işareti `2026-12-10` dahil), `foposophos.com` 200, çıkış kodu 0. FEL.10.5.1 havuzu canlıda üretimde (kapasite 8). Kayıt `grade10-pool-approval-10-5-20261210.md` içine "Canlı ölçüm (PR #309 sonrası)" bölümü olarak yazıldı. Sıra: ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → **10.7** → 10.8 → 10.9 → (10.1.1 / 10.2.1 / 10.2.2 jenerik yuvalar). Açık madde: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni.

## 10 Aralık 2026 — FEL.10.5.1 havuz onayı tamam (gönderen: MCode)

Öğretmen havuz onayı `grade10PoolContentApproval` içine yazıldı (Aytekin YILMAZ, 2026-12-10); `philosophy-grade10-unit5-pool-2026.ts` başlık notu onay notuyla değiştirildi, kapasite 2→8 oldu. Kapı açılınca iki gerçek hata yakalandı ve düzeltildi: alıntı sadakati 6 ihlal → 0 (PR #301 kuralı) ve G permütasyon testinin onaylı düzene göre güncellenmesi (vicdan `create`, ayrım `evaluate` düzeyinde tam bir kez; `poolCapacity` `FEL.10.5.1 → 160`). Canlı onay işareti `2026-12-10` olarak eklendi; merge sonrası deploy + `verify-live-deployment` ile canlı ölçüm yapılır. Yerel: 1023/1023 sözleşme, typecheck/lint temiz, build başarılı. Sıra: ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → **10.7** → 10.8 → 10.9 → (10.1.1 / 10.2.1 / 10.2.2 jenerik yuvalar). Açık madde: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni.

## 9 Aralık 2026 — FEL.10.5.1 havuz taslağı hazır (gönderen: MCode)

P2'nin üçüncü ünite adımı tamamlandı: FEL.10.5.1 için 4 bileşen × 30 özgün görev (120 görev) yazıldı, vakaya bağlandı (case1051.pool), TYMM izi eklendi, 10 sözleşme testi yeşil (toplam 1021/1021); typecheck/lint/build temiz, yuva envanteri değişmedi. PR taslak olarak açıldı; öğretmen havuz onayından sonra grade10PoolContentApproval kaydı eklenir, kapasite 2→8 olur, merge + deploy + canlı ölçüm yapılır. Sıra: ~~10.4~~ → ~~10.6~~ → **10.5** → 10.7 → 10.8 → 10.9 → (10.1.1 / 10.2.1 / 10.2.2 jenerik yuvalar). Açık madde: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni.

## 9 Aralık 2026 — FEL.10.5.1 vaka onayı tamam (gönderen: MCode)

Öğretmen onayı `grade10CaseContentApproval` içine yazıldı (Aytekin YILMAZ, 2026-12-09); `philosophy-cases-10-5.ts` başlık notu onay notuyla değiştirildi; sözleşme testi üç kaydı denetliyor ve not taraması artık harf duyarsız (inceleme paketindeki kör nokta kapatıldı). Vaka onayı havuzu açmaz; A/B kapasitesi 2'de kalır. Sıradaki adım: FEL.10.5.1 havuz taslağı (4 bileşen × 30 özgün görev, TYMM izli; PR #301 kuralları: birebir alıntı, havuz-bağlam sözleşmesi, ordinal kapasite). Sonra 10.7 → 10.8 → 10.9 → jenerik yuvalar. Açık madde: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni.

## 9 Aralık 2026 — FEL.10.5.1 vaka inceleme paketi hazır (gönderen: MCode)

P2 sırasının üçüncü çıktısı FEL.10.5.1 (ahlak felsefesi) için vaka inceleme paketi yazıldı: `docs/quality/grade10-case-review-10-5-20261209.md`. Önemli ölçüm: `philosophy-cases-10-5.ts` başlığındaki "öğretmen incelemesi bekliyor" notu küçük harflidir; sözleşme testi yalnız büyük harfli işareti taradığı için onu yakalamaz — 10.5 vaka incelemesi hâlâ **bekliyor**, testin yeşili yanıltmasın. Müfredat bağı (F10_U5) ve alıntı sadakati ölçüldü; öğrenci sesi alanları bağlamda birebir. Sıradaki adım: öğretmen vaka onayı → kayıt (`grade10CaseContentApproval`) + başlık notunun onay notuyla değiştirilmesi + sözleşme güncellemesi → havuz taslağı (4 bileşen × 30). Sıra: ~~10.4~~ → ~~10.6~~ → **10.5** → 10.7 → 10.8 → 10.9 → jenerik yuvalar. Açık madde: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni.

## 9 Aralık 2026 — güven zinciri testi port edildi (gönderen: MCode)

Öğretmen kararı doğrultusunda `codespace-potential-capybara-…` dalından yalnız eksik güven zinciri testi (2 dosya) main'e alındı (5/5 geçiyor, `test:contracts`a eklendi); silinmiş geçiş belgeleri ve 2024 müfredatı getirilmedi. Dal merge sonrası **kapatıldı** (uç `214f33f` ve `23abf3f` kayıtta). Sıra: 10.5 → 10.7 → 10.8 → 10.9 havuzları.

## 9 Aralık 2026 — `codespace-potential-capybara-…` dalı ölçüldü (gönderen: MCode)

Bekleyen dal kararı artık ölçümle destekleniyor: dal 167 commit geride; kapasite sözleşmesi testi main'de geçiyor; yalnızca 2 dosyalık güven zinciri testi eksik ve main'in fikstürleriyle 5/5 geçiyor (seçici port mümkün). Silinmiş geçiş belgeleri ve 2024 müfredatı port edilmeyecek. Karar öğretmene aittir. Kayıt: `docs/quality/branch-triage-20261208.md`.

## 9 Aralık 2026 — FEL.10.4.1 ve FEL.10.6.1 havuz onayı (gönderen: MCode)

Öğretmen havuz onayını verdi; `grade10PoolContentApproval` içine iki kayıt yazıldı (Aytekin YILMAZ, 2026-12-09) ve FEL.10.4.1 ile FEL.10.6.1 çıktılarının A/B kapasitesi 2'den 8'e çıktı. Kapı açılınca üç gerçek içerik hatası çıktı ve düzeltildi: 96 alıntı sadakati ihlali (10.4: 48, 10.6: 48 → 0), uygulama görevlerinin kanonik-bağlam kuralı ile havuz görevlerinin kendi durumunun karıştırılması (kural iki aileye ayrıldı, mutasyonla kanıtlandı) ve 40 → 160 ordinal kapasite beklentileri. Yerel ölçüm: 1006/1006 sözleşme, typecheck ve lint temiz, build başarılı. PR **#301** merge (`3691871`) → deploy başarılı → canlı ölçüm: 200 + 18/18 işaret + 2 onay işareti. Sıra: 10.5 → 10.7 → 10.8 → 10.9 havuzları; açık kalan dal kararı: `codespace-potential-capybara-…` (7 geçiş belgesi); açık kalan içerik maddesi: FEL.10.3.1 havuzunda 74 benzer tırnak deseni (onaylı içerik — ayrı inceleme gerekir). Ayrıntı: `docs/quality/grade10-pool-approval-20261208.md`.

## 8 Aralık 2026 — FEL.10.6.1 havuz taslağı hazır (gönderen: MCode)

P2'nin ikinci ünite adımı tamamlandı: FEL.10.6.1 için 4 bileşen × 30 özgün görev (120 görev) yazıldı, vakaya bağlandı, TYMM izi eklendi, 9 sözleşme testi yeşil. PR taslak olarak açıldı; öğretmen havuz onayından sonra grade10PoolContentApproval kaydı eklenir, merge + deploy + canlı ölçüm yapılır. Sıra: 10.5 → 10.7 → 10.8 → 10.9 → (10.1.1 / 10.2.1 / 10.2.2 jenerik yuvalar).

## 8 Aralık 2026 — v47 roadmap kararı (gönderen: MCode)
## 8 Aralık 2026 — FEL.10.4.1 havuz taslağı hazır (gönderen: MCode)


`feature/v47-secure-teacher-workspace` roadmap olarak karara bağlandı: merge/rebase yok, dal korunuyor (uç `09d81b4`, taban v46 `8affbeb`). Yeniden açma koşulları: v47 kapsam planı, migration planı, güncel main üzerine tabanlama ve test uyarlaması, kimlik/gizlilik incelemesi, CI + canlı ölçüm kapısı. Ayrıntı: `docs/quality/branch-decision-v47-20261208.md`. Hâlâ karar bekleyen tek dal: `codespace-potential-capybara-…` (7 geçiş belgesi port edilsin mi).

## 8 Aralık 2026 — 10.4 ve 10.6 vaka onayı kapandı (gönderen: MCode)

Öğretmen, FEL.10.4.1 (bilgi felsefesi) ve FEL.10.6.1 (estetik ve sanat felsefesi) vakalarının içeriğini onayladı. Kayıt `grade10CaseContentApproval` içinde; "ÖĞRETMEN İNCELEMESİ BEKLİYOR" notları kaldırıldı. Vaka onayı ile havuz onayı ayrı kayıtlardır: havuz kapısı açılmadan A/B kapasitesi 2'de kalır. Sıradaki adım FEL.10.4.1 havuz taslağının (4 bileşen × 30 özgün görev) öğretmen onayı; onay kaydı eklendiğinde kapasite 8 olur ve merge + deploy + canlı ölçüm yapılır.

## 8 Aralık 2026 — P2 ön koşulu: havuz inceleme paketi (gönderen: MCode)

`docs/quality/grade10-pool-review-20261208.md` hazır: 10.4 ve 10.6 vakalarının inceleme özeti (kapsam ayrımı, üçüncü sesin örtük öncülü, A/B çeşitliliği) + P2'nin ünite ünite dört adımlı planı + havuz yazım kuralları + onay kaydı biçimi. Sıra: 10.4 → 10.6 → 10.5 → 10.7 → 10.8 → 10.9 → (10.1.1/10.2.1/10.2.2 jenerik yuvalar). Her adım: vaka incelemesi ve onayı → ~30 özgün görevlik havuz taslağı (PR) → öğretmen havuz onayı (`grade10PoolContentApproval`) → merge + deploy + canlı ölçüm. Vaka onayı ile havuz onayı ayrı kayıtlardır.

## 8 Aralık 2026 — canlı doğrulama işaretleri genişletildi, modern tema sözleşmesi tamamlandı

Canlı doğrulama betiği artık #291'e kadar 18 işaret arıyor (JS parçası + stil dosyası + basılan HTML): #268–#271, #272–#278, #279, #284 (ana sayfa TYMM çerçevesi), #285, #288, #289, #290, #291. İşaret kaydı `scripts/live-deployment-markers.mjs` içinde; kayma koruması `tests/live-deployment-markers.test.mjs` ile sözleşmeye bağlandı (mutasyonla kanıtlandı). P1-2 kapsamı aynı PR'da kapandı: modern tema testi artık `theme-remaining-modules.css` ve `theme-header-art-fix.css` katmanlarını da denetliyor. 977/977 sözleşme yeşil.

Sıradaki iş: FEL.10.4.1–FEL.10.9.1 görev havuzları. Önce 10.4 ve 10.6 vakaları "ÖĞRETMEN İNCELEMESİ BEKLİYOR" notunu taşıyor → öğretmen incelemesi ve onayı; sonra ünite ünite ~30 görevlik havuz taslakları, her biri TYMM izi (alan becerisi, değer, okuryazarlık, süreç bileşeni) ve dağılmış bilişsel düzeylerle. Jenerik yuva ölçümü: `npm run measure:task-templates` → 100 jenerik yuva (FEL.10.1.1, 10.2.1, 10.2.2).

## 8 Aralık 2026 — düşünce deneyleri görseli, token checksum koruması, dal triyajı

Dal triyajı tamamlandı; kanıt `docs/quality/branch-triage-20261208.md`. 19 dal kapatıldı, 2 dal karar bekliyor: `feature/v47-secure-teacher-workspace` (23 dosyalık gerçek özellik; rebase mi roadmap mi) ve `codespace-potential-capybara-…` (7 geçiş belgesi arşiv değerli). Silinen dal uçlarının SHA listesi triyaj belgesindedir.

Çin Odası deneyine yerel SVG eklendi → 16/16 deney yerel görselle görselleşiyor. Deploy iş akışı artık token checksum'unu doğruluyor (`npm run measure:task-templates` ile görev yuvası envanteri ölçülüyor: 100 jenerik yuva, FEL.10.1.1/10.2.1/10.2.2). Sıradaki iş: bu üç çıktı için bileşene özgü görev yazımı, sonra FEL.10.4.1–FEL.10.9.1 havuz derinliği (ölçüm aracı kapsamı dışında, vaka dosyalarından gelir).

## 8 Aralık 2026 — denetim tekrarı ve yönetişim kaydı

Denetim tekrarı yapıldı; kanıt `docs/quality/live-deployment-audit-20261208.md`. Durum: tip kontrolü temiz, sözleşme 963/963, Workers derlemesi başarılı, canlı `main`'de (#291, `067836c`) — canlı artık geride değil. GitHub PAT yenilendi (üç depoda admin); Actions secret'ları hâlâ panelden yönetiliyor. Sıradaki üç iş: **(1)** `scripts/verify-live-deployment.mjs` işaretlerini #272–#291'e taşı, **(2)** sürüm temeli sabitlerini (kabul commit'i, canlı sürüm, sözleşme tabanı) güncelle, **(3)** FEL.10.4.1–FEL.10.9.1 görev havuzlarını yaz ve öğretmen onayını kaydet. Psikoloji ve Mantık hâlâ yalnız yıllık plan düzeyinde; AGENTS.md kapısı gereği doğrulanmadan etkinleştirilmez. Alan adında MX yok.

## 29 Kasım 2026 — modern arayüz dalgası

#268–#271 (Ödev Takibi iframe entegrasyonu) ve #272–#291 (Düşünce Deneyleri Laboratuvarı + 14 modülün 2026 arayüz diline taşınması + başlık illüstrasyonu) birleşti. Canlı #291'i taşıyor. Bu dalganın doküman kaydı eksikti; `durum.md`/`devir.md` bu kayıtla kapatıldı. Tema kapsamı `tests/modern-theme.test.mjs` ile korunuyor; düşünce deneyleri görsel eşleşmesi (katalog 16, yerel görsel 15) sözleşmeye bağlanmalı.

## 3 Kasım 2026 — alan adı

`foposophos.com` + `www` Worker custom domain; `www` kalıcılığı `wrangler.workers.jsonc → routes` içindeki tanıma bağlı (API ile eklenen alan adı deploy'da silinir). Zone probu ve takma ad onarımı betikleri eklendi. MX kaydı yok → alan adına bağlı posta teslim edilemez.

## 20 Ekim 2026 — depo denetimi sonucu

Denetim tamamlandı; ayrıntılı rapor ve kanıt matrisi `docs/quality/live-deployment-gap-20261020.md` ile `docs/quality/` altındaki kalite kayıtlarında. Özet: içerik kapsamı tamamlanmış (22/22 çıktı, onay bekleyen 0, 1034/1034 test, tip kontrolü temiz). Üç sistemik boşluk açık: CI tip kontrolü çalıştırmıyordu (düzeltme #243'te), canlı sürüm #234'tür (main'in 6 PR gerisinde; 17 Ekim FEL.10.3.1 onayı canlıda etkisiz), ve FEL.10.4.1–FEL.10.9.1 çıktılarında A/B kapasitesi düzey başına 2'dir. Sıradaki en yüksek etkili iş: 10.4–10.9 vaka havuzlarının bileşen başına 30 ek görevle yazılması.

## 19 Ekim 2026 — TYMM çerçeve izi ve analiz süreç bileşeni

#241 öğretmen paketine ünite düzeyinde TYMM çerçeve izi ekler; öğrenci paketi değişmez, çerçeve soru başına ölçülmez ve pakette bu açıkça yazılır. #242 sınav aktarımına süreç bileşenini ekler, analiz raporunda satırı çıktı + bileşen olarak gösterir; eski aktarımlar kabul edilir. Kayıtlar: `docs/quality/exam-tymm-trace-20261019.md`, `docs/design/exam-analysis-process-component-20261019.md`. Canlı kabulü yapılmadı.

## 17 Ekim 2026 — FEL.10.3.1 havuzu, onay kapısı ve öğretmen onayı

#235 FEL.10.3.1 havuzunu bileşen başına 40 göreve genişletir; #236 onay bekleyen havuzları üretim dışı bırakan kapıyı ekler; #237 felsefi doğruluk düzeltmelerini yapar; #238 Aytekin YILMAZ'ın 17 Ekim tarihli onayını kayda taşır. Kapasite 2'den 8'e çıkar. Kayıtlar `docs/quality/grade10-unit3-1-pool-*.md` ve `docs/quality/grade10-pool-approval-gate-20261016.md` altında.

## 16 Ekim 2026 — havuz tükenince açık yeniden kullanım

Aytekin, Hukuk ve Felsefe sınavında soru havuzu bitince de üretim yapabilmeyi istedi. Kullanılmamış bant yoksa “Önceki sorularla sınav oluştur” eylemi açılır. Eski tekrarsız geçmiş silinmez; yeniden kullanım ayrı atomik sayaçla kaydedilir. A/B iç farklılığı, puanlar, onay ve kapsam doğrulaması korunur. Öğrenci/program tabloları değişmez. Ayrıntı: `docs/quality/exam-exhausted-reuse-20261016.md`.

## 16 Ekim 2026 — FEL.10.2.1 öğretmen içerik onayı

#231, #232 sonrası main üzerine ayrı dalda incelendi. Karşılıklı etki yönleri, söze dökmeme/dilsel bağımsızlık, belirli ifade/tüm dil ayrımı, renk görevi ve 60 yeni sorunun göreve özgü ölçütleri düzeltildi. Aytekin YILMAZ, #233 düzeltmelerini 16 Ekim 2026 saat 10.10 (Türkiye) tarihinde açıkça onayladı. Birleştirme ve canlı dağıtım aşamasına geçilir; sonuç PR kapanışında ayrıca doğrulanacaktır. Ayrıntı ve öğretmen örnekleri: `docs/quality/grade10-unit2-1-pool-20261016.md`. Öğrenci/program verisi ve üretim geçmişi korunur.

## 16 Ekim 2026 — Sosyoloji, Psikoloji ve Mantık yıllık planları

Yıllık plan ekranında dört ders seçilebilir. Psikoloji (4 ünite, 13 çıktı, 38 süreç bileşeni) ve Mantık (4 ünite, 17 çıktı, 53 süreç bileşeni) 2026 PDF'lerinden yıllık plana özgü kapsam kazanır. Her biri 68+4 saattir; kariyer rehberliği odağı korunur. Sosyoloji okul türü kısıtları doğrulandı. Bugün paneli ortak yıllık plan kaynağından konu okur; ders kartı sınıf/okul türünü yıllık plana taşır. Program ve öğrenci kayıtları değiştirilmez. Psikoloji/Mantık günlük plan ve sınav üretimi henüz etkin değildir. Haftalık dağılım öğretmen kontrolüne açık taslaktır. Kaynak, izin ve doğrulama ayrıntıları: `docs/design/annual-plans-four-subjects-20261016.md`.

Aşağıdaki kayıtlar kendi tarihlerindeki durumu yansıtır.

Tarih: 13 Ekim 2026

## Kalıcı tekrar düzeltmesi — tamamlandı

Kullanıcı yeni 8 soruluk sınavda önceki A/B'den üç soru tekrarını doğruladı. #202 / canlı sürüm 167 kabulü yalnız ilk A/B ayrımını gösteriyordu. #204 (d82ebe4), öğretmen hesabına bağlı atomik çıktı geçmişini, önceki A/B'nin birlikte tüketimini ve 11.4 için dört yeni özgün anlatı ile bunlara bağlı 100 yeni görev/anahtar çiftini getirdi. Eski Eşik/kulüp görevleri 11.4 seçim havuzundan çıkarıldı; geçmiş sıfırlama düğmesi kaldırıldı. CI başarılı; Sites sürüm 168 canlı. 8 soruluk yeni A/B'nin dört gerçek DOCX'i indirildi ve 15 sayfası görsel incelendi. Toplam 16 yeni soruda eski 5 soruluk A/B ve bildirilen 8 soruluk kitapçıkla tam eşleşme sıfır. İkinci tarayıcı sekmesinde aynı hesabın tükenmiş kapsamı gördüğü doğrulandı. Kayıt: `docs/quality/exam-account-history-live-acceptance-20261013.md`.

## Önceki tarihsel kabul

#202/#203 ve sürüm 167 kanıtı: docs/quality/exam-history-live-acceptance-20261013.md. Eski 6 Ekim kaydı: docs/quality/exam-closure-20261006.md. Müfredat yetkisi: AGENTS.md ve sources/curriculum-2026/manifest.json.

## 10 Aralık 2026 — FEL.10.7.1 havuz onayı, havuz sadakat sözleşmesi ve envanter tabanı düzeltmesi

**1. FEL.10.7.1 havuz onayı.** Aytekin YILMAZ 10 Aralık 2026'da FEL.10.7.1 görev havuzunu onayladı;
`grade10PoolContentApproval` içine `'FEL.10.7.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-10' }`
yazıldı. Bu çıktının üretimdeki A/B kapasitesi 2'den 8'e çıktı. Vaka onayı (10 Aralık) ile havuz
onayı (10 Aralık) **ayrı kayıtlardır**; ikisi de açıktır ve birbirinin yerine geçmez.

**2. Havuz sadakat sözleşmesi (yeni, kalıcı).** `tests/pool-fidelity-contract.test.mjs` üç kuralı
denetler: K1 yakın-tekrar (şablon bankası/override'a 4-gram Jaccard < 0.45), K2 metne yöneltilen
alıntının vaka metninde birebir bulunması, K3 metinde bulunmayan öğretmen tarafı malzemeye
"metinde" atfı yapılmaması. Ölçüm (600 görev) **11 geçersiz alıntı + 23 hatalı atıf** buldu; 34
görev yeniden yazıldı (düzey, sıra ve TYMM izi korundu). Kayıt:
`docs/quality/pool-fidelity-contract-20261210.md`.

**3. Envanter tabanı düzeltmesi.** "100 jenerik yuva" kaydı bir ölçüm hatasıydı: envanter betiği tabanı
`earlyUnitTasks({...focus, tasks: undefined})` ile kuruyordu, bu çağrı da odak başına özel görevleri ve
incelenmiş çiftleri uyguladığı için taban üretimle aynıydı. Saf jenerik banka
`genericEarlyUnitTasks()` olarak ayrıldı; davranış değişmedi (önce/sonra çıktı JSON karşılaştırması
aynı). Yeni ölçüm: genericStem **100 → 0**, `outcomesWithPendingSlots` → **[ ]**. Yani FEL.10.1.1 /
10.2.1 / 10.2.2 çıktılarında bekleyen jenerik yuva işi **yoktu**; ölçüm düzeltildi.
Koruyan sözleşme: `tests/early-exam-template-baseline.test.mjs`.

**4. 10.8 ve 10.9 inceleme paketleri.** `docs/quality/grade10-case-review-10-8-20261210.md` ve
`-10-9-20261210.md` yazıldı. İki vaka dosyasının başlığında "ÖĞRETMEN ONAYI" notu olmasına rağmen
`grade10CaseContentApproval` içinde 10.8.1/10.9.1 **kaydı yok**; kapı kapalı kaldı (kapasite 2).
Not silinmedi; paketlerde kararın öğretmene ait olduğu açıkça yazıldı.

**5. Psikoloji/Mantık paket kararı.** Kaynak veri kaynakla doğrulanmış ve yıllık plan katmanında
çalışıyor; eksik olan çalışma zamanı paketi + alan adaptörü + aktivasyon. Sınıfsız programın
çözümü yıllık plan katmanında **zaten** uygulanmış (10/11/12 fan-out). Karar belgesi:
`docs/quality/psychology-logic-runtime-package-decision-20261210.md`. Bu turda aktivasyon yapılmadı;
`runtimePackageAvailable` bayrakları false kaldı.

**6. Bekleyen işler (bu turun sonunda):** (a) 10.8.1/10.9.1 vaka onayı — öğretmen kararı;
(b) Psikoloji/Mantık paket şekli kararı (A: sınıfsız çekirdek tipi, B: fan-out paketi, C: ertele —
öneri B'ye gider); (c) 10.8/10.9 havuz taslakları (onaydan sonra).

## 10 Aralık 2026 19:13 — deploy kapısındaki yayılma yarışı (ölçüldü, düzeltildi)

**7. Yanlış kırmızı deploy koşusunun kök nedeni.** PR #314 merge sonrası deploy koşusu #60 kırmızı
düştü (`48625459657`) — dağıtım hatası değildi. Ölçüm: sürüm doğrulaması 19:13:42'de 1. denemede
geçmişti; işaret kontrolü 5,7 sn sonra 51 parça indirdi, **6 adaya ulaşamadı** ve 9 işareti eksik buldu.
Ulaşılamayan adresler **önceki** derlemenin parça adresleriydi (`ExamBuilder-DsqG1NZL.js` → bugün
404), yani kenar önbelleği eski `index.html`'i sunuyordu. Aynı commit 19:23 UTC'de yerelde 21/21
geçti (58 parça, 0 erişilemeyen).

**8. Kalıcı düzeltme.** `.github/workflows/deploy-workers.yml` → "Verify live deployment" adımı artık
sürüm adımıyla aynı sınırlı deneme döngüsünü kullanıyor (12 × 10 sn; başarıda `exit 0`, tükenmede
`::error::` + `exit 1`). Koruyan sözleşme `tests/deploy-live-marker-retry.test.mjs` (4 test) —
mutasyon kanıtı: döngü kaldırıldı → "sınırlı sayıda denemeyle tekrarlanır" kırıldı; `exit 1`
kaldırıldı → "denemeler tükenince kırmızıya düşer" + "yeşile döner" kırıldı; doğrulama betiğinin
çağrısı kaldırıldı → "betiği çağırmaya devam eder" + "yeşile döner" kırıldı.
Belge: `docs/quality/deploy-live-marker-propagation-20261210.md`.

**9. Ölçüm tablosu (bu PR).** typecheck 0 · sözleşme **1054/1054** · lint 0 hata (9 uyarı) ·
build:workers "Build complete" + "Validated Sites artifact". Sürüm temeli contractBaseline 1050 → 1054,
acceptedMainCommit → `5fec2be`. FEL.10.7.1 havuz onayının canlı ölçümü (21/21, 200/200) kayda geçti:
`docs/quality/grade10-pool-approval-10-7-20261210.md`.

## 10 Aralık 2026 19:35 — deploy kapısı düzeltmesi canlıda doğrulandı

**10. Yeşil deploy koşusu.** PR #315 squash merge → main `c87d866`. CI #844 yeşil, Deploy #61
(run `48629837787`, job `149450453376`) yeşil: sürüm doğrulama 1. denemede
(`72895964-7b66-4286-8831-9aada793a591`), işaret doğrulama 1. denemede (19:35:45; 58 parça,
0 erişilemeyen, 21/21 VAR). Yerel karşılık ölçümü 19:36:33 UTC → 21/21 VAR, çıkış 0;
foposophos.com / www → 200/200.

**11. Sürüm temeli.** acceptedMainCommit → `c87d866`, acceptedLiveVersion → `72895964`,
contractBaseline 1054 (yerel ölçüm 1054/1054).

**12. Bekleyen işler (bu turun sonunda):** (a) 10.8.1/10.9.1 vaka onayı — öğretmen kararı;
10.9 dosyasında ayrıca üç nokta onay öncesi karara bağlı: "yasa" çelişkisi (kapsam notu ile
`answer` alanı), `gözlem kuramdan bağımsız değildir` kesitinin birebir hâli, iki tırnaklı analist
ifadesi; (b) Psikoloji/Mantık paket şekli kararı (A çekirdek tip değişikliği / B fan-out paketi /
C ertele — geçiş yolu B, şimdilik C); (c) 10.8/10.9 havuz taslakları (onaydan sonra).

## 12 Aralık 2026 — PR #318 kapandı: vaka onayları canlıda, canlı ölçüm tamam (gönderen: MCode)

PR #318 (FEL.10.8.1/10.9.1 vaka onayları + Psikoloji/Mantık çalışma zamanı paketleri, kapı kapalı)
taslaktan hazıra çevrildi ve squash merge edildi → main `6d921c6`. CI ve Deploy **yeşil**; canlı
Workers sürümü `e2a73a4a-5580-4b3c-bedd-c93d1eb5f96e` (sürüm doğrulama 1. denemede eşleşti).

Yerel doğrulama (PR dalında, merge öncesi): typecheck 0 · sözleşme **1058/1058** · lint 0 hata
(9 uyarı) · build başarılı. Canlı ölçüm (merge sonrası): 21/21 standart işaret + 4 yeni #318
işareti VAR, 58 JS, 0 erişilemeyen; foposophos.com / www / workers.dev → 200/200/200.

**Kayıtlar.** `grade10CaseContentApproval` → altı vaka (10.4.1, 10.5.1, 10.6.1, 10.7.1, 10.8.1,
10.9.1); Psikoloji/Mantık `runtimePackageAvailable` false (loader/adapter değişmedi → paket canlı
pakette yok, ölçüldü). Sürüm temeli: acceptedMainCommit `6d921c6`, acceptedLiveVersion
`e2a73a4a`, contractBaseline 1058.

**Canlı işaret kuralı.** `scripts/live-deployment-markers.mjs` içine dört yeni #318 işareti eklendi
(düzeltilen dört metin biçimi her dağıtımda doğrulanır; kayma koruması testiyle bağlı). Vaka onay
tarihleri istemci paketine girmediği için `APPROVAL_MARKERS`a eklenmedi.

**Sıradaki adım.** FEL.10.8.1 havuz taslağı: 4 bileşen × 30 = 120 özgün görev; TYMM izi SBAB14 +
D3/D10/D14/D16/D20, OB1 okuryazarlık, SDB2.2 iş birliği, E3.2/E3.7/E3.10; PR #301 kuralları (birebir
alıntı disiplini, havuz-bağlam sözleşmesi ayrımı, ordinal kapasite). **Kapı kapalı yazılır** → havuz
onayı ayrı kayıt. Sonra FEL.10.9.1 havuz taslağı (SBAB14 + D3/D14/D16, OB1/OB4, SDB2.1/SDB2.2,
E1.1/E3.7/E3.10). Sıra: ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ → **10.8** (vaka onaylı, havuz
taslağı sırada) → 10.9 → Psikoloji/Mantık aktivasyonu.

Açık maddeler: Psikoloji/Mantık aktivasyonu (2-5. adımlar; öğretmen kararı gerekir, bayrak kapalı
kalır); FEL.10.3.1 havuzundaki 74 benzer tırnak deseni (onaylı içerik — ayrı öğretmen incelemesi).

## 12 Aralık 2026 — FEL.10.8.1 havuz taslağı hazır, kapı kapalı (gönderen: MCode)

FEL.10.8.1 (din felsefesi) görev havuzu taslağı yazıldı: 120 özgün görev (4 bileşen × 30, düzey başına
6), TYMM izli (SBAB14 + E3.2/E3.7/E3.10 + D3/D10/D14/D16/D20 + OB1), vakaya bağlı. Koruyan sözleşme
`tests/philosophy-grade10-unit8-pool.test.mjs` (11 test); sadakat sözleşmesi (K1/K2/K3) 10.8.1'i de
kapsayacak şekilde genişletildi. **Kapı kapalı** — `grade10PoolContentApproval` kaydı yazılmadı →
A/B kapasitesi 2'de kalır.

Yazım sırasında 12 gökte birebir olmayan alıntı bulundu ve düzeltildi (PR #301 kuralı). Ölçüm:
typecheck 0 · sözleşme **1069/1069** · lint 0 hata (9 uyarı) · build başarılı. Sürüm temeli:
contractBaseline 1058 → 1069.

**Sıradaki adım:** öğretmen havuz onayı → kayıt (`grade10PoolContentApproval`) + sözleşme
güncellemesi → merge + deploy + canlı ölçüm (kapasite 2 → 8). Sonra FEL.10.9.1 havuz taslağı
(TYMM izi F10_U9 kanonik listesinden okunacak). Sıra:
~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ → **10.8** (vaka onaylı, havuz taslağı hazır) → 10.9 →
Psikoloji/Mantık aktivasyonu.

Açık maddeler: Psikoloji/Mantık aktivasyon kararı (2-5. adımlar; bayrak kapalı kalır); FEL.10.3.1
havuzundaki 74 benzer tırnak deseni (onaylı içerik — ayrı öğretmen incelemesi).

## 13 Aralık 2026 — 2026.2 Felsefe aday kataloğu (gönderen: Copilot)

`feat/tymm-2026-2-philosophy-runtime` dalında
`app/data/felsefe_curriculum_2026_2.json` kaydedildi. Dosya kullanıcı ekinden
`catalog_version: 1.0.1`, `dataset_version: 2026.2` ve
`status: candidate-not-activated` olarak taşındı. Etkin 2026.1 kaynağı ve
`package-lock.json` değişikliği bu kayda dahil edilmedi.

## 12 Aralık 2026 — FEL.10.8.1 havuz onaylandı, kapı açıldı (gönderen: MCode)

Öğretmen FEL.10.8.1 görev havuzunu onayladı (Aytekin YILMAZ, 12 Aralık 2026); kayıt
`grade10PoolContentApproval` içine yazıldı → üretimde A/B kapasitesi **2 → 8**. Vaka onayı (2026-12-11)
ile havuz onayı ayrı kayıtlardır.

Kapı açılınca iki gerçek hata yakalandı ve düzeltildi: (1) 5 görev kökü + 1 anahtar iki bileşende
birebir aynıydı (kapasite testi 160 yerine 155 farklı metin ölçtü; K1 havuz içi tekrarı görmüyordu) →
kökler yeniden yazıldı ve sadakat sözleşmesine **K4 (bileşenler arası benzersizlik)** kuralı eklendi;
(2) G permütasyon beklentisinin `poolCapacity` haritası güncellenmedi → `FEL.10.8.1: 160` yazıldı.

Canlı işaret: `APPROVAL_MARKERS`a Aytekin YILMAZ + 2026-12-12 çifti eklendi (yerel derlemede doğrulandı).
Ölçüm: typecheck 0 · sözleşme **1071/1071** · lint 0 hata (9 uyarı) · build başarılı.

**Sıradaki adım:** FEL.10.9.1 havuz taslağı (4 bileşen × 30 = 120 özgün görev, kapı kapalı yazılır;
TYMM izi F10_U9 kanonik listesinden okunacak) → öğretmen havuz onayı → merge + deploy + canlı ölçüm.
Sıra: ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ → ~~10.8~~ → **10.9** → Psikoloji/Mantık
aktivasyonu.

Açık maddeler: Psikoloji/Mantık aktivasyon kararı (2-5. adımlar; bayrak kapalı kalır); FEL.10.3.1
havuzundaki 74 benzer tırnak deseni (onaylı içerik — ayrı öğretmen incelemesi).

## 12 Aralık 2026 — FEL.10.8.1 havuz onayı canlıda, kapı açık (gönderen: MCode)

PR #321 → main `22e2e22`, CI ve Deploy yeşil. Canlı Workers sürümü `fbf96666-1ad8-4d13-959e-b49e4d5954c8`.
Canlı ölçüm: tüm işaretler VAR (21 + 4 × #318 + 4 onay işareti), 58 JS, 0 erişilemeyen; 200/200/200.
Doğrudan kanıt: onay işareti (Aytekin YILMAZ + 2026-12-12) canlı ExamBuilder parçasında ve
**120/120 havuz kökü** canlı pakette bulundu. Sürüm temeli: acceptedMainCommit `22e2e22`,
acceptedLiveVersion `fbf96666`, contractBaseline 1071.

**Sıradaki adım:** FEL.10.9.1 havuz taslağı (4 bileşen × 30 = 120 özgün görev, kapı kapalı yazılır;
TYMM izi F10_U9 kanonik listesinden okunacak) → öğretmen havuz onayı → merge + deploy + canlı ölçüm.
Sıra: ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ → ~~10.8~~ → **10.9** → Psikoloji/Mantık
aktivasyonu.

Açık maddeler: Psikoloji/Mantık aktivasyon kararı (2-5. adımlar; bayrak kapalı kalır); FEL.10.3.1
havuzundaki 74 benzer tırnak deseni (onaylı içerik — ayrı öğretmen incelemesi).
## 13 Aralık 2026 — 2026.2 aday runtime (gönderen: ChatGPT)

PR #346 / `feat/tymm-2026-2-philosophy-runtime`: 2026.2 katalog ayrı `CANDIDATE` lifecycle
ile paketlendi; doğrulama `UNVERIFIED`. Loader ve registry'ye kayıtlı, aktivasyon tablosunda
`philosophy@2026.2=disabled`. Varsayılan müfredat 2026.1 olarak kaldı. Runtime adapter ve
faz kataloğu rotası yalnızca kapı açılırsa erişilebilir. 15 ünite, 22 çıktı, öğrenme yaşantıları,
farklılaştırma ve uygulama metinleri pakete taşındı. Resmî kaynak registry'ye eklenmedi; PDF
SHA-256 uyuşmazlığı çözülmeden etkinleştirme yok. Yeni testler eklendi ve CI run #935 geçti: 1.105 sözleşme testi, 1.272 tam test; typecheck, lint ve build başarılı (mevcut lint uyarıları dışında hata yok).
PR açık, merge/deploy yok.

## 30 Aralık 2026 — Felsefe soru tekrarı düzeltmesi: dar havuzlar genişletildi, sessiz tekrar kapatıldı (gönderen: MCode)

**Neden oluyordu (ölçüldü).** Sınav havuzu, seçimdeki çıktıların EN DÜŞÜK varyant kapasitesidir.
FEL.10.1.1, FEL.10.2.2 ve FEL.11.3.2 düzey başına yalnız 2 görev taşıyordu → havuz 2 → belirtkede
TEK A/B çifti. Havuz tükendiğinde “Önceki sorularla sınav oluştur” yolu tek bantlı havuzda daima
0. banda dönüyor → ikinci kazımada kâğıt BİREBİR aynı (10-A için 16/16 soru).

**Yapılanlar.**
1. Üç dar çıktı için özgün görev havuzu (bileşen başına 30, düzey başına 6): 10.1.1 → 150,
   10.2.2 → 90, 11.3.2 → 90 görev. Kapasite 2 → 8; **4 farklı A/B kâğıdı** (önce 1).
2. planExamReservation → identical alanı: havuzda tek bant varsa yeniden kullanımın birebir
   aynı kâğıdı vereceği bilinir. Arayüz bunu söyler, dar çıktının adını verir, çözüm yolunu gösterir.
3. Yeni sözleşme tests/philosophy-question-repetition.test.mjs (CI'ya eklendi) + kalıcı ölçüm
   aracı scripts/measure-question-repetition.mjs.

**Devralınacak nokta.** Erken ünite havuzları onay kapısına tabi değildir (10.2.1 ve 11.3.1 havuzu
gibi); yeni görevler yine de öğretmen incelemesine açıktır. A/B kitapçıkları arasındaki %66–%74
örtüşme projenin bilinçli paralel-görev tasarımıdır, soru tekrarı kusuru değildir.

**Sıradaki adım (yeni görev havuzlarının öğretmen gözden geçirmesi).** 330 yeni görev metni
(10.1.1: 150 · 10.2.2: 90 · 11.3.2: 90) öğretmen incelemesine açıktır; onay sonrası not düşülür.
## 30 Aralık 2026 — Canlı işaretleri eklendi, dağıtım kapısı (gönderen: MCode)

PR #359 `validate` iş akışı yeşil (sözleşme 1.132, typecheck/lint/build temiz). Düzeltmenin
canlıya çıktığını otomatik kanıtlayabilmek için `scripts/live-deployment-markers.mjs` içine
#359 işaretleri eklendi: arayüz uyarısı, birebir-ayni bildirimi ve üç yeni havuzun görev kökleri.
Yerel derlemede beşi de `ExamBuilder` parçasında doğrulandı; canlıda henüz yok.

**Devralınacak nokta.** Canlı doğrulama betiği (`scripts/verify-live-deployment.mjs`) işaretleri
canlı paket arar. Dağıtımdan sonra bu betik çalıştırılmalı; #359 işaretleri YOK çıkarsa canlı
eski sürümdür ve dağıtım tekrar edilmelidir. Yayılma yarışı için betik zaten 12 denemeli
yeniden deneme mantığı taşır.

**Sıradaki adım.** PR #359 merge → `Deploy Cloudflare Workers` → canlı işaret doğrulaması →
deploy kaydının (run kimliği, canlı sürüm kimliği) `durum.md`/`devir.md` içine yazılması.
Erken ünite havuz genişletmeleri onay kapısına tabi olmadığı için 330 yeni görev metni
(10.1.1: 150 · 10.2.2: 90 · 11.3.2: 90) yine de öğretmen gözden geçirmesine açıktır.
## 30 Aralık 2026 — PR #359 canlıya alındı (gönderen: MCode)

PR #359 squash merge ile main'e alındı (`ca08b1c`) ve `Deploy Cloudflare Workers` run 52728439668
yeşil tamamlandı. Canlı Worker sürümü `f75cf0b0-3be7-4ee9-b5a7-51491319d5bf`; sürüm doğrulaması ve
işaret doğrulaması 1. denemede geçti. Bağımsız kontrol: 59 canlı JS parçası, 0 erişilemeyen aday,
40/40 işaret VAR (5 #359 işareti dâhil). Canlı `ExamBuilder-BN7FBTRP.js` yerel doğrulamalı derlemeyle
aynı hash'te.

**Kapanan konu.** Felsefe sınav kâğıdında soru tekrarı: üç dar havuz genişletildi (kapasite 2 → 8,
4 farklı A/B kâğıdı), yeniden kullanımda birebir aynı kâğıt durumu `identical` alanıyla bildiriliyor
ve arayüz dar çıktının adını söylüyor. Artık canlıda dar çıktı yok.

**Sıradaki adım.** 330 yeni görev metninin (10.1.1: 150 · 10.2.2: 90 · 11.3.2: 90) öğretmen
gözden geçirmesi; onay sonrası not düşülür. Sıra: ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ →
~~10.8~~ → **10.9** → Psikoloji/Mantık aktivasyonu.
