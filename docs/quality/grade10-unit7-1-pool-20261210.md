# FEL.10.7.1 görev havuzu — taslak (10 Aralık 2026)

FEL.10.7.1 (Siyaset felsefesi) çıktısının görev havuzu **taslak** olarak yazıldı. Bu kayıt,
içeriğin öğretmen onayına sunulduğu dosyanın kendisidir; onay kaydı `grade10PoolContentApproval`
içine yazılana kadar havuz üretime girmez ve A/B kapasitesi 2'de kalır.

## Ölçü

| Ölçüm | Değer |
| --- | --- |
| Bileşen | 4 (kavram · problem · değerlendirme · inceleme) |
| Görev | 4 × 30 = **120** |
| Düzey dağılımı | bileşen başına düzey başına 6 (anlama · uygulama · çözümleme · değerlendirme · oluşturma) |
| Şablon görev | 10 (dokunulmadı; vakanın kendi görev geçersiz kılmaları da korundu) |
| Onaylı havuzla A/B kapasitesi | 2 → **8** (onay yok; üretimde 2'de kalır) |

FEL.10.3.1, FEL.10.4.1, FEL.10.5.1 ve FEL.10.6.1 havuzlarıyla aynı düzen ve aynı ölçek.

## İçerik ilkeleri

1. **Aynı kalıbın çoğaltılmaması.** 120 görevin her biri kendi durumunu ve kendi anahtarını taşır;
   havuz kökleri ile anahtarları 120'de 120 benzersizdir.
2. **Vakaya bağlılık.** Görevler FEL.10.7.1 vakasının durumuna bağlıdır: kar fırtınasında mahsur
   kalan yüz kişilik dinlenme tesisi, ortada yetkili bulunmaması, ilk gece kuralı koyan yolcu,
   beşinci gün söylenen "burada böyle yapılır", gönüllü nöbet listesi, Ayşe'nin güçten doğan uyma
   borcu görüşü, Bora'nın onaydan doğan uyma borcu görüşü ve Ceren'in ideal düzen (ütopya) ölçütü.
3. **Kapsam dışına çıkılmaması.** Devlet biçimleri ve meşruiyet kuramlarının tarihsel ayrıntısı
   vakanın kapsam notunda dışarıdadır; görevlerde bağımsız olarak işlenmez. Düşünür adı yoktur.
4. **Kesin kanıt iddiası yok.** Değerlendirme anahtarları gerekçeli alternatif yanıtları kabul eder
   ("Gerekçeli değerlendirmeler kabul edilir" / "Her iki yanıt da gerekçeliyse kabul edilir").
5. **Alıntı sadakati.** Köklerdeki tırnaklı 25 karakterden uzun ifadeler vaka metninden birebir
   alınmıştır; analist cümlesi tırnaksız yazılmıştır (PR #301 kuralı). Sözleşme testi bunu ölçer.
6. **Uygulama görevinde malzeme kökte.** "Şu duruma uygulayınız" kalıbı kullanılmamıştır; her
   uygulama görevi kendi durumunu kökünde taşır (sözleşme testi "malzeme kökte" kuralıyla ölçer).
7. **Şablon görevle çakışma yok.** Havuz kökleri mevcut 10 şablon görevin köklerinden ayrıdır;
   sözleşme testi bileşen başına 40 farklı kök ve anahtar sayarak bunu ölçer.

## TYMM izi (F10_U7)

| Unsur | Kodlar |
| --- | --- |
| Alan becerisi | SBAB14. Felsefi Muhakeme |
| Eğilimler | E3.3 Yaratıcılık · E3.5 Açık Fikirlilik · E3.7 Sistematiklik · E3.10 Eleştirel Bakma |
| Değerler | D1 Adalet · D3 Çalışkanlık · D16 Sorumluluk · D19 Vatanseverlik |
| Okuryazarlık | OB1 Bilgi Okuryazarlığı · OB6 Vatandaşlık Okuryazarlığı |
| Süreç bileşeni | a (kavram) · b (problem) · c (değerlendirme) · ç (inceleme) |

İz, `app/data/felsefe_curriculum_2026.json` → `grades['10'].units[F10_U7].competency_framework`
kanonik verisiyle karşılaştırılır; kod listesi kendi sabitimizden değil, kanonik veriden okunur.
Dört eğilim, dört değer ve iki okuryazarlık becerisinin tamamı havuzda kullanılır; her bileşende
en az iki farklı eğilim, değer ve okuryazarlık becerisi vardır.

## Sözleşme ve ölçüm

- Sözleşme: `tests/philosophy-grade10-unit7-pool.test.mjs` (11 test) — `package.json` →
  `test:contracts` satırına eklendi.
- Yerel ölçüm: **1037/1037** sözleşme (11 test bu dosyadan), typecheck temiz.
- Kapı: `tests/philosophy-grade10-pool-approval-gate.test.mjs` hâlâ `FEL.10.7.1` için
  `production.variantPoolFor(['FEL.10.7.1']) === 2` bekliyor; bu dosya onay kaydı eklemediği için
  kapı kapalı kalır. Sözleşme testinin kendisi kapının kapalı olduğunu da doğrular:
  `philosophyPoolApproved('FEL.10.7.1')` false, `philosophyCaseCapacity('FEL.10.7.1')` 2.
- Mutasyon kanıtı: iz alanının kaldırılması, bir alıntının bozulması, uygulama görevindeki
  malzemenin silinmesi, değerlendirme anahtarındaki kabul ifadesinin bozulması ve onay kaydının
  eklenmesi — beşi de ilgili sözleşme testini kırmıştır; bozmalar geri alınınca yeşil dönmüştür.

## Sıradaki adım

Öğretmen havuz onayı: onay gelirse `grade10PoolContentApproval` içine `FEL.10.7.1` kaydı yazılır,
kapasite 2 → 8 çıkar, merge + deploy + canlı ölçüm yapılır. Sıra (P2 planı): ~~10.4~~ → ~~10.6~~ →
~~10.5~~ → **10.7 (havuz taslağı hazır)** → 10.8 → 10.9 → (10.1.1 / 10.2.1 / 10.2.2 jenerik yuvalar).

Yerel: 10 Aralık 2026 · gönderen: MCode