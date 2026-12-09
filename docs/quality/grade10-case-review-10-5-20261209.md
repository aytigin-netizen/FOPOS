# FEL.10.5.1 vaka inceleme paketi (9 Aralık 2026)

P2 yürütme planının (`docs/quality/grade10-pool-review-20261208.md`) sırasındaki üçüncü çıktı
**FEL.10.5.1 — Ahlak felsefesi** için vaka incelemesi. Bu belge vaka metnini öğretmen onayına
sunar; onay, havuz onayından **ayrı** bir kayıttır (`grade10CaseContentApproval`). Vaka onaylanmadan
havuz taslağına geçilmez; havuz onayı olmadan da kapasite 2'de kalır.

## Ölçülmüş durum

- Vaka dosyası: `app/modules/exam-builder/philosophy-cases-10-5.ts` (109 satır, tek vaka,
  A/B kapasitesi 2).
- `grade10CaseContentApproval` içinde **FEL.10.5.1 kaydı yok** (yalnız FEL.10.4.1 ve FEL.10.6.1,
  8 Aralık 2026).
- Dosya başındaki not: *"...Düşünür adı ve alıntı yok; öğretmen incelemesi bekliyor."* — not
  küçük harflidir; sözleşme testi yalnız büyük harfli "ÖĞRETMEN İNCELEMESİ BEKLİYOR" dizisini
  taradığı için `tests/philosophy-grade10-case-approval.test.mjs` bu notu **yakalamaz** ve yeşildir.
  Yani testin yeşil olması burada incelemenin yapıldığı anlamına gelmez; 10.5 vaka incelemesi
  hâlâ **bekliyor**. (10.4/10.6 inceleme paketindeki "10.5 dosyasında bu not yok" ifadesi yalnız
  büyük harfli işaret için doğrudur; küçük harfli not dosyada durur. Bu kör nokta onay kaydı
  yazılırken kapatılmalıdır.)
- Vaka üretimde kapsanıyor: `resolveExamContentEngine('philosophy').covers('FEL.10.5.1', '2026.1')`.

## Müfredat bağı (2026 programıyla karşılaştırma)

Kaynak: `app/data/felsefe_curriculum_2026.json` → `F10_U5` "AHLAK FELSEFESİ" (8 saat).

