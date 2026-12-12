# FEL.10.8.1 vaka inceleme paketi (10 Aralık 2026)

P2 yürütme planının (`docs/quality/grade10-pool-review-20261208.md`) sırasındaki beşinci çıktı
**FEL.10.8.1 — Din felsefesi** için vaka incelemesi. Bu belge vaka metnini öğretmen onayına
sunar; onay, havuz onayından **ayrı** bir kayıttır (`grade10CaseContentApproval`). Vaka onaylanmadan
havuz taslağına geçilmez; havuz onayı olmadan da kapasite 2'de kalır.

## Ölçülmüş durum

- Vaka dosyası: `app/modules/exam-builder/philosophy-cases-10-8.ts` (112 satır, tek vaka,
  A/B kapasitesi 2). Satır sayısı `wc -l` ile ölçüldü (110 boş olmayan satır); dosya
  `app/modules/exam-builder/philosophy-exam-content-2026.ts:35` üzerinden `FEL.10.8.1` çıktısına
  bağlıdır.
- `grade10CaseContentApproval` içinde **FEL.10.8.1 kaydı yok** (yalnız FEL.10.4.1 — 8 Aralık 2026,
  FEL.10.5.1 — 9 Aralık 2026, FEL.10.6.1 — 8 Aralık 2026, FEL.10.7.1 — 10 Aralık 2026).
  `grade10PoolContentApproval` içinde de FEL.10.8.1 kaydı yok.
- Dosya başındaki not (satır 8): *"ÖĞRETMEN ONAYI: vaka metni Aytekin tarafından onaylandı."* —
  onayı **bildiriyor**, ancak resmî kayıt haritasında karşılığı **yok** ve not tarih de içermiyor.
  10.4/10.5/10.6'nın aksine ("Vaka onayı: 8 Aralık 2026 — kayıt grade10CaseContentApproval
  içindedir") bu not kaydın varlığını söylemiyor. Dosyada "ÖĞRETMEN İNCELEMESİ BEKLİYOR" notu
  bulunmadığı için `tests/philosophy-grade10-case-approval.test.mjs` bu dosyayı **yakalamaz**;
  testin yeşil olması bu vakanın incelendiği anlamına gelmez. Not resmî kaydın yerine geçmez:
  onay kararı bu inceleme paketi üzerinden yeniden teyit edilmeli ve kayıt kararla birlikte
  yazılmalıdır.
- Vaka üretimde kapsanıyor: `resolveExamContentEngine('philosophy').covers('FEL.10.8.1', '2026.1')`
  → `true`; üretilen görevde metin, cevap ve ölçüt doludur (0 ordinal: 118 / 794 / 240 karakter).
  A/B kapasitesi `variantPoolFor(['FEL.10.8.1'])` → **2** (havuz onayı olmadığı için).

## Müfredat bağı (2026 programıyla karşılaştırma)

Kaynak: `app/data/felsefe_curriculum_2026.json` → `F10_U8` "DİN FELSEFESİ" (6 saat, 1 çıktı,
4 süreç bileşeni: a/b/c/ç).

| Alan | 2026 programı | Vakanın kapsamı |
| --- | --- | --- |
| Çıktı | FEL.10.8.1 — din felsefesinin konusunu, kavramlarını ve problemlerini muhakeme edebilme | Vaka, konuyu (Tanrı'nın varlığı), kavramları (din, Tanrı, iman, inanç, teizm, agnostisizm) ve iki temel problemi birlikte işler |
| İçerik çerçevesi | Din Felsefesinin Konusu ve Temel Kavramları · Temel problemleri (**Tanrı'nın Varlığına İlişkin Görüşler**, **Tanrı'nın Varlığına Yönelik Argüman**, Evrenin Sonluluğu ve Sonsuzluğu, Ruhun Ölümsüzlüğü) | Vakanın iki problemi çerçevedeki ilk ikisiyle birebir örtüşür: (a) düzenden düzenleyene çıkarımın Tanrı'nın varlığını göstermeye yetip yetmediği; (b) imanın kanıtla ilişkisi. **Evrenin sonluluğu/sonsuzluğu** ve **ruhun ölümsüzlüğü** hiç işlenmez; dosya başındaki kapsam notu ve `components[1]` "Not:" satırı bunları açıkça dışarıda bırakır. Çerçevedeki **4 problemden 2'si** kapsanıyor (10.7'de 3 problemden 2'siydi) |
| Anahtar kavramlar | din, ibadet, iman, inanç, kutsal, mucize, Tanrı, vahyin | Vaka, anahtar kavramlardan **dini, Tanrı'yı, imanı ve inancı** işler; **ibadet, kutsal, mucize ve vahyin** başlık notunda kapsam dışı bırakılmıştır. Vaka ayrıca program anahtar kelimelerinde yer almayan **teizm** ve **agnostisizm** kavramlarını tanımlar; bunlar "Tanrı'nın Varlığına İlişkin Görüşler" başlığının adlandırılmasıdır, kapsam genişlemesi değildir |
| Alan becerisi | SBAB14. Felsefi Muhakeme | Örtük öncül çıkarma, karşıt görüş değerlendirme, tutarlılık ölçütü |
| Değerler / okuryazarlık | D3. Çalışkanlık, D10. Mütevazılık, D14. Saygı, D16. Sorumluluk, D20. Yardımseverlik · OB1. Bilgi Okuryazarlığı · SDB2.2. İş Birliği | İzlenebilir bağlar: **D10. Mütevazılık** — gerekçe görülmediğinde kesin hüküm vermekten vazgeçme (`alternative`: "delilin derecesine göre" sonuç) ve "gerekçe göremiyorum ≠ gerekçe yoktur" ayrımı; **D14. Saygı** — hiçbir görüş doğru ilan edilmez, hiçbir görev öğrenciden kendi inancını beyan etmesini istemez; **OB1. Bilgi Okuryazarlığı** — delilin ağırlığını ve kaynağını değerlendirme; **D16. Sorumluluk** — kanıtsız bir görüşe bağlanmanın sorumluluğu (`thirdVoice.implicitNote`, doktor/haber örneği). **D3, D20 ve SDB2.2 için doğrudan metin karşılığı zayıftır**; havuz taslağında bu kodlardan biri görev istenirse metin desteği yazılmalıdır |

Program dışına çıkılmıyor: vakanın dışarıda bıraktıkları (çerçevedeki dört problemden ikisi, sekiz
anahtar kavramdan dördü) dosyanın hem başlık notunda hem de `components[1]` "Not:" satırında açıkça
yazılıdır. Program kodu yalnız `F10_U8`'in kendi kodlarından alınmıştır (SBAB14; D3/D10/D14/D16/D20;
OB1; SDB2.2; E3.2/E3.7/E3.10) — başka ünitenin kodu bu ünite için kanıt sayılmamıştır. Vaka metni
özgündür: dosya "Düşünür adı ve alıntı yok" der; ölçümde 10.8 dosyasında hiçbir düşünür adı
bulunmadı, düşünce deneyi de özgün kurulmuştur (issız kumsalda dalgaların çizgileri ve alfabe gibi
dizilmiş taşlar).

## Vakanın yapısı

| Alan | İçerik |
| --- | --- |
| Vaka | Okul gezisinde gece gökyüzünü izleyen üç öğrenci: Deniz, Ekin ve Fidan |
| İki görüş | Deniz: "Yıldızların ve gezegenlerin bu düzenli hareketi kendiliğinden olamaz; düzen varsa onu kuran bir Tanrı vardır." ↔ Ekin: "Düzen görmemiz, düzeni kuranın bilinçli biri olduğunu göstermez; bunu bilmek için bir gerekçe göremiyorum, o yüzden Tanrı vardır da demem, yoktur da demem." |
| İki problem | (a) argüman yeterli mi? — Tanrı'nın varlığına yönelik bir argümanın (düzenden düzenleyene çıkarımın) bu varlığı göstermeye yetip yetmediği · (b) iman kanıt ister mi? — Tanrı'nın varlığına ilişkin bir görüşe kanıtla mı yoksa güvenle mi ulaşılacağı |
| Üçüncü ses | Fidan: "Bence Tanrı'ya kanıtla ulaşılmaz; iman güvenle ilgilidir, kanıt aramak onu yanlış yere koymaktır." |
| Örtük öncül | `hiddenPremise`: "Düzenli bir görünüm ancak bilinçli bir düzenleyenden gelir." — kabul edilirse düzenin başka kaynaklardan gelebileceği ihtimali baştan dışlanır. `strainedAssumption`: "düzenin ancak bilinçli bir düzenleyenden gelebileceği." |
| Üçüncü sesin örtük öncülü | `thirdVoice.implicitNote`: güvenle ilgili olan her şeyin kanıtla temellendirilemeyeceğini ya da temellendirilmemesi gerektiğini varsayar; gündelik hayatta güvenin çoğu zaman kanıta dayandığı (bir doktora ya da bir habere güvenmek) karşı örnek olarak yazılır |
| Kapsam notu | `components[1]`: evrenin sonluluğu/sonsuzluğu ve ruhun ölümsüzlüğü kapsam dışı; "Tanrı'nın Varlığına İlişkin Görüşler" başlığında teizm ile agnostisizm metinde bulunur, **ateizm metinde yer almaz**; iki problem ayrılır |

## İnceleme için önerilen noktalar

1. **Kapsam ayrımı korunuyor; ama ünitenin problemlerinin yarısı kapsanıyor.** Dosya başındaki
   not ve `components[1]` "Not:" satırı, "Evrenin Sonluluğu ve Sonsuzluğu" ile "Ruhun Ölümsüzlüğü"
   problemlerini açıkça dışarıda bırakıyor; dört anahtar kavramdan dördü de (ibadet, kutsal, mucize,
   vahyin) dışarıda. Bu, AGENTS.md'nin program dışına çıkma kuralıyla uyumludur. Öğretmenin
   gözden geçirmesi gereken nokta: 10.7'de çerçevedeki 3 problemden 2'si kapsanıyordu, burada
   4 problemden 2'si kapsanıyor — yani ünitenin kalan iki problemi için ayrı bir vaka ya da havuz
   görevi gerekebilir. Bu paket yalnız FEL.10.8.1 çıktısını kapsar; ünitenin geri kalanını
   kapsamakla görevli değildir.
2. **Üçüncü sesin örtük öncülü sınanan önsel olarak sunuluyor.** 10.4'teki kuşkucu öğrenci,
   10.5'teki determinist üçüncü ses, 10.6'daki taklit önsel ve 10.7'deki ideal düzen öncülü gibi,
   Fidan's "iman kanıttan bağımsızdır" geçişi de `implicitNote` ile sınanan bir varsayıma
   bağlanıyor; çelişki hata olarak değil, önsel olarak sunuluyor — beş vakada tutarlı kalıp.
   Öğretmen incelemesinde özellikle `implicitNote`'un "güven çoğu zaman kanıta dayanır" karşı
   örneğinin öğrenciye yeni bir yol açıp açmadığına bakılmalı.
3. **A/B çeşitliliği korunuyor.** `slots`, `twoExplanations`, `everyday`, `createArgument`,
   `otherContext`, `newReasonExample` alanları doludur; 2 `overrides` görevi vardır (Ekin'in
   "gerekçe göremiyorum" geçişinin örtük öncülü; imanın kanıt isteyip istemediği sorusuna iki
   yanıt). Öğretmen incelemesinde özellikle `otherContext` örneğinin (bir araştırmacının kristalin
   düzenli yapısı için düzenleyen araması) öğrenciye yeni bir yol açıp açmadığına bakılmalı.
