# FOPOS — dal triyajı (8 Aralık 2026)

main: `bd67f4e` (#292 merge sonrası) · Uzak dal sayısı: 23 · Birleşmemiş: 21

## Ölçüm yöntemi

Dört bağımsız ölçüm kullanıldı; hiçbiri "adı eski görünüyor"a dayanmıyor.

1. **İçerik eşitliği:** dalın dokunduğu her dosyanın dal ucu ile main ucu içeriği
   SHA-256 karşılaştırıldı. Fark yoksa dal tamamen main'de demektir.
2. **Patch-id (`git cherry`):** `-` işaretli commit'in yamaları main'de zaten var demektir
   (squash birleşimlerde yamalar birleşir, patch-id değişebilir → tek başına yeterli değildir).
3. **Eksik dosya testi:** `git ls-tree` karşılaştırmasıyla "main'de hiç olmayan dosya" listelendi.
   Bir dalın tek değeri bu dosyalardır.
4. **İçerik denetimi:** kurtarma adayı dosyaların içeriği dal ve main'de okunup karşılaştırıldı.

## Kurtarılan içerik (main'e alındı)

| Kaynak dal | Alınan içerik | Neden |
| --- | --- | --- |
| `integration/thought-experiments-16-local-assets` | `public/assets/thought-experiments/searle_chinese_room_1795459979497.svg` + `scene-artworks.ts` eşlemesi | Çin Odası deneyi tek fotoğrafsız deneydi; katalog kartı ve ayrıntı kahramanı görselsiz kalıyordu. Yerel SVG ile 16/16 yerel görsel tamamlandı. |
| `chore/cf-token-checksum-guard` | `scripts/verify-cloudflare-token.mjs` + `tests/cloudflare-token-verifier.test.mjs` + deploy iş akışına checksum adımı | Token panoya yapıştırılırken kaybolan karakter CI'yı sessizce yanlış sürüm yayımlamaya yol açıyordu; checksum bunu yayımdan önce yakalar. CRC32 algoritması iki gerçek Cloudflare token'ına karşı doğrulandı. |
| `docs/glm-durum-devir` | Çalışma kuralları → `AGENTS.md` | "Her çalışma turundan sonra durum.md/devir.md güncelle; gönderenin adını ve tarihi yaz" kuralı ana dalda yoktu. |
| `docs/early-exam-template-inventory-20261006` | `scripts/inventory-early-exam-templates.mjs` + taze ölçüm (`.md`/`.json`) | 6 Ekim'deki ölçüm betiği kaynak yapısı değiştiği için çalışmıyordu; yeniden yazıldı ve bugünün ölçümünü üretti. |

## Ölçüm aracının bugünkü sonucu

`scripts/inventory-early-exam-templates.mjs` → `npm run measure:task-templates`

- Toplam **1270** görev yuvası · **870** onaylı havuz yuvası · **100** jenerik şablon yuvası
- Hâlâ jenerik yuva bulunan çıktılar: **FEL.10.1.1, FEL.10.2.1, FEL.10.2.2**
- Yani "havuz tükendi"nin ölçülebilir tabanı bugün **100 yuva** (20 Ekim denetimindeki "jenerik 10 kalıp" tahmininin kesin hâli).

Kapsam notu: ölçüm `earlyUnits` içindeki odakları kapsar; FEL.10.4.1–FEL.10.9.1 vaka
dosyalarından gelir ve şablon bankası kullanmaz → onların eksiği *derinlik* (A/B kapasitesi 2),
*jenerik yuva* değildir. Bu ayrım iki ayrı iş kalemi.

## Silinen dallar

| Dal | Son commit | Gerekçe |
| --- | --- | --- |
| `fix/header-art-specificity` | `067836c` | #291 olarak birleşti; dal ucu main ile aynı. |
| `pilot-3-4-docx-test-fixtures` | `de7e25f` | Dokunduğu hiçbir dosya main'den farklı değil; main'de `trust-chain-overview-ui.test.mjs` var. |
| `fix/fel-10-1-1-analysis-texts` | `e56006e` | Düzeltme main'de: 10.1.1 metni artık "Bu yönler birbirini dışlamaz" diyor. |
| `fix/mp-h01-b-canonical-package-integrity` | `4dcb99b` | Yama main'de; ayrıca `src/curriculum-packages/philosophy-2024.ts` taşıyor (AGENTS.md 2024 müfredatını yasaklıyor). |
| `fix/mp-h01-c-verification-state-evidence` | `91372c5` | Aynı. |
| `feat/sociology-2026-process-components` | `c23b5e9` | Yama main'de; sosyoloji paketi `src/curriculum-packages/sociology-2026.ts` altında. |
| `feat/sociology-domain-adapter` | `93f1b92` | Yama main'de; adaptörler `src/core/domain-adapter/` altında. |
| `codex/fopos-gelistirmesini-devam-ettir` | `6de45b0` | Eski mimari (`app/core/curriculum-*.ts`); main'de `src/core/curriculum/` var. |
| `fix/grade10-unit2-1-pool-40` | `c46bc2b` | #233 ile birleşti. |
| `fix/test-grade11-unit3-regex` | `c7680a6` | Main'de geniş regex mevcut. |
| `feat/exam-fel-11-5-hayatin-anlami` | `11293c4` | #210 ile birleşti. |
| `feat/exam-fel-11-6-hukuk-felsefe` | `19f8f45` | #210 ile birleşti. |
| `feat/grade11-unit3-case-pool` | `fb77e3f` | Havuz birleşti; kalan tek dosya eski kalite belgesi, genişletilmiş içerik #219/#220'de. |
| `codex/grade11-unit3-case-pool-20261015-e48afd8` | `c756e4d` | Aynı. |
| `feat/modern-design-2026` | `40ba2fa` | #279–#291 ile parça parça birleşti; kalan `app/theme-fonts.css` yerine main'de `theme-modern.css` + `next/font` tanımları var (`--font-heading` main'de tanımlı). |
| `integration/thought-experiments-16-local-assets` | `3eb117d` | İçerik #272–#278 ile birleşti; değerli dosya (Çin Odası SVG'si) main'e alındı. |
| `chore/cf-token-checksum-guard` | `a970255` | Doğrulayıcı main'e alındı. |
| `docs/glm-durum-devir` | `13e4ece` | Çalışma kuralları AGENTS.md'ye alındı; durum/devir kayıtları main'de çok daha yeni. |
| `docs/early-exam-template-inventory-20261006` | `f67485c` | Ölçüm aracı ve taze ölçüm main'e alındı. |

> Silinen dal uçları yukarıdaki SHA listesinde kayıtlıdır; bir dal gerekirse
> `git fetch origin <sha>` ya da yerel klonun nesne deposundan geri getirilebilir.

## Korunan dallar (karar bekliyor)

| Dal | Son commit | İçerik | Öneri |
| --- | --- | --- | --- |
| `feature/v47-secure-teacher-workspace` | `09d81b4` | 23 dosya, 31 commit: doğrulanmış kimlik, oturum güvenliği, kişiye özel çalışma alanı, veri izolasyonu, migration | Gerçek bir özellik; 400 commit geride. Rebase (yeni iş paketi) ya da roadmap (kapsam dışı) kararı gerekiyor. |
| `codespace-potential-capybara-xrwwgg9g6v6vh9979` | `214f33f` | 2024 müfredatı dosyaları + 11 geçiş/runtime/live-acceptance belgesi + **eksik OPUS güven zinciri testi** | ✅ **9 Aralık 2026: karar verildi ve uygulandı** — yalnız güven zinciri testi (2 dosya) **#304** ile port edildi (5/5, `test:contracts`'a eklendi); silinmiş belgeler ve 2024 müfredatı getirilmedi; **dal kapatıldı** (uç `214f33f` ve `23abf3f` kayıtta, API'den erişilebilir). |

## Bu dal triyajının ölçtüğü düzeltmeler

- **Çin Odası görseli:** 16 deneyin 15'i yerel fotoğrafla, 1'i (Çin Odası) çizim şemasıyla
  görselleşiyordu. Kahraman görseli olmayan tek deneydi. Yerel SVG eklendi; sözleşme artık
  "15 fotoğraf + 1 çizim + 0 fotoğrafsız" kuralını kilitliyor ve SVG'ler için erişilebilirlik
  (`role="img"`, `<title>`) ayrıca denetleniyor.
- **Token checksum koruması:** deploy iş akışı artık yayımdan önce token'ın CRC32 checksum'unu
  doğruluyor; hata halinde eksik karakterin konumu bildiriliyor (sır loglanmıyor).
- **Ölçüm aracı:** "hangi yuva hâlâ jenerik" sorusu artık tek komutla yanıtlanıyor ve
  bugünün sayısı kayıt altında.

## 9 Aralık 2026 — `codespace-potential-capybara-…` dalının ölçümü

Dal: `codespace-potential-capybara-xrwwgg9g6v6vh9979`, uç `214f33f` (24 Eylül 2026). **main'den 167 commit
geride.** İki commit: `23abf3f` (8 Eylül, "enforce canonical capability at persistence boundaries") ve
`214f33f` (24 Eylül, "Pending changes exported from your codespace").

| Ölçüm | Sonuç |
| --- | --- |
| Kapasite sözleşmesi testi (`tests/ad-03-persistence-capability.test.mjs`) | **main'de var ve 6/6 geçiyor** → commit'in değeri korunmuş |
| Yalnızca dalda kalan kalıcı içerik | `tests/trust-chain-closure.test.mjs` + `tests/fixtures/trust-chain-closure-matrix.json` (OPUS güven zinciri 3.0–3.3 kapanış sözleşmesi). Main'in **güncel** fikstürleriyle **5/5 geçiyor** → 2 dosyalık seçici port mümkün |
| Port edilmemesi gerekenler | 11 `docs/felsefe-mufredati-2026-gecis-*` + runtime/live-acceptance belgesi: main'den **#167** (`be0fbeb`, "Make 2026 the sole official curriculum source and remove obsolete references") ile **silindi**; geri getirmek o temizliği geri alır |
| Port edilmemesi gerekenler (2) | `app/data/felsefe_curriculum_2024.json` ve `src/curriculum-packages/philosophy-2024.ts` → **2024 müfredatı**; AGENTS.md'ye aykırı, main'den bilinçli çıkarıldı |

**Sonuç:** Dal 167 commit geride olduğu için "birleştir/rebase" yolu anlamlı değildir. Doğru yol **seçici
port**: yalnızca eksik güven zinciri testi (2 dosya) alınır; silinmiş belgeler ve 2024 müfredatı
getirilmez; ardından dal kapatılır. Karar öğretmene aittir.

### 9 Aralık 2026 — karar: eksik güven zinciri testi port edilir, dal kapatılır

Öğretmen kararı: **yalnız eksik güven zinciri testi (2 dosya) port edilir, dal kapatılır.** Port edilenler:
`tests/trust-chain-closure.test.mjs` + `tests/fixtures/trust-chain-closure-matrix.json` (OPUS güven zinciri
3.0–3.3 kapanış sözleşmesi). Main'in **güncel** fikstürleriyle **5/5 geçiyor**; `package.json` →
`test:contracts` satırına eklendi (yeni test dosyası sözleşmeye bağlanır).

Port edilmeyenler (bilinçli): 11 `docs/felsefe-mufredati-2026-gecis-*` + runtime/live-acceptance belgesi
(main'den #167 `be0fbeb` ile silinmişti) ve 2024 müfredatı dosyaları (`felsefe_curriculum_2024.json`,
`src/curriculum-packages/philosophy-2024.ts`) — AGENTS.md'ye aykırı. Dalın kalan kısmı main'in 167 commit
gerideki eski anlık görüntüsüdür; özgün değeri yoktur.

Dal, port merge edildikten sonra **kapatıldı** (PR #304 → `49186d3`, dal silme 204). Uç commit `214f33f`
(24 Eylül 2026) ve önceki commit `23abf3f` (8 Eylül 2026) kayıtta kalır; GitHub API üzerinden hâlâ
erişilebilir ve `git fetch origin 214f33f` ile geri getirilebilir.
