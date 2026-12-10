# Deploy kapısındaki yayılma yarışı (10 Aralık 2026)

PR #314 merge edildi, deploy çalıştı; **koşu yine kırmızıya düştü**. Bu kez dağıtım hatası
değildi: dağıtım başarılıydı ve canlı sürüm doğrulaması geçmişti. Kırmızılığın kaynağı ölçüldü
ve kalıcı olarak kapatıldı.

## Ölçülen olay

| Ölçüm | Değer |
| --- | --- |
| Koşu | Deploy Cloudflare Workers #60 · run `48625459657` · job `149434838303` |
| Varlık yükleme | 19:13:38 — 10 dosya yüklendi (100 zaten mevcuttu) |
| Dağıtım sürümü | `59ea5466-8ee3-4f00-a732-5bf1cff1848a` (19:13:41) |
| "Confirm deployed version is live" | 19:13:42 — **1. denemede geçti** |
| "Verify live deployment" | 19:13:47 — 51 JS parçası, 1 stil, **6 erişilemeyen aday**, 9 işaret eksik → çıkış 1 |
| Koşu sonucu | **failure** (yanlış kırmızı) |

Eksik çıkan 9 işaret: #234, #235/#238 ×2, #241, #242, #246 ve üç onay kaydı
(2026-10-17 / 2026-12-09 / 2026-12-10).

## Kök neden (tahmin değil, ölçüm)

CI'ın indirdiği adaylarda **6 parçaya ulaşılamadı**, ve bunlar yeni derlemenin parçaları değil,
**önceki derlemenin parça adresleriydi**:

```
https://foposophos.com/assets/ExamBuilder-DsqG1NZL.js → erişilemiyor
```

Aynı adres bugün ölçüldü: **404** (19:23:09 UTC). Yani:

1. Yeni derleme **canlıdaydı** — eski parça adresleri kaldırılmış (404).
2. Kenar önbelleği hâlâ **eski `index.html`**'i sunuyordu; o HTML eski parça adlarını gösterdiği
   için doğrulama betiği 6 parçayı indiremedi ve yeni içerik **hiç görmedi**.
3. İşaret kontrolü, sürüm doğrulamasından **5,7 saniye** sonra çalıştı; bu süre yayılma için yetersizdi.

Aynı commit'in canlı doğrulaması sonradan yeşildi (aşağıdaki ölçüm), yani kırmızılık
**dağıtım kusuru değil, ölçüm zamanlaması kusuru**ydu.

## Karşılaştırmalı canlı ölçüm (aynı commit)

| Zaman | Ölçüm | Sonuç |
| --- | --- | --- |
| 19:13:47 (CI) | 51 parça, 6 erişilemeyen | 9 işaret eksik → **çıkış 1** |
| 19:23:09 UTC (yerel, aynı commit) | 58 parça, 0 erişilemeyen | **21/21 işaret VAR** → çıkış 0 |
| 19:23:09 UTC | `https://foposophos.com` → 200 · `https://www.foposophos.com` → 200 | dağıtım sağlam |

## Düzeltme

PR #312'de sürüm doğrulama adımı sınırlı deneme döngüsüne kavuşmuştu (`for attempt in $(seq 1 12)`
+ `sleep 10`). **İşaret adımı bu korumadan yoksundu** — tek seferlik okuma yapıyordu. İki adım
böylece farklı ölçüm penceresi kullanıyordu.

Yeni adım:

```yaml
      - name: Verify live deployment
        run: |
          set -o pipefail
          live_url="$(node -e "process.stdout.write(require('./config/deploy-target.json').liveUrl)")"
          for attempt in $(seq 1 12); do
            echo "Canlı işaret kontrolü (${attempt}/12 deneme)…" | tee live-verification-attempt.log
            if node scripts/verify-live-deployment.mjs "${live_url}" | tee -a live-verification-attempt.log; then
              cp live-verification-attempt.log live-verification.log
              echo "✓ Canlı doğrulama ${attempt}. denemede başarılı."
              exit 0
            fi
            if [[ "${attempt}" -lt 12 ]]; then
              sleep 10
            fi
          done
          cp live-verification-attempt.log live-verification.log
          echo "::error::Canlı doğrulama 12 denemede de işaretleri bulamadı — canlı dağıtım eski."
          exit 1
```

Böylece yayılma yarışı **2 dakikaya kadar** soğurulur (12 × 10 sn); gerçek bir dağıtım hatası
(gerçekten eski sürüm) denemeler tükendiğinde yine kırmızıya düşer. Kapı zayıflatılmadı,
**ölçüm penceresi düzeltildi**.

## Koruyan sözleşme

`tests/deploy-live-marker-retry.test.mjs` (4 test) — `package.json` → `test:contracts` satırına eklendi:

1. İşaret kontrolü sınırlı sayıda denemeyle tekrarlanır (3–30 arası + `sleep`).
2. İşaretler bulununca adım yeşile döner (`exit 0` döngü içinde, `exit 1`'den önce).
3. Denemeler tükenince adım kırmızıya düşer (`::error::` + `exit 1`).
4. Adım gerçek doğrulama betiğini çağırmaya devam eder (kapı zayıflatılmıyor).

**Mutasyon kanıtı (ölü assertion yok):**

| Mutasyon | Kırılan test |
| --- | --- |
| Deneme döngüsü kaldırıldı | "canlı işaret kontrolü sınırlı sayıda denemeyle tekrarlanır" |
| `exit 1` kaldırıldı | "işaretler bulununca adım yeşile döner" + "denemeler tükenince iş akışı kırmızıya düşer" |
| Doğrulama betiğinin çağrısı kaldırıldı | "işaretler bulununca adım yeşile döner" + "işaret adımı gerçek doğrulama betiğini çağırmaya devam eder" |

Üç mutasyon da testi kırdı; dosya geri alınınca yeşil döndü.

## Düzeltme sonrası doğrulama (ölçüldü)

PR #315 squash merge → main `c87d866`. CI **#844** ve Deploy **#61** (run `48629837787`,
job `149450453376`) **yeşil**.

| Zaman | Olay | Sonuç |
| --- | --- | --- |
| 19:35:41 | sürüm doğrulama | ✓ Canlı sürüm doğrulandı: `72895964-7b66-4286-8831-9aada793a591` (1. deneme) |
| 19:35:41 | işaret kontrolü başladı | "Canlı işaret kontrolü (1/12 deneme)…" |
| 19:35:45 | işaret kontrolü bitti | 58 JS parçası, 0 erişilemeyen → **21/21 işaret VAR** → ✓ 1. denemede başarılı |
| — | koşu sonucu | **success** (0 hata) |

Yerel karşılık ölçümü 19:36:33 UTC: `https://foposophos.com` → 200, `https://www.foposophos.com` → 200,
`node scripts/verify-live-deployment.mjs https://foposophos.com` → 21/21 VAR, çıkış 0.

Bu koşuda kenar önbelleği zaten tazeydi (1. deneme yetti); düzeltmenin değeri, 19:13 teki gibi
yarışlarda **12 denemeye kadar** beklemesidir. Kapı, eski sürüm gerçekten canlıdaysa yine kırmızıya düşer.

## Ölçüm (yerel, bu düzeltmeden sonra)

- `npm run typecheck` → 0 hata
- `npm run test:contracts` → **1054/1054** (yeni sözleşme 4 test)
- `npm run lint` → 0 hata (9 mevcut uyarı)
- `npm run build:workers` → "Build complete" + "Validated Sites artifact"

Yerel: 10 Aralık 2026 · gönderen: MCode
