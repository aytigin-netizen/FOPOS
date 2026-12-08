# FOPOS — canlı dağıtım ve depo denetimi (8 Aralık 2026)

Ölçüm yeri: sandbox, `main` klonu (`067836c`, #291) + canlı HTTP/CSS ölçümü. Bu kayıt
20 Ekim 2026 denetiminin (`docs/quality/live-deployment-gap-20261020.md`) devamıdır ve
o denetimde açık kalan maddelerin 8 Aralık'taki durumunu ölçer.

## Doğrulanmış sağlık

| Ölçüm | Sonuç | Yöntem |
| --- | --- | --- |
| Tip kontrolü | 0 hata | `npm run typecheck` (tsc --noEmit) → çıkış 0 |
| Sözleşme testleri | 963/963 | `npm run test:contracts` → 38,5 sn, çıkış 0 |
| Workers derlemesi | başarılı | `npm run build:workers` → "Validated Sites artifact", çıkış 0 |
| Canlı erişim | 200 | `foposophos.com`, `www.foposophos.com`, workers.dev |
| Canlı = main | evet | canlı CSS'te `.today-header>.today-header-art+div` (#291'in kendi düzeltmesi) bulundu |
| Canlı işaret doğrulama | tüm işaretler | `node scripts/verify-live-deployment.mjs https://foposophos.com` → çıkış 0 |
| Açık PR / issue | 0 / 0 | GitHub API |

**Son deploy (29 Kasım 2026 19:42 UTC):** `main` @ `067836c`, Workers sürümü
`acbf08ac-5acf-48ae-93f6-d90b95f92886`, "Canlı sürüm doğrulandı" ✓.

**Doğrulama deploy'u (8 Aralık 2026 19:03–19:04 UTC):** aynı commit `workflow_dispatch` ile
yeniden dağıtıldı → kimlik doğrulama, deploy, canlı sürüm doğrulama ve içerik doğrulama adımları
tamamı yeşil; yeni canlı sürüm `d974777f-afce-41c3-b046-c803cd582ffa`. Yani zincir, hafızadaki
Cloudflare token'larının iptal edilmesinden sonra da çalışıyor: CI secret'ındaki token geçerli
(sha256 ilk16 `31554885ce0fdd28`).

## Erişim

- GitHub fine-grained PAT yenilendi (8 Aralık): `GET /user` → `aytigin-netizen`;
  FOPOS, Felsefe-Grubu-Odev-Takip-Cloudflare ve OPUS depolarında `admin: true`.
  `actions/secrets` API'si bu PAT ile hâlâ 403 → secret'lar panelden yönetilir.
- Daha önce kayıtlı olan iki Cloudflare token iptal edilmiş durumda
  (`user/tokens/verify` → 1000 "Invalid API Token"). CI'ın kullandığı secret
  farklı bir token (sha256 ilk16 `31554885ce0fdd28`) ve 29 Kasım'da geçerliydi;
  zincirin 8 Aralık'ta çalıştığı yeniden doğrulandı.

## Açık kalan sistemik boşluklar

1. **Canlı doğrulama işaretleri eski.** `scripts/verify-live-deployment.mjs` yalnız
   #246'ya kadar işaret arıyor. #268–#271 (Ödev Takibi) ve #272–#291 (Düşünce
   Deneyleri + modern arayüz) canlıda olmasa da betik yeşil verir → deploy
   doğrulaması bu dönem için kör.
2. **Sürüm temeli yeniden bayatladı.** `config/release-baseline-2026.2.json`
   `acceptedMainCommit: 6ab93a93` (2 Kasım) → 12+ merge geride;
   `acceptedLiveVersion` 2 Kasım'ın sürümü; `contractBaseline` 932, gerçek 963.
3. **Görev havuzu derinliği.** `grade10PoolContentApproval` içinde tek kayıt var
   (`FEL.10.3.1`, 17 Ekim 2026). FEL.10.4.1–FEL.10.9.1 her biri tek vakaya bağlı
   (A/B kapasitesi 2); `philosophy-cases-10-4.ts` ve `philosophy-cases-10-6.ts`
   "ÖĞRETMEN İNCELEMESİ BEKLİYOR" notunu taşıyor. `pendingPhilosophyOutcomes` boş
   → 22/22 çıktı tamam, eksik olan üretim derinliğidir.
4. **Devir kayıtları 20 Ekim'de kalmıştı.** `durum.md`/`devir.md` bu kayıtla
   29 Kasım'a ve 8 Aralık'a getirildi.
5. **Düşünce deneyleri görsel eşleşmesi.** Katalog 16 deney; yerel görsel 15 dosya
   → bir eşleşme boşluğu, sözleşmeye bağlanmalı.
6. **Psikoloji ve Mantık çalışma zamanı paketi yok.** `src/curriculum-packages/`
   ve `src/core/domain-adapter/` yalnız philosophy + sociology. AGENTS.md kapısı:
   doğrulanmadan etkinleştirme.

## Alan adı

- `foposophos.com`: NS `amir/jamie.ns.cloudflare.com`, AAAA proxy'li, MX **yok**
  (DoH ile ölçüldü, boş yanıt) → alan adına bağlı posta teslim edilemez.
- Apex ve `www` ikisi de Worker custom domain; `www` tanımı
  `wrangler.workers.jsonc → routes` içinde kalıcıdır (deploy, route listesini
  eşitler; tanımsız alan adı deploy sonrası silinir → 1016/530).

## Tekrarlanabilirlik

- Aynı commit iki kez derlenince farklı chunk hash'i üretir → canlı sürüm kimliği
  için chunk hash'i kullanılmaz; içerik işareti aranır veya Workers sürüm UUID'si
  karşılaştırılır.
