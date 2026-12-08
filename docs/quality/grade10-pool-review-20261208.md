# FEL.10.4.1-FEL.10.9.1 görev havuzları: inceleme paketi ve yürütme planı (8 Aralık 2026)

Bu belge iki işi bir arada taşır: **(1)** incelenmeyi bekleyen iki vakanın öğretmen inceleme
özeti ve **(2)** P2 yürütme planı. Onay gereken her adım, kaydı `grade10PoolContentApproval`
içine yazılan ayrı bir karardır.

## Bugünkü durum (ölçülmüş)

- FEL.10.4.1 … FEL.10.9.1 çıktılarının her biri **tek yazılmış vakaya** bağlı.
  Bir vakanın A/B kapasitesi, bileşenlerinin her düzeyindeki görev sayısının en küçüsüdür;
  bu çıktılarda = **2** (tek vaka, iki bileşen).
- `grade10PoolContentApproval` içinde **tek kayıt** var: `FEL.10.3.1` (17 Ekim 2026).
  Onaylı olmayan havuz üretime hiç girmez; onaylı havuz olmayan çıktıda yalnız şablon
  görevler üretilir.
- Ölçüm aracı (`npm run measure:task-templates`) bugün **1270 yuva** sayıyor:
  870 onaylı havuz yuvası, **100 jenerik yuva** (FEL.10.1.1, FEL.10.2.1, FEL.10.2.2).
  FEL.10.4.1-10.9.1 bu ölçümün kapsamı dışındadır: onlar şablon bankası değil, vaka
  dosyasından gelir → eksiikleri *derinlik*, jenerik yuva değil.
- **TYMM açısından zayıf nokta:** aynı vaka yeniden üretildiğinde ölçtüğümüz şey alan
  becerisi değil hatırlama olur. Aynı kalıbın çoğaltılması 20 Ekim de çözülen çeşitlilik
  sorununu geri getirir; bu yüzden havuz büyütmesi **bileşen başına özgün görev** demektir.

## (1) İnceleme bekleyen iki vaka

`app/modules/exam-builder/philosophy-cases-10-4.ts` ve `philosophy-cases-10-6.ts`
dosyalarının başındaki "ÖĞRETMEN İNCELEMESİ BEKLİYOR" notu, içerik incelemesinin
kaydedilmediğini gösterir. (10.5, 10.7, 10.8, 10.9 dosyalarında bu not yok.)

### FEL.10.4.1 — Bilgi felsefesi

| Alan | İçerik |
| --- | --- |
| Vaka | Haberin doğruluğu tartışılıyor: "çok kişi kabul etti → doğrudur" ↔ "gerçekte olanla örtüşmelidir" |
| İki problem | (a) bilginin imkânı: hiçbir haberin doğruluğunun kesin bilinip bilinemeyeceği · (b) doğruluk ölçütü: haberin hangi ölçütle sınanacağı |
| Kavramlar | bilgi, sanı, doğruluk, gerçeklik, uygunluk, tümel uzlaşım |
| Üçüncü ses | "Hiçbir haberin doğruluğunu kesin olarak bilemeyiz" → kuşkucu öğrenci |
| Örtük öncül | Çok kişinin kabulü, o şeyin gerçekte de öyle olduğunu gösterir |
| Düşünce deneyi | Köyde herkes kuyudaki suyun içilebilir olduğunu kabul ediyor, oysa su kirli → yaygın kabul doğruluk garantisi değil |

### FEL.10.6.1 — Estetik ve sanat felsefesi

| Alan | İçerik |
| --- | --- |
| Vaka | Sergide manzara resmi: "güzellik resmin kendisindedir" ↔ "güzellik izleyenin hoşlanmasına bağlıdır" |
| İki problem | (a) güzelliğin nesnede mi izleyende mi olduğu ve ortak estetik yargının imkânı · (b) bir şeyin sanat eseri sayılmasının ölçütü |
| Kavramlar | estetik, hoş, güzellik, sanat, sanat eseri, taklit |
| Üçüncü ses | Soyut tablo: "gerçek hiçbir şey taklit edilmemiş → sanat eseri değildir" |
| Örtük öncül | Nesnel bir niteliğin varlığı herkesin yargısını bağlar |
| Düşünce deneyi | Biri "bana hoş geliyor", öteki "hoşuma gitmiyor ama güzel olduğunu görüyorum" → hoş ile güzel ayrılabilir mi? |

### İnceleme için önerilen noktalar

1. **Kapsam ayrımı korunuyor mu?** Her iki dosyada da "Not:" satırı, vakanın dışında
   bırakılan problemleri açıkça sayıyor (10.4: bilginin kaynağı; 10.6: güzelliğin
   hakikat/iyilik/yüce ile ilişkisi, yaratım ve oyun kuramları). Bu, AGENTS.md nin
   "2026 müfredatı dışına çıkma" kuralıyla uyumlu görünüyor; 2026 PDF ile ayrıca
   karşılaştırılmalı.
