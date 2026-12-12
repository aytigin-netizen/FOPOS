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

## Karar (12 Aralık 2026) ve kapının açılması

**Onay verildi.** Öğretmen FEL.10.8.1 görev havuzunu 12 Aralık 2026'da onayladı. Kayıt
`grade10PoolContentApproval` içine yazıldı:

```
'FEL.10.8.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
```

Kapı açıldığı için bu çıktının üretimdeki **A/B kapasitesi 2 → 8** oldu (160 ordinal).

### Kapı açılınca yakalanan iki gerçek hata

1. **Bileşenler arası tekrar (K1 sözleşmesinin görmediği boşluk).** Beş görev kökü iki bileşende
   birebir aynı yazılmıştı (bileşen 2 değerlendirme ↔ bileşen 3 inceleme). Kapasite testi bunu
   "160 beklenirken 155 farklı metin" olarak yakaladı. K1 yalnız şablon bankası ve vaka override'ı
   karşılaştırır; havuz içi tekrarı görmez. Beş kök ve bir anahtar yeniden yazıldı (120/120 benzersiz).
   Boşluk kapatıldı: sadakat sözleşmesine **K4 — havuz kökleri ve anahtarları tüm havuzda
   (bileşenler arası dahil) benzersizdir** kuralı eklendi; kural altı onaylı havuzun tamamında geçerli.
2. **G permütasyon beklentisi taslak düzeninde kalmıştı.** `tests/sociology-exam-parity.test.mjs`
   içindeki `poolCapacity` haritasına `FEL.10.8.1: 160` yazıldı; aksi hâlde 40 ordinalde "kapasite
   aşıldı" hatası beklenirken hata vermezdi.

Ayrıca kapı testinin "onaylı havuz genişletmesi yazılmamış çıktının kapasitesi 2'de kalır"
başlığındaki örnek çıktı FEL.10.8.1'den FEL.10.9.1'e çevrildi (10.9.1'in havuzu henüz yazılmadı).

### Canlı işaret

`scripts/live-deployment-markers.mjs` → `APPROVAL_MARKERS`a **Aytekin YILMAZ + 2026-12-12** çifti
eklendi. Tarih kaynakta yalnız bu onay kaydında geçtiği için canlıdaki varlığı doğrudan kanıttır.
Yerel derlemede doğrulandı: tarih ve ad aynı istemci parçasında (ExamBuilder) bulunuyor.
(Vaka onay tarihleri istemci paketine girmiyor; onlar için işaret eklenmez.)

## Canlı ölçüm (PR #321 merge sonrası)

| Ölçüm | Değer |
| --- | --- |
| PR | #321 → merge `22e2e22` (main) |
| CI (main push) | başarılı |
| Deploy | başarılı — canlı Workers sürümü `fbf96666-1ad8-4d13-959e-b49e4d5954c8` |
| Sürüm doğrulama | 1. denemede eşleşti (yayılma yarışı çıkmadı) |
| Canlı doğrulama | **tüm işaretler VAR** (21 standart + 4 × #318 + 4 onay işareti), 58 JS parçası, 1 stil dosyası, 0 erişilemeyen aday |
| Yeni onay işareti | "Aytekin YILMAZ" + **2026-12-12** çifti canlıda (bu kaydın kendisi) ← ExamBuilder parçası |
| Havuz kökleri | **120/120** canlı ExamBuilder parçasında bulundu (ölçüm: her kökün ilk 55 karakteri paket içinde arandı) |
| `https://foposophos.com` / `www` / workers.dev | **200** / **200** / **200** |

Sürüm temeli: acceptedMainCommit → `22e2e22`, acceptedLiveVersion → `fbf96666` (contractBaseline 1071).
