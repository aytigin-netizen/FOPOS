# FOPOS durum değerlendirmesi — 10 Aralık 2026

Bu belge 10 Aralık 2026 akşamı yapılan ölçümün kaydıdır. Her satır bir ölçüme dayanır; ölçülmeyen hiçbir şey "doğrulandı" diye yazılmamıştır. Dayanak: canlı ölçüm, GitHub iş akışı kayıtları ve yerel sözleşme koşusu — doküman okuması değil.

## 1. Canlı ve depo sağlığı (ölçüldü)

| Ölçüm | Sonuç | Nasıl ölçüldü |
| --- | --- | --- |
| foposophos.com / www / workers.dev | 200 / 200 / 200 | curl |
| Canlı Workers sürümü | a6ad3f8a-085a-4b32-b17a-64d2d9a8eb30 | Deploy iş akışı özeti (commit 4dcd251) |
| Canlı içerik işaretleri | **21/21 VAR** (18 içerik + 3 onay: 2026-10-17, 2026-12-09, 2026-12-10) | node scripts/verify-live-deployment.mjs https://foposophos.com → çıkış 0 |
| CI (main @ 4dcd251) | yeşil | GitHub Actions |
| Deploy (main @ 4dcd251) | yeşil | GitHub Actions |
| Yerel typecheck | 0 hata | npm run typecheck |
| Yerel sözleşme testleri | **1026/1026** | npm run test:contracts |
| Yerel Workers build | çıkış 0 | npm run build:workers |
| Açık PR / açık issue | 0 / 0 | GitHub API |
| Uzak dal | main + feature/v47-secure-teacher-workspace (roadmap) | git ls-remote |

**Sonuç: canlı = main.** Kırmızı dağıtım, açık PR veya geciken yayın yok.

## 2. İçerik hattının nerede durduğu (ölçüldü)

Onay kayıtları (grade10CaseContentApproval, grade10PoolContentApproval) ve sözleşme testlerinin ölçtüğü kapasite:

| Çıktı | Vaka onayı | Havuz onayı | Üretimde A/B kapasitesi |
| --- | --- | --- | --- |
| FEL.10.3.1 | — | 17 Ekim 2026 | 8 |
| FEL.10.4.1 | 8 Aralık 2026 | 9 Aralık 2026 | 8 |
| FEL.10.5.1 | 9 Aralık 2026 | 10 Aralık 2026 | 8 |
| FEL.10.6.1 | 8 Aralık 2026 | 9 Aralık 2026 | 8 |
| **FEL.10.7.1** | **10 Aralık 2026 (bu tur)** | **yok — kapı kapalı** | 2 |
| FEL.10.8.1 | yok | yok | 2 |
| FEL.10.9.1 | yok | yok | 2 |
| FEL.10.1.1 / 10.2.1 / 10.2.2 | — | — | vaka tabanlı üretim yok (null) · 100 jenerik yuva |

Kapasite ölçümü kaynağı: philosophyCaseCapacity() — düzey başına üretilebilen görev sayısı, yani üretimdeki A/B kapasitesi. Onaylı havuzlu çıktılarda 8, kapı kapalı çıktılarda 2. FEL.10.1.1 / 10.2.1 / 10.2.2 vaka tabanlı üretime bağlı değildir (null); onların yeri 100 jenerik yuvadır. Yuva envanteri (npm run measure:task-templates): 1270 yuva, 870 havuz yuvası, **100 jenerik yuva** — jenerik kalan çıktılar yalnız FEL.10.1.1, FEL.10.2.1, FEL.10.2.2.

## 3. Bulunan kusurlar ve verilen kararlar

### 1 — Dağıtım kapısı yanlış kırmızıya düşebiliyordu (düzeltildi)

10 Aralık 05:03 te 08f9cad (FEL.10.5.1 havuz taslağı) dağıtımı şu hatayla kırmızıydı: "Canlı sürüm dağıtılan sürümle eşleşmiyor. beklenen=7c740071… canlı=45ff7ff5…". Oysa wrangler deploy başarılıydı.

**Kök neden:** "Confirm deployed version is live" adımı canlı sürümü **tek sefer** okuyordu. Cloudflare dağıtımı yeni sürümü listesine birkaç saniye gecikmeli yayıyor, okuma eski sürümü görüyor ve adım yanlışlıkla başarısız oluyordu. Sonraki push aynı kapıdan geçtiği için kırmızı koşu kendiliğinden düzelmiş görünüyordu; gerçek kusur tekrar edebilir bir yarıştı ve tekrarlanırsa canlı main in gerisinde kalabilirdi.

