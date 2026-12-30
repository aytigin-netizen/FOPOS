## 24 Aralık 2026 — Güvenlik sertleştirmesi ve temizlik dalı hazırlandı (gönderen: Antigravity)

- **Dal:** `fix/security-origin-cleanup-20261224` (`ddf6bea` tabanlı; henüz push edilmedi / PR açılmadı).
- **Kritik kimlik açığı kapatıldı:** `app/core/resolve-authenticated-user.ts` çıkarıldı ve `app/chatgpt-auth.ts` buna delege edildi. Kendi oturum ortamı (`FOPOS_ACCESS_CODE`, `FOPOS_SESSION_SECRET`, `FOPOS_TEACHER_EMAIL`) yapılandırıldığında eksik veya geçersiz oturum çerezinde `oai-authenticated-user-email` başlığına düşülmeyip doğrudan `null` döndürülüyor.
- **Güvenli `Origin` kontrolü merkezileştirildi:** `app/core/same-origin.ts` oluşturuldu (`try/catch` ile bozuk `Origin` başlığı 500 yerine `false` → `403`). Tüm 11 API rotası (`account-closure`, `account-data-management`, `account-export`, `class-workspaces`, `document-generations`, `exam-history`, `pedagogical-records`, `profile`, `student-rosters`, `teacher-disciplines`, `teaching-timetable`) ve `app/signin-with-chatgpt/route.ts` bu yardımcıyı kullanacak biçimde güncellendi.
- **Temizlik ve doküman:** `xlsx` (`^0.18.5`) yalnızca testlerde kullanıldığı için `dependencies` → `devDependencies` altına taşındı (`package-lock.json` güncellendi); `app/layout.tsx` içinde deprecated `metadata.themeColor` `export const viewport` içine alındı; `README.md` dört branşın (Felsefe `2026.2`/`2026.1`, Sosyoloji, Psikoloji, Mantık `2026.1`) etkin durumunu yansıtacak biçimde düzeltildi.
- **Sözleşme testleri:** `tests/self-hosted-auth.test.mjs` içine gerçek davranışsal kimlik izolasyonu ve bozuk `Origin` testleri eklendi, kaçış testi başlığı düzeltildi; `tests/saved-student-rosters.test.mjs` ve `tests/secure-profile-gate.test.mjs` ortak `sameOrigin(request)` sözleşmesine uyarlandı.
- **Ölçüm:** `npm run test:contracts` **1128/1128** · `npm run typecheck` **0 hata** · `npm run lint` **0 hata** (9 mevcut uyarı) · `npm run build` **başarılı** (Sites artifact doğrulaması dahil).
- **Bilinçli olarak kapsam dışı bırakılanlar:** `config/release-baseline-2026.2.json` (`tests/release-baseline-2026.2.test.mjs` tarihsel `2026.1` kabul anlık görüntüsüne bağlıdır; yeni PR merge + canlı dağıtım sonrasında ayrıca tazelenmeli). `StudentPerformanceModule.tsx` ve `.vinext/fonts/geist-*` temizliği ayrı bir karar/PR olarak bırakıldı.

---

# 15.12.2026 — Felsefe 2026.2 geçişi

- Felsefe 2026.2 paketi ACTIVE / VERIFIED olarak düzenlendi; resmî MEB PDF SHA-256 kimliği doğrulandı.
- meb:philosophy:2026-2 kaynak kimliği eklendi; 2026.1 kaydı ve dosyası tarihsel uyumluluk için korundu.
- Varsayılan Felsefe çalışma zamanı 2026.2; 2026.1 açık sürüm seçimiyle yüklenebilir.
- 2026.2 aktivasyon tablosu açıldı; Ders Tasarım Stüdyosu için 2026.2 aşama kataloğu sürüm bağı eklendi.
- Yıllık plan, sınav içeriği/iz doğrulaması ve belge regresyon fikstürleri 2026.2 ile uyumlu hale getirildi.
- 15 ünite, 22 çıktı, sınıf başına 68 öğretim + 4 okul temelli planlama saati korunuyor.
- 2026.2 geçiş kaydı: app/data/felsefe_curriculum_2026_2_transition.json.
- Aktivasyon kanıtı: docs/quality/fopos-2026-2-activation-20261215.md.
- PR #353 birleştirildi (merge commit `35f4dc6dd9e85ae64acbbf9af094b066ad6eabda`). PR CI #987 ve main CI #988 başarılı; Cloudflare Workers Deploy #99 başarılı. Canlı Worker sürümü `cff58f77-7ebd-4a39-b73d-9689e7970fb9`; `philosophy@2026.2=enabled` işareti canlı varlıkta bulundu ve canlı doğrulama geçti. Felsefe 2026.2 geçişi tamamlandı.

---

## 13 Aralık 2026 — PR #344 birleştirildi; CI #927 ve canlı dağıtım doğrulandı (gönderen: ChatGPT)

**Birleştirme.** Günlük plan DOCX sayfa yerleşimi düzeltmesi PR #344 ile `main` dalına alındı.
Merge commit: `f77335ac8bc51872dd0f33658f55b19c51c61b17`.

**Uygulanan düzen.** Günlük plan DOCX çıktısı A4 yatay sayfaya geçirildi; kenar boşlukları
720 twip olarak ayarlandı. Değişiklik yalnız `app/modules/daily-plan/export-daily-plan.ts`
üzerindeki günlük plan DOCX dışa aktarımını kapsar.

**Görsel regresyon doğrulaması.** PR CI #926 (run `49099339040`) başarılıdır. Felsefe,
Psikoloji, Mantık ve Sosyoloji çıktıları LibreOffice ile PDF'e dönüştürüldü; sayfa sınırları,
gerekli başlıklar ve her sayfanın PNG önizlemesi denetlendi. Gerçek render çıktılarının dört
sayfa olduğu görüldüğünden üst sınır üçten dörde çıkarıldı; incelenen son sayfalarda boş
sayfa sorunu görülmedi. Bu nedenle eski kayıtlardaki “en fazla 3 sayfa” beklentisi geçerli
değildir; güncel regresyon sınırı 4 sayfadır. İnceleme kaydı:
`docs/quality/daily-plan-docx-pagination-review-20261213.md`.

**Ana dal doğrulaması.** Birleştirme sonrası main CI #927 (run `49099590328`) tüm adımları
başarıyla tamamladı: ürün sözleşmeleri, typecheck, lint, build/hosting artifact doğrulaması,
build sonrası tam test paketi, render önizlemelerinin yüklenmesi ve CI kanıt özeti.

**Canlı dağıtım.** Cloudflare Workers Deploy #90 (run `49099590290`) başarılıdır; Worker
derlemesi, dağıtım, sürümün canlı olduğunun doğrulanması ve canlı dağıtım kontrolü tamamlandı.

**Sonuç.** PR #344 birleştirildi; PR CI #926, main CI #927 ve Deploy #90 yeşildir.
Bu kayıt, aşağıdaki PR #344'e ilişkin önceki “bekleniyor / henüz açılmadı” notlarının
yerine geçen güncel kapanış durumudur.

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

# FOPOS — Güncel düzeltme durumu

## 12 Aralık 2026 — FEL.10.3.1 havuzunun benzer tırnak deseni düzeltildi, K5 sözleşmesi eklendi (gönderen: Vibe Code)

**Ölçüm.** İlk kayıt (8 Aralık): 74 görev. Bugünkü birebir ölçüm (yalnız `context` alanına
karşı): 119 tırnaklı ifadenin 117'si vaka metninde birebir yok (88 görevde); bunların
**67 örnek / 63 görevi** dört sözcüğü aşan uydurma alıntıydı.

**Düzeltme.** Yazım kuralı uygulandı: uydurma konuşma dolaylı anlatıma (tırnaksız), analist
cümlesi “Şu … :” sunumuna çevrildi; metinden alıntı birebir; ≤ 4 sözcüklü terim/etiket/kısa
söz tırnağı öteki havuzlarla aynı biçimde korundu. Sonra: tırnaklı 48, metin-dışı 46 (34 görev,
hepsi kısa bahıs), > 4 sözcük uydurma alıntı **0**. İnceleme kaydı:
docs/quality/grade10-unit3-1-pool-quote-fix-20261212.md

**Sözleşme.** K5 (uzun uydurma alıntı: havuz başına en fazla 2, nesne-analiz istisnası) eklendi;
2 mutasyonla kanıtlandı (3 alıntı geri kondu → kırıldı; sınır 0 → istisnalarla kırıldı).
Onay kaydı yenilendi: Aytekin YILMAZ, 2026-12-12; aynı gün kuralı gereği #238 işareti kaldırıldı,
yeni onayın kanıtı doğrudan ölçümle verilecek; #235/#238 içerik işareti yenilenen köke taşındı.

**Ölçüm.** typecheck 0 · sözleşme **1101/1101** (contractBaseline 1100 → 1101) · lint 0 hata
(9 uyarı) · kapı testi 22/22 · işaret testi 7/7.

**Açık maddeler kalmadı.** Psikoloji/Mantık aktivasyonu 5/5 tamam; FEL.10.3.1 tırnak deseni kapandı.

## 12 Aralık 2026 — Psikoloji/Mantık 4. adım canlıda: kapılar açık, aktivasyon tamamlandı (gönderen: Vibe Code)

**Canlı ölçüm.** PR #331 → main `6adb3fe`; CI (koşu `49000208088`) ve Deploy (koşu
`49000208121`) **yeşil**. Canlı Workers sürümü `42629e3a-cc57-4cd0-8bc7-f7a6576db6bc`.
Canlı doğrulama: **21 standart işaret + 4 × #318 + 4 onay + 2 × #331 işareti** hepsi VAR;
59 JS parçası, 0 erişilemeyen aday; foposophos.com / www / workers.dev → 200/200/200.

**İki ayrı kanıt.** (1) Aktivasyon kapısı canlıda **açık**: `psychology@2026.1=enabled` ve
`logic@2026.1=enabled` canlı `curriculum-resolver` parçasında birebir — ürün yüzeyi açıldı.
(2) Onay kapısı canlıda **dolu**: `productionContentApproval` kaydının kendisi (30 çıktı,
Aytekin YILMAZ + 2026-12-12) canlı ExamBuilder parçasında birebir bulundu; `2026-12-12`
toplam 32 geçiş (30 Psikoloji/Mantık çıktısı + 2 havuz onayı). Aynı gün kuralı gereği canlı
işaret defterine ikinci tarih yazılmadı; kanıt doğrudan ölçümle verildi.

**Sürüm temeli tazelendi.** acceptedMainCommit → `6adb3fe`, acceptedLiveVersion →
`42629e3a`, contractBaseline 1100.

**Sıradaki iş yok (5/5 adım tamam).** Psikoloji/Mantık aktivasyonu üretimde. Açık tek madde:
FEL.10.3.1 havuzundaki 74 benzer tırnak deseni (onaylı içerik; ayrı öğretmen incelemesi).

## 12 Aralık 2026 — 3. adım kalite denetimi ve 4. adım hazırlığı (gönderen: MCode)

**İçerik kalite denetimi.** Yeni metinlerde FEL.10.3.1'deki tespit edilen "benzer tırnak
deseni" kusurunun tekrarlanmadığı ölçüldü: 301 sınav içeriği alanının **0**'ında tırnak var,
495 cümlenin **0**'ı tekrarlanıyor, 919 alanda şüpheli kalıntı yok. Ders içi tarafta 618
alandan 16'sı tırnak içeriyor; hepsi inquiry sorusunda bir kavramı işaret eden tırnak (uydurma
konuşma değil). 12 tekrar cümle ise aynı ürün/evidence adının akış tanımı ile hafta satırında
tekrarı (tutarlılık). Sonuç: inceleme paketi öğretmene sunulabilir.

**4. adım hazırlığı (ölçüldü).** Aktivasyon bayrakları yerelde geçici açılıp tam sözleşme
paketi çalıştırıldı, sonra geri alındı: **13 sözleşme kırıldı** (7 dosya). Kilitli sözleşmeler
karar belgesi §10'da dosya dosya listelendi. Ayrıca 4. adımda değişmesi gereken üç yer
belirlendi: manifest bayrakları, iki alan adaptörünün `pedagogicalMapping` /
`productActivation` değerleri ve onay kaydı. Ders içi tarafta ayrıca
`buildWeeklyProductVisibility` dalının psikoloji/mantık için açılması gerekiyor.

## 12 Aralık 2026 — Psikoloji/Mantık 3. adım canlıda: içerik pakette, kapı üretimde kapalı (gönderen: MCode)

**Canlı ölçüm.** PR #327 → main `ba8eda62`; CI (koşu `48989070484`) ve Deploy (koşu
`48989070520`) **yeşil**. Canlı Workers sürümü `cdcf6e1c-51ad-41dd-b2a0-ee9416337f58`.
Canlı doğrulama: **21 standart işaret + 4 × #318 + 4 onay + 2 × #325 + 5 × #327** hepsi VAR;
59 JS parçası, 0 erişilemeyen aday; foposophos.com / www / workers.dev → 200/200/200.

