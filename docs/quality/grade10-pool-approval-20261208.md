# FEL.10.4.1 ve FEL.10.6.1 havuz onayı (9 Aralık 2026)

Öğretmen (Aytekin YILMAZ) **9 Aralık 2026**'da FEL.10.4.1 (bilgi felsefesi) ve FEL.10.6.1 (estetik ve
sanat felsefesi) görev havuzlarını onayladı. Onay kaydı `grade10PoolContentApproval` içine yazıldı;
bu iki çıktının A/B kapasitesi **2'den 8'e** çıktı. Onay, vaka onayından (`grade10CaseContentApproval`,
8 Aralık 2026) ayrı bir kayıttır: ikisi birbirinin yerine geçmez.

## Onayın açtığı kapı

| Çıktı | Havuz | Kayıt | Kapasite |
| --- | --- | --- | --- |
| FEL.10.4.1 | 4 bileşen × 30 = 120 görev | Aytekin YILMAZ, 2026-12-09 | 2 → **8** |
| FEL.10.6.1 | 4 bileşen × 30 = 120 görev | Aytekin YILMAZ, 2026-12-09 | 2 → **8** |

Kapı mekanizması aynıdır: onay kaydı yokken havuz üretime hiç girmez (kapasite 2), kayıt yazılınca
bileşen başına 10 şablon + 30 havuz görevi üretime girer (kapasite 8). Kapı, kayıt silinerek yeniden
sınanır (`tests/philosophy-grade10-pool-approval-gate.test.mjs`, `tests/philosophy-grade10-unit4-pool.test.mjs`,
`tests/philosophy-grade10-unit6-pool.test.mjs`).

## Kapı açılınca ortaya çıkan üç gerçek içerik hatası (ölçüldü, düzeltildi)

Onay kaydı yazılınca havuz görevleri ilk kez üretim yüzeyine girdi ve sözleşmeler üç gerçek hatayı
yakaladı. Bunlar taslaktan önce görünmüyordu; kapının işe yaramasının kanıtıdır.

### 1. Alıntı sadakati — 96 ihlal (10.4: 48, 10.6: 48)

Parite sözleşmesi şunu şart koşar: soru kökünde tırnak içinde verilen her ifade (≥25 karakter) metinde
**aynen** geçmelidir. Ölçüm 96 ihlal buldu: görev kökleri, vaka metninde bulunmayan tırnaklı ifadeler
taşıyordu (`Herkesi bağlayan estetik yargı imkânsız olduğu için estetik bir alan olamaz`,
`İki problem aslında tek problemdir`, `Elimdeki her şey doğrudur; yalnızca bazılarının doğru olduğunu
kanıtlayabiliyorum` vb.).

Düzeltme kuralı (iki kural, içerik ilkesi olarak):

1. **Metinden alıntı yapılan yer** → vakanın `context` metnindeki ifade birebir kullanılır.
   Örnek (10.6): `“Güzellik resmin kendisindedir”` → `“Bu resmin oranları ve renk uyumu ona güzellik
   veriyor; güzellik resmin kendisindedir”`.
2. **Analist cümlesi olan yer** (öğrencinin uydurduğu söz, yargı, tespit) → tırnak kullanılmaz;
   cümle düz metin olarak yazılır (`… diyen yargıyı değerlendiriniz`). Öğrenci, metinde bulunmayan
   bir ifadeyi tırnak içinde görmez.

Ölçüm sonrası: **10.4 → 0, 10.6 → 0** ihlal. Ayrıca 10.6 havuzunda bir yazım hatası bulundu
(`şeyları` → `şeyleri`) ve düzeltildi.

### 2. Uygulama görevlerinin bağlam sözleşmesi

`G` sözleşmesi, `"şu duruma uygulayınız"` diyen her kökte vakanın **kanonik** uygulama bağlamının
(`otherContextPrompt`) bulunmasını şart koşuyordu. Bu kural şablon görev için doğrudur; havuz
görevleri ise tasarım gereği **kendi durumunu** kökte taşır (`Tutarlılık ölçütünü şu örneğe
uygulayınız: …`). Kural iki aileyi karıştırıyordu ve 13 (10.6) + 12 (10.4) havuz görevini haksız
yere eliyordu.

