# FEL.10.9.1 görev havuzu — taslak ve onay (12 Aralık 2026)

FEL.10.9.1 (Bilim felsefesi) çıktısının görev havuzu yazıldı ve aynı gün öğretmen tarafından
onaylandı. Bu kayıt, içeriğin öğretmen onayına sunulduğu dosyanın kendisidir.

> **Bu turda taslak ve onay ayrı merge edilmedi.** 10.8'de taslak (PR #320) kapı kapalı olarak
> merge edilmiş, onay ayrı bir PR'da (#321) yazılmıştı. 10.9.1'de öğretmen taslağın yazıldığı
> oturumun içinde onayını verdi; bu yüzden havuz dosyası ve onay kaydı tek PR'da (#323) gitti.
> Kapı mekanizması değişmedi: onay kaydı olmadan havuz üretime girmez ve A/B kapasitesi 2'de kalır
> (sözleşme testi bunu ölçer).

## Ölçü

| Ölçüm | Değer |
| --- | --- |
| Bileşen | 4 (kavram · problem · değerlendirme · inceleme) |
| Görev | 4 × 30 = **120** |
| Düzey dağılımı | bileşen başına düzey başına 6 (anlama · uygulama · çözümleme · değerlendirme · oluşturma) |
| Şablon görev | 10 (dokunulmadı; vakanın kendi görev geçersiz kılmaları da korundu) |
| A/B kapasitesi | 8 (onay yazıldı; onaysız durumda 2'de kalır) |

FEL.10.3.1 – FEL.10.8.1 havuzlarıyla aynı düzen ve aynı ölçek.

## İçerik ilkeleri

1. **Aynı kalıbın çoğaltılmaması.** 120 görevin her biri kendi durumunu ve kendi anahtarını taşır;
   havuz kökleri ile anahtarları tüm havuzda (bileşenler arası dahil) benzersizdir (K4).
2. **Vakaya bağlılık.** Görevler FEL.10.9.1 vakasının durumuna bağlıdır: okul bilim şenliğinde bir
   stantın "dolunayda ekilen tohum daha hızlı büyür" iddiası, Kerem'in sınanabilirlik ölçütü,
   Lale'nin gözlemin kuram yüklü olduğu itirazı ve Mert'in ortak çerçeve görüşü.
3. **Kapsam dışına çıkılmaması.** Bilimin tarihsel gelişimi, bilim dallarının sınıflandırması ve
   belirli bilim felsefecilerinin kuramları vakanın kapsam notunda dışarıdadır; düşünür adı yoktur.
4. **Kesin kanıt iddiası yok.** Değerlendirme anahtarları gerekçeli alternatif yanıtları kabul eder
   ("Gerekçeli değerlendirmeler kabul edilir").
5. **Alıntı sadakati.** Köklerdeki tırnaklı 25 karakterden uzun ifadeler vaka metninden birebir
   alınmıştır; analist cümlesi tırnaksız yazılmıştır (PR #301 kuralı). Sözleşme testi bunu ölçer.
6. **Uygulama görevinde malzeme kökte.** Her uygulama görevi kendi durumunu kökünde taşır
   (sözleşme testi "malzeme kökte" kuralıyla ölçer).
7. **Öğretmen tarafı malzeme atfı yok.** Vakanın düşünce deneyi, karşılaştırması, tanım eleştirisi,
   gündelik örnek istemi ve değerlendirme ölçütleri öğretmen tarafındadır; görev kökleri bunları
   "metindeki" diye göstermez. Sözleşme: `tests/pool-fidelity-contract.test.mjs` (K3).

## TYMM izi (F10_U9)

| Unsur | Kodlar |
| --- | --- |
| Alan becerisi | SBAB14. Felsefi Muhakeme |
| Eğilimler | E1.1 Merak · E3.7 Sistematiklik · E3.10 Eleştirel Bakma |
| Değerler | D3 Çalışkanlık · D14 Saygı · D16 Sorumluluk |
| Okuryazarlık | OB1 Bilgi Okuryazarlığı · OB4 Görsel Okuryazarlık |
| Süreç bileşeni | a (kavram) · b (problem) · c (değerlendirme) · ç (inceleme) |

İz, `app/data/felsefe_curriculum_2026.json` → `grades['10'].units[F10_U9].competency_framework`
kanonik verisiyle karşılaştırılır; kod listesi kendi sabitimizden değil, kanonik veriden okunur.
F10_U9'da okuryazarlık listesi iki kodludur (OB1 ve OB4); bu yüzden bileşen başına okuryazarlık
esniği 2'dir (ölçüt kuralda yazılıdır).

## Sözleşme ve ölçüm

- Sözleşme: `tests/philosophy-grade10-unit9-pool.test.mjs` (11 test) — `package.json` →
  `test:contracts` satırına eklendi.
- Sadakat sözleşmesi genişletildi: `tests/pool-fidelity-contract.test.mjs` → K1/K2/K3/K4 artık
  FEL.10.9.1 havuzunu da kapsar.
- Kapı: `tests/philosophy-grade10-pool-approval-gate.test.mjs` → FEL.10.9.1 onay testi eklendi.
- Kapasite beklentisi: `tests/sociology-exam-parity.test.mjs` → `poolCapacity` haritasına
  `FEL.10.9.1: 160` yazıldı.
- Yerel ölçüm: **1083/1083** sözleşme, typecheck temiz, lint 0 hata.

## Yazım sırasında ölçülen ve düzeltilen hatalar

Havuz yazılırken ve kapı açılırken beş gerçek hata yakalandı; hepsi düzeltildi ve düzeltmeler
sözleşmeyle bağlandı:

1. **Geçersiz TYMM anahtarı.** Kod tablosunda olmayan `TY.gorsel_deger` referansı typecheck'i kırdı;
   `TY.gorsel` (OB4) ile değiştirildi.
2. **TYMM alan/kod karışması.** Bir görevde `value` alanına okuryazarlık kodu (OB4) yazılmıştı;
   kanonik `values` listesinde olmadığı için iz sözleşmesi kırıldı. Değer `D14 Saygı` ile düzeltildi.
3. **Bileşenler arası kök tekrarı (10.8'de çıkan sınıf).** Dört görev kökü (bileşen 2 değerlendirme ↔
   bileşen 3 inceleme) birebir aynıydı; kapasite testi "160 beklerken" farklı metin sayısını
   düşürüyordu. Kökler yeniden yazıldı (120/120 benzersiz kök, 120/120 benzersiz anahtar) ve K4
   kuralı altı havuzun tamamında geçerli.
4. **Birebir olmayan alıntı.** Dört kökteki tırnaklı uzun ifade vaka metninde birebir geçmiyordu
   ("Bilim felsefesinin konusu nedir?", "bilimi bilim olmayandan neyin ayırdığı", "bilimsel yöntem
   tek bir yol mudur?", "gözlemle sınama tek başına belirleyemez"). İfadeler metindeki karşılıklarıyla
   değiştirildi ya da tırnaksız analist cümlesine çevrildi.
5. **Değerlendirme anahtarında kabul ölçütü eksikliği.** Bir değerlendirme görevinin anahtarında
   "Gerekçeli değerlendirmeler kabul edilir" ölçütü yoktu; eklendi.

## Onay (12 Aralık 2026) ve kapının açılması

**Onay verildi.** Öğretmen FEL.10.9.1 görev havuzunu 12 Aralık 2026'da onayladı. Kayıt
`grade10PoolContentApproval` içine yazıldı:

```
'FEL.10.9.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
```

Kapı açıldığı için bu çıktının üretimdeki **A/B kapasitesi 2 → 8** oldu (160 ordinal).

### Canlı işaret hakkında karar

`scripts/live-deployment-markers.mjs` → `APPROVAL_MARKERS` tablosunda her onay döneminin kendi
tarihi bulunur; tarih kaynakta yalnız o onay kaydında geçtiği için canlıdaki varlığı doğrudan
kanıttır. FEL.10.8.1 havuz onayı da 12 Aralık 2026 tarihlidir; **aynı tarih ikinci kez eklenmedi**.
Aksi hâlde ya tarih kaynakta iki kez geçer (kanıt zayıflar) ya da sözleşme testleri ayrı tarih
bekler. Bu nedenle FEL.10.9.1 onayının canlı kanıtı **işaretle değil, doğrudan ölçümle** verilir:
canlı paketin içinde 120/120 FEL.10.9.1 havuz kökü bulunur (ölçüm yöntemi aşağıda).

## Canlı ölçüm (PR #323 merge sonrası)

| Ölçüm | Değer |
| --- | --- |
| PR | #323 → merge `2058cac` (main) |
| CI (main push) | **başarılı** (koşu `48978294187`) |
| Deploy | **başarılı** (koşu `48978294167`) — canlı Workers sürümü `ea531864-25d5-470d-ab67-296588311450` |
| Sürüm doğrulama | 1. denemede eşleşti (yayılma yarışı çıkmadı) |
| Canlı doğrulama | **tüm işaretler VAR** (21 standart + 4 × #318 + 4 onay işareti), 58 JS parçası, 1 stil dosyası, 0 erişilemeyen aday |
| FEL.10.9.1 havuz kökleri | **120/120** canlı `assets/ExamBuilder-DEkyPTc4.js` parçasında bulundu (her kökün ilk 55 karakteri paket içinde arandı) |
| Onay kaydı (doğrudan kanıt) | Canlı pakette birebir: `"FEL.10.9.1":{approvedBy:Aytekin YILMAZ,approvedAt:2026-12-12}` → kapı canlıda **açık** |
| `https://foposophos.com` / `www` / workers.dev | **200** / **200** / **200** |

Sürüm temeli: acceptedMainCommit → `2058cac`, acceptedLiveVersion → `ea531864` (contractBaseline 1083).

Yerel: 12 Aralık 2026 · gönderen: MCode