2. **Üçüncü sesin örtük öncülü.** 10.4 te kuşkucu öğrencinin çıkarımı "bilgi kesinlik
   gerektirir" önselini varsayar; dosya bu önselin klasik tanımla çatıştığını açıkça
   yazıyor ve sonucun yalnız bu önsel kabul edilirse çıktığını söylüyor. 10.6 da sanatı
   taklide bağlayan önsel, müzik ve ebru örnekleriyle sınanıyor. İkisi de 10.1.1 deki
   daha önceki "iki yön birbirini dışlıyor" sorununun **tersine** çevrilmiş hâli:
   çelişki bir hata olarak değil, sınanan öncel olarak sunuluyor.
3. **A/B çeşitliliği.** Her iki vakada da `slots`, `twoExplanations`, `everyday`,
   `createArgument`, `otherContext`, `newReasonExample` alanları doldurulmuş → üretilen
   soruların tek kalıba düşme riski düşük. Yine de öğretmen incelemesi, özellikle
   `otherContext` örneğinin öğrenciye yeni bir yol açıp açmadığına bakmalı.
4. **Onayın niteliği.** Bu vakaların onayı **havuz onayından ayrıdır**: vaka üretime
   bağlıdır, havuz görevleri ise `grade10PoolContentApproval` kapısına tabidir.
   Öğretmen onayı ikisini birbirinden ayırmalıdır.

### Karar gereken

- 10.4 ve 10.6 vakaları içerik olarak **onaylanıyor mu**?
- Onaylanırsa kayıt nereye yazılacak? (Şu an yalnız `grade10PoolContentApproval` haritası
  var; vaka onayı için ayrı bir kayıt alanı gerekip gerekmediği ayrıca karara bağlanmalı.)

## (2) P2 yürütme planı — ünite ünite

Her çıktı için aynı dört adım; sıra öğretmen onayına göre ilerler.

| Adım | İş | Çıktı |
| --- | --- | --- |
| 1 | Vakanın incelenmesi ve onayı | Onay kaydı |
| 2 | Bileşen başına ~30 özgün görev (havuz) | Taslak PR (onay bekliyor) |
| 3 | Öğretmen havuz onayı | `grade10PoolContentApproval` kaydı |
| 4 | Kapının açılması ve dağıtım | Merge + deploy + canlı ölçüm |

### Görev havuzu yazım kuralları (20 Ekim denetimiyle uyumlu)

1. **Aynı kalıbı çoğaltma.** Her görevin kendi metni, kendi anahtarı ve kendi ölçütü
   olmalı; 20 Ekim de çözülen çeşitlilik sorunu (aynı soru kökünün tekrarı) geri gelmemeli.
2. **TYMM izi.** Görev, ait olduğu ünitenin TYMM çerçevesini taşımalı: alan becerileri,
   değerler, okuryazarlık, süreç bileşeni. Sınav paketindeki çerçeve izi (#241) ve
   öğretmen paketindeki süreç bileşeni satırı (#242) bu izi gösterir.
3. **Bilişsel düzey dağılımı.** Beş düzey (anlama, uygulama, çözümleme, değerlendirme,
   oluşturma) dengeli dağıtılmalı; havuz yalnız tek düzeyde yoğunlaşırsa ölçülen şey
   yine hatırlama olur.
4. **Ölçüm.** Her PR sonrası `npm run measure:task-templates` ile yuva sayıları
   karşılaştırılır; jenerik yuva sayısı artmamalı, havuz yuvası artmalı.
5. **Kapı testi.** Yeni havuz görevleri `grade10PoolContentApproval` olmadan üretilemez
   (`tests/philosophy-grade10-pool-approval-gate.test.mjs`); onaysız havuz üretime girse
   test kırmızıya döner.

### Sıra

| Sıra | Çıktı | Not |
| --- | --- | --- |
| 1 | FEL.10.4.1 | Bilgi felsefesi; vaka incelemesi bekliyor |
| 2 | FEL.10.6.1 | Estetik ve sanat felsefesi; vaka incelemesi bekliyor |
| 3 | FEL.10.5.1 | Ahlak felsefesi; vaka incelemesi kayıtlı |
| 4 | FEL.10.7.1 | Siyaset felsefesi |
| 5 | FEL.10.8.1 | Din felsefesi |
| 6 | FEL.10.9.1 | Bilim felsefesi |
| 7 | FEL.10.1.1 / 10.2.1 / 10.2.2 | 100 jenerik yuvanın kapatılması (ölçüm aracının kapsamı) |

### Referanslar

`app/modules/exam-builder/philosophy-grade10-unit3-pool-2026.ts` (onaylı havuz kalıbı)
`docs/quality/grade10-unit3-1-pool-20261016.md`
`docs/quality/grade10-pool-approval-gate-20261016.md`
`docs/quality/grade10-unit3-1-pool-approval-20261017.md` (onay kaydı biçimi örneği)
`docs/quality/early-exam-template-inventory-20261208.md` (bugünkü yuva ölçümü)
`docs/quality/branch-triage-20261208.md` (havuz ilgili dal geçmişi)
`app/modules/exam-builder/philosophy-cases-10-4.ts` · `philosophy-cases-10-6.ts` (incelenen vakalar)
