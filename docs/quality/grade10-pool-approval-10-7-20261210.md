# FEL.10.7.1 havuz onayı (10 Aralık 2026)

Öğretmen (Aytekin YILMAZ) **10 Aralık 2026**'da FEL.10.7.1 (siyaset felsefesi) görev havuzunu onayladı.
Onay kaydı `grade10PoolContentApproval` içine yazıldı; bu çıktının A/B kapasitesi **2'den 8'e** çıktı.
Onay, vaka onayından (`grade10CaseContentApproval`, 10 Aralık 2026) **ayrı** bir kayıttır: ikisi birbirinin
yerine geçmez, ikisi de açıktır.

## Onayın açtığı kapı

| Çıktı | Havuz | Kayıt | Kapasite |
| --- | --- | --- | --- |
| FEL.10.7.1 | 4 bileşen × 30 = 120 görev | Aytekin YILMAZ, 2026-12-10 | 2 → **8** |

Kapı mekanizması 10.4/10.5/10.6 ile aynıdır: onay kaydı yokken havuz üretime hiç girmez (kapasite 2),
kayıt yazılınca bileşen başına 10 şablon + 30 havuz görevi üretime girer (kapasite 8). Kapı, kayıt
silinerek yeniden sınanır (`tests/philosophy-grade10-pool-approval-gate.test.mjs`,
`tests/philosophy-grade10-unit7-pool.test.mjs`).

## Kapı açılınca yakalanan gerçek içerik kusurları (ölçüldü, düzeltildi)

Onay kaydı yazılınca havuz görevleri ilk kez üretim yüzeyine girdi ve **kalıcı** bir sözleşme
(`tests/pool-fidelity-contract.test.mjs`) üç kuralı ölçtü. Ölçüm kapsamı: **600 görev**
(10.3.1 / 10.4.1 / 10.5.1 / 10.6.1 / 10.7.1 havuzları).

| Ölçüm | Sonuç |
| --- | --- |
| K1 — yakın-tekrar (4-gram Jaccard < 0.45; şablon bankası + vaka override) | 0 ihlal (kalan: 0) |
| K2 — metne yöneltilen alıntı vaka metninde birebir | 11 **geçersiz alıntı** bulundu → düzeltildi → 0 |
| K3 — metinde olmayan öğretmen tarafı malzemeye "metinde" atfı | 23 **hatalı atıf** bulundu → düzeltildi → 0 |
| Yeniden yazılan görev | **34** (düzey, sıra ve TYMM izi korundu) |

Hatalı dağılım (çıktı başına): 10.3.1 → 2 · 10.4.1 → 11 · 10.5.1 → 3 · 10.6.1 → 21 · **10.7.1 → 0**.
Yani yeni onaylanan havuz kendi içinde temizdi; kusurlar daha önce onaylanan havuzlarda birikmişti.
Onaylı içerik sessizce değiştirilmedi: her düzeltme ölçüldü, düzeltildi ve kayda geçti.

### Mutasyon kanıtı

| Mutasyon | Kırılan kural |
| --- | --- |
| Metinde olmayan yöneltilmiş alıntı eklendi | K2 |
| "metindeki düşünce deneyi" gibi metinde olmayan atıf eklendi | K3 |
| Şablon kopyası eklendi | K1 |

Üç mutasyon da ilgili kuralı kırdı; bozmalar geri alınınca yeşil döndü.

## Envanter tabanı düzeltmesi (yan ölçüm hatası)

"FEL.10.1.1 / 10.2.1 / 10.2.2'te 100 jenerik yuva kalıyor" kaydı bir **ölçüm hatasıydı**.
Envanter betiği tabanı `earlyUnitTasks({...focus, tasks: undefined})` ile kuruyordu; bu çağrı da odak
başına özel görevleri uyguladığı için taban üretimle aynıydı. Saf jenerik banka
`genericEarlyUnitTasks()` olarak ayrıldı; **davranış değişmedi** (önce/sonra çıktı JSON birebir aynı).

Yeni ölçüm: `genericStem` **100 → 0**, `outcomesWithPendingSlots` → **[ ]**. Yani 160 yuvanın
**0'ı** jenerik; "100 jenerik yuva" işi bekleyen iş listesinden düştü. Koruyan sözleşme:
`tests/early-exam-template-baseline.test.mjs` (4 test).

## Canlı ölçüm (PR #314 merge sonrası)

| Ölçüm | Değer |
| --- | --- |
| PR | #314 → merge `5fec2be` (main) |
| CI (main push) | başarılı (run #842) |
| Deploy (run #60) | koşu **kırmızı** oldu — ölçüm zamanlaması kusuru, dağıtım kusuru değil (bkz. `docs/quality/deploy-live-marker-propagation-20261210.md`) |
| Canlı doğrulama (19:23:09 UTC) | **21/21 işaret VAR**, 58 JS parçası, 0 erişilemeyen, çıkış kodu 0 |
| Kapı düzeltmesi | PR #315 → merge `c87d866` (main) → CI #844 **yeşil**, Deploy #61 **yeşil** |
| Canlı Workers sürümü | `72895964-7b66-4286-8831-9aada793a591` (sürüm doğrulama 1. denemede, işaret doğrulama 1. denemede eşleşti) |
| Canlı doğrulama (19:36:33 UTC) | **21/21 işaret VAR**, çıkış kodu 0 |
| `https://foposophos.com` | **200** |
| `https://www.foposophos.com` | **200** |
| Onay işareti | "Aytekin YILMAZ" + **2026-12-10** çifti canlıda (bu kaydın kendisi) |

## Ölçüm (yerel)

- `npm run typecheck` → 0 hata
- `npm run test:contracts` → **1054/1054**
- `npm run lint` → 0 hata (9 mevcut uyarı)
- `npm run build:workers` → başarılı

## Kayıtlar

- `durum.md`, `devir.md`
- `docs/quality/pool-fidelity-contract-20261210.md`
- `docs/quality/deploy-live-marker-propagation-20261210.md`

Yerel: 10 Aralık 2026 · gönderen: MCode