**İki ayrı kanıt.** (1) Yeni metin canlı pakette: "Psikolojik Muhakeme", "Mantıksal Çözümleme",
"Program kazanım izi:", "Okul rehberlik servisine gelen bir öğrenci" ve "Geçerli bir çıkarım
her zaman doğru bir sonuca ulaştırır mı?" işaretleri VAR. (2) Kapı üretimde **kapalı**:
canlı aktivasyon tablosu birebir — `psychology@2026.1=disabled`, `logic@2026.1=disabled`;
loader kapı hata mesajı pakette. Metin pakette olmasına rağmen öğrenciye gösterilmiyor:
onay defteri boş ve kapı kapalı.

**Sürüm temeli tazelendi.** acceptedMainCommit → `ba8eda62`, acceptedLiveVersion →
`cdcf6e1c`, contractBaseline 1096.

**Sıradaki iş.** 3b. içerik onayı (öğretmen kararı) → 4. adım bayrak açma + kilit testlerini
açma → 5. adım canlı ölçüm. Paralel açık madde: FEL.10.3.1 havuzundaki 74 benzer tırnak
deseni (onaylı içerik; ayrı öğretmen incelemesi).

## 12 Aralık 2026 — Psikoloji/Mantık 3. adım: üretim içeriği adaptörü yazıldı (kapı kapalı) (gönderen: MCode)

**Ne yazıldı (ölçülen sayılar).** Psikoloji: 4 ünite, 13 çıktı, 38 süreç bileşeni. Mantık:
4 ünite, 17 çıktı, 53 süreç bileşeni. Toplam **30 çıktı / 91 bileşen** sınav içeriği +
**30 ders içi akış** (çıktı başına dokuz aşama, 80 dakika) + **68 haftalık ders içeriği**
(Psikoloji 5+9+10+10, Mantık 5+8+8+13). Biçim: **sosyoloji motoru** (bağlam + bileşen
başına özgün yanıt + karşı örnek/alternatif/sınama yolu/neden–sonuç kanıtı + beş düzey
şablonu + 20 varyant). Her çıktı resmî ünite çerçevesinden bir sosyal-duygusal, bir değer ve
bir okuryazarlık kodu (TYMM izi) taşır.

**İki kapı ayrı.** Aktivasyon tablosu hâlâ `psychology@2026.1=disabled` /
`logic@2026.1=disabled`: motorlar kayıt defterine yazıldı ama `resolveExamContentEngine`
kapıyı denetlediği için ürün yüzeyi açılmadı. Onay defteri
(`app/modules/exam-builder/production-content-approval.ts`) **boş**: yeni öğrenci metni
öğretmen onayı olmadan üretime giremez. Öğretmen inceleme paketi:
`docs/quality/psychology-logic-production-content-review-20261212.md`.

**Ölçüm.** typecheck 0 · sözleşme **1096/1096** (contractBaseline 1088 → 1096) · lint 0 hata
(9 uyarı) · build başarılı · ilk uygulama JS gzip 214.457 → **232.741** bayt (bütçe 307.823)
· **9 mutasyonun 9'u** sözleşmeleri kırdı.

**Sıradaki iş.** 3b. içerik onayı (öğretmen kararı) → 4. adım bayrak açma + kilit testlerini
açma → 5. adım canlı ölçüm. Paralel açık madde: FEL.10.3.1 havuzundaki 74 benser tırnak
deseni (onaylı içerik; ayrı öğretmen incelemesi).

## 12 Aralık 2026 — Psikoloji/Mantık 2. adım canlıda: kapı üretimde kapalı (gönderen: MCode)

**Canlı ölçüm.** PR #325 → main `b343776`; CI (koşu `48980962320`) ve Deploy (koşu `48980962354`)
**yeşil**. Canlı Workers sürümü `749c51b0-4f23-4e54-8446-9aeaf2e48d61`. Canlı doğrulama: **21
standart işaret + 4 × #318 + 4 onay + 2 × #325** hepsi VAR; 58 JS parçası, 0 erişilemeyen aday;
foposophos.com / www / workers.dev → 200/200/200.

**Doğrudan kanıt:** canlı `assets/curriculum-resolver-*.js` parçasında aktivasyon tablosu birebir
bulundu — `philosophy@2026.1=enabled`, `sociology@2026.1=enabled`, **`psychology@2026.1=disabled`**,
**`logic@2026.1=disabled`** → **kapı üretimde kapalı**. Loader kapı hata mesajı ("aktivasyon kapısı
kapalı") de pakette. Psikoloji/Mantık paketleri artık canlı pakette var (kayıt sonucu; önceden
tree-shaken idi) ama yüzey açılmadı: kanıt artık "kod yok" yerine **tablo satırı** üzerinden
veriliyor.

**Sürüm temeli tazelendi.** acceptedMainCommit → `b343776`, acceptedLiveVersion → `749c51b0`,
contractBaseline 1088.

**Sıradaki iş.** 3. adım: Psikoloji/Mantık üretim içerik adaptörü (sınav + ders içi; sosyoloji motoru
biçemi) — yeni öğrenci metni üretir, öğretmen incelemesine tabidir. Sonra 4. adım (bayrak açma +
kilit testlerini açma) ve 5. adım (canlı ölçüm). Paralel açık madde: FEL.10.3.1 havuzundaki 74 benzer
tırnak deseni (onaylı içerik, ayrı öğretmen incelemesi).

## 12 Aralık 2026 — Psikoloji/Mantık aktivasyonunun 2. adımı: alan adaptörü + loader kaydı (kapı kapalı) (gönderen: MCode)

**Sıra düzeltmesi.** Kayıtlardaki "sıradaki iş: jenerik yuvalar (FEL.10.1.1 / 10.2.1 / 10.2.2)" maddesi
**yanlıştı**: o kayıt 10 Aralık'ta ölçüm hatası olarak düşürülmüştü. Bugünkü yeniden ölçüm
(`npm run measure:task-templates`): 1270 yuva, 870 havuz yuvası, **genericStem 0**,
`outcomesWithPendingSlots` boş → üretimde jenerik yuva yok, o iş bekleyen iş değildir. Gerçek sıra:
Psikoloji/Mantık aktivasyonu (3-5. adımlar) → FEL.10.3.1 havuzundaki 74 benzer tırnak deseni.

**2. adım — alan adaptörü + loader/registry kaydı (aktivasyon yapılmadı).** Psikoloji ve Mantık
paketleri 1. adımda yazılmıştı ama loader'a hiç kaydedilmemişti; hata "paketi bulunamadı" idi. Şimdi:

- Yeni `src/core/curriculum/runtime-activation.ts`: tek kaynak aktivasyon tablosu
  (`philosophy@2026.1=enabled`, `sociology@2026.1=enabled`, `psychology@2026.1=disabled`,
  `logic@2026.1=disabled`).
- `package-loader.ts`: iki paket **kayıt altına alındı**; loader kapıyı uygular — kapı kapalıysa
  "aktivasyon kapısı kapalı" hatasıyla fırlatır.
- `curriculum-registry.ts`: iki branş kaydı eklendi (10/11/12); listeleme kapıya göre filtrelenir,
  öğretmen ürün yüzeyi **değişmez**.
- Yeni `src/core/domain-adapter/psychology-adapter.ts` ve `logic-adapter.ts`: readiness =
  curriculumCore `official_verified`, pedagogicalMapping `teacher_review` (3. adımda üretim içerik
  adaptörü yazılacak), productActivation `disabled`. Capability gerekçesi artık
  `unknown_domain` değil **`pedagogical_mapping_not_verified`**: branş tanınıyor, yüzey açılmıyor.

**Kapı kapalı kaldı — ölçülen kanıt:** loader kaydı VAR · `loadPackage` fırlatır ·
`listRegisteredDisciplines()` = [philosophy, sociology] (değişmedi) · `supportedGradesForDiscipline`
psikoloji/mantık için [] · capability productRuntime `disabled` · manifest bayrağı false ile tablo
**eşit**.

**Koruyan sözleşme:** yeni `tests/psychology-logic-domain-adapter.test.mjs` (5 test). Üç mevcut
sözleşme güncellendi, çünkü durum bilinçli değişti: paket artık "yok" değil, **"kayıtlı ama kapı
kapalı"** (`curriculum-contract`, `curriculum-core-unification-closure`, `sociology-domain-adapter`).
Mutasyonla kanıtlandı: 5 mutasyon → sözleşmeler kırıldı (loader kaydı, aktivasyon filtresi, alan
adaptörü kaydı, tabloyu açma, loader kapısını devre dışı bırakma).

**Canlı işaret:** `scripts/live-deployment-markers.mjs` → `psychology@2026.1=disabled` ve
`logic@2026.1=disabled` satırları; canlı pakette bulunmaları kapının üretimde kapalı olduğunun
doğrudan kanıtıdır.

**Bundle ölçümü:** ilk uygulama JS gzip 213.657 → 214.457 bayt (+800); bütçe 307.823 bayt.

**Ölçüm:** typecheck 0 · sözleşme **1088/1088** (contractBaseline 1083 → 1088) · lint 0 hata (9 uyarı)
· build başarılı.

**Sıradaki iş.** 3. adım: Psikoloji/Mantık üretim içerik adaptörü (sınav + ders içi; sosyoloji
motoru biçemi) — yeni öğrenci metni üretir ve öğretmen incelemesine tabidir. Sonra 4. adım (bayrak
açma + kilit testlerini açma) ve 5. adım (canlı ölçüm). Paralel açık madde: FEL.10.3.1 havuzundaki
74 benzer tırnak deseni (onaylı içerik, ayrı öğretmen incelemesi).

## 12 Aralık 2026 — FEL.10.9.1 havuz onayı canlıda: kapı açık, 120/120 kök (gönderen: MCode)

**Canlı ölçüm.** PR #323 → main `2058cac`; CI (koşu `48978294187`) ve Deploy (koşu `48978294167`)
**yeşil**. Canlı Workers sürümü `ea531864-25d5-470d-ab67-296588311450` (sürüm doğrulama 1. denemede
eşleşti). Canlı doğrulama: **21 standart işaret + 4 × #318 işareti + 4 onay işareti** hepsi VAR; 58 JS
parçası, 1 stil dosyası, 0 erişilemeyen aday; foposophos.com / www / workers.dev → 200/200/200.

**İki doğrudan kanıt.** (1) Onay kaydı canlı pakette **birebir** bulundu:
`"FEL.10.9.1":{approvedBy:`Aytekin YILMAZ`,approvedAt:`2026-12-12`}` → kapı canlıda **açık** (kapasite
2 → 8). (2) **120/120 FEL.10.9.1 havuz kökü** canlı `assets/ExamBuilder-DEkyPTc4.js` parçasında bulundu:
onaylı görevler gerçekten üretime girdi.

**Sürüm temeli tazelendi.** acceptedMainCommit → `2058cac`, acceptedLiveVersion → `ea531864`,
contractBaseline 1083.