**Düzeltme:** adım artık sınırlı sayıda deniyor (12 deneme, 10 sn arayla). Eşleşme gerçekleşirse yeşile döner; denemeler tükenirse hata verir — gerçek dağıtım hatası yine kırmızıya düşer, hata yutulmaz. Koruyan sözleşme: tests/deploy-live-version-retry.test.mjs (3 test). **Mutasyonla kanıtlandı:** döngü kaldırıldığında 3 testten 2 si kırılıyor (ölü assertion değil).

### 2 — Sürüm temeli bayattı, CI yanlış bilgi yayımlıyordu (düzeltildi)

config/release-baseline-2026.2.json: acceptedMainCommit 29 Kasım daki 067836c… commit ini, acceptedLiveVersion 8 Aralık taki d974777f… sürümünü, contractBaseline 963 ü gösteriyordu; oysa main 13 merge ileride, canlı sürüm a6ad3f8a…, gerçek sözleşme sayısı 1026. CI kanıt özeti bu bayat sayıları her koşuda yayımlıyordu. Tazelendi: 4dcd251… / a6ad3f8a… / 1026; tests/release-baseline-2026.2.test.mjs sabit değerleri de aynı ölçüme bağlandı.

### 3 — FEL.10.7.1 in vaka onay kaydı eksikti (bu turda kapandı: 10 Aralık 2026 onayı alındı)

grade10CaseContentApproval içinde FEL.10.7.1 **yok**. Dosyanın başındaki "ÖĞRETMEN ONAYI" notu (#161 dönemi) resmî kaydın yerine geçmez: sözleşme testi onaylı vaka listesini tam eşleşmeyle denetliyor ve 10.7 listede yok. İnceleme paketi hazır: docs/quality/grade10-case-review-10-7-20261210.md (müfredat bağı, örtük öncül, alıntı sadakati ölçülmüş). **Karar öğretmene aittir.**

### 4 — FEL.10.8.1 ve FEL.10.9.1 için inceleme paketi bile yok

Sıradaki iki çıktının vaka dosyaları (philosophy-cases-10-8.ts, -10-9.ts) var ama inceleme paketi yazılmadı. 10.7 kararı verildikten sonra sıra 10.8 → 10.9 → jenerik yuvalar.

### 5 — Jenerik yuvalar: FEL.10.1.1, FEL.10.2.1, FEL.10.2.2

100 jenerik yuva bu üç çıktıda kalıyor; onaylı havuzdan gelen özgün görev yok.

### 6 — FEL.10.3.1 havuzunda 74 benzer tırnak deseni

17 Ekim de onaylanan havuz, alıntı sadakati sözleşmesinden önce yazıldı; ayrı öğretmen incelemesine bırakıldı. **Aynı hatanın 10.8/10.9 havuzlarında tekrarlanmaması için** yazım kuralı: metinden alıntı yapılan yer → vaka metninden birebir; analist cümlesi olan yer → tırnaksız.

### 7 — Psikoloji ve Mantık için çalışma zamanı paketi yok

PDF ler kayıtlı, paket yok. AGENTS.md kapısı: modüller doğrulanmadan etkinleştirilmez.

### 8 — foposophos.com MX kaydı yok

Posta teslim edilemez (DoH ile ölçülmüş). Alan adı ve Workers dağıtımı sağlam; yalnız e-posta eksik.

### 9 — Dal hijyeni (tamamlandı)

23 dal → 3 → **2** (main + feature/v47-secure-teacher-workspace). v47 roadmap olarak korunuyor (docs/quality/branch-decision-v47-20261208.md).

## 4. Sıradaki işlem (belirlenen)

Kapalı ve riskli olan teknik işler (1 ve 2) bu turda düzeltildi; kapılar artık güvenilir. Bundan sonra sıra, **P2 içerik hattının dördüncü adımına** gelir: FEL.10.7.1 vaka onayı.

Yürütme planındaki dört adım (docs/quality/grade10-pool-review-20261208.md):

1. Vakanın incelenmesi ve onayı → onay kaydı — **10.7.1 için bekliyor**
2. Bileşen başına ~30 özgün görev (havuz) → taslak PR (onay bekliyor)
3. Öğretmen havuz onayı → grade10PoolContentApproval kaydı
4. Kapının açılması ve dağıtım → merge + deploy + canlı ölçüm

10.4 ve 10.6 bu hattı 8-9 Aralık ta, 10.5 ise 9-10 Aralık ta geçti. **10.7.1 in 1. adımı öğretmenin kararına bağlı:** onay verilirse kayıt yazılır, başlık notu onay notuyla değiştirilir, sözleşme güncellenir ve 2. adıma (120 özgün görevlik havuz taslağı) geçilir.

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

Ölçüm (tur sonu): typecheck 0 · sözleşme **1039/1039** · canlı işaretler 21/21.
