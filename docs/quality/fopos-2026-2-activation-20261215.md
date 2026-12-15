# FOPOS Felsefe 2026.2 — Aktivasyon Kaydı

**Tarih:** 15 Aralık 2026  
**Hedef paket:** `philosophy@2026.2`  
**Önceki varsayılan:** `philosophy@2026.1`  
**Durum:** `main` üzerinde birleştirildi; CI, Cloudflare dağıtımı ve canlı işaret doğrulaması başarılı.

## Kaynak

- Resmî MEB PDF: https://mufredat.meb.gov.tr/Dosyalar/2026518151339111-felsefed%C3%B6p.pdf
- Kullanıcı tarafından sağlanan dosya: `2026518151339111-felsefedöp(1).pdf`
- Sayfa sayısı: 76
- SHA-256: `26ada7a42aea65c5e2b1155a0b49c4fbf9d2fa30a59df46bfeeeaaf4cbb8b55f`
- Yüklenen PDF özeti, özgün MEB PDF için bağımsız denetim kaydında yer alan özetle birebir eşleşir.
- 13 Aralık bağımsız denetim kaydı korunmuştur. 15 Aralık kaynak ve katalog uzlaştırması ayrı `reconciliation_history` kaydındadır.

## Program kapsamı

| Kapsam | 10. sınıf | 11. sınıf | Toplam |
|---|---:|---:|---:|
| Ünite | 9 | 6 | 15 |
| Öğrenme çıktısı | 10 | 12 | 22 |
| Öğretim saati | 68 | 68 | — |
| Okul temelli planlama | 4 | 4 | — |
| Yıllık toplam | 72 | 72 | — |

## Uygulama değişiklikleri

- `philosophy@2026.2` paketi `ACTIVE / VERIFIED` olarak tanımlandı.
- Resmî kaynak kimliği `meb:philosophy:2026-2` kaynak kayıt defterine eklendi.
- Felsefe çalışma zamanının varsayılanı 2026.2 oldu.
- Ders Tasarım Stüdyosu için açık, sürümlenmiş 2026.2 katalog bağı eklendi. 22 çıktı kodu ve süreç bileşeni sayısı aynı kaldığından, denetlenmiş 80 dakikalık alan-özgü akışlar sürüm bağıyla yeniden kullanılır; 2026.2 kaynak metni ve süreç bileşenleri paketten yüklenir.
- Yıllık plan, standart/BEP sınav üretimi ve belge/sınav regresyon fikstürleri 2026.2'yi kabul eder.
- 2026.1 paketi, açık sürüm seçimiyle geriye dönük uyumluluk için korunur.
- Eski denetim kayıtları yeniden yazılmaz.

## Aktivasyon ve sınır

Kullanıcının açık talebi 2026.2 varsayılan çalışma zamanına geçiş yetkisi olarak alındı. Bu kayıt, MEB'in pedagojik onayı anlamına gelmez; FOPOS'un kaynak doğrulaması ve ürün içi pedagojik akış sözleşmelerine ilişkin teknik doğrulamasıdır.

Kod tarafındaki aktivasyon kapısı açılmıştır. PR #353 birleştirilmiş; main CI #988 ve Cloudflare Workers Deploy #99 başarıyla tamamlanmıştır. Worker sürümü `cff58f77-7ebd-4a39-b73d-9689e7970fb9` canlı olarak doğrulanmış, `philosophy@2026.2=enabled` işareti derlenmiş JavaScript varlığında bulunmuş ve canlı denetleyici tüm işaretleri doğrulamıştır.

## Dağıtım kanıtı

- PR: https://github.com/aytigin-netizen/FOPOS/pull/353 — birleştirildi.
- Merge commit: `35f4dc6dd9e85ae64acbbf9af094b066ad6eabda`.
- Main CI #988: başarılı.
- Cloudflare Workers Deploy #99: başarılı.
- Canlı adres: https://foposophos.com
- Worker sürümü: `cff58f77-7ebd-4a39-b73d-9689e7970fb9`.
- Canlı işaret: `philosophy@2026.2=enabled` — doğrulandı.

## Korunan varsayılanlar

- Felsefe: 2026.2
- Sosyoloji: 2026.1
- Psikoloji: 2026.1
- Mantık: 2026.1