**Sıradaki iş.** Psikoloji/Mantık aktivasyonu (2-5. adımlar; bayrak kapalı) → FEL.10.3.1
havuzundaki 74 benzer tırnak deseni (onaylı içerik, ayrı öğretmen incelemesi). (Jenerik yuvalar
maddesi 10 Aralık'ta ölçüm hatası olarak düşürülmüştü; üretimde jenerik yuva ölçümü 0.)

## 12 Aralık 2026 — FEL.10.9.1 havuzu yazıldı ve onaylandı: kapasite 2 → 8 (gönderen: MCode)

**Havuz ve onay.** FEL.10.9.1 (bilim felsefesi) görev havuzu yazıldı: 4 bileşen × 30 = **120 özgün
görev** (düzey başına 6), TYMM izli (SBAB14 + E1.1/E3.7/E3.10 + D3/D14/D16 + OB1/OB4), vakaya bağlı
(bilim şenliğinde stant, "dolunayda ekilen tohum daha hızlı büyür" iddiası, Kerem'in sınanabilirlik
ölçütü, Lale'nin gözlemin kuram yüklü olduğu itirazı, Mert'in ortak çerçeve görüşü). Öğretmen taslağı
ayni oturumda onayladı; kayıt `grade10PoolContentApproval` içine yazıldı (Aytekin YILMAZ,
2026-12-12) → üretimde A/B kapasitesi **2 → 8** (160 ordinal).

**Taslak ve onay bu kez tek PR'da gitti** (#323): 10.8'de taslak (PR #320) kapı kapalı merge edilmiş,
onay ayrı PR'da (#321) yazılmıştı; burada öğretmen onayı havuzun yazıldığı oturumun içinde
verdi. Kapı mekanizması değişmedi: onay kaydı silinince kapı kapanır ve kapasite 2'ye döner
(sözleşme testi bunu ölçer). Koruyan sözleşme: `tests/philosophy-grade10-unit9-pool.test.mjs`
(11 test) + `tests/pool-fidelity-contract.test.mjs` (K1/K2/K3/K4 artık 10.9.1'i de kapsar) +
`tests/philosophy-grade10-pool-approval-gate.test.mjs` (10.9.1 onay testi).

**Yazım sırasında ölçülen ve düzeltilen beş gerçek hata.** (1) Kod tablosunda olmayan `TY.gorsel_deger`
referansı typecheck'i kırdı → `TY.gorsel`. (2) Bir görevde `value` alanına okuryazarlık kodu (OB4)
yazılmıştı; kanonik `values` listesinde olmadığı için iz sözleşmesi kırıldı → `D14 Saygı`. (3)
**Bileşenler arası kök tekrarı** (10.8'de çıkan sınıf): dört kök (bileşen 2 değerlendirme ↔ bileşen 3
inceleme) birebir aynıydı; kökler yeniden yazıldı (120/120 benzersiz kök, 120/120 benzersiz anahtar) ve
K4 kuralı altı havuzun tamamında geçerli. (4) Dört kökteki tırnaklı uzun ifade vaka metninde birebir
geçmiyordu → metindeki karşılıklarıyla değiştirildi ya da tırnaksız analist cümlesine çevrildi.
(5) Bir değerlendirme anahtarında "Gerekçeli değerlendirmeler kabul edilir" ölçütü eksikti → eklendi.

**Onay işareti kararı.** `APPROVAL_MARKERS` tablosunda her onay döneminin kendi tarihi bulunur; tarih
kaynakta yalnız o onay kaydında geçtiği için canlıdaki varlığı doğrudan kanıttır. FEL.10.8.1 havuz
onayı da 12 Aralık 2026 tarihlidir, bu yüzden **aynı tarih ikinci kez eklenmedi**; FEL.10.9.1 onayının
canlı kanıtı işaretle değil **doğrudan ölçümle** verilir: canlı pakette 120/120 FEL.10.9.1 havuz kökü
aranır.

**Ölçüm.** typecheck 0 · sözleşme **1083/1083** (contractBaseline 1071 → 1083) · lint 0 hata (9 uyarı)
· build başarılı.

**Sıradaki iş.** Psikoloji/Mantık aktivasyonu (2-5. adımlar; bayrak kapalı) → FEL.10.3.1
havuzundaki 74 benzer tırnak deseni (onaylı içerik, ayrı öğretmen incelemesi). (Jenerik yuvalar
maddesi 10 Aralık'ta ölçüm hatası olarak düşürülmüştü; üretimde jenerik yuva ölçümü 0.)

## 12 Aralık 2026 — öğretmen kararı: MX kaydı bir daha öneri olarak sunulmayacak (gönderen: MCode)

`foposophos.com` MX kaydı (posta teslimi için gereken DNS kaydı) **öneri listesinden çıkarıldı**:
`durum.md`, `devir.md` ve `docs/quality/status-assessment-20261210.md` içindeki "açık maddeler" /
"bekleyen işler" listelerinde artık yer almıyor. Alan adının MX kaydı olmadığı bilgisi (DoH ile
ölçülmüş) altyapı gerçeği olarak durum kayıtlarında kalıyor; karar yalnızca "öneri olarak sunma"
biçimini kaldırır. Alan adına bağlı posta kullanılacaksa kayıt o gün panelden eklenir; site, oturum
açma ve dağıtım zinciri bu kaydın yokluğundan etkilenmez.

## 11 Aralık 2026 — FEL.10.8.1 / FEL.10.9.1 vaka onayları + Psikoloji/Mantık paketi 1. adım (gönderen: Vibe)

**Vaka onayları.** Öğretmen FEL.10.8.1 (din felsefesi) ve FEL.10.9.1 (bilim felsefesi) vaka içeriklerini inceleme paketleri (`docs/quality/grade10-case-review-10-8-20261210.md`, `-10-9-20261210.md`) üzerinden onayladı; kayıtlar `grade10CaseContentApproval` içine yazıldı (Aytekin YILMAZ, 2026-12-11) ve `tests/philosophy-grade10-case-approval.test.mjs` kayıt listesi altı onaylı vakaya güncellendi. **Havuz onayı değildir:** her iki çıktının A/B kapasitesi 2'de (40 ordinal) kalır; `tests/philosophy-grade10-pool-approval-gate.test.mjs` bunu kilitlemeye devam eder.

**Onay öncesi düzeltmeler (öğretmen kararı).** 10.8: `conceptDefs.inText` içindeki birebir olmayan kesit birebir yapıldı ("bilmek için **bir** gerekçe göremiyorum"). 10.9: iki tırnaklı analist ifade tırnaksız yazıldı (PR #301 kuralı) ve `answer` alanındaki "yasa" kavramı, kapsam notuyla çelişkiyi bitirmek için listeden çıkarıldı (kapsam notu değişmedi). Koruyan sözleşme `tests/sociology-exam-parity.test.mjs` G testlerindeki iki beklenen ifade yeni biçime eşlendi.

**Psikoloji/Mantık Seçenek B, 1. adım (kapı kapalı).** `src/curriculum-packages/psychology-2026.ts` ve `logic-2026.ts` yazıldı: sınıfsız kaynak üniteleri (`app/modules/annual-plan/*-annual-source-2026.json`) 10/11/12 için sınıf damgalı kopyalara türüyor (`PSK.1.1` → `PSK.10.1.1`; SOS konvansiyonu). Koruyan sözleşme `tests/psychology-logic-runtime-packages.test.mjs` (4 test; `test:contracts` listesine eklendi): paket doğrulaması, fan-out'un kaynak JSON'la birebir paritesi, manifest `grades` özeti tutarlılığı, **aktivasyon kapısının kapalı kalması** (`runtimePackageAvailable` false; `loadPackage` fırlatır; loader/adapter değişmedi). Karar belgesine §6 eklendi: `docs/quality/psychology-logic-runtime-package-decision-20261210.md`.

Ölçüm: typecheck 0 · lint 0 hata (9 mevcut uyarı) · sözleşme **1058/1058** (contractBaseline 1054 → 1058 tazelendi) · build başarılı.

## 10 Aralık 2026 — FEL.10.7.1 havuz taslağı yazıldı, Psikoloji/Mantık kaynak doğrulaması derinleştirildi (gönderen: MCode)

**FEL.10.7.1 havuz taslağı:** 4 bileşen × 30 = **120 özgün görev** (düzey başına 6) yazıldı (`app/modules/exam-builder/philosophy-grade10-unit7-pool-2026.ts`), vakaya bağlı (kar fırtınası dinlenme tesisi, Ayşe/Bora/Ceren), TYMM izi F10_U7 kanonik kodlarından (SBAB14 + E3.3/E3.5/E3.7/E3.10 + D1/D3/D16/D19 + OB1/OB6). Koruyan sözleşme `tests/philosophy-grade10-unit7-pool.test.mjs` (11 test). **Kapı kapalı:** `grade10PoolContentApproval` içine kayıt yazılmadı → üretimde A/B kapasitesi 2, hiçbir havuz kökü görünmüyor. Mutasyonla kanıtlandı (iz, alıntı, malzeme, kabul ifadesi, kapı ayrı ayrı bozuldu → ilgili testler kırıldı). Bağımsız ölçüm: 120 kök, 0 alıntı sadakati ihlali, 0 yasaklı desen, tüm TYMM kodları kanonik.

**Psikoloji/Mantık kaynak doğrulaması:** yeni sözleşme `tests/annual-only-source-table-parity.test.mjs` resmî programın ünite/çıktı/saat tablosunu metinden ayrıştırıp depodaki yıllık plan verisiyle karşılaştırıyor (Psikoloji 4 ünite/13 çıktı/68+4 saat; Mantık 4 ünite/17 çıktı/68+4 saat). Mutasyonla kanıtlandı. Tuzak notu: Türkçe büyük harf kuralı (varsayılan upper() ile "Çeşitleri" → "ÇEŞITLERI" olur; resmî metin "ÇEŞİTLERİ" yazar → karşılaştırma toLocaleUpperCase("tr") ile yapılmalı). **Çalışma zamanı paketi ve aktivasyon yapılmadı; kapı kapalı kaldı.** Kayıt: `docs/quality/psychology-logic-source-verification-20261210.md`.

Ölçüm: typecheck 0 · sözleşme 1039/1039 · sürüm temeli `contractBaseline` 1039 olarak tazelendi.
## 10 Aralık 2026 — FEL.10.7.1 vaka onayı kayda geçti (gönderen: MCode)

Öğretmen FEL.10.7.1 (siyaset felsefesi) vaka içeriğini onayladı; kayıt `grade10CaseContentApproval` içine yazıldı (Aytekin YILMAZ, 2026-12-10) ve `tests/philosophy-grade10-case-approval.test.mjs` kayıt listesi güncellendi (dört onaylı vaka: 10.4.1, 10.5.1, 10.6.1, 10.7.1). Dosyanın #161 dönemi notu silinmedi, üzerine kayıt satırı eklendi (geçmiş iz korunur). **Bu vaka onayıdır, havuz onayı değildir:** `grade10PoolContentApproval` kaydı olmadan FEL.10.7.1 havuzu üretime girmez, A/B kapasitesi 2'de (40 ordinal) kalır. Sıradaki adım: FEL.10.7.1 havuz taslağı (4 bileşen × 30 = 120 özgün görev; TYMM izi SBAB14 + F10_U7 kanonik kodları: D1/D3/D16/D19, OB1/OB6, E3.3/E3.5/E3.7/E3.10). Paralel iş: Psikoloji 2026 programından kaynak türetilmiş kanonik veri seti + kaynak parite sözleşmesi (çalışma zamanı paketi ve aktivasyon kapsam dışı; kapı kapalı).
## 10 Aralık 2026 — dağıtım kapısındaki yayılma yarışı düzeltildi, sürüm temeli tazelendi, durum değerlendirmesi yapıldı (gönderen: MCode)

Son durum değerlendirmesi yapıldı (ölçümler: docs/quality/status-assessment-20261210.md). Canlı = main: foposophos.com / www / workers.dev → 200/200/200, canlı Workers sürümü a6ad3f8a-085a-4b32-b17a-64d2d9a8eb30, verify-live-deployment.mjs → 21/21 işaret VAR (çıkış 0), CI ve deploy yeşil, açık PR/issue yok, uzak dal yalnız main + v47 (roadmap). Yerel: typecheck 0 hata, sözleşme 1026/1026, Workers build çıkış 0.

**Düzeltilen kusur 1 — dağıtım kapısı yanlış kırmızıya düşebiliyordu.** 10 Aralık 05:03 te 08f9cad dağıtımı "Canlı sürüm dağıtılan sürümle eşleşmiyor. beklenen=7c740071… canlı=45ff7ff5…" ile kırmızıydı; oysa wrangler deploy başarılıydı. Kök neden: "Confirm deployed version is live" adımı canlı sürümü tek sefer okuyordu, Cloudflare dağıtımı yeni sürümü birkaç saniye gecikmeli yayıyor ve okuma eski sürümü görüyordu. Adım artık 12 deneme / 10 sn arayla sınırlı biçimde tekrarlıyor; eşleşince yeşile dönüyor, denemeler tükenince hata veriyor. Koruyan sözleşme tests/deploy-live-version-retry.test.mjs (3 test, package.json → test:contracts a eklendi); mutasyonla kanıtlandı (döngü kaldırılınca 3 testten 2 si kırılıyor).

**Düzeltilen kusur 2 — sürüm temeli bayattı.** config/release-baseline-2026.2.json 29 Kasım commit ini (067836c…), 8 Aralık canlı sürümünü (d974777f…) ve 963 sözleşme tabanını gösteriyordu; oysa main 13 merge ileride, canlı a6ad3f8a…, gerçek sayı 1026. Tazelendi (4dcd251… / a6ad3f8a… / 1026) ve tests/release-baseline-2026.2.test.mjs sabitleri aynı ölçüme bağlandı.

**Açık kalan içerik işi:** FEL.10.7.1 vaka onayı (grade10CaseContentApproval içinde kayıt yok; inceleme paketi docs/quality/grade10-case-review-10-7-20261210.md hazır, karar öğretmene ait). Sıra: 10.7 → 10.8 → 10.9 → jenerik yuvalar (FEL.10.1.1 / 10.2.1 / 10.2.2, 100 jenerik yuva). Açık madde: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni.
## 10 Aralık 2026 — FEL.10.7.1 vaka inceleme paketi hazırlandı (gönderen: MCode)

P2 sırasının dördüncü çıktısı FEL.10.7.1 (siyaset felsefesi) için vaka inceleme paketi yazıldı: `docs/quality/grade10-case-review-10-7-20261210.md`. Ölçümler: `grade10CaseContentApproval` içinde FEL.10.7.1 kaydı yok; dosya başında bekleyen not yok ama "ÖĞRETMEN ONAYI" bildiren tarihsel bir not var (#161/#193 döneminden) — not resmî kaydın yerine geçmez, karar bu paket üzerinden yeniden teyit edilmeli. Müfredat bağı F10_U7 (SİYASET FELSEFESİ, 8 saat) içerik çerçevesiyle karşılaştırıldı: vakanın iki problemi (uyma borcunun kaynağı + meşruiyet; ideal düzen/ütopya) birebir çerçeveyle örtüşüyor; devletin kökeni yalnız küçük ölçekli örnekle değiniliyor. Öğrenci sesi alanları (`claim`, `objection`, `thirdVoice.claim`, `conclusionQuote`) bağlamda birebir; 6 tırnaklı ifadenin 4'ü öğrenci sesi, 2'si analist (onaylı kalıpla tutarlı). Ünite TYMM kodları 10.4/10.5/10.6'dan farklı: D1 Adalet, D19 Vatanseverlik, OB6 Vatandaşlık Okuryazarlığı devrede. Karar öğretmene aittir; onay gelirse kayıt yazılır, sözleşme güncellenir ve havuz taslağına geçilir.

## 10 Aralık 2026 — FEL.10.5.1 havuz onayının canlı ölçümü kayda geçti (gönderen: MCode)

PR #309 main'e merge edildi (`0835dae`); CI ve otomatik Cloudflare Workers deploy'u başarılı. `node scripts/verify-live-deployment.mjs https://foposophos.com` → **21/21 işaret VAR** (18 içerik + 3 onay işareti; yenisi `Aytekin YILMAZ` + `2026-12-10`), 58 JS parçası, çıkış kodu 0; `foposophos.com` ve `www.foposophos.com` **200**. FEL.10.5.1 havuzu (120 özgün görev + 10 şablon) canlıda üretime açık, A/B kapasitesi 8. Kayıt: `docs/quality/grade10-pool-approval-10-5-20261210.md` ("Canlı ölçüm" bölümü). Sıradaki adım: FEL.10.7.1 vaka inceleme paketi.

## 10 Aralık 2026 — FEL.10.5.1 havuzu öğretmen onayıyla üretime açıldı (gönderen: MCode)

Öğretmen 10 Aralık 2026'da FEL.10.5.1 (ahlak felsefesi) görev havuzunu (4 bileşen × 30 = 120 özgün görev) onayladı; kayıt `grade10PoolContentApproval` içine yazıldı (Aytekin YILMAZ, 2026-12-10) ve havuz dosyası başlığındaki "ÖĞRETMEN ONAYI BEKLİYOR" notu onay notuyla değiştirildi. A/B kapasitesi **2 → 8** oldu; `FEL.10.7.1` dahil havuz genişletmesi olmayan çıktının kapasitesi 2'de kalır. Kapı açılınca sözleşmeler iki gerçek hata yakaladı: alıntı sadakati 6 ihlal (3 metinden alıntı birebir yapıldı, 3 analist yargısı tırnaksız yazıldı; ölçüm sonrası 0) ve G permütasyon beklentisinin taslak düzeninde kalması (vicdan görevi `create`, ayrım görevi `evaluate` kendi düzeyinin taramasında ölçülür; `poolCapacity`'ye `FEL.10.5.1 → 160` yazıldı). Canlı doğrulama için `APPROVAL_MARKERS`'a `2026-12-10` işareti eklendi. Yerel: **1023/1023** sözleşme, typecheck/lint temiz (9 mevcut uyarı), build başarılı. Kayıt: `docs/quality/grade10-pool-approval-10-5-20261210.md`.

## 9 Aralık 2026 — FEL.10.5.1 görev havuzu taslağı hazırlandı (gönderen: MCode)

P2'nin üçüncü havuzu yazıldı: FEL.10.5.1 (ahlak felsefesi) için dört bileşen (kavram · problem · değerlendirme · inceleme) × 30 özgün görev = **120 görev**; düzey başına 6, toplam düzey başına 8. Görevler vakaya bağlıdır (sınıftaki yalan tartışması üzerine evrensel ahlak yasasının imkânı sorusu, ortak yargı ile ortak ihtiyacın yarışı, koşulların belirleyiciliğinden sorumluluğu reddeden üçüncü ses, iki habersiz toplumun masum zarar yasağı üzerine düşünce deneyi); erdem ve kuram ayrıntısı kapsam dışıdır. Her görev TYMM izi taşır (SBAB14 + yedi eğilim + beş değer + iki okuryazarlık + süreç bileşeni) ve iz kanonik F10_U5 program verisiyle karşılaştırılır. Sözleşme `tests/philosophy-grade10-unit5-pool.test.mjs` (10 test) `test:contracts`a eklendi. Kapı kapalı: onay kaydı eklenene kadar havuz üretime girmez, A/B kapasitesi 2'de kalır. Yerel: 1021/1021 sözleşme, typecheck/lint temiz, build başarılı; yuva envanteri değişmedi (100 jenerik). Kayıt: `docs/quality/grade10-unit5-1-pool-20261209.md`.

## 9 Aralık 2026 — FEL.10.5.1 vaka onayı kayda geçti, inceleme-notu kör noktası kapatıldı (gönderen: MCode)

Öğretmen 9 Aralık 2026'da FEL.10.5.1 (ahlak felsefesi) vaka içeriğini onayladı; kayıt `grade10CaseContentApproval` içine yazıldı (Aytekin YILMAZ, 2026-12-09) ve `philosophy-cases-10-5.ts` başlığındaki "öğretmen incelemesi bekliyor" notu onay notuyla değiştirildi. Sözleşme üç kaydı denetliyor; inceleme paketinde kaydedilen kör nokta da kapatıldı: not taraması büyük/küçük harf duyarsız yapıldı, tüm vaka dosyalarında bekleyen not kalmadığı doğrulandı. Vaka onayı havuz kapısını açmaz: A/B kapasitesi 2'de kalır. Sıradaki adım FEL.10.5.1 havuz taslağı (4 bileşen × 30 özgün görev). Kayıt: `docs/quality/grade10-case-approval-10-5-20261209.md`.

## 9 Aralık 2026 — FEL.10.5.1 vaka inceleme paketi hazırlandı (gönderen: MCode)

P2 sırasının üçüncü adımı için FEL.10.5.1 (ahlak felsefesi) vaka inceleme paketi yazıldı: `docs/quality/grade10-case-review-10-5-20261209.md`. Ölçümler: vaka dosyası `philosophy-cases-10-5.ts` başlığındaki "öğretmen incelemesi bekliyor" notu **küçük harflidir** ve sözleşme testi yalnız büyük harfli "ÖĞRETMEN İNCELEMESİ BEKLİYOR" dizisini taradığı için onu **yakalamaz** — yani testin yeşili burada incelemenin yapıldığı anlamına gelmez; `grade10CaseContentApproval` içinde FEL.10.5.1 kaydı yoktur. Müfredat bağı F10_U5 içerik çerçevesiyle karşılaştırıldı: vakanın iki problemi (evrensel ahlak yasasının imkânı, özgürlük) birebir çerçeveyle örtüşüyor; erdem/kuram ayrıntısı kapsam dışı. Öğrenci sesi alanları (`claim`, `objection`, `thirdVoice.claim`, `conclusionQuote`) bağlamda birebir doğrulandı; kalan 15 tırnaklı ifade analist ölçütleridir ve onaylı 10.4 (8)/10.6 (13) kalıbıyla tutarlıdır. Karar öğretmene aittir; onay gelirse kayıt yazılır, başlık notu onay notuyla değiştirilir ve havuz taslağına geçilir.

## 9 Aralık 2026 — eksik güven zinciri testi port edildi, kod uzayı dalı kapatılacak (gönderen: MCode)

Karar: `codespace-potential-capybara-…` dalından yalnız **eksik güven zinciri testi** (2 dosya: `tests/trust-chain-closure.test.mjs` + matris fikstürü) port edildi; main'in güncel fikstürleriyle **5/5 geçiyor** ve `package.json` → `test:contracts` satırına eklendi. Port edilmeyenler bilinçli: main'den #167 ile silinmiş 11 geçiş belgesi ve **2024 müfredatı** dosyaları (AGENTS.md'ye aykırı). Dal merge sonrası **kapatıldı** (silme 204); uç commit `214f33f` ve `23abf3f` kayıtta. Kayıt: `docs/quality/branch-triage-20261208.md`.

## 9 Aralık 2026 — bekleyen `codespace-potential-capybara-…` dalı ölçüldü (gönderen: MCode)

Karar bekleyen tek dalın ölçümü yapıldı: dal **main'den 167 commit geride**, iki commit (8 ve 24 Eylül 2026). Kapasite sözleşmesi testi main'de **var ve 6/6 geçiyor** → o commit'in değeri korunmuş. Yalnızca dalda kalan kalıcı içerik iki dosya: OPUS güven zinciri 3.0–3.3 kapanış sözleşmesi (`tests/trust-chain-closure.test.mjs` + matris fikstürü); main'in güncel fikstürleriyle **5/5 geçiyor** → seçici port mümkün. Port edilmemesi gerekenler: main'den #167 ile **silinmiş** 11 geçiş belgesi ve **2024 müfredatı** dosyaları (`felsefe_curriculum_2024.json`, `src/curriculum-packages/philosophy-2024.ts`) — AGENTS.md'ye aykırı. Doğru yol merge/rebase değil **seçici port**; karar öğretmene aittir. Kayıt: `docs/quality/branch-triage-20261208.md`.

## 9 Aralık 2026 — FEL.10.4.1 ve FEL.10.6.1 havuzları öğretmen onayıyla açıldı (gönderen: MCode)

Öğretmen 9 Aralık 2026'da iki havuzu onayladı; kayıt `grade10PoolContentApproval` içine yazıldı ve **iki çıktının A/B kapasitesi 2'den 8'e çıktı** (her biri 4 bileşen × 30 = 120 özgün görev). Vaka onayı (8 Aralık) ile havuz onayı ayrı kayıtlar olarak korundu. Kapı açılınca parite sözleşmesi **üç gerçek hata** yakaladı ve hepsi düzeltildi: **(1)** alıntı sadakati — 10.4'te 48, 10.6'da 48 olmak üzere 96 ihlal (metinde aynen bulunmayan tırnaklı ifadeler); düzeltme kuralı: metinden alıntı → vaka metninden birebir, analist cümlesi → tırnaksız; ölçüm sonrası 0. **(2)** uygulama görevlerinin bağlam sözleşmesi — G kuralı vakanın kanonik bağlamını zorunlu kılıyor, havuz görevleri ise kendi durumunu taşıyor; talimat dili ayrıldı ve havuz düzeyine mutasyonla kanıtlanmış yeni sözleşme eklendi. **(3)** kapasite beklentileri 40 ordinalden 160'a çıktı (parite F8/G ve 10.3 havuz testi güncellendi). Yerel ölçüm: typecheck 0 hata, **1006/1006** sözleşme, lint 0 hata, build başarılı. PR **#301** squash merge ile `3691871` oldu, deploy (Cloudflare Workers) otomatik ve başarılı; canlı ölçüm: foposophos.com **200**, **18/18** işaret VAR + **2** onay işareti VAR (#238 2026-10-17, #301 2026-12-09). Canlı işaret kaydı çoklu onay dönemini taşıyacak biçimde `APPROVAL_MARKERS` dizisine çevrildi. Kayıt: `docs/quality/grade10-pool-approval-20261208.md`.

## 8 Aralık 2026 — FEL.10.6.1 görev havuzu taslağı hazırlandı (gönderen: MCode)

P2'nin ikinci havuzu yazıldı: FEL.10.6.1 (estetik ve sanat felsefesi) için dört bileşen (kavram · problem · değerlendirme · inceleme) × 30 özgün görev = **120 görev**; düzey başına 6, toplam düzey başına 8. Görevler vakaya bağlıdır (sergideki manzara resmi üzerine güzellik tartışması, taklit ölçütünü esas alan üçüncü ses, hoş ile güzel ayrımını sınayan düşünce deneyi); kapsam dışı bırakılan konular işlenmez. Her görev TYMM izi taşır (SBAB14 + dört eğilim + beş değer + iki okuryazarlık + süreç bileşeni) ve iz kanonik F10_U6 program verisiyle karşılaştırılır. Sözleşme `tests/philosophy-grade10-unit6-pool.test.mjs` (9 test): ilk yazımda altı gerçek alan hatası (eğilim/değer/okuryazarlık karışması) yakalandı ve düzeltildi. Kapı kapalı: onay kaydı eklenene kadar havuz üretime girmez, A/B kapasitesi 2'de kalır. Kayıt: `docs/quality/grade10-unit6-1-pool-20261208.md`.

## 8 Aralık 2026 — v47 dalı roadmap olarak karara bağlandı (gönderen: MCode)
## 8 Aralık 2026 — FEL.10.4.1 görev havuzu taslağı hazırlandı (gönderen: MCode)


`feature/v47-secure-teacher-workspace` için karar **roadmap**: dal şimdilik birleştirilmez, yeniden tabanlanmaz; gelecekteki bir v47 sürümüne referans uygulama olarak saklanır. Ölçülen durum: uç commit `09d81b4` (24 Temmuz 2026), taban `8affbeb` (v46), 23 dosya, +2090 satır, 7 test dosyası, 1 migration SQL. Şimdi birleştirmeme gerekçeleri: migration v46 şemasına göre yazılmış (D1 tarafı o günden bu yana değişti), oturum/kimlik katmanı birlikte gözden geçirilmeli, test tabanı güncel main ile uyumsuz olabilir, çalışma alanı izolasyonu öğrenci verisine dokunuyor. Yeniden açma koşulları ve kapsam dışı bırakılanlar kayda geçti. Kayıt: `docs/quality/branch-decision-v47-20261208.md`.

## 8 Aralık 2026 — FEL.10.4.1 ve FEL.10.6.1 vakaları öğretmen onayıyla kapandı (gönderen: MCode)

İnceleme paketi (`docs/quality/grade10-pool-review-20261208.md`) iki vakayı onaya sundu; 8 Aralık 2026'da ikisi de onaylandı. Dosya başındaki "ÖĞRETMEN İNCELEMESİ BEKLİYOR" notları kaldırıldı ve kayıt havuz onayından ayrı bir haritaya yazıldı: `grade10CaseContentApproval` (FEL.10.4.1 ve FEL.10.6.1 → Aytekin YILMAZ, 8 Aralık 2026). İncelemede üç nokta ölçüldü: kapsam ayrımı korunuyor (2026 programı dışına çıkılmıyor), üçüncü sesin örtük öncülü sınanan önsel olarak sunuluyor, A/B çeşitliliği korunuyor. Vaka onayı havuz kapısını açmaz: havuz yalnız `grade10PoolContentApproval` ile üretime girer. Sözleşme: `tests/philosophy-grade10-case-approval.test.mjs` (4 test); kayıt: `docs/quality/grade10-case-approval-20261208.md`.

## 8 Aralık 2026 — FEL.10.4.1–FEL.10.9.1 havuz inceleme paketi hazırlandı (gönderen: MCode)

10. sınıf 4–9. ünite havuzları için P2 ön koşulu tamamlandı: FEL.10.4.1 ve FEL.10.6.1 vakaları (dosya başındaki "ÖĞRETMEN İNCELEMESİ BEKLİYOR" notunu taşıyan iki vaka) incelendi ve öğretmen için karar özeti çıkarıldı; P2'nin ünite ünite yürütme planı ve havuz yazım kuralları kayda geçti. Ölçülen durum: bu çıktıların her biri tek vakaya bağlı (A/B kapasitesi 2); `grade10PoolContentApproval` içinde tek kayıt var (FEL.10.3.1); görev yuvası envanteri 1270 yuvadan 870 havuz ve 100 jenerik yuva gösteriyor. Yazım kuralları: aynı kalıbın çoğaltılmaması, her görevin TYMM izi (alan becerisi, değer, okuryazarlık, süreç bileşeni) taşıması, beş bilişsel düzeyin dengeli dağılımı, her PR sonrası ölçüm karşılaştırması ve onay kapısının korunması. Ayrıntı: `docs/quality/grade10-pool-review-20261208.md`.

## 8 Aralık 2026 — canlı doğrulama işaretleri #291'e taşındı ve modern tema sözleşmesi genişletildi

Canlı doğrulama betiği yalnız #246'ya kadar işaret arıyordu; 26 Kasım'daki modern arayüz dalgası, Ödev Takibi entegrasyonu ve düşünce deneyleri canlıda olmasa da betik yeşil veriyordu — yani "yeşil görünen ama etkisiz dağıtım" koruması bu dönem için kördü. İşaretler ortak bir kayda taşındı (`scripts/live-deployment-markers.mjs`): 18 işaret, üç hedefte aranır (derlenmiş JS parçası, derlenmiş stil dosyası, basılan HTML). Kapsanan dönemler: #268–#271 Ödev Takibi · #272–#278 Düşünce Deneyleri · #279 tema belirteçleri · #284 ana sayfa TYMM çerçevesi · #285 Ders Tasarım Stüdyosu · #288 Sınav Analizi ve Zümre · #289 Kaynak Merkezi ve Düşünce Deneyleri · #290 kalan modül katmanı · #291 başlık illüstrasyonu düzeltmesi. Ana sayfa TYMM çerçeve bölümü (`today-tymm-title`) ayrı bir işaret olarak eklendi: "TYMM izi canlıda kayboldu" artık sessiz kalmaz. Kayma koruması `tests/live-deployment-markers.test.mjs` ile sözleşmeye bağlandı; işaret metni kaymadan hem kaynak taraması hem canlı doğrulama kırmızıya döner (mutasyonla kanıtlandı). P1-2 kapsamı da aynı PR'da tamamlandı: `tests/modern-theme.test.mjs` artık #290 ve #291'i de denetliyor — kalan modül tema katmanı (sınıf, yapay zekâ, gizlilik, profil, arşiv, performans) ve başlık illüstrasyonunun öncelik çakışması düzeltmesi. 977/977 sözleşme, tip kontrolü temiz. Ayrıntı: `docs/quality/live-verification-markers-20261208.md`.

## 8 Aralık 2026 — düşünce deneyleri görsel tamamlaması, token checksum koruması ve dal triyajı

Dal hijyeninin ölçümü ve kurtarması yapıldı; 23 uzak dalın 19'u kapatıldı. **(1)** Düşünce Deneyleri'nde Çin Odası deneyi tek fotoğrafsız deneydi (katalog kartı ve ayrıntı kahramanı görselsizdi); yerel SVG illüstrasyonu eklendi, böylece 16/16 deney yerel görselle görselleşiyor. Sözleşme artık "15 fotoğraf + 1 çizim + 0 fotoğrafsız" kuralını kilitliyor ve SVG'ler için erişilebilirlik etiketlerini ayrıca denetliyor. **(2)** Cloudflare token'ı panoya yapıştırılırken kaybolan karakterin yayımdan önce yakalanması için CRC32 checksum doğrulayıcısı (`scripts/verify-cloudflare-token.mjs`) deploy iş akışına bağlandı; algoritma iki gerçek token'a karşı doğrulandı, sır loglanmıyor. **(3)** "Hangi görev yuvası hâlâ jenerik şablon kökünü kullanıyor" ölçümü araçlaştırıldı: bugün 1270 yuvadan 870'i onaylı havuz, 100'ü hâlâ jenerik; jenerik yuva kalan çıktılar FEL.10.1.1, FEL.10.2.1, FEL.10.2.2. **(4)** Çalışma kuralları (durum/devir kaydı, PR ile ilerleme, lokal doğrulama) AGENTS.md'ye alındı. Ayrıntı ve dal delil matrisi: `docs/quality/branch-triage-20261208.md`, ölçüm: `docs/quality/early-exam-template-inventory-20261208.md`.

## 8 Aralık 2026 — depo denetimi tekrarı: erişim yenilendi, doğrulama kör noktaları açık

Depo yeniden ölçüldü: tip kontrolü temiz, sözleşme testleri 963/963 başarılı, Workers derlemesi başarılı; canlı site `foposophos.com` `main`'in son commit'ini (#291, `067836c`) taşıyor — canlı main'in gerisinde değil. Dört sistemik boşluk kayda geçti. **(1)** GitHub fine-grained PAT yenilendi; üç depoda da yönetici yetkisi ölçüldü. **(2)** `scripts/verify-live-deployment.mjs` işaretleri yalnız #246'ya kadar güncel: modern arayüz dalgası (#272–#291) ya da Ödev Takibi entegrasyonu (#268–#271) canlıda olmasa da bu betik yeşil verir. **(3)** `config/release-baseline-2026.2.json` 2 Kasım'daki kabul commit'ini (`6ab93a93`) ve 932 sözleşme tabanını gösteriyor; kabul commit'i 12+ merge geride, canlı sürüm kimliği eski. **(4)** FEL.10.4.1–FEL.10.9.1 çıktılarının görev havuzu hâlâ tek vakaya bağlı (A/B kapasitesi 2); `grade10PoolContentApproval` kaydında yalnız FEL.10.3.1 var, 10.4 ve 10.6 vakaları "ÖĞRETMEN İNCELEMESİ BEKLİYOR" notunu taşıyor. Çıktı kapsamı tam (22/22, `pendingPhilosophyOutcomes` boş); eksik olan üretim derinliğidir. Canlı dağıtım zinciri `workflow_dispatch` ile yeniden çalıştırılarak doğrulandı. Ayrıntı ve kanıt matrisi: `docs/quality/live-deployment-audit-20261208.md`.

## 29 Kasım 2026 — modern arayüz dalgası: düşünce deneyleri, ödev takibi ve başlık illüstrasyonu

21–29 Kasım arasında 14 PR birleşti. **Düşünce Deneyleri Laboratuvarı** (#272, #273, #274, #275, #277, #278): 16 düşünce deneyi katalogla; yerel görsellerle fotoğraf kataloğu kartlarına bağlandı ve eksik Çin Odası görselinin ataması düzeltildi. **Ödev Takibi** (#268–#271): ödev takibi modülü iframe içinde çalışıyor; yinelenen sınıf bağlamı seçicisi kaldırıldı, iframe kimlik uyumluluğu düzeltildi. **Modern arayüz** (#279, #283–#289): panel navigasyonu, yıllık plan, ders stüdyosu, sınav, sınav analizi, zümre ve kaynak merkezi modülleri 2026 arayüz diline taşındı; ana sayfaya TYMM 2026 çerçevesi eklendi; tema kapsamı `tests/modern-theme.test.mjs` ile sözleşmeye bağlandı. **Başlık illüstrasyonu** (#290, #291): açılış başlığına gün saatine göre güneş/ay değişen Atina stoası çizimi eklendi; `theme-modern.css` özgüllük çakışması `theme-header-art-fix.css` ile giderildi. Öğrenci, program ve üretim geçmişi verileri değişmedi.

## 3 Kasım 2026 — alan adı sertleştirme ve www kalıcılığı

`foposophos.com` ve `www.foposophos.com` Worker custom domain olarak tanımlandı; sertifika ve yönlendirme doğrulandı. `www` alan adının `wrangler.workers.jsonc → routes` içinde kalıcı tanımlanması zorunlu kılındı: deploy, Worker'ın route listesini dağıtım yapılandırmasıyla eşitlediği için API ile eklenen alan adı bir sonraki deploy'da siliniyordu (1016/530). Salt okunur zone probu (`scripts/probe-cloudflare-zone.mjs`), idempotent takma ad onarımı (`scripts/ensure-domain-aliases.mjs`) ve `docs/design/domain-hardening-20261103.md` eklendi. Alan adının MX kaydı yoktur; alan adına bağlı posta teslim edilemez.

## 20 Ekim 2026 — depo denetimi: canlı dağıtım açığı ve CI tip kontrolü

Kapsamlı bir denetim yapıldı. Sonuç: içerik kapsamı tamamlanmış (22/22 çıktı, onay bekleyen 0), testler ve tip kontrolü temiz; ancak üç sistemik boşluk var. **(1)** CI tip kontrolünü çalıştırmıyordu: #239 (Psikoloji paketi) 14 tip hatasıyla main'e birleşti ve CI yeşildi, iki gün sonra #240 geri aldı. `typecheck` adımı CI'a bağlandı (#243). **(2)** Canlı sürüm `#234` (16 Ekim 07:27) — main'in 6 PR gerisinde; Aytekin'in 17 Ekim FEL.10.3.1 havuz onayı kayıtta olmasına rağmen canlıda etkisiz. **(3)** Soru havuzu kapasitesi: FEL.10.4.1–FEL.10.9.1 çıktılarında düzey başına yalnız 2 A/B varyantı üretilebiliyor; bu, "havuz tükendi"nin kök nedeni. Ayrıntı ve kanıt matrisi: `docs/quality/live-deployment-gap-20261020.md`.

## 19 Ekim 2026 — TYMM çerçeve izi ve analiz süreç bileşeni

#241 öğretmen sınav paketine ünite düzeyinde TYMM çerçeve izi ekler (alan becerileri, eğilimler, değerler); çerçeve soru başına ölçülmez ve pakette bu açıkça yazılır, öğrenci paketi değişmez. #242 sınav aktarımına süreç bileşenini (a, b, c) ekler ve analiz raporundaki "Soru analizi", "Eksik öğrenme çıktıları" ve "Öğrenme durumu" tablolarında satırı çıktı + bileşen olarak gösterir. Eski aktarımlar kabul edilir. Ayrıntı: `docs/quality/exam-tymm-trace-20261019.md` ve `docs/design/exam-analysis-process-component-20261019.md`. 1034/1034 tam test, 900/900 sözleşme, tip kontrolü temiz. **Canlı kabulü yapılmadı** — canlı sürüm #234'tür.

## 17 Ekim 2026 — FEL.10.3.1 görev havuzu, onay kapısı ve öğretmen onayı

#235 FEL.10.3.1 görev havuzunu bileşen başına 40 göreve genişletir (4 bileşen × 30 ek görev). #236 onay bekleyen 10. sınıf görev havuzlarını üretim dışı bırakan kapıyı ekler: onaylanmamış havuz hiçbir ordinal ile üretilemez, onaylı mevcut görevler korunur. #237 havuzun felsefi doğruluğunu tarar ve düzeltir. #238, Aytekin YILMAZ'ın 17 Ekim tarihli FEL.10.3.1 havuz onayını `grade10PoolContentApproval` kaydına taşır. Kapasite 2'den 8'e çıkar. Ayrıntı: `docs/quality/grade10-unit3-1-pool-20261016.md`, `docs/quality/grade10-pool-approval-gate-20261016.md`, `docs/quality/grade10-unit3-1-pool-review-20261017.md`, `docs/quality/grade10-unit3-1-pool-approval-20261017.md`. Öğrenci/program verisi ve üretim geçmişi korunur.

## 16 Ekim 2026 — havuz tükenince açık yeniden kullanım

Aytekin, Hukuk ve Felsefe sınavında soru havuzu bitince de üretim yapabilmeyi istedi. Kullanılmamış bant yoksa “Önceki sorularla sınav oluştur” eylemi açılır. Eski tekrarsız geçmiş silinmez; yeniden kullanım ayrı atomik sayaçla kaydedilir. A/B iç farklılığı, puanlar, onay ve kapsam doğrulaması korunur. Öğrenci/program tabloları değişmez. Ayrıntı: `docs/quality/exam-exhausted-reuse-20261016.md`.

## 16 Ekim 2026 — FEL.10.2.1 öğretmen içerik onayı

#231, #232 sonrası main üzerine ayrı dalda incelendi. Karşılıklı etki yönleri, söze dökmeme/dilsel bağımsızlık, belirli ifade/tüm dil ayrımı, renk görevi ve 60 yeni sorunun göreve özgü ölçütleri düzeltildi. Aytekin YILMAZ, #233 düzeltmelerini 16 Ekim 2026 saat 10.10 (Türkiye) tarihinde açıkça onayladı. Birleştirme ve canlı dağıtım aşamasına geçilir; sonuç PR kapanışında ayrıca doğrulanacaktır. Ayrıntı ve öğretmen örnekleri: `docs/quality/grade10-unit2-1-pool-20261016.md`. Öğrenci/program verisi ve üretim geçmişi korunur.

## 16 Ekim 2026 — Sosyoloji, Psikoloji ve Mantık yıllık planları

Yıllık plan ekranında dört ders seçilebilir. Psikoloji (4 ünite, 13 çıktı, 38 süreç bileşeni) ve Mantık (4 ünite, 17 çıktı, 53 süreç bileşeni) 2026 PDF'lerinden yıllık plana özgü kapsam kazanır. Her biri 68+4 saattir; kariyer rehberliği odağı korunur. Sosyoloji okul türü kısıtları doğrulandı. Bugün paneli ortak yıllık plan kaynağından konu okur; ders kartı sınıf/okul türünü yıllık plana taşır. Program ve öğrenci kayıtları değiştirilmez. Psikoloji/Mantık günlük plan ve sınav üretimi henüz etkin değildir. Haftalık dağılım öğretmen kontrolüne açık taslaktır. Kaynak, izin ve doğrulama ayrıntıları: `docs/design/annual-plans-four-subjects-20261016.md`.

Aşağıdaki kayıtlar kendi tarihlerindeki durumu yansıtır.

## 15 Ekim 2026 — ortak metin ve kitapçık yerleşimi

Ana dal `3b09f4e` üzerinden hazırlanan düzeltme, aynı metne bağlı fakat ayrı sıralarda duran soruları ilk görünme sırasını koruyarak birlikte gösterir. Ekran, öğrenci/öğretmen DOCX, anahtar ve analiz tablosu aynı sıra üzerinden numaralanır. Soru kimlikleri, puanlar, A/B kaynak bağı ve üretim geçmişi korunur. Farklı ünite veya puntoya ait metinler birleştirilmez.

Gönderilen 8 soruluk 11. sınıf 6. ünite öğrenci/öğretmen dosyalarında 8/8 soru ve puan eşleşti, toplam 100. Aynı soru setinin yerel yeniden üretiminde öğrenci kitapçığı 3 sayfadan 2 sayfaya indi; font ve cevap alanları azaltılmadı. Öğretmen paketinde 6 sayfa görsel incelendi. 4. sorunun puanlamasında yönergede istenmeyen örnek zorunluluğu kaldırıldı. Sözleşmeler 828/828, derleme sonrası tam paket 940/940; typecheck ve Worker build başarılı, lint sıfır hata ve iki mevcut uyarı. Canlı dağıtım sonucu ayrıca doğrulanacaktır. Ayrıntı: `docs/quality/exam-shared-passage-layout-20261015.md`.


## 15 Ekim 2026 — 5–6. ünite görev bankası öğretmen onayı

Aytekin YILMAZ, “Şu anda sınav oluşturma kapalı. İçerikleri onaylıyorum.” talimatıyla FEL.11.5.1, FEL.11.5.2, FEL.11.6.1 ve FEL.11.6.2 görev bankalarını açıkça onayladı. Yeni onay ayrı tarihli kayıt olarak eklendi; 13 Ekim onayı korunur. Bekleyen içerik listesi boşaltıldı; nihai sınav üretimi ve onaylı ünitelerle karışık kapsam yeniden açılır. Soru, cevap anahtarı, ölçüt ve hesap üretim geçmişi değiştirilmedi. Aşağıdaki onay bekleme kayıtları tarihseldir.


## 15 Ekim 2026 — 5–6. ünite içerik ve onay kapısı düzeltmesi

Ana dal `b812815` (#209) üzerinden ayrı düzeltme dalında hazırlandı. FEL.11.6.2(a) için genel argüman çözümleme bankası yerine hak ve özgürlüklerin hukuksal güvencelerini ölçen 40 özgün soru–anahtar–puanlama üçlüsü eklendi. Her düzeyde sekiz görev korunur. Ayrı kurgusal kütüphane metni hakkın tanınmasını, kurumun sorumluluğunu, erişilebilir başvuruyu, tarafsız incelemeyi ve uygulanabilir giderimi birlikte sunar. Materyal resmî metin veya yürürlükteki hukuk düzenlemesi olarak sunulmaz. 6. ünite havuzundaki pano göndermeleri öğrenci meclisi bağlamıyla düzeltildi.

5–6. ünite görev bankaları için açık öğretmen içerik onayı kaydı yoktur; düzeltme izni içerik onayı diye kaydedilmedi. Dört çıktı inceleme üreticisinde erişilebilir, nihai üretimde kapalıdır. Karışık kapsam seçimi de onay kapısını aşamaz. Önceki 13 Ekim onay kaydı korunur.

825/825 sözleşme ve derleme sonrası 937/937 test başarılı; tür kontrolü ve Worker derlemesi başarılı. Lint: sıfır hata, iki mevcut uyarı. 5 ve 8 soruluk standart/BEP A/B için toplam 32 yerel inceleme DOCX dosyasında soru–anahtar–ölçüt eşleşmesi, öğrenci dosyasına anahtar sızmaması ve 100 puan toplamı doğrulandı. Bunlar canlıdan indirilmiş dosya değildir. PR #210 başarılı CI sonrası ana dala birleşti; sürüm 169 canlıda. Gerçek öğretmen oturumunda 6. ünite ve 4+5 karışık kapsam için içerik onayı uyarısı ve kapalı üretim düğmesi doğrulandı. 5–6. ünite canlı A/B indirme kabulü içerik onayı sonrasında yapılacak. Takip düzeltmesi onay bekleyen çıktıların uyarı listesinde de görünmesini sağlar. Ayrıntılar: `docs/quality/grade11-unit5-unit6-alignment-20261015.md`.

Aşağıdaki kayıtlar tarihseldir; eski “sıradaki iş” ve kabul koşulları kendi tarihlerindeki durumu anlatır.

## 13 Ekim 2026 — hesap geçmişi ve yeni soru çiftleri (canlı kabul tamamlandı)

Önceki canlı kabul yalnız tek üretimdeki A/B farkını kanıtlamıştı. Kullanıcının yeni 8 soruluk DOCX dosyasında önceki 5 soruluk A/B dosyalarıyla aynı üç soru yeniden görüldü. #202 / sürüm 167 bu geçmiş tekrarı için kapanış sayılmaz.

PR #204 ana dala birleştirildi (d82ebe4); CI başarılı, Sites sürüm 168 dağıtıldı. Paket öğretmen hesabına bağlı, çıktı bazında atomik A/B bant geçmişi ve 11.4 için dört özgün anlatıya bağlı 100 yeni metin–soru–anahtar görevi ekler; eski Eşik/kulüp görevleri yeni 11.4 seçim havuzunda kullanılmaz. Sayı/tür/düzey değişimi ve farklı tarayıcı hesabın geçmişini sıfırlamaz. Yeni içerik bittiğinde üretim açıkça durur; sıfırlama düğmesi kaldırılmıştır. Canlıda 8 soruluk A/B öğrenci ve öğretmen DOCX'leri indirildi; 15 sayfa görsel incelendi. Toplam 16 yeni sorunun önceki 5 soruluk A/B ve bildirilen 8 soruluk kitapçıkla tam eşleşmesi yoktur. Kabul kanıtı: `docs/quality/exam-account-history-live-acceptance-20261013.md`.

## Tarihsel düzeltme kayıtları

## 13 Ekim 2026 soru sayısı ve geçmiş kurtarma paketi

Ana dal 1664009 (#201) üzerinden ayrı düzeltme dalı hazırlandı. Otomatik dağıtım bileşen bantlarına göre düzeltilir; ayar ve kapsam değişimi çıktı geçmişini korur. Eski kayıtlar okunur, bozuk/tükenmiş geçmiş açık tekrar uyarısıyla seçili kapsamda sıfırlanabilir. Eski soruda eksik varyant kimliği güvenli biçimde ele alınır. 811/811 sözleşme ve 923/923 tam test, tür kontrolü, build/Worker başarılı; lint 0 hata ve 2 mevcut test uyarısı. PR #202 birleşti (2ba75bf), sürüm 167 canlıda. 5 ve 8 soruluk gerçek A/B üretimi doğrulandı. Canlıdan indirilen dört 5 soruluk DOCX’in 13 sayfası görsel incelendi; soru–anahtar–puan paritesi başarılı. Kabul kaydı: docs/quality/exam-history-live-acceptance-20261013.md.

## 13 Ekim 2026 soru tekrarı düzeltmesi

#200 birleştirildi (29b971e), öğretmen onaylı içerikler canlı sürüm 165’te etkin. İndirilen 4. ünite kitapçığındaki tekrar bildirimi üzerine 50 ek görev ve kalıcı üretim geçmişi düzeltmesi ayrı dalda hazırlandı. 919/919 test, 807/807 sözleşme başarılı; yeni çiftin 8 DOCX dosyası ve 27 sayfası görsel olarak incelendi. Ek içerikler öğretmen incelemesi bekler; #201 ana dala birleşti (1664009); canlı sürüm 166. Ayrıntılar: `docs/quality/grade11-unit4-repeat-fix-20261013.md`.

## 13 Ekim 2026 öğretmen içerik onayı

11. sınıf 3–4. ünitelerin #192/#194 müfredat ve içerik onayı bulguları için düzeltmeler hazırlandı. Uzun yanıt alanı ve BEP boş ilk sayfa sorunu giderildi; 16 A/B öğrenci–öğretmen DOCX ve 55 sayfalık yerel görsel kabul tamamlandı. Bütün testler 916/916, sözleşmeler 804/804; tür kontrolü ve build başarılı.

#199 ana dala birleştirildi (c70d423) ve canlı sürüm 164 yayınlandı. Aytekin YILMAZ, 13 Ekim 2026 tarihinde FEL.11.3.2, FEL.11.4.1 ve FEL.11.4.2 yeni içeriklerine açık öğretmen onayı verdi. Onayı üretim kaydına taşıyan #200 birleşti; #201 de ana dalda. #195/#196 açık dalları korunur. Ayrıntılar: `docs/quality/grade11-unit3-unit4-review-20261013.md`.

## 6 Ekim 2026 tarihsel kapanış kaydı

Tarih: 6 Ekim 2026
Hazırlayan: Codex
Depo: aytigin-netizen/FOPOS

## Güncel uygulama ve canlı yayın

- GitHub uygulama kaynağı: a035c28a7e8145b86c1c2bae755e687467a0a3ba (#183); #182 de içerilir.
- Canlı sürüm: 157; Sites kaynak commit'i: 753cb18c535ccb5c1ae5ee274962ec0ba576e959.
- Kaynak ağaçları birebir aynı: 405a0b26e108031da7a4f963b6dd455c74be8be9.
- Dağıtım: succeeded, 6 Ekim 2026 09:54:31 (Türkiye).
- Canlı: https://fopos-ders-studyosu.aytigin.chatgpt.site

## Tamamlanan kapsam

#182 ile 26 çift/52 görev yuvasının soru–anahtar–puanlama uyumu tamamlandı; diğer 48 görev korundu. #183 ile öğretmen DOCX Sınav Analiz Formu'na genel sonuçlar, soru analizi ve destek planı tabloları eklendi. İki paket canlı kaynağın içindedir.
#181 eski envanter PR'ı birleştirilmeden kapatıldı.

## Test kapanışı

Altı geniş tarama başarısızlığı: 2 derleme bağımlılığı, 4 eskimiş test, bu bulgularda doğrulanmış gerçek uygulama hatası 0. Dört test güncel runtime ve güven sınırlarını kontrol edecek biçimde yenilendi. Derleme sonrası geniş tarama 866/866 başarılı. `npm run test:all` önce derler, sonra tüm test dosyalarını çalıştırır.

## Açık kabul koşulu

Canlı tarayıcıda 8 soruluk/100 puanlık A/B sınavı üretildi. Öğretmen onayında “Oturum gerekli” uyarısı çıktı. Giriş sonrasında tarayıcı güvenlik denetimi erişimi engelledi. Gerçek A/B öğrenci–öğretmen DOCX indirme ve görsel sayfa incelemesi tamamlanmadı. Kapanış bu nedenle koşulludur; önceki XML testleri görsel kabul sayılmaz.
Eski önermeler listesi bulgusu bu kabul girişiminde ayrıca doğrulanmadı.

## Sıradaki içerik

Görsel kabul tamamlandıktan sonra 11. sınıf 1. ünite: FEL.11.1.1 a–b ve FEL.11.1.2 a–b–c. Resmî PDF'de bütün 11. sınıf çıktıları iki bileşenli değildir: 12 çıktı ve 30 bileşen vardır. Yeni içerik üretimi henüz başlamadı. 10. sınıf 1–2. ünitelerini gerekçesiz yeniden cilalama.

Ayrıntılı kanıt ve altı test tablosu: docs/quality/exam-closure-20261006.md.
Tek resmî kaynak: dört dersin 2026 öğretim programları; yetki ve kaynak kimlikleri AGENTS.md / sources/curriculum-2026/manifest.json.

## 10 Aralık 2026 akşamı — FEL.10.7.1 havuz onayı, sadakat sözleşmesi, envanter tabanı düzeltmesi

**Onay kaydı.** Aytekin YILMAZ 10 Aralık 2026'da FEL.10.7.1 görev havuzunu onayladı; kayıt
`grade10PoolContentApproval` içine yazıldı → bu çıktının üretimdeki A/B kapasitesi 2'den 8'e çıktı.
Vaka onayı ile havuz onayı ayrı kayıtlardır; ikisi de açıktır.

**Kalıcı sözleşmeler (yeni).**
- `tests/pool-fidelity-contract.test.mjs` (5 test): K1 yakın-tekrar, K2 alıntı sadakati,
  K3 metin atfı. 600 görevde 11 geçersiz alıntı + 23 hatalı atıf bulundu (34 görev); düzeltildi.
  Üç kural da mutasyonla kırıldı (boş güvence değil).
- `tests/early-exam-template-baseline.test.mjs` (4 test): envanter betiğinin tabanı artık **saf**
  jenerik banka; davranış değişmedi (önce/sonra çıktı birebir aynı), ölçüm genericStem 100 → 0.

**Yanlış ölçüm düzeltildi.** "FEL.10.1.1 / 10.2.1 / 10.2.2'te 100 jenerik yuva kalıyor" kaydı bir
envanter betiği hatasıydı; üretimdeki 160 yuvanın **0'ı** jenerik. Bekleyen iş listesinden düştü.

**Açık kalan işler (bu turun sonunda):** 10.8.1/10.9.1 vaka onayı (öğretmen kararı — başlıktaki onay
notu resmî kayıt değil, kapı kapalı); Psikoloji/Mantık çalışma zamanı paket şekli kararı
(belge: `docs/quality/psychology-logic-runtime-package-decision-20261210.md`); 10.8/10.9 havuz
taslakları.

## 10 Aralık 2026 19:13 — deploy koşusu yanlış kırmızı: yayılma yarışı ölçüldü, kapı düzeltildi

**Ölçülen olay.** Deploy koşusu #60 (run `48625459657`, job `149434838303`) dağıtımı başarıyla yaptı:
varlıklar 19:13:38'de yüklendi, sürüm `59ea5466-8ee3-4f00-a732-5bf1cff1848a` 19:13:41'de üretildi ve
"canlı sürüm doğrulandı" adımı 19:13:42'de **1. denemede** geçti. Buna rağmen 19:13:47'deki işaret
kontrolü **9 işaret eksik** buldu (51 JS parçası, 6 erişilemeyen aday) → koşu kırmızı.

**Kök neden (ölçüm, tahmin değil).** CI'ın ulaşamadığı 6 adres, yeni derlemenin değil **önceki**
derlemenin parça adresleriydi (`assets/ExamBuilder-DsqG1NZL.js`; aynı adres 19:23'te ölçüldü → 404).
Yani yeni derleme canlıydı, ama kenar önbelleği **eski `index.html`**'i sunuyordu; doğrulama betiği
6 parçayı indiremedi ve yeni içerik hiç görünmedi. Aynı commit 19:23:09 UTC'de yerelde **21/21** geçti
(58 parça, 0 erişilemeyen, çıkış 0); `foposophos.com` ve `www.foposophos.com` → 200.

**Düzeltme (kalıcı).** "Verify live deployment" adımı artık sürüm doğrulama adımıyla **aynı sınırlı
deneme döngüsüne** sahip: 12 deneme × 10 sn; işaretler bulununca yeşil, denemeler tükenince
`::error::` + `exit 1`. Kapı zayıflatılmadı, ölçüm penceresi düzeltildi.
Koruyan sözleşme: `tests/deploy-live-marker-retry.test.mjs` (4 test) — mutasyonla kanıtlandı
(döngü kaldırıldı → 1 test; `exit 1` kaldırıldı → 2 test; betik çağrısı kaldırıldı → 2 test kırıldı).
Sürüm temeli: contractBaseline 1050 → **1054**, acceptedMainCommit → `5fec2be`.
Belge: `docs/quality/deploy-live-marker-propagation-20261210.md`.

**FEL.10.7.1 havuz onayının canlı ölçümü** kayda geçti:
`docs/quality/grade10-pool-approval-10-7-20261210.md` (21/21 işaret VAR; onay işareti
"Aytekin YILMAZ" + 2026-12-10 canlıda).

## 10 Aralık 2026 19:35 — deploy kapısının ikinci yarışı kapatıldı: CI #844 ve Deploy #61 yeşil

**Ölçüm.** PR #315 → main `c87d866` → CI #844 **yeşil**, Deploy #61 **yeşil** (run
`48629837787`). İşaret kontrolü 1. denemede geçti (19:35:45; 58 JS parçası, 0 erişilemeyen,
21/21 VAR). Canlı Workers sürümü `72895964-7b66-4286-8831-9aada793a591`; yerel karşılık ölçümü
19:36:33 UTC → 21/21 VAR, çıkış 0; foposophos.com / www → 200/200.

**Sürüm temeli tazelendi:** acceptedMainCommit → `c87d866`, acceptedLiveVersion → `72895964`,
contractBaseline 1054.

**Açık kalan işler (bu turun sonunda):** 10.8.1/10.9.1 vaka onayı (öğretmen kararı; 10.9 için üç
nokta da karara bağlı); Psikoloji/Mantık çalışma zamanı paket şekli kararı (A/B/C); 10.8/10.9 havuz
taslakları (onaydan sonra)

## 12 Aralık 2026 — PR #318 merge edildi: 10.8.1/10.9.1 vaka onayları ve Psikoloji/Mantık paketi 1. adım canlıda (gönderen: MCode)

**Merge ve dağıtım.** PR #318 (taslaktan hazıra çevrildi, squash merge) → main `6d921c6`.
CI (main push) ve Deploy koşuları **yeşil**. Canlı Workers sürümü
`e2a73a4a-5580-4b3c-bedd-c93d1eb5f96e`; sürüm doğrulama **1. denemede** eşleşti (yayılma
yarışı çıkmadı).

**Canlı ölçüm (12 Aralık 2026).** 21/21 standart işaret VAR + **4 yeni #318 işareti** VAR
(onay öncesi alıntı-kapsam düzeltmelerinin canlı pakette gerçekten bulunduğunun kanıtı) —
58 JS parçası, 1 stil dosyası, 0 erişilemeyen aday. foposophos.com / www / workers.dev →
200/200/200. `PSK.10.1.1` ve `MAN.10.1.1` canlı pakette **YOK**: paketler tree-shaken, aktivasyon
kapısı kapalı kaldı, ürün yüzeyü açılmadı.

**Kapı durumu.** FEL.10.8.1 ve FEL.10.9.1 **vaka onaylı** (2026-12-11); A/B kapasitesi ikisinde
de 2'de (40 ordinal) kalır. Psikoloji/Mantık `runtimePackageAvailable` false; loader ve alan
adaptörü değişmedi.

**Sürüm temeli tazelendi.** acceptedMainCommit → `6d921c6`, acceptedLiveVersion → `e2a73a4a`,
contractBaseline 1058 (değişmedi).

**Canlı işaret kuralı genişletildi.** `scripts/live-deployment-markers.mjs` içine dört yeni #318
işareti eklendi: onay öncesi düzeltilen her metin biçimi artık her dağıtımda doğrulanır.
Vaka onay tarihleri istemci paketine girmediği için `APPROVAL_MARKERS`a eklenmedi — bu ölçüldü,
varsayılmadı.

**Sıradaki iş.** FEL.10.8.1 havuz taslağı (4 bileşen × 30 = 120 özgün görev, kapı kapalı) →
öğretmen havuz onayı → merge + deploy + canlı ölçüm (kapasite 2 → 8). Sonra FEL.10.9.1 havuz
taslağı. Açık maddeler: Psikoloji/Mantık aktivasyon kararı (2-5. adımlar), FEL.10.3.1
havuzundaki 74 benzer tırnak deseni (onaylı içerik, ayrı inceleme).

## 12 Aralık 2026 — FEL.10.8.1 havuz taslağı yazıldı (kapı kapalı) (gönderen: MCode)

**Havuz taslağı.** FEL.10.8.1 (din felsefesi) görev havuzu yazıldı: 4 bileşen × 30 = **120 özgün
görev** (düzey başına 6), TYMM izli, vakaya bağlı (okul gezisi, üç öğrenci, düzenli hareket,
Deniz'in çıkarımı, Ekin'in karar vermemesi, Fidan'ın imanı güven sayması). Koruyan sözleşme
`tests/philosophy-grade10-unit8-pool.test.mjs` (11 test) ve sadakat sözleşmesinin genişletilmesi
(`tests/pool-fidelity-contract.test.mjs` → K1/K2/K3 artık 10.8.1'i de kapsar).

**Kapı kapalı.** `grade10PoolContentApproval` içine kayıt YAZILMADI → FEL.10.8.1 in A/B kapasitesi
2'de (40 ordinal) kalır, hiçbir havuz kökü üretimde görünmez. Sözleşme testinin kendisi kapının
kapalı olduğunu doğrular; onay kaydı eklendiğinde kapasitenin 8'e çıktığı da sınanır.

**Yazım sırasında ölçülen ve düzeltilen hata:** 12 gökte vaka metninde birebir bulunmayan tırnaklı
ifade vardı (PR #301 alıntı sadakati kuralı). Hepsi tırnaksız ya da birebir biçime getirildi;
sözleşme testi bu hataları yakaladı ve düzeltmeden sonra geçti.

**Ölçüm.** typecheck 0 · sözleşme **1069/1069** (contractBaseline 1058 → 1069 tazelendi) · lint 0 hata
(9 uyarı) · build başarılı.

**Sıradaki iş.** Öğretmen havuz onayı → kayıt + sözleşme güncellemesi → merge + deploy + canlı
ölçüm (kapasite 2 → 8). Sonra FEL.10.9.1 havuz taslağı. Açık maddeler: Psikoloji/Mantık aktivasyon
kararı (2-5. adımlar); FEL.10.3.1 havuzundaki 74 benzer tırnak deseni (onaylı içerik, ayrı
inceleme).

## 12 Aralık 2026 — FEL.10.8.1 havuz onayı: kapasite 2 → 8 (gönderen: MCode)

**Onay kaydı.** Aytekin YILMAZ 12 Aralık 2026'da FEL.10.8.1 görev havuzunu onayladı; kayıt
`grade10PoolContentApproval` içine yazıldı → bu çıktının üretimdeki A/B kapasitesi **2 → 8**
(160 ordinal). Vaka onayı (2026-12-11) ile havuz onayı ayrı kayıtlardır; ikisi de açıktır.

**Kapı açılınca yakalanan iki gerçek hata (ölçüldü, düzeltildi):**
1. **Bileşenler arası tekrar:** 5 görev kökü + 1 anahtar iki bileşende birebir aynıydı → kapasite
   testi 160 beklerken 155 farklı metin ölçtü. K1 (şablon/override karşılaştırması) havuz içi
   tekrarı görmüyordu. Kökler yeniden yazıldı (120/120 benzersiz) ve sadakat sözleşmesine
   **K4 — havuz kökleri ve anahtarları tüm havuzda benzersizdir** kuralı eklendi (altı havuzda geçerli).
2. **G permütasyon beklentisi:** `tests/sociology-exam-parity.test.mjs` → `poolCapacity` haritasına
   `FEL.10.8.1: 160` yazıldı; aksi hâlde 40 ordinalde kapasite hatası beklenirdi.

**Canlı işaret.** `APPROVAL_MARKERS`a Aytekin YILMAZ + 2026-12-12 çifti eklendi (yerel derlemede
doğrulandı: ad ve tarih aynı istemci parçasında).

**Ölçüm.** typecheck 0 · sözleşme **1071/1071** (contractBaseline 1069 → 1071) · lint 0 hata (9 uyarı)
· build başarılı.

**Sıradaki iş.** FEL.10.9.1 havuz taslağı (4 bileşen × 30 = 120 özgün görev, kapı kapalı yazılır) →
öğretmen havuz onayı → merge + deploy + canlı ölçüm. Açık maddeler: Psikoloji/Mantık aktivasyon
kararı (2-5. adımlar); FEL.10.3.1 havuzundaki 74 benzer tırnak deseni (onaylı içerik, ayrı inceleme).

## 13 Aralık 2026 — 2026.2 Felsefe aday kataloğu dalda kaydedildi (gönderen: Copilot)

`feat/tymm-2026-2-philosophy-runtime` dalına `app/data/felsefe_curriculum_2026_2.json`
eklendi. Dosya katalog sürümü 1.0.1, dataset sürümü 2026.2 ve
`candidate-not-activated` durumundadır; etkin 2026.1 kaynak değiştirilmedi. JSON
ayrıştırma ve sayım doğrulaması geçti: 15 ünite, 22 çıktı, 333 ünite bileşeni,
294 çıktı-bileşen bağlantısı, 120 ünite-bileşen bağlantısı, 15 öğrenme deneyimi,
15 farklılaştırma ve 22 uygulama bloğu.

## 12 Aralık 2026 — FEL.10.8.1 havuz onayı canlıda (gönderen: MCode)

**Canlı ölçüm.** PR #321 → main `22e2e22`; CI ve Deploy **yeşil**. Canlı Workers sürümü
`fbf96666-1ad8-4d13-959e-b49e4d5954c8` (sürüm doğrulama 1. denemede eşleşti). Canlı doğrulama:
**21 standart işaret + 4 × #318 işareti + 4 onay işareti** hepsi VAR; 58 JS parçası, 0 erişilemeyen
aday; foposophos.com / www / workers.dev → 200/200/200.

**İki doğrudan kanıt.** (1) Yeni onay işareti: canlı ExamBuilder parçasında "Aytekin YILMAZ" +
"2026-12-12" çifti bulundu — yani onay kaydı canlıda. (2) **120/120 havuz kökü** canlı paket içinde
bulundu: onaylı görevler gerçekten üretime girdi.

**Sürüm temeli tazelendi.** acceptedMainCommit → `22e2e22`, acceptedLiveVersion → `fbf96666`,
contractBaseline 1071.

**Sıradaki iş.** FEL.10.9.1 havuz taslağı (4 bileşen × 30 = 120 özgün görev, kapı kapalı yazılır) →
öğretmen havuz onayı → merge + deploy + canlı ölçüm. Açık maddeler: Psikoloji/Mantık aktivasyon
kararı (2-5. adımlar); FEL.10.3.1 havuzundaki 74 benzer tırnak deseni (onaylı içerik, ayrı inceleme).
## 13 Aralık 2026 — 2026.2 aday paket ve runtime adaptörü (gönderen: ChatGPT)

PR #346 dalında 2026.2 kataloğu ayrı `CANDIDATE` pakete dönüştürüldü. Paket 15 ünite, 22 çıktı,
öğrenme yaşantıları, farklılaştırma ve 22 çıktı uygulama metnini korur. Loader ve registry kaydı
eklendi; `philosophy@2026.2=disabled` kapısı kapalıdır. Varsayılan bağlam 2026.1 kalır.
2026.2 runtime adaptörü ve faz kataloğu yolu kapı arkasında tanımlandı. Kaynak SHA uyuşmazlığı
nedeniyle resmî kaynak kayıt defterine eklenmedi ve VERIFIED yapılmadı. Yeni sözleşme testleri
paket bütünlüğünü, 22 çıktının 80 dakikalık faz kapsamasını ve kapalı kapıyı denetler.
CI run #935 başarılı: 1.105 sözleşme testi + derleme sonrası 1.272 test geçti; typecheck, lint ve build başarılı (lintte mevcut uyarılar sürüyor). PR açık; merge veya dağıtım yapılmadı.

## 30 Aralık 2026 — Felsefe sınav kâğıdı soru tekrarı: kök neden bulundu, üç dar havuz genişletildi (gönderen: MCode)

**Belirti.** Felsefe sınav kâğıdı basıldığında sorular tekrarlanıyordu. Ekli 10-A kitapçığı
(8 soru: FEL.10.2.1×2, FEL.10.2.2×3, FEL.10.3.1×3) üretimde birebir yeniden üretildi.

**Ölçüm (`scripts/measure-question-repetition.mjs`).** Sınav havuzu, seçimdeki çıktıların EN DÜŞÜK
varyant kapasitesidir (`philosophyVariantPoolFor`). FEL.10.1.1, FEL.10.2.2 ve FEL.11.3.2 düzey
başına yalnız 2 görev taşıyordu → havuz 2 → belirtkede TEK A/B çifti. Havuz tükenince
“Önceki sorularla sınav oluştur” yolu tek bantlı havuzda daima 0. banda dönüyordu: ölçülen
ikinci kazımada 10-A için 16/16, 10. sınıf için 22/22, 11. sınıf için 26/26 soru BİREBİR aynıydı.
Canlı doğrulama: `/assets/ExamBuilder-D8ZN4fvT.js` içinde 10.2.2 odak metinleri ve havuz-tükendi
yolu VAR → canlı site de dar bankayla çalışıyor.

**Düzeltme.**
1. **İçerik:** üç dar çıktı için bileşen başına 30 özgün görevlik havuz (düzey başına 6):
   `philosophy-grade10-unit1-pool-2026.ts` (10.1.1, 5 bileşen, 150 görev),
   `philosophy-grade10-unit22-pool-2026.ts` (10.2.2, 3 bileşen, 90 görev),
   `philosophy-grade11-unit32-pool-2026.ts` (11.3.2, 3 bileşen, 90 görev).
   Düzey başına kapasite 2 → 8; havuz 2 → 8; **farklı A/B kâğıdı 1 → 4**.
   Ölçüm: dar çıktı sayısı 3 → 0; 10-A kapsamı 4 kâğıt; dört kâğıtta 64 sorunun 64'ü farklı.
2. **Davranış:** `planExamReservation` artık `identical` alanını döndürüyor (havuzda tek bant varsa
   yeniden kullanım birebir aynı kâğıdı verir). Arayüz bunu saklamıyor: hangi çıktının havuzu
   daraltıtığını adıyla söylüyor ve çözüm yolunu (dar çıktıyı kapsamdan çıkar) gösteriyor.
3. **Sözleşme:** `tests/philosophy-question-repetition.test.mjs` (S1 kapasite, S2 en-dar-çıktı kuralı,
   S3 birebir-ayni bildirimi, S4 dört kâğıtta 64 farklı soru) → CI `test:contracts` satırına eklendi.
   Ölçüm aracı `scripts/measure-question-repetition.mjs` kalıcı betik olarak eklendi.

**Not.** A/B kitapçıkları arasındaki %66–%74 örtüşme (aynı odaktan iki paralel görev) projenin
bilinçli tasarımıdır; ölçüm aracı bunu ayrı satırda raporlar. Erken ünite havuz genişletmeleri
onay kapısına tabi değildir (10.2.1 ve 11.3.1 havuzlarıyla aynı durum).

## 30 Aralık 2026 — PR #359 canlı işaretleri: dağıtım kapısı açıldı (gönderen: MCode)

**CI.** PR #359 dalında `validate` iş akışı yeşil: sözleşme 1.132/1.132, typecheck 0 hata, lint 0,
build çıkış 0. Dal `fix/philosophy-question-repetition-20261230`, commit `2d0fe69`.

**Canlı işaretleri (#359).** `scripts/live-deployment-markers.mjs` içine beş işaret eklendi:
1) arayüz uyarısı `Kapsamı sınırlayan çıktı` (havuzu daraltan çıktının adı),
2) birebir-ayni bildirimi `belirtkede tek bir A/B çifti bulunduğu için önceki kâğıtla BİREBİR aynı
   sorularla oluşturuldu`, 3–5) üç yeni havuzun görev kökleri (10.1.1, 10.2.2, 11.3.2).
Yerel derlemede beşinin de `ExamBuilder` parçasında bulunduğu doğrulandı. Canlıda şu an YOK:
canlı paket 59 parçada taranmış, yeni görev metinleri ve uyarı metni bulunamamış → canlı site
hâlâ dar bankayla çalışıyor (beklenen durum: PR birleşmedi).

**Sıradaki adım.** PR #359 merge → main → `Deploy Cloudflare Workers` → canlı doğrulama:
işaretlerin canlıda bulunması ve foposophos.com 200. Dağıtım zinciri push → main üzerinden
otomatik çalışır; PR dalı push'u dağıtım tetiklemez.
## 30 Aralık 2026 — PR #359 canlıya alındı: dağıtım ve bağımsız doğrulama (gönderen: MCode)

**Merge.** PR #359 squash merge: main `ca08b1c` (dal `fix/philosophy-question-repetition-20261230`).
CI (PR dalında `validate`): yeşil — sözleşme 1.132/1.132, typecheck 0 hata, lint 0 hata (9 mevcut
uyarı), build çıkış 0.

**Dağıtım.** `Deploy Cloudflare Workers` run 52728439668 → yeşil. Worker sürüm kimliği
`f75cf0b0-3be7-4ee9-b5a7-51491319d5bf`. Canlı sürüm doğrulaması 1. denemede geçti; canlı işaret
doğrulaması 1. denemede geçti (56 parça, 2 erişilemeyen aday, tüm işaretler var).

**Bağımsız canlı doğrulama (yerel `scripts/verify-live-deployment.mjs` çalıştırması).**
59 JS parçası indirildi, 0 erişilemeyen aday, 40/40 işaret VAR. #359 işaretlerinin beşi de canlıda:
`Kapsamı sınırlayan çıktı`, birebir-ayni bildirimi ve üç yeni havuzun görev kökü
(10.1.1 / 10.2.2 / 11.3.2). Canlı `assets/ExamBuilder-BN7FBTRP.js` parçası, yerelde doğrulanan
derlemenin parçasıyla AYNI hash'te → canlı paket birebir doğrulanan yapıdır.
HTTP: apex 200 · www 200 · workers.dev 200.

**Canlıda ölçülen davranış (aynı kod).** Dar çıktı sayısı 0; 22 felsefe çıktısının tamamı
havuz 8 → 4 farklı A/B kâğıdı; 10-A kapsamında dört kâğıtta 64 sorunun 64'ü farklı.
Uçtan uca dışa aktarım: iki kitapçıkta 8+8 soru, ortak soru sayısı 0 (yalnız başlık satırı ortak;
okuma metinleri kazanım başına aynıdır, sorular farklıdır).
