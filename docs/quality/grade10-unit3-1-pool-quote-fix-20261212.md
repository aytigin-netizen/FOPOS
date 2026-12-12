# FEL.10.3.1 havuzu — benzer tırnak deseni düzeltmesi (12 Aralık 2026)

## Sorunun kaydı

8 Aralık 2026'daki havuz onayı ölçümünde (docs/quality/grade10-pool-approval-20261208.md)
**FEL.10.3.1 havuzunda 74 benzer tırnak deseni** saptanmıştı. Havuz 17 Ekim 2026'da, alıntı
sadakati sözleşmesi (PR #301) yazılmadan önce onaylandığı için görev kökleri, vaka metninden
değil görev yazarı tarafından uydurulmuş uzun konuşma ve analist cümlelerini tırnak içinde
sunuyordu. Desen sahte metin alıntısı sayılmadı (sözler öğrenciye metindenmiş gibi sunulmuyor);
ancak öteki havuzlarla (10.4.1–10.9.1) biçim tutarsızlığıydı ve ayrı öğretmen incelemesine
bırakılmıştı. Onaylı içerik sessizce yeniden yazılmaz; bu kayıt o incelemenin ve düzeltmenin
kaydıdır. Öğretmen (Aytekin YILMAZ) düzeltmeyi 12 Aralık 2026'da inceleyip onayladı.

## Uygulanan yazım kuralı

PR #301 ve sonraki havuzların başlık kuralının 10.3.1'e uygulanması:

1. **Metinden alıntı** → vaka metninden birebir (K2 zaten denetler).
2. **Uydurma konuşma** (“Bir öğrenci ‘…’ diyor/diye soruyor” deseni) → dolaylı anlatım
   (tırnaksız): “Bir öğrenci, … olduğunu söylüyor / … olup olmadığını soruyor”.
3. **Analist cümlesi** (“şu çıkarımı/yargıyı değerlendiriniz” malzemesi) → tırnaksız,
   “Şu … :” biçiminde sunulur.
4. **Kısa bahıs** (≤ 4 sözcük: terim, etiket, kısa sahne sözü — “aynı nehir”, “var mı?”,
   “10-A”, “Töz vardır”) → tırnak korunur; öteki havuzlarda da bu biçim kayıtlıdır.

## Ölçüm (önce / sonra)

Ölçüm, vaka metninin `context` alanına karşı Türkçe duyarlı normalizasyonla yapılır
(K2 ile aynı yöntem). İlk 8 Aralık ölçümündeki 74 sayısı, vaka dosyasının tamamına
karşı ölçülmüştü; bugünkü ölçüm yalnız öğrenciye giden metne (`context`) karşı yapılır
ve öğrenci kitapçığına giren gerçek yüzeyi gösterir:

| Ölçüm | Düzeltme öncesi | Düzeltme sonrası |
| --- | --- | --- |
| Kökte tırnaklı ifade | 119 | 48 |
| Vaka metninde birebir bulunmayan | 117 (88 görevde) | 46 (34 görevde; hepsi ≤ 4 sözcük) |
| Dört sözcüğü aşan uydurma alıntı | **67 örnek / 63 görev** | **0** |
| Öteki havuzlarda > 4 sözcük uydurma alıntı | 10.5.1: 1, 10.6.1: 1 (nesne-analiz) | değişmedi |

Düzeltilen 67 örnek / 63 görev: konuşma çerçeveli uydurma sözler dolaylı anlatıma,
analist cümleleri “Şu … :” sunumuna çevrildi; anlam, düzey ve bileşen eşlemesi korundu.
Numaralandırılmış listelerde (ör. “(1) … (2) …”) paralellik için listenin tamamı tırnaksız
yazıldı. Anahtarlar (öğretmen tarafı) bu kapsamda değiştirilmedi.

## Sözleşme: K5

`tests/pool-fidelity-contract.test.mjs` içine **K5 — uzun uydurma alıntı** kuralı eklendi:
metinde birebir bulunmayan dört sözcükten uzun tırnaklı ifade havuz başına en fazla 2 olabilir
(nesne-analiz istisnası; bugün 10.5.1 ve 10.6.1'de birer tane kayıtlı). İkinci assertion ölçümün
boş dönmediğini denetler (bilinen 2 istisna ölçülmeli).

**Mutasyon kanıtı (ölü assertion yok):**

1. Düzeltilen üç görev eski tırnaklı biçime geri çevrildi → K5 kırıldı:
   `FEL.10.3.1: 3 uzun uydurma alıntı var (sınır 2)`.
2. Sınır 2 → 0 çevrildi → K5 kayıtlı iki istisna üzerinde kırıldı.
3. Geri alma sonrası sözleşme 7/7 geçti.

## Onay ve canlı işaret

- Onay kaydı yenilendi: `grade10PoolContentApproval['FEL.10.3.1']` →
  `Aytekin YILMAZ`, `2026-12-12` (kapı testi güncellendi; 17 Ekim onayı git geçmişinde durur).
- **Aynı gün kuralı:** 12 Aralık 2026 zaten #320 işaretini taşıdığı için canlı işaret defterine
  ikinci tarih yazılmadı; #238 (2026-10-17) onay işareti kaldırıldı (o tarih kaynaktan kalktı).
  Yenilenen onayın canlı kanıtı doğrudan ölçümle verilir: canlı pakette
  `grade10PoolContentApproval` içinde `FEL.10.3.1` + `2026-12-12` kaydının bulunması.
- İçerik işareti güncellendi: #235/#238 işareti eski uydurma konuşma alıntısından
  (“Taş, su ve hava madde midir?”) yenilenen görev köküne (“taşın, suyun ve havanın madde
  olup olmadığını soruyor”) taşındı.

## Ölçüm özeti

typecheck 0 · sözleşme **1101/1101** (contractBaseline 1100 → 1101) · lint 0 hata (9 uyarı) ·
`live-deployment-markers` 7/7 · kapı testi 22/22.
