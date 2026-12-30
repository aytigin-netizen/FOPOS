# Felsefe sınav kâğıdında soru tekrarı — kök neden ve düzeltme (30 Aralık 2026)

## Belirti

Felsefe dersi için sınav kâğıdı basıldığında sorular tekrarlanıyor. Ekli örnek: 10. sınıf
Felsefe 1. dönem 1. yazılı A kitapçığı (8 soru: FEL.10.2.1×2, FEL.10.2.2×3, FEL.10.3.1×3).

## Ölçüm (kanıt)

Ölçüm aracı: `scripts/measure-question-repetition.mjs` (tek komutla çalışır).

```
node --experimental-strip-types scripts/measure-question-repetition.mjs
```

30 Aralık 2026 ölçümü (main @ 25aeca7):

| Kapsam | havuz | farklı kâğıt | 1. kazımdan sonraki üretim |
|---|---|---|---|
| 10-A öğretmen kâğıdı (10.2.1 + 10.2.2 + 10.3.1) | 2 | **1** | 8/8 soru birebir aynı |
| 10. sınıf tam kapsam | 2 | **1** | 22/22 soru birebir aynı |
| 11. sınıf tam kapsam | 2 | **1** | 26/26 soru birebir aynı |
| yalnız FEL.10.3.1 | 8 | 4 | havuz tükendi; daha önce basılan bant döner |

Canlı doğrulama (foposophos.com, `/assets/ExamBuilder-D8ZN4fvT.js`, 1.695.568 bayt): canlı pakette
10.2.2 odak metinleri ("Yağış olursa cuma günkü açık hava etkinliği…", "atlas bir okul kitabıdır"),
10.2.1 havuz görevleri ve "Kullanılmamış soru havuzu tükendi" yolu VAR → canlı site bu dar
bankayla çalışıyor; şikâyet canlıda da geçerli.

## Kök neden

Sınav havuzu, seçimdeki çıktıların **en düşük** varyant kapasitesidir
(`philosophyVariantPoolFor`: `2 × floor(min(düzey başına görev sayısı) / 2)`).

Felsefenin 22 çıktısından üçü düzey başına yalnız **2** görev taşıyordu:

| Çıktı | Bileşen | Düzey başına görev | Havuz | Farklı A/B kâğıdı |
|---|---|---|---|---|
| FEL.10.1.1 | 5 | 2 | 2 | 1 |
| FEL.10.2.2 | 3 | 2 | 2 | 1 |
| FEL.11.3.2 | 3 | 2 | 2 | 1 |

Bu üçünden biri kapsama girdiğinde **belirtkedeki tüm havuz 2'ye düşüyor**: kâğıtta yalnız bir
A/B çifti üretilebiliyor. Havuz tükünce uygulama "Önceki sorularla sınav oluştur" yolunu açıyor;
bu yol `planExamReservation` içinde `reuseRound % (maxRound - width + 1)` ile **tek bantlı
havuzda daima 0. banda** dönüyor, yani ikinci kazımada önceki kâğıdın **birebir aynısı**
basılıyor (ölçüm: 8/8, 22/22, 26/26 soru aynı).

İkinci sonuç: A kitapçığı ile B kitapçığı aynı ölçüde yakın sorular taşıyor. 10.2.1 ve 10.2.2
için A/B çiftleri %66–%74 sözcük örtüşmesi taşıyor (ölçüm: token Jaccard), 10.3.1 için %6–%15.
Bunun nedeni de aynı: bu iki çıktının bankası tek bir odak üzerine yazılmış iki paralel görev
çiftinden ibaret.

## Düzeltme

### 1. İçerik (asıl düzeltme)

Dar çıktıların görev havuzları, mevcut 10.2.1 havuzuyla aynı ölçekte genişletildi:
bileşen başına 30 özgün görev (düzey başına 6) → düzey başına kapasite 8 → havuz 8 →
**4 farklı A/B kâğıdı**.

| Yeni dosya | Çıktı | Bileşen | Görev |
|---|---|---|---|
| `philosophy-grade10-unit1-pool-2026.ts` | FEL.10.1.1 | 5 | 150 |
| `philosophy-grade10-unit22-pool-2026.ts` | FEL.10.2.2 | 3 | 90 |
| `philosophy-grade11-unit32-pool-2026.ts` | FEL.11.3.2 | 3 | 90 |

### 2. Davranış (sessiz çökmenin yerine açık bilgi)

- `planExamReservation` artık `identical` alanını döndürüyor: havuzda **tek bant** varsa
  yeniden kullanımın birebir aynı kâğıdı üreteceği bilinir.
- Arayüz bu durumda susmaz: hangi çıktının havuzu daraltıtığını adıyla söyler
  ("Kapsamı sınırlayan çıktı: FEL.10.2.2") ve kâğıdın önceki kâğıtla birebir aynı olacağını
  baştan bildirir; çözüm yolunu (dar çıktıyı kapsamdan çıkarmak) söyler.

### 3. Sözleşme

Yeni test: `tests/philosophy-question-repetition.test.mjs` (CI `test:contracts` satırına eklendi).

- S1 — hiçbir felsefe çıktısı tek A/B çiftine düşmez (havuz ≥ 8).
- S2 — dar çıktı kapsamdan çıkarılınca kapasite artar (öğretmenin çözüm yolu).
- S3 — tek bantlı havuzda "birebir aynı" durumu bildirilir.
- S4 — dört farklı A/B kâğıdı birbirinin birebir aynı sorusunu içermez (64 soru, 64 farklı).

## Kapsam dışı bırakılanlar

- **A/B yakın-ayni çiftler (%66–%74)** bilinçli tasarımdır: proje kuralı "aynı düzeyde iki
  paralel A/B görevi" kabul eder. Bu, soru tekrarı değil, paralel kitapçık pratiğidir; ölçüm
  aracı bunu ayrı bir satırda raporlar.
- **Erken ünite havuz genişletmeleri** onay kapısına tabi değildir (10.2.1 ve 11.3.1 havuzlarıyla
  aynı durum: `grade10PoolContentApproval` yalnız vaka havuzları için geçerlidir). Yeni görevler
  yine de öğretmen incelemesine açıktır.