4. **Alıntı sadakati** (10.4/10.6'da yakalanan hata sınıfı). Ölçüm: öğrenci sesini taşıyan dört alan —
   `claim`, `objection`, `thirdVoice.claim` ve `conclusionQuote` — vaka metninde (`context`)
   **birebir** geçiyor (programatik doğrulama; dört alanın dördü de `true`). Dosyadaki ≥25
   karakterlik tırnaklı ifadelerin **beşi** şu sırayla sınıflandırıldı:
   - üçü öğrenci sesinin tamamı (Deniz 109, Ekin 155, Fidan 97 karakter) — `context`'te birebir var;
   - biri öğrenci sesinin **birebir kesiti**: "vardır da demem, yoktur da demem" (32 karakter,
     `conceptDefs`'in agnostisizm tanımında) — `context`'te birebir var, tırnaklı kalabilir;
   - biri öğrenci sesinin **birebir olmayan kesiti**: "bilmek için gerekçe göremiyorum" (31 karakter,
     `conceptDefs`'in inanç tanımında) — `context`'te bu hâliyle **yok**; metinde
     "bunu bilmek için **bir** gerekçe göremiyorum" yazıyor. Bu, PR #301'de yakalanan
     "küçük harfle/parafrazla alıntı" sınıfıdır: havuz yazımında ya birebir yapılmalı ya da
     tırnaksız yazılmalıdır.
   Analist ifade tırnaklı değildir: 10.7'deki iki analist tırnaklı ifadenin (problem adlandırması,
   örnek öğrenci yargısı) 10.8'de karşılığı yoktur. Bu dosya, alıntı disiplini bakımından
   onaylı 10.7'den daha temizdir; tek düzeltme yeri yukarıdaki 31 karakterlik kesittir.
5. **Dinsel tarafsızlık ölçütü korunuyor.** Başlık notu "hiçbir görev öğrenciden kendi inancını
   beyan etmesini istemez" ve "hiçbiri doğru ilan edilmez" diyor; dosyada ölçülen: hiçbir öğrenci
   sesinin bir yargıyı doğru ilan etmesi yok, `everyday` görevi **dinsel olmayan** bir örnek
   istiyor ve `answer` alanı sınırı ("bu vakada işlenmez") açıkça yazıyor. Buna karşılık
   `components[1]`, "Tanrı'nın Varlığına İlişkin Görüşler" başlığında **ateizmin metinde
   yer almadığını** açıkça belirtiyor; bu bir eksiklik değil, kapsam kaydıdır — ama öğretmen
   onaylarken agnostisizmin karar vermemeyi seçen bir görüş olarak sunulduğunu, ateizmin ise
   bu vakada bulunmadığını birlikte değerlendirmelidir.
6. **Onayın niteliği.** Bu vakanın onayı **havuz onayından ayrıdır**: vaka üretime bağlıdır,
   havuz görevleri `grade10PoolContentApproval` kapısına tabidir. Öğretmen onayı ikisini
   ayırmalıdır. Ayrıca dosya başındaki mevcut "ÖĞRETMEN ONAYI" notu ile resmî kayıt arasındaki
   uyum sağlanmalıdır: kayıt yazılırken not, 10.4/10.5/10.6'daki biçime ("Vaka onayı: <tarih> —
   kayıt grade10CaseContentApproval içindedir.") getirilebilir; geçmiş kayıt yeniden yazılmaz.

## Karar gereken

- FEL.10.8.1 vaka içeriği **onaylanıyor mu**? (Dosya başındaki not onayı bildiriyor; bu inceleme
  paketi kararı yeniden teyit eder.)
- Onaylanırsa: `grade10CaseContentApproval` içine `FEL.10.8.1` kaydı yazılır (onaylayan ve
  tarih), sözleşme testi (`tests/philosophy-grade10-case-approval.test.mjs`) kayıt listesi bu
  çıktıyla güncellenir — kayıt listesi `deepEqual` ile tam eşleşme denetlendiği için test
  değiştirilmeden yeni kayıt eklenemez. Dosya başındaki not, kaydı bildiren biçime getirilebilir.
  Onay kaydı **havuz kaydı değildir**: `grade10PoolContentApproval` içine yazılmadığı sürece
  FEL.10.8.1 havuzu üretime girmez ve A/B kapasitesi **2'de (40 ordinal)** kalır.
- Sıradaki adım havuz taslağıdır: 4 bileşen × 30 = 120 özgün görev, TYMM izi bu ünitenin kanonik
  kodlarıyla (SBAB14 + D3/D10/D14/D16/D20 değerleri, OB1 okuryazarlık, SDB2.2 iş birliği,
  E3.2/E3.7/E3.10 eğilimleri) ve PR #301'de sabitlenen üç kural uygulanacaktır: birebir alıntı
  disiplini, havuz-bağlam sözleşmesi ayrımı, ordinal kapasite güncellemesi.

Sıra (P2 planı): ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ → **10.8** → 10.9 → (10.1.1 / 10.2.1 /
10.2.2 jenerik yuvalar). Açık içerik maddesi: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni
(onaylı içerik, ayrı inceleme).

Yerel: 10 Aralık 2026 · gönderen: MCode

## Karar ve canlı ölçüm (11-12 Aralık 2026)

**Karar (öğretmen, 11 Aralık 2026):** FEL.10.8.1 vaka içeriği **onaylandı**. Kayıt
`grade10CaseContentApproval` haritasına yazıldı (`{ approvedBy: 'Aytekin YILMAZ', approvedAt:
'2026-12-11' }`), sözleşme testi kayıt listesi altı onaylı vakaya güncellendi. Bu **vaka
onayıdır**: havuz kapısını açmaz - FEL.10.8.1 in A/B kapasitesi 2'de (40 ordinal) kalır.

**Onay öncesi düzeltme (karar gereken nokta çözüldü):** `conceptDefs` içindeki alıntı vaka
metninde birebir geçmeyen biçimden birebir biçime getirildi: "bilmek için gerekçe göremiyorum"
-> "bilmek için **bir** gerekçe göremiyorum". Bu olmadan alıntı sadakati (K2) ihlali sayılırdı.

| Ölçüm | Değer |
| --- | --- |
| PR | #318 -> merge `6d921c6` (main) |
| CI (main push) | başarılı |
| Deploy | başarılı - canlı Workers sürümü `e2a73a4a-5580-4b3c-bedd-c93d1eb5f96e` |
| Sürüm doğrulama | 1. denemede eşleşti (yayılma yarışı çıkmadı) |
| Canlı doğrulama | 21/21 işaret VAR + 4 yeni #318 işareti VAR, 58 JS parçası, 0 erişilemeyen |
| foposophos.com / www / workers.dev | 200 / 200 / 200 |
| Vaka onayı işareti | **Canlı pakette yok** (ölçüldü): `grade10CaseContentApproval` haritası istemci paketine girmiyor (2026-12-08 ve 2026-12-11 tarihleri paketlerde bulunamadı). Bu yüzden onay işareti üretime değil kayda dayanır. |

**Sonraki adım:** FEL.10.8.1 havuz taslağı (4 bileşen x 30 = 120 özgün görev; TYMM izi SBAB14 +
D3/D10/D14/D16/D20, OB1 okuryazarlık, SDB2.2 iş birliği, E3.2/E3.7/E3.10), PR #301 kurallarıyla.
Kapı kapalı yazılır; havuz onayı ayrı kayıttır.

Yerel: 12 Aralık 2026 · gönderen: MCode