Çözüm — sözleşme zayıflatılmadı, kapsamı açıkça ayrıldı:

- Kanonik bağlam kuralı **şablon görevde korunur** (`G` sözleşmesi değişmeden kaldı).
- Havuz görevlerinin talimat dili `"şu örneğe uygulayınız"` olarak ayrıldı; bu ayrım, iki görev
  ailesinin farkını kaynakta görünür kılar.
- Havuz düzeyine **yeni bir sözleşme** eklendi (`tests/philosophy-grade10-unit4-pool.test.mjs`,
  `tests/philosophy-grade10-unit6-pool.test.mjs`): uygulama görevi, uyguladığı malzemeyi kökünde
  taşır — ya kendi durumunu yazar (kalıptan sonra en az iki içerik kelimesi) ya da metne açıkça atıf
  yapar. Bu kural **mutasyonla kanıtlandı**: bir görevin durumu silinince kural kırılır (ölü
  güvence değil).

### 3. Kapasite beklentileri

Onaylı havuzla banka 10 şablon + 30 havuz görevi = bileşen başına 40 görev olur; ordinal sınırı
40'tan **160'a** çıkar. Bu nedenle:

- `tests/sociology-exam-parity.test.mjs` F8: 40 farklı soru → 160 farklı soru, kapasite hatası
  40. ordinalde değil **160.** ordinalde bekleniyor.
- Aynı dosyanın `G` bloğu: kapasite artık çıktıya göre değişir (`poolCapacity = { 'FEL.10.6.1': 160 }`).
- `tests/philosophy-grade10-unit3-pool.test.mjs`: FEL.10.4.1'in kapasitesi 2 → 8.

## Ölçüm (yerel, PR öncesi)

| Ölçüm | Sonuç |
| --- | --- |
| `npm run typecheck` | 0 hata |
| `npm run test:contracts` | **1006 / 1006** geçti |
| `npm run lint` | 0 hata (9 mevcut uyarı) |
| `npm run build` | başarılı |

## Canlı doğrulama

Canlı işaret kaydı (`scripts/live-deployment-markers.mjs`) artık **çoklu** onay dönemini taşıyor:
`APPROVAL_MARKERS` dizisinde 17 Ekim (#238) ve 9 Aralık (#301) kayıtları ayrı ayrı durur. Yeni onay
işareti `Aytekin YILMAZ` + `2026-12-09` çiftini arar; bu tarih kaynakta yalnız onay kaydında geçtiği
için canlıdaki varlığı doğrudan kanıttır.

## Canlı ölçüm (PR #301 sonrası)

| Ölçüm | Sonuç |
| --- | --- |
| PR | #301 → squash merge `3691871` (main) |
| Deploy (Cloudflare Workers) | başarılı, otomatik (main push) |
| `https://foposophos.com` | **200** |
| `https://www.foposophos.com` | **200** |
| Canlı işaret doğrulaması | 18/18 işaret **VAR** + 2 onay işareti **VAR** (#238 2026-10-17, #301 2026-12-09); çıkış kodu 0 |
| Kapasite (FEL.10.4.1, FEL.10.6.1) | 2 → **8** (sözleşmeyle ölçülür; canlıdaki onay işareti dağıtılan paketin bu kaydı taşıdığını kanıtlar) |


## Açık kalan (bu kaydın kapsamı dışında)

1. **FEL.10.3.1 havuzunda 74 benzer tırnak deseni** ölçüldü. Bu havuz 17 Ekim 2026'da onaylandı ve
   o tarihte alıntı sadakati sözleşmesi yoktu; deseni "öğrencinin uydurduğu söz" olduğu için sahte
   metin alıntısı sayılmaz. Yine de iki havuz arasında tutarsızlık vardır; düzeltme ayrı bir
   öğretmen incelemesine bırakıldı (onaylı içerik sessizce yeniden yazılmaz).
2. `codespace-potential-capybara-…` dalındaki 7 geçiş belgesinin port edilmesi hâlâ karar bekliyor.
