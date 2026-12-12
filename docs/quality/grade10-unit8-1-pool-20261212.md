# FEL.10.8.1 görev havuzu — taslak (12 Aralık 2026)

FEL.10.8.1 (Din felsefesi) çıktısının görev havuzu **taslak** olarak yazıldı. Bu kayıt,
içeriğin öğretmen onayına sunulduğu dosyanın kendisidir; onay kaydı `grade10PoolContentApproval`
içine yazılana kadar havuz üretime girmez ve A/B kapasitesi 2'de kalır.

## Ölçü

| Ölçüm | Değer |
| --- | --- |
| Bileşen | 4 (kavram · problem · değerlendirme · inceleme) |
| Görev | 4 × 30 = **120** |
| Düzey dağılımı | bileşen başına düzey başına 6 (anlama · uygulama · çözümleme · değerlendirme · oluşturma) |
| Şablon görev | 10 (dokunulmadı; vakanın kendi görev geçersiz kılmaları da korundu) |
| A/B kapasitesi | 2 (onay yok; üretimde 2'de kalır) |

FEL.10.3.1, FEL.10.4.1, FEL.10.5.1, FEL.10.6.1 ve FEL.10.7.1 havuzlarıyla aynı düzen ve aynı ölçek.

## İçerik ilkeleri

1. **Aynı kalıbın çoğaltılmaması.** 120 görevin her biri kendi durumunu ve kendi anahtarını taşır;
   havuz kökleri ile anahtarları bileşen başına 40 farklı kök ve anahtar olarak benzersizdir.
2. **Vakaya bağlılık.** Görevler FEL.10.8.1 vakasının durumuna bağlıdır: okul gezisinde gece
   gökyüzünü izleyen üç öğrenci, yıldızların ve gezegenlerin düzenli hareketi, Deniz'in düzenden
   Tanrı'ya geçişi, Ekin'in gerekçe göremeyişten karar vermemesi ve Fidan'ın imanı güven sayması.
3. **Kapsam dışına çıkılmaması.** Evrenin sonluluğu/sonsuzluğu, ruhun ölümsüzlüğü, mucize,
   vahiy ve ibadet vakanın kapsam notunda dışarıdadır; görevlerde bağımsız olarak işlenmez.
   Düşünür adı yoktur.
4. **Kesin kanıt iddiası yok.** Değerlendirme anahtarları gerekçeli alternatif yanıtları kabul eder
   ("Gerekçeli değerlendirmeler kabul edilir").
5. **Alıntı sadakati.** Köklerdeki tırnaklı 25 karakterden uzun ifadeler vaka metninden birebir
   alınmıştır; analist cümlesi tırnaksız yazılmıştır (PR #301 kuralı). Sözleşme testi bunu ölçer.
   Yazım sırasında 12 kökte birebir olmayan tırnak bulundu ve tırnaksız ya da birebir biçime
   getirildi; test bu düzeltmeleri geçmiştir.
6. **Uygulama görevinde malzeme kökte.** Her uygulama görevi kendi durumunu kökünde taşır
   (sözleşme testi "malzeme kökte" kuralıyla ölçer).
7. **Öğretmen tarafı malzeme atfı yok.** Vakanın düşünce deneyi, karşılaştırması, tanım eleştirisi,
   gündelik örnek istemi ve değerlendirme ölçütleri öğretmen tarafındadır; görev kökleri bunları
   "metindeki" diye göstermez. Sözleşme: `tests/pool-fidelity-contract.test.mjs` (K3).

## TYMM izi (F10_U8)

| Unsur | Kodlar |
| --- | --- |
| Alan becerisi | SBAB14. Felsefi Muhakeme |
| Eğilimler | E3.2 Odaklanma · E3.7 Sistematiklik · E3.10 Eleştirel Bakma |
| Değerler | D3 Çalışkanlık · D10 Mütevazılık · D14 Saygı · D16 Sorumluluk · D20 Yardımseverlik |
| Okuryazarlık | OB1 Bilgi Okuryazarlığı |
| Süreç bileşeni | a (kavram) · b (problem) · c (değerlendirme) · ç (inceleme) |

İz, `app/data/felsefe_curriculum_2026.json` → `grades['10'].units[F10_U8].competency_framework`
kanonik verisiyle karşılaştırılır; kod listesi kendi sabitimizden değil, kanonik veriden okunur.
Kanonik okuryazarlık listesi bu ünitede tek kodludur (OB1); bu yüzden bileşen başına okuryazarlık
esniği listenin uzunluğuyla sınırlıdır (ölçüt kuralda yazılıdır).

## Sözleşme ve ölçüm

- Sözleşme: `tests/philosophy-grade10-unit8-pool.test.mjs` (11 test) — `package.json` →
  `test:contracts` satırına eklendi.
- Sadakat sözleşmesi genişletildi: `tests/pool-fidelity-contract.test.mjs` → K1/K2/K3 artık
  FEL.10.8.1 havuzunu da kapsar (K1 yakın-tekrar, K2 alıntı sadakati, K3 metin atfı).
- Yerel ölçüm: **1069/1069** sözleşme (11 test bu dosyadan), typecheck temiz, lint 0 hata.
- Kapı: `tests/philosophy-grade10-pool-approval-gate.test.mjs` hâlâ `FEL.10.8.1` için
  `production.variantPoolFor(['FEL.10.8.1']) === 2` bekliyor; bu dosya onay kaydı eklemediği için
  kapı kapalı kalır. Sözleşme testinin kendisi kapının kapalı olduğunu da doğrular:
  `philosophyPoolApproved('FEL.10.8.1')` false, `philosophyCaseCapacity('FEL.10.8.1')` 2.

## Karar gereken

- FEL.10.8.1 görev havuzu **onaylanıyor mu**?
- Onaylanırsa: `grade10PoolContentApproval` içine `FEL.10.8.1` kaydı yazılır (onaylayan ve
  tarih), sözleşme testi kayıt listesi bu çıktıyla güncellenir, sürüm temeli tazelenir →
  üretimde A/B kapasitesi **2 → 8**.
- Sıradaki adım: FEL.10.9.1 havuz taslağı (4 bileşen × 30 = 120 görev), sonra jenerik yuvalar
  (FEL.10.1.1 / 10.2.1 / 10.2.2).

Yerel: 12 Aralık 2026 · gönderen: MCode