| Alan | 2026 programı | Vakanın kapsamı |
| --- | --- | --- |
| Çıktı | FEL.10.5.1 — ahlak felsefesinin konusunu, kavramlarını ve problemlerini muhakeme edebilme | Vaka, konu (etik), kavramlar ve iki temel problemi birlikte işler |
| İçerik çerçevesi | Ahlak felsefesinin konusu ve temel kavramları · Temel problemleri (**evrensel ahlak yasasının imkânı**, **özgürlük**) | Vakanın iki problemi birebir bu ikisidir; dosya başındaki "Not:" satırı ayrımı açıkça yazar |
| Anahtar kavramlar | ahlak, erdem, etik, iyi, kötü, özgürlük, sorumluluk, vicdan | Vaka ahlak, etik, iyi, evrensel ahlak yasası, özgürlük, sorumluluk kavramlarını tanımlar; erdem ile ahlak kuramlarının ayrıntısı kapsam dışı, vicdan ve kötü yalnız tek görevde (vicdan override'ı) işlenir |
| Alan becerisi | SBAB14. Felsefi Muhakeme | Örtük öncül çıkarma, karşıt görüş değerlendirme, tutarlılık ölçütü |
| Değerler / okuryazarlık | D11. Özgürlük, D16. Sorumluluk, D14. Saygı · OB1. Bilgi Okuryazarlığı | Üçüncü ses özgürlük–sorumluluk problemini açar; haber/ortak yargı örnekleri bilgi okuryazarlığı bağlamlıdır |

Program dışına çıkılmıyor: erdem kavramı, ahlak kuramlarının ayrıntısı (faydacılık, ödev ahlakı vb.)
ve kötü/vicdanın bağımsız işlenişi dosyanın kapsam notunda açıkça dışarıda bırakılmıştır.

## Vakanın yapısı

| Alan | İçerik |
| --- | --- |
| Vaka | Sınıfta yalan tartışması: "her yerde kötü sayılır → evrensel ahlak yasası vardır" ↔ "ortak kabul onu evrensel yapmaz; her toplum kendi alışkanlığını belirler" |
| İki problem | (a) evrensel ahlak yasasının imkânı · (b) özgürlük ve sorumluluk (üçüncü ses) |
| Kavramlar | ahlak, etik, iyi, evrensel ahlak yasası, özgürlük, sorumluluk |
| Üçüncü ses | "Yaptıklarımız yetiştiğimiz koşullar tarafından belirlendiğine göre, kimseyi yaptığı için sorumlu tutamayız" |
| Örtük öncül | Bir yargının her toplumda paylaşılması, o yargının toplumlardan bağımsız bir yasaya dayandığını gösterir (ortak kabul evrenselliğin göstergesidir) |
| Düşünce deneyi | Birbirinden habersiz iki toplum masum birine zarar vermeyi aynı şekilde yanlış bulur, üçüncüsü izin verir → geçerlilik kabul mü, bağımsız ölçüt mü |

## İnceleme için önerilen noktalar

1. **Kapsam ayrımı korunuyor.** Dosya başındaki "Not:" satırı, vakanın dışında bırakılanları
   açıkça sayar (erdem; ahlak kuramlarının ayrıntısı; vicdan ve kötü'nün yalnız tek görevde
   işlenişi). 2026 programının içerik çerçevesi yalnız iki problemi sayar ve vaka yalnız o ikisini
   işler.
2. **Üçüncü sesin örtük öncülü sınanan önsel olarak sunuluyor.** 10.4'teki kuşkucu öğrenci ve
   10.6'daki taklit önsel gibi, burada da determinist sonuç "koşullar davranışı tümüyle belirler"
   öncülüne bağlanıyor; `implicitNote` bu öncülün geniş ölçüde kabul görse de asıl tartışmanın
   birinci öncülde ve "kendisinin belirlemesi" ifadesinin anlamında olduğunu, bazı görüşlerin
   belirlenmişlikle sorumluluğu bağdaştırdığını açıkça yazıyor. Çelişki hata olarak değil,
   sınanan önsel olarak sunuluyor — üç vakada tutarlı kalıp.
3. **A/B çeşitliliği korunuyor.** `slots`, `twoExplanations`, `everyday`, `createArgument`,
   `otherContext`, `newReasonExample` alanları dolu. İki `overrides` görevi (vicdan ve
   "belirlenme ≠ zorlama" ayrımı) havuzun tek kalıba düşme riskini azaltır. Öğretmen
   incelemesinde özellikle `otherContext` örneğinin (ödünç eşya, iki toplum) öğrenciye yeni bir
   yol açıp açmadığına bakılmalı.
4. **Alıntı sadakati** (10.4/10.6'da yakalanan hata sınıfı). Ölçüm: öğrenci sesini taşıyan
   dört alan — `claim`, `objection`, `thirdVoice.claim` ve `conclusionQuote` — vaka metninde
   (`context`) **birebir** geçiyor (programatik doğrulama). Dosyadaki öteki tırnaklı ifadeler
   (15 adet: "belirlenme", "zorlama", "ya hep ya hiç" gibi) analist ölçüt/anahtar cümleleridir;
   onaylı 10.4 (8 adet) ve 10.6 (13 adet) dosyalarında da aynı biçimde kaldığı için bu, onaylı
   kalıptan bir sapma değildir. Havuz yazımı aşamasında kural aynen uygulanacaktır: metinden
   alıntı → vaka metninden birebir, analist cümlesi → tırnaksız.
5. **Onayın niteliği.** Bu vakanın onayı **havuz onayından ayrıdır**: vaka üretime bağlıdır,
   havuz görevleri `grade10PoolContentApproval` kapısına tabidir. Öğretmen onayı ikisini
   ayırmalıdır.

## Karar gereken

- FEL.10.5.1 vaka içeriği **onaylanıyor mu**?
- Onaylanırsa: `grade10CaseContentApproval` içine kayıt yazılır, dosya başındaki küçük harfli
  "öğretmen incelemesi bekliyor" notu 10.4/10.6'daki gibi onay notuyla değiştirilir ve sözleşme
  testi bu çıktı için güncellenir. Ardından sıradaki adım havuz taslağıdır (4 bileşen × 30 özgün
  görev, TYMM izli, PR #301'de sabitlenen üç kuralla: birebir alıntı disiplini, havuz-bağlam
  sözleşmesi ayrımı, ordinal kapasite güncellemesi).

Sıra (P2 planı): ~~10.4~~ → ~~10.6~~ → **10.5** → 10.7 → 10.8 → 10.9 → (10.1.1 / 10.2.1 / 10.2.2
jenerik yuvalar). Açık içerik maddesi: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni (onaylı
içerik, ayrı inceleme).

Yerel: 9 Aralık 2026 · gönderen: MCode
