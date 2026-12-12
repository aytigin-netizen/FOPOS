# FOPOS durum değerlendirmesi — 10 Aralık 2026

Bu belge 10 Aralık 2026 akşamı yapılan ölçümün kaydıdır. Her satır bir ölçüme dayanır; ölçülmeyen hiçbir şey "doğrulandı" diye yazılmamıştır. Dayanak: canlı ölçüm, GitHub iş akışı kayıtları ve yerel sözleşme koşusu — doküman okuması değil.

## 1. Canlı ve depo sağlığı (ölçüldü)

| Ölçüm | Sonuç | Nasıl ölçüldü |
| --- | --- | --- |
| foposophos.com / www / workers.dev | 200 / 200 / 200 | curl |
| Canlı Workers sürümü | 72895964-7b66-4286-8831-9aada793a591 (kabul noktası, commit c87d866) — güncel: 9f22ab68-bfd1-4789-9437-a0abc8ae6668 (commit 59a7f8f) | Deploy iş akışı özeti |
| Canlı içerik işaretleri | **21/21 VAR** (18 içerik + 3 onay: 2026-10-17, 2026-12-09, 2026-12-10) | node scripts/verify-live-deployment.mjs https://foposophos.com → çıkış 0 |
| CI (main @ 59a7f8f) | yeşil | GitHub Actions (run #846) |
| Deploy (main @ 59a7f8f) | yeşil | GitHub Actions (run #62; sürüm ve işaret doğrulaması 1. denemede) |
| Yerel typecheck | 0 hata | npm run typecheck |
| Yerel sözleşme testleri | **1054/1054** | npm run test:contracts |
| Yerel Workers build | çıkış 0 | npm run build:workers |
| Açık PR / açık issue | 0 / 0 | GitHub API |
| Uzak dal | main + feature/v47-secure-teacher-workspace (roadmap) | git ls-remote |

**Sonuç: canlı = main.** Kırmızı dağıtım, açık PR veya geciken yayın yok. Kayıttaki sürüm kimliği **kabul noktasıdır**; her merge yeni bir Workers sürümü üretir, güncel kimlik deploy iş akışı özetinden okunur.

## 2. İçerik hattının nerede durduğu (ölçüldü)

Onay kayıtları (grade10CaseContentApproval, grade10PoolContentApproval) ve sözleşme testlerinin ölçtüğü kapasite:

| Çıktı | Vaka onayı | Havuz onayı | Üretimde A/B kapasitesi |
| --- | --- | --- | --- |
| FEL.10.3.1 | — | 17 Ekim 2026 | 8 |
| FEL.10.4.1 | 8 Aralık 2026 | 9 Aralık 2026 | 8 |
| FEL.10.5.1 | 9 Aralık 2026 | 10 Aralık 2026 | 8 |
| FEL.10.6.1 | 8 Aralık 2026 | 9 Aralık 2026 | 8 |
| **FEL.10.7.1** | 10 Aralık 2026 | **10 Aralık 2026 (bu tur)** | **8** |
| FEL.10.8.1 | **kayıt yok (başlık notu onay bildiriyor — bkz. 3. bölüm 4. madde)** | yok | 2 |
| FEL.10.9.1 | **kayıt yok (başlık notu onay bildiriyor — bkz. 3. bölüm 4. madde)** | yok | 2 |
| FEL.10.1.1 / 10.2.1 / 10.2.2 | — | — | vaka tabanlı üretim yok (null) · **jenerik yuva 0** (düzeltilmiş ölçüm) |

Kapasite ölçümü kaynağı: philosophyCaseCapacity() — düzey başına üretilebilen görev sayısı, yani üretimdeki A/B kapasitesi. Onaylı havuzlu çıktılarda 8, kapı kapalı çıktılarda 2. FEL.10.1.1 / 10.2.1 / 10.2.2 vaka tabanlı üretime bağlı değildir (null); onların yeri 100 jenerik yuvadır. Yuva envanteri (npm run measure:task-templates): 1270 yuva, 870 havuz yuvası, **100 jenerik yuva** — jenerik kalan çıktılar yalnız FEL.10.1.1, FEL.10.2.1, FEL.10.2.2.

## 3. Bulunan kusurlar ve verilen kararlar

### 1 — Dağıtım kapısı yanlış kırmızıya düşebiliyordu (düzeltildi)

10 Aralık 05:03 te 08f9cad (FEL.10.5.1 havuz taslağı) dağıtımı şu hatayla kırmızıydı: "Canlı sürüm dağıtılan sürümle eşleşmiyor. beklenen=7c740071… canlı=45ff7ff5…". Oysa wrangler deploy başarılıydı.

**Kök neden:** "Confirm deployed version is live" adımı canlı sürümü **tek sefer** okuyordu. Cloudflare dağıtımı yeni sürümü listesine birkaç saniye gecikmeli yayıyor, okuma eski sürümü görüyor ve adım yanlışlıkla başarısız oluyordu. Sonraki push aynı kapıdan geçtiği için kırmızı koşu kendiliğinden düzelmiş görünüyordu; gerçek kusur tekrar edebilir bir yarıştı ve tekrarlanırsa canlı main in gerisinde kalabilirdi.

**Düzeltme:** adım artık sınırlı sayıda deniyor (12 deneme, 10 sn arayla). Eşleşme gerçekleşirse yeşile döner; denemeler tükenirse hata verir — gerçek dağıtım hatası yine kırmızıya düşer, hata yutulmaz. Koruyan sözleşme: tests/deploy-live-version-retry.test.mjs (3 test). **Mutasyonla kanıtlandı:** döngü kaldırıldığında 3 testten 2 si kırılıyor (ölü assertion değil).

**Aynı sınıftan ikinci yarış:** 10 Aralık 2026 19:13 te işaret adımı aynı biçimde kırmızıya düştü — bkz. 11. madde.

### 2 — Sürüm temeli bayattı, CI yanlış bilgi yayımlıyordu (düzeltildi)

config/release-baseline-2026.2.json: acceptedMainCommit 29 Kasım daki 067836c… commit ini, acceptedLiveVersion 8 Aralık taki d974777f… sürümünü, contractBaseline 963 ü gösteriyordu; oysa main 13 merge ileride, canlı sürüm a6ad3f8a…, gerçek sözleşme sayısı 1026. CI kanıt özeti bu bayat sayıları her koşuda yayımlıyordu. Tazelendi: 4dcd251… / a6ad3f8a… / 1026; tests/release-baseline-2026.2.test.mjs sabit değerleri de aynı ölçüme bağlandı.

### 3 — FEL.10.7.1 in vaka onay kaydı eksikti (bu turda kapandı: 10 Aralık 2026 onayı alındı)

grade10CaseContentApproval içinde FEL.10.7.1 **yok**. Dosyanın başındaki "ÖĞRETMEN ONAYI" notu (#161 dönemi) resmî kaydın yerine geçmez: sözleşme testi onaylı vaka listesini tam eşleşmeyle denetliyor ve 10.7 listede yok. İnceleme paketi hazır: docs/quality/grade10-case-review-10-7-20261210.md (müfredat bağı, örtük öncül, alıntı sadakati ölçülmüş). **Karar öğretmene aittir.**

### 4 — FEL.10.8.1 ve FEL.10.9.1: inceleme paketi yazıldı, ama başlıktaki onay notu resmî kayıt değil

İki vakanın inceleme paketleri hazır: `docs/quality/grade10-case-review-10-8-20261210.md` ve
`docs/quality/grade10-case-review-10-9-20261210.md` (müfredat bağı, alıntı sadakati ölçümü,
örtük öncül, karar gereken noktalar). **Paketlerde onay kaydı yazılmadı.**

Ölçülen çelişki: iki vaka dosyasının başlığında "ÖĞRETMEN ONAYI: vaka metni Aytekin tarafından
onaylandı" notu var, ancak `grade10CaseContentApproval` içinde 10.8.1/10.9.1 **kaydı yok**
(kayıtlar yalnız 10.4.1 / 10.5.1 / 10.6.1 / 10.7.1). Not resmî kaydın yerine geçmez; kapı kapalı
kalır, kapasite 2'de durur. Not silinmedi; doğrulanması gereken nokta pakete yazıldı.
**Karar öğretmene aittir.**

### 5 — "100 jenerik yuva" kaydı bir ÖLÇÜM HATASIYDI; düzeltildi (bekleyen iş değilmiş)

Daha önce kaydedilen "FEL.10.1.1 / 10.2.1 / 10.2.2 çıktılarında 100 jenerik yuva kalıyor"
bulgusu **yanlıştı**. Envanter betiği karşılaştırma tabanını
`earlyUnitTasks({ ...focus, tasks: undefined })` ile kuruyordu; bu çağrı odak başına özel görevleri
ve incelenmiş çiftleri de uyguladığı için taban, gerçekte üretilen görevlerin aynısıydı.
Ölçüm her yuvayı "jenerik" sayıyor ve üç çıktıyı bekleyen iş olarak listeliyordu.

**Düzeltme:** saf jenerik banka `genericEarlyUnitTasks()` olarak ayrıldı; envanter betiği tabanı
artık bu saf banka. Davranış değişmedi (önce/sonra görev çıktısı birebir aynı, JSON karşılaştırması
ölçüldü). Yeni ölçüm: **genericStem 100 → 0**, customStem 1270, `outcomesWithPendingSlots` → **[ ]**,
withFocusPhrase 0.

Koruyan sözleşme: `tests/early-exam-template-baseline.test.mjs` (4 test) — saf taban 10 görev/düzey
başına 2; üretimde hiçbir yuva saf şablonun kopyası değil; eski hatalı taban kalıbı betikte
kullanılmıyor.

### 6 — FEL.10.3.1 havuzunda 74 benzer tırnak deseni (KAPANDI — 12 Aralık 2026)

17 Ekim de onaylanan havuz, alıntı sadakati sözleşmesinden önce yazıldı; ayrı öğretmen
incelemesine bırakılmıştı. **12 Aralık 2026'da kapatıldı:** birebir ölçüm 117 metin-dışı tırnak
(88 görev) buldu; 67 örnek / 63 görevlik uzun uydurma alıntı dolaylı anlatıma çevrildi, ≤ 4
sözcüklü kısa bahıs tırnakları korundu (> 4 sözcük uydurma alıntı 0). K5 sözleşmesi eklendi
(havuz başına en fazla 2; mutasyonla kanıtlandı). Onay yenilendi: Aytekin YILMAZ, 2026-12-12.
Kayıt: docs/quality/grade10-unit3-1-pool-quote-fix-20261212.md. Aynı hatanın 10.8/10.9
havuzlarında tekrarlanmaması için yazım kuralı: metinden alıntı yapılan yer → vaka metninden
birebir; analist cümlesi olan yer → tırnaksız.

### 7 — Psikoloji ve Mantık için çalışma zamanı paketi yok

PDF ler kayıtlı, paket yok. AGENTS.md kapısı: modüller doğrulanmadan etkinleştirilmez.

### 8 — foposophos.com MX kaydı yok (bulgu; artık öneri olarak sunulmuyor)

Posta teslim edilemez (DoH ile ölçülmüş). Alan adı ve Workers dağıtımı sağlam; yalnız e-posta eksik.

**Karar (12 Aralık 2026, öğretmen):** MX kaydı bir daha öneri olarak sunulmayacak ve açık
maddeler listesinde tutulmayacak. Alan adına bağlı posta kullanılacaksa gerektiği gün panelden
eklenir; site, oturum açma ve dağıtım zinciri bu kaydın yokluğundan etkilenmez.

### 9 — Onaylı havuzlarda 34 görev öğrencinin kitapçığında olmayan malzemeye atıf yapıyordu (düzeltildi)

Öğrenci kitapçığında **yalnızca vaka metni ve görev kökü** bulunur; vakanın düşünce deneyi,
gündelik örnek istemi, karşılaştırması, tanım eleştirisi, "Not:" satırı ve değerlendirme
ölçütleri öğretmen tarafındadır. Ölçüm (5 havuz × 120 görev = 600 görev) 11 **metinde bulunmayan
alıntı** ve 23 **metinde olmayan malzemeye "metinde" atfı** buldu (toplam 34 görev).
Dağılım: 10.3.1 → 2, 10.4.1 → 11, 10.5.1 → 3, 10.6.1 → 21, 10.7.1 → 0.

Düzeltildi ve kalıcı sözleşmeye bağlandı: `tests/pool-fidelity-contract.test.mjs` — K1 yakın-tekrar
(4-gram Jaccard < 0.45), K2 alıntı sadakati, K3 metin atfı. Ayrıntı:
`docs/quality/pool-fidelity-contract-20261210.md`.

### 10 — Dal hijyeni (tamamlandı)

23 dal → 3 → **2** (main + feature/v47-secure-teacher-workspace). v47 roadmap olarak korunuyor (docs/quality/branch-decision-v47-20261208.md).

### 11 — Dağıtım kapısının ikinci yarışı: canlı işaret adımı (düzeltildi)

PR #314 merge edildi, deploy çalıştı, koşu **yanlış kırmızıya** düştü (run #60, job #149434838303).
Dağıtım kusuru değildi: "Confirm deployed version is live" adımı 19:13:42 de **1. denemede** geçmişti
(sürüm `59ea5466-8ee3-4f00-a732-5bf1cff1848a`); 19:13:47 deki işaret kontrolü ise 51 JS parçası
indirdi, **6 adaya ulaşamadı** ve 9 işareti eksik buldu.

**Kök neden (ölçüm):** ulaşılamayan 6 adres, yeni derlemenin değil **önceki** derlemenin parça
adresleriydi (`assets/ExamBuilder-DsqG1NZL.js`; aynı adres 19:23 UTC de ölçüldü → **404**). Yani yeni
derleme canlıydı, ama kenar önbelleği **eski index.html dosyasını** sunuyordu; doğrulama betiği 6 parçayı
indiremedi ve yeni içerik hiç görünmedi. Aynı commit 19:23:09 UTC de yerelde **21/21** geçti
(58 parça, 0 erişilemeyen, çıkış 0), foposophos.com ve www.foposophos.com → 200/200.

**Düzeltme:** "Verify live deployment" adımı artık sürüm adımıyla **aynı sınırlı deneme döngüsünü**
kullanıyor (12 deneme × 10 sn; işaretler bulununca yeşil, tükenince `::error::` + `exit 1`). Kapı
zayıflatılmadı, ölçüm penceresi düzeltildi. Koruyan sözleşme:
`tests/deploy-live-marker-retry.test.mjs` (4 test) — mutasyonla kanıtlandı (döngü kaldırıldı → 1 test;
`exit 1` kaldırıldı → 2 test; betik çağrısı kaldırıldı → 2 test kırıldı).
Belge: `docs/quality/deploy-live-marker-propagation-20261210.md`.

**Doğrulama:** PR #315 merge → main `c87d866` → CI #844 ve Deploy #61 **yeşil**; işaret kontrolü
1. denemede geçti (19:35:45, 58 parça, 0 erişilemeyen). Canlı sürüm `72895964-7b66-4286-8831-9aada793a591`.

## 4. Sıradaki işlem (belirlenen)

Kapalı ve riskli olan teknik işler (1 ve 2) bu turda düzeltildi; kapılar artık güvenilir. Bundan sonra sıra, **P2 içerik hattının dördüncü adımına** gelir: FEL.10.7.1 vaka onayı.

Yürütme planındaki dört adım (docs/quality/grade10-pool-review-20261208.md):

1. Vakanın incelenmesi ve onayı → onay kaydı — **10.7.1 için bekliyor**
2. Bileşen başına ~30 özgün görev (havuz) → taslak PR (onay bekliyor)
3. Öğretmen havuz onayı → grade10PoolContentApproval kaydı
4. Kapının açılması ve dağıtım → merge + deploy + canlı ölçüm

10.4 ve 10.6 bu hattı 8-9 Aralık ta, 10.5 ise 9-10 Aralık ta geçti. **10.7.1 hattı 10 Aralık
2026 da kapandı:** vaka onayı (1. adım) → havuz taslağı (2. adım) → havuz onayı (3. adım) → merge +
deploy + canlı ölçüm (4. adım). Kapasite 2 → 8; canlı ölçüm 21/21.

**Sıra şimdi 10.8 ve 10.9 da:** her ikisinde de 1. adım (vaka onayı) öğretmenin kararına bağlı —
başlıktaki "ÖĞRETMEN ONAYI" notu resmî kayıt değil. Onay kaydı yazılırsa 2. adım (120 özgün görevlik
havuz taslağı) ve 3. adım (havuz onayı) çalışır. 10.9 için ayrıca üç nokta karara bağlı: "yasa"
çelişkisi (kapsam notu ile `answer` alanı) ve iki tırnaklı analist ifadesi.

## 5. Bu turun sonundaki durum (10 Aralık 2026 akşamı)

Değerlendirme yapıldıktan sonra öğretmen kararıyla üç iş yürütüldü:

1. **FEL.10.7.1 vaka onayı alındı ve kayda geçti.** `grade10CaseContentApproval` içine
   `FEL.10.7.1` (2026-12-10) yazıldı; sözleşme testi kayıt listesi güncellendi (dört onaylı vaka).
   Bu **vaka onayıdır**: havuz kapısını açmaz, FEL.10.7.1 in A/B kapasitesi 2 de kalır.
2. **FEL.10.7.1 görev havuzu taslağı yazıldı** (4 bileşen × 30 = 120 özgün görev, TYMM izli).
   Kapı kapalı: `grade10PoolContentApproval` içine kayıt yazılmadı, üretimde hiçbir havuz kökü
   görünmüyor. Kayıt: `docs/quality/grade10-unit7-1-pool-20261210.md`. Sıradaki adım: havuz onayı.
3. **Psikoloji/Mantık kaynak doğrulaması derinleştirildi.** Yeni sözleşme
   `tests/annual-only-source-table-parity.test.mjs` resmî ünite tablosunu metinden ayrıştırıp
   depodaki yıllık plan verisiyle karşılaştırıyor (ünite adı, ders saati, çıktı sayısı, oran
   toplamları, PDF/metin özeti). Kayıt:
   `docs/quality/psychology-logic-source-verification-20261210.md`. **Çalışma zamanı paketi ve
   aktivasyon yapılmadı** — kapı kapalı kaldı (AGENTS.md).

4. **FEL.10.7.1 havuz onayı alındı ve kapı açıldı.** `grade10PoolContentApproval` içine
   `FEL.10.7.1` (2026-12-10) yazıldı → üretimde A/B kapasitesi **2 → 8**. Vaka onayı ile havuz onayı
   ayrı kayıtlardır; ikisi de açıktır. Kayıt:
   `docs/quality/grade10-pool-approval-10-7-20261210.md`.
5. **Havuz sadakat sözleşmesi kalıcılaştı.** `tests/pool-fidelity-contract.test.mjs` (K1 yakın-tekrar,
   K2 alıntı sadakati, K3 metin atfı) + `tests/early-exam-template-baseline.test.mjs` (saf envanter
   tabanı). Mutasyon kanıtıyla boş güvence değil.
6. **Deploy kapısının ikinci yarışı ölçüldü ve kapatıldı** (11. madde): PR #315 → main `c87d866` →
   CI #844 ve Deploy #61 **yeşil**.

Ölçüm (tur sonu): typecheck 0 · sözleşme **1054/1054** · lint 0 hata (9 uyarı) · build:workers çıkış 0.
Canlı = main `c87d866`, canlı Workers sürümü `72895964-7b66-4286-8831-9aada793a591` (sürüm
doğrulama 1. denemede, işaret doğrulama 1. denemede eşleşti), 21/21 canlı işaret, foposophos.com /
www / workers.dev → 200/200/200, 0 açık PR / 0 açık issue.

## 12 Aralık 2026 turu — PR #318 kapandı, canlı ölçüm tamam

**Ne kapandı.** PR #318 (FEL.10.8.1/10.9.1 vaka onayları + Psikoloji/Mantık çalışma zamanı
paketleri, kapı kapalı) taslaktan hazıra çevrildi ve squash merge edildi → main `6d921c6`.
CI (main push) ve Deploy **yeşil**; canlı Workers sürümü `e2a73a4a-5580-4b3c-bedd-c93d1eb5f96e`,
sürüm doğrulama 1. denemede eşleşti, işaret doğrulama 1. denemede geçti.

**Ölçüm.** Yerel (PR dalında): typecheck 0 · sözleşme **1058/1058** · lint 0 hata (9 uyarı) ·
build başarılı. Canlı: 21/21 standart işaret + 4 yeni #318 işareti VAR, 58 JS parçası, 1 stil
dosyası, 0 erişilemeyen aday; foposophos.com / www / workers.dev → 200/200/200.

**Kapı kontrolü.** FEL.10.8.1 ve FEL.10.9.1 vaka onaylı (2026-12-11) ama **havuz onaylı değil**:
A/B kapasitesi 2'de (40 ordinal). Psikoloji/Mantık `runtimePackageAvailable` false; `PSK.10.1.1` /
`MAN.10.1.1` canlı pakette yok (tree-shaken) → aktivasyonun 2-5. adımları yapılmadı.

**Yeni canlı işaret kuralı.** Dört düzeltme metni `scripts/live-deployment-markers.mjs` içine #318
işareti olarak eklendi; bundan sonraki her dağıtım bu dört biçimi doğrulamak zorunda. Vaka onay
tarihleri istemci paketine girmediği için onay işareti eklenmedi (ölçüldü: paketlerde 2026-12-08
ve 2026-12-11 bulunamadı).

**Sıra güncel.** ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ → **10.8** (vaka onaylı; havuz taslağı
sırada) → 10.9 → Psikoloji/Mantık aktivasyonu. Açık maddeler: Psikoloji/Mantık
aktivasyon kararı; FEL.10.3.1 havuzundaki 74 benzer tırnak deseni.

## 12 Aralık 2026 — FEL.10.8.1 havuz onayı ve canlı ölçüm

**Onay.** Öğretmen FEL.10.8.1 (din felsefesi) görev havuzunu 12 Aralık 2026'da onayladı; kayıt
`grade10PoolContentApproval` içine yazıldı (`Aytekin YILMAZ`, 2026-12-12) → üretimde A/B
kapasitesi **2 → 8** (160 ordinal).

**Kapı açılınca yakalanan iki gerçek hata (ölçüldü, düzeltildi, kalıcılaştırıldı):**
1. *Bileşenler arası tekrar.* 5 görev kökü + 1 anahtar iki bileşende birebir aynıydı; kapasite testi
   160 beklerken 155 farklı metin ölçtü. K1 yalnız şablon/override karşılaştırdığı için havuz içi
   tekrarı görmüyordu. Kökler yeniden yazıldı (120/120 benzersiz) ve sadakat sözleşmesine
   **K4 — havuz kökleri ve anahtarları tüm havuzda benzersizdir** kuralı eklendi (altı havuzda geçerli,
   mutasyonla kanıtlandı).
2. *G permütasyon beklentisi.* `tests/sociology-exam-parity.test.mjs` → `poolCapacity` haritasına
   `FEL.10.8.1: 160` yazıldı.

**Canlı ölçüm (PR #321 → main `22e2e22`).** CI ve Deploy yeşil; canlı Workers sürümü `fbf96666`
(sürüm doğrulama 1. denemede). Tüm işaretler VAR (21 standart + 4 × #318 + 4 onay işareti), 58 JS, 0
erişilemeyen; foposophos.com / www / workers.dev → 200/200/200. Doğrudan kanıt: onay işareti
(Aytekin YILMAZ + 2026-12-12) canlı ExamBuilder parçasında; **120/120 havuz kökü** canlı pakette.

**Sıra güncel.** ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ → ~~10.8~~ → **10.9** → jenerik
yuvalar (10.1.1 / 10.2.1 / 10.2.2). Açık maddeler: Psikoloji/Mantık aktivasyon kararı; FEL.10.3.1
havuzundaki 74 benzer tırnak deseni.

## 12 Aralık 2026 — FEL.10.9.1 havuz onayı ve canlı ölçüm

**Canlı ölçüm (PR #323 → main `2058cac`).** CI ve Deploy yeşil; canlı Workers sürümü `ea531864`
(sürüm doğrulama 1. denemede). Tüm işaretler VAR (21 standart + 4 × #318 + 4 onay işareti), 58 JS, 0
erişilemeyen; foposophos.com / www / workers.dev → 200/200/200. Doğrudan kanıt: onay kaydı canlı
pakette birebir (`"FEL.10.9.1":{approvedBy:`Aytekin YILMAZ`,approvedAt:`2026-12-12`}`) ve **120/120
FEL.10.9.1 havuz kökü** canlı ExamBuilder parçasında.

**Sıra güncel.** ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ → ~~10.8~~ → ~~10.9~~ → jenerik
yuvalar (10.1.1 / 10.2.1 / 10.2.2). Açık maddeler: Psikoloji/Mantık aktivasyon kararı; FEL.10.3.1
havuzundaki 74 benzer tırnak deseni.

## 12 Aralık 2026 — Psikoloji/Mantık aktivasyonunun 2. adımı (kapı kapalı)

**Sıra düzeltmesi.** "jenerik yuvalar (10.1.1 / 10.2.1 / 10.2.2)" maddesi 5. bölümdeki ölçüm
düzeltmesiyle düşürülmüştü; bugünkü ölçüm bunu doğruluyor: 1270 yuva, 870 havuz yuvası,
**genericStem 0**, `outcomesWithPendingSlots` boş → üretimde jenerik yuva yok, bekleyen iş değil.

**2. adım — alan adaptörü + loader/registry kaydı.** Psikoloji ve Mantık paketleri loader'a ve branş
kayıt defterine kaydedildi; alan adaptörleri tanımlandı (`pedagogicalMapping: teacher_review`,
`productActivation: disabled`). Kapı `src/core/curriculum/runtime-activation.ts` tablosundan
yönetiliyor: `psychology@2026.1=disabled`, `logic@2026.1=disabled`.

**Ölçülen kapı kanıtı:** loader kaydı VAR · `loadPackage` fırlatır · `listRegisteredDisciplines()` =
[philosophy, sociology] · capability `disabled` (`pedagogical_mapping_not_verified`) · manifest
bayrağı false ile tablo eşit. Sözleşme: `tests/psychology-logic-domain-adapter.test.mjs` (5 test,
mutasyonla kanıtlandı). Canlı işaret: `psychology@2026.1=disabled`, `logic@2026.1=disabled`.

**Sıra güncel.** ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ → ~~10.8~~ → ~~10.9~~ → Psikoloji/Mantık
aktivasyonu (3-5. adımlar) → FEL.10.3.1 havuzundaki 74 benzer tırnak deseni. Açık maddeler:
Psikoloji/Mantık 3. adım (üretim içerik adaptörü; yeni öğrenci metni → öğretmen incelemesi);
FEL.10.3.1 havuzundaki 74 benzer tırnak deseni (onaylı içerik — ayrı öğretmen incelemesi).

## 12 Aralık 2026 — Psikoloji/Mantık 2. adım canlı ölçümü

**Canlı ölçüm (PR #325 → main `b343776`).** CI ve Deploy yeşil; canlı Workers sürümü `749c51b0`.
Tüm işaretler VAR (21 standart + 4 × #318 + 4 onay + 2 × #325), 58 JS, 0 erişilemeyen; foposophos.com /
www / workers.dev → 200/200/200. Doğrudan kanıt: canlı pakette aktivasyon tablosu birebir
(`psychology@2026.1=disabled`, `logic@2026.1=disabled`) → kapı üretimde kapalı; paketler canlı pakette
var (kayıt sonucu) ama ürün yüzeyi açılmadı.

**Sıra güncel.** ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ → ~~10.8~~ → ~~10.9~~ → Psikoloji/Mantık
3. adım (üretim içerik adaptörü) → 4. adım (bayrak açma) → 5. adım (canlı ölçüm). Açık maddeler:
Psikoloji/Mantık 3. adım; FEL.10.3.1 havuzundaki 74 benzer tırnak deseni.


## 12 Aralık 2026 — Psikoloji/Mantık 3. adım (üretim içeriği adaptörü, kapı kapalı)

**Ne kapandı.** Psikoloji ve Mantık için üretim içeriği yazıldı: **30 çıktı / 91 süreç
bileşeni** sınav metni, **30 ders içi akış** (dokuz aşama / 80 dakika) ve **68 haftalık**
ders içeriği. Biçim sosyoloji motoru biçimindedir (öğretmen kararı). Her çıktı resmî ünite
çerçevesinden bir SDB, bir değer ve bir okuryazarlık kodu (TYMM izi) taşır.

**Kapılar ayrı kaldı.** Aktivasyon tablosu `psychology@2026.1=disabled` /
`logic@2026.1=disabled` olarak duruyor; motorlar kayıt defterinde ama
`resolveExamContentEngine` kapıyı denetlediği için ürün yüzeyi açılmadı. Onay defteri
boş: yeni öğrenci metni öğretmen onayı olmadan üretime giremez.

**Ölçüm.** typecheck 0 · sözleşme **1096/1096** (contractBaseline 1088 → 1096) · lint 0 hata
(9 uyarı) · build başarılı · ilk uygulama JS gzip 214.457 → 232.741 (bütçe 307.823) ·
9 mutasyonun 9'u sözleşmeleri kırdı.

**Sıra güncel.** Psikoloji/Mantık 3b. içerik onayı (öğretmen kararı) → 4. adım bayrak açma +
kilit testlerini açma → 5. adım canlı ölçüm. Açık maddeler: Psikoloji/Mantık içerik onayı;
FEL.10.3.1 havuzundaki 74 benzer tırnak deseni (onaylı içerik, ayrı öğretmen incelemesi).

## 12 Aralık 2026 — Psikoloji/Mantık 3. adım canlı ölçümü

PR #327 → main `ba8eda62`; CI ve Deploy yeşil; canlı Workers sürümü
`cdcf6e1c-51ad-41dd-b2a0-ee9416337f58`. Canlı doğrulama: 21 standart + 4 × #318 + 4 onay +
2 × #325 + **5 × #327** işaret hepsi VAR; 59 JS parçası, 0 erişilemeyen aday;
foposophos.com / www / workers.dev → 200/200/200.

Yeni metin canlı pakette, ancak kapı üretimde kapalı: aktivasyon tablosu birebir
(`psychology@2026.1=disabled`, `logic@2026.1=disabled`) ve onay defteri boş. Sürüm temeli:
`ba8eda62` / `cdcf6e1c` / contractBaseline 1096.

**Sıra güncel.** Psikoloji/Mantık 3b. içerik onayı (öğretmen kararı) → 4. adım bayrak açma +
kilit testlerini açma → 5. adım canlı ölçüm. Açık maddeler: Psikoloji/Mantık içerik onayı;
FEL.10.3.1 havuzundaki 74 benzer tırnak deseni.

## 12 Aralık 2026 — 3. adım kalite denetimi ve 4. adım hazırlığı

**Denetim.** Yeni sınav içeriğinde tırnak deseni **yok**: 301 alanın 0'ında tırnak, 495
cümlenin 0'ı tekrarlı, 919 alanda kalıntı yok. Ders içi 618 alanda 16 tırnak (hepsi inquiry
sorusundaki kavram tırnağı) ve 12 tutarlılık tekrarı var. FEL.10.3.1'deki tespit edilen
kusur tekrarlamadı.

**4. adım hazırlığı.** Bayrak yerelde geçici açılıp geri alındı: 13 sözleşme kırıldı (7
dosya; karar belgesi §10). 4. adımda değişecek yerler: manifest bayrakları, iki alan
adaptörü, onay kaydı, `buildWeeklyProductVisibility` dalı.

**Sıra güncel.** 3b. içerik onayı (öğretmen kararı) → 4. adım (bayrak açma + kilit testleri,
listesi hazır) → 5. adım canlı ölçüm. Açık maddeler: Psikoloji/Mantık içerik onayı;
FEL.10.3.1 havuzundaki 74 benzer tırnak deseni (onaylı içerik, ayrı öğretmen incelemesi).

## 12 Aralık 2026 — 4. adım canlıda: kapılar açık (5. adım tamamlandı)

**Canlı ölçüm.** PR #331 → main `6adb3fe`; CI (koşu `49000208088`) ve Deploy (koşu
`49000208121`) yeşil. Canlı Workers sürümü `42629e3a-cc57-4cd0-8bc7-f7a6576db6bc`.
Canlı doğrulama: **21 standart + 4 × #318 + 4 onay + 2 × #331 işaret hepsi VAR**;
59 JS parçası, 0 erişilemeyen aday; foposophos.com / www / workers.dev → 200/200/200.

**İki ayrı kanıt.** (1) Aktivasyon kapısı canlıda **açık**: `psychology@2026.1=enabled` ve
`logic@2026.1=enabled` canlı `curriculum-resolver` parçasında birebir. (2) Onay kapısı canlıda
**dolu**: `productionContentApproval` kaydı (30 çıktı, Aytekin YILMAZ + 2026-12-12) canlı
ExamBuilder parçasında birebir; `2026-12-12` 32 geçiş (30 çıktı + 2 havuz onayı). Aynı gün
kuralı gereği yeni işaret yazılmadı; kanıt doğrudan ölçümle verildi.

**Sürüm temeli tazelendi.** acceptedMainCommit → `6adb3fe`, acceptedLiveVersion →
`42629e3a`, contractBaseline 1100.

**Sıra güncel.** Psikoloji/Mantık aktivasyonu tamamlandı (5/5 adım). Açık maddeler:
FEL.10.3.1 havuzundaki 74 benzer tırnak deseni (onaylı içerik; ayrı öğretmen incelemesi).

## 12 Aralık 2026 — FEL.10.3.1 tırnak deseni kapatıldı, K5 sözleşmesi devrede

**Ölçüm.** Vaka `context` alanına karşı: 119 tırnaklı ifadenin 117'si metinde birebir yoktu
(88 görev); 67 örnek / 63 görev dört sözcüğü aşan uydurma alıntıydı (ilk kayıt 8 Aralık: 74
görev, vaka dosyasının tamamına karşı ölçülmüştü).

**Düzeltme.** Uydurma konuşma dolaylı anlatıma, analist cümlesi tırnaksız “Şu … :” sunumuna
çevrildi; ≤ 4 sözcüklü kısa bahıs tırnakları korundu. Sonra: > 4 sözcük uydurma alıntı **0**;
kalan 46 kısa bahıs (34 görev) öteki havuzlarla aynı biçimde.

**Sözleşme ve onay.** K5 eklendi (havuz başına en fazla 2 uzun uydurma alıntı; 2 mutasyonla
kanıtlı), contractBaseline 1101. Onay yenilendi: Aytekin YILMAZ, 2026-12-12; aynı gün kuralı
gereği #238 işareti kaldırıldı, #235/#238 içerik işareti yenilenen köke taşındı; onayın canlı
kanıtı merge sonrası doğrudan ölçümle verilecek. Kayıt:
docs/quality/grade10-unit3-1-pool-quote-fix-20261212.md

**Ölçüm.** typecheck 0 · sözleşme **1101/1101** · lint 0 hata (9 uyarı).

**Sıra güncel.** Açık içerik maddesi kalmadı. Kalan iş: merge + deploy + canlı ölçüm.
