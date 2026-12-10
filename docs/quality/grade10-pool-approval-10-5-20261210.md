# FEL.10.5.1 havuz onayı (10 Aralık 2026)

Öğretmen (Aytekin YILMAZ) **10 Aralık 2026**'da FEL.10.5.1 (ahlak felsefesi) görev havuzunu onayladı.
Onay kaydı `grade10PoolContentApproval` içine yazıldı; bu çıktının A/B kapasitesi **2'den 8'e** çıktı.
Onay, vaka onayından (`grade10CaseContentApproval`, 9 Aralık 2026) ayrı bir kayıttır: ikisi birbirinin
yerine geçmez.

## Onayın açtığı kapı

| Çıktı | Havuz | Kayıt | Kapasite |
| --- | --- | --- | --- |
| FEL.10.5.1 | 4 bileşen × 30 = 120 görev | Aytekin YILMAZ, 2026-12-10 | 2 → **8** |

Kapı mekanizması aynıdır: onay kaydı yokken havuz üretime hiç girmez (kapasite 2), kayıt yazılınca
bileşen başına 10 şablon + 30 havuz görevi üretime girer (kapasite 8). Kapı, kayıt silinerek yeniden
sınanır (`tests/philosophy-grade10-pool-approval-gate.test.mjs`, `tests/philosophy-grade10-unit5-pool.test.mjs`).

## Kapı açılınca yakalanan iki gerçek içerik hatası (ölçüldü, düzeltildi)

Onay kaydı yazılınca havuz görevleri ilk kez üretim yüzeyine girdi ve sözleşmeler iki gerçek hatayı
yakaladı (10.4/10.6'daki kalıbın devamı; taslaktan önce görünmüyordu).

### 1. Alıntı sadakati — 6 ihlal

Parite sözleşmesi (PR #301 kuralı): soru kökünde tırnak içinde verilen her ifade (≥25 karakter) vaka
metninde **aynen** geçmelidir; analist cümlesi ise tırnaksız yazılır. Ölçüm 6 ihlal buldu, iki ailede:

- **Metinden alıntı → birebir yapıldı (3):** `Herkes için geçerli, değişmeyen bir ahlak yasası vardır`
  (küçük harfle başlayan kesiti birebir değil), `Yalan her yerde kötü sayılır` ve `yalan her yerde
  kötü sayılır` (önermenin parafrazı) → vaka metnindeki birebir ifadeyle değiştirildi
  (`Dünyanın her yerinde yalan söylemek kötü sayılır…`).
- **Analist yargısı → tırnaksız yazıldı (3):** `Evrensel yasa problemi çözülmeden özgürlük problemi
  çalışılamaz`, `herkes bu kitabı okuyor, demek ki kitap iyidir`, `Bu kural hiçbir toplumda yoktur`
  → metinde bulunmayan bu ifadeler tırnak olmadan, 10.4/10.6 kalıbıyla (`şunu söylüyor:` /
  `iddiası, … nasıl sınanır?`) yeniden yazıldı.

Ölçüm sonrası: **0** ihlal.

### 2. Permütasyon beklentisi taslak düzeninde kalmıştı

`G FEL.10.5.1` parite testi, vicdan görevinin her düzeyin 40 ordinalinde tam bir kez çıktığını ölçüyordu.
Bu beklenti taslak düzene göredir: banka bileşen başına 10 girdiyken 40 ordinal bankanın tamamını tarar.
Onaylı banka 40 girdidir (10 şablon + 30 havuz); düzey sıralı bankada 40 ordinal yalnız ilk 10 girdiyi
tarar ve vicdan görevi (`create`) bu taramaya düşmez. Test, kapının açtığı düzeni ölçecek şekilde
güncellendi: vicdan görevi `create`, belirlenme–zorlama görevi (`evaluate`) kendi düzeylerinin 40
ordinalinde tam bir kez çıkar. Kapasite beklentisi de `poolCapacity` içine yazıldı: `FEL.10.5.1 → 160`.

## Canlı doğrulama

`scripts/live-deployment-markers.mjs` içindeki `APPROVAL_MARKERS` dizisine 10 Aralık 2026 kaydı eklendi.
Yeni onay işareti `Aytekin YILMAZ` + `2026-12-10` çiftini arar; bu tarih kaynakta yalnız onay kaydında
geçtiği için canlıdaki varlığı doğrudan kanıttır.

## Canlı ölçüm (PR #309 sonrası)

| Ölçüm | Sonuç |
| --- | --- |
| PR | #309 → merge `0835dae` (main) |
| CI (main push) | başarılı |
| Deploy (Cloudflare Workers) | başarılı, otomatik (main push) |
| `https://foposophos.com` | **200** |
| `https://www.foposophos.com` | **200** |
| Canlı işaret doğrulaması | 21/21 işaret **VAR** (18 içerik + 3 onay: #238 2026-10-17, #301 2026-12-09, #309 2026-12-10); 58 JS parçası indirildi; çıkış kodu 0 |

## Ölçüm (yerel)

- `npm run typecheck` → 0 hata
- `npm run test:contracts` → **1023/1023**
- `npm run lint` → 0 hata (9 mevcut uyarı)
- `npm run build` → başarılı

## Kayıtlar

- `durum.md`, `devir.md`
