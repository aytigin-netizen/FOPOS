# FEL.10.5.1 vaka onayı (9 Aralık 2026)

İnceleme paketi (`docs/quality/grade10-case-review-10-5-20261209.md`, PR #306) FEL.10.5.1 vaka
metnini öğretmen onayına sundu. 9 Aralık 2026'da **onaylandı**. Kayıt,
`grade10CaseContentApproval` (`app/modules/exam-builder/philosophy-early-units-2026.ts`) içine
yazıldı: **Aytekin YILMAZ, 9 Aralık 2026**.

## Onayla birlikte yapılanlar

| İş | Dosya |
| --- | --- |
| Onay kaydı (`FEL.10.5.1` → `2026-12-09`) | `app/modules/exam-builder/philosophy-early-units-2026.ts` |
| Başlıktaki "öğretmen incelemesi bekliyor" notunun onay notuyla değiştirilmesi | `app/modules/exam-builder/philosophy-cases-10-5.ts` |
| Sözleşme: üç kayıt + üretim kapsaması | `tests/philosophy-grade10-case-approval.test.mjs` |
| **Kör noktanın kapatılması:** not taraması küçük/büyük harf duyarsız yapıldı | `tests/philosophy-grade10-case-approval.test.mjs` |

Kör nokta kaydı: önceki test yalnız büyük harfli "ÖĞRETMEN İNCELEMESİ BEKLİYOR" dizisini tarıyordu;
10.5 dosyasındaki küçük harfli not bu yüzden yakalanmıyordu ve testin yeşili yanıltıcıydı.
Tarama `/öğretmen incelemesi bekliyor/i` biçiminde harf duyarsız hale getirildi; tüm vaka
dosyalarında bekleyen not kalmadığı doğrulandı.

## Onayın niteliği

Vaka onayı **havuz onayı değildir**: vaka metni onaylıdır ama FEL.10.5.1 havuzu
`grade10PoolContentApproval` kaydı yazılmadan üretime girmez ve A/B kapasitesi 2'de kalır.
Sıradaki adım: FEL.10.5.1 havuz taslağı (4 bileşen × 30 özgün görev), PR #301'de sabitlenen üç
kuralla (birebir alıntı disiplini, havuz-bağlam sözleşmesi ayrımı, ordinal kapasite güncellemesi).

Sıra (P2 planı): ~~10.4~~ → ~~10.6~~ → **10.5 (vaka onayı tamam)** → 10.7 → 10.8 → 10.9 →
(10.1.1 / 10.2.1 / 10.2.2 jenerik yuvalar). Açık içerik maddesi: FEL.10.3.1 havuzundaki 74 benzer
tırnak deseni (onaylı içerik, ayrı inceleme).

Yerel: 9 Aralık 2026 · gönderen: MCode
