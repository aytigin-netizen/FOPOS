# FEL.10.9.1 vaka inceleme paketi (10 Aralık 2026)

P2 yürütme planının (`docs/quality/grade10-pool-review-20261208.md`) sırasındaki altıncı çıktı
**FEL.10.9.1 — Bilim felsefesi** için vaka incelemesi. Bu belge vaka metnini öğretmen onayına
sunar; onay, havuz onayından **ayrı** bir kayıttır (`grade10CaseContentApproval`). Vaka onaylanmadan
havuz taslağına geçilmez; havuz onayı olmadan da kapasite 2'de kalır.

## Ölçülmüş durum

- Vaka dosyası: `app/modules/exam-builder/philosophy-cases-10-9.ts` (112 satır, tek vaka,
  A/B kapasitesi 2). Satır sayısı `wc -l` ile ölçüldü (110 boş olmayan satır); dosya
  `app/modules/exam-builder/philosophy-exam-content-2026.ts:36` üzerinden `FEL.10.9.1` çıktısına
  bağlıdır.
- `grade10CaseContentApproval` içinde **FEL.10.9.1 kaydı yok** (yalnız FEL.10.4.1 — 8 Aralık 2026,
  FEL.10.5.1 — 9 Aralık 2026, FEL.10.6.1 — 8 Aralık 2026, FEL.10.7.1 — 10 Aralık 2026).
  `grade10PoolContentApproval` içinde de FEL.10.9.1 kaydı yok.
- Dosya başındaki not (satır 8): *"ÖĞRETMEN ONAYI: vaka metni Aytekin tarafından onaylandı (dolunay-tohum
  sahnesi; Mert'in sesi yumuşatılmadı, örtük öncülü sınanır)."* — onayı **bildiriyor**, ancak resmî
  kayıt haritasında karşılığı **yok** ve not tarih içermiyor. 10.4/10.5/10.6'nın aksine ("Vaka onayı:
  8 Aralık 2026 — kayıt grade10CaseContentApproval içindedir") bu not kaydın varlığını söylemiyor.
  Dosyada "ÖĞRETMEN İNCELEMESİ BEKLİYOR" notu bulunmadığı için
  `tests/philosophy-grade10-case-approval.test.mjs` bu dosyayı **yakalamaz**; testin yeşil olması
  bu vakanın incelendiği anlamına gelmez. Not resmî kaydın yerine geçmez: onay kararı bu inceleme
  paketi üzerinden yeniden teyit edilmeli ve kayıt kararla birlikte yazılmalıdır.
- Vaka üretimde kapsanıyor: `resolveExamContentEngine('philosophy').covers('FEL.10.9.1', '2026.1')`
  → `true`; üretilen görevde metin, cevap ve ölçüt doludur (0 ordinal: 120 / 841 / 242 karakter).
  A/B kapasitesi `variantPoolFor(['FEL.10.9.1'])` → **2** (havuz onayı olmadığı için).

## Müfredat bağı (2026 programıyla karşılaştırma)

Kaynak: `app/data/felsefe_curriculum_2026.json` → `F10_U9` "BİLİM FELSEFESİ" (6 saat, 1 çıktı,
4 süreç bileşeni: a/b/c/ç).

| Alan | 2026 programı | Vakanın kapsamı |
| --- | --- | --- |
| Çıktı | FEL.10.9.1 — bilim felsefesinin konusunu, kavramlarını ve problemlerini muhakeme edebilme | Vaka, konuyu (bilimin ne olduğu), kavramları (bilim, bilimsel yöntem, gözlem, hipotez, kuram, paradigma) ve iki temel problemi birlikte işler |
| İçerik çerçevesi | Bilim Felsefesinin Konusu ve Temel Kavramları · Temel problemleri (**Bilimin Ne Olduğu**, **Bilimi Oluşturan Unsurlar**) | Vakanın iki problemi çerçevedeki iki problemle birebir örtüşür: (a) "Bilim nedir?" — bilimi bilim olmayandan neyin ayırdığı; (b) "Gözlem kuramı sınar mı?" — gözlem, hipotez ve kuram arasındaki ilişki. Çerçevedeki **2 problemin ikisi de** kapsanıyor (10.8'de 4 problemden 2'si kapsanmıştı) |
| Anahtar kavramlar | bilim, bilimsel yöntem, gözlem, hipotez, kuram, paradigma, yasa | Vaka, anahtar kavramlardan **altısını** işler (bilim, bilimsel yöntem, gözlem, hipotez, kuram, paradigma); **"yasa"** başlık notu ve `components[0]` ile kapsam dışı bırakılmıştır. **Açıklama gerektiren tutarsızlık:** `answer` alanı (satır 106) temel kavram listesini "bilim, bilimsel yöntem, gözlem, hipotez, kuram, paradigma **ve yasa**" diye yazıyor — yani kapsam notu "yasa"yı dışarıda bırakırken model cevap kavram listesine geri alıyor. Bu, program dışına çıkma değil; dosya içi bir çelişkidir ve aşağıdaki noktada ayrıca ele alınmıştır |
| Alan becerisi | SBAB14. Felsefi Muhakeme | Örtük öncül çıkarma, karşıt görüş değerlendirme, tutarlılık ölçütü |
| Değerler / okuryazarlık | D3. Çalışkanlık, D14. Saygı, D16. Sorumluluk · OB1. Bilgi Okuryazarlığı, OB4. Görsel Okuryazarlık · SDB2.1. İletişim, SDB2.2. İş Birliği | İzlenebilir bağlar: **D3. Çalışkanlık** — iddianın ölçümle sınanması ve her görüşün "ölçüt ne olacak?" sorusuna cevap vermesi (`consistencyCheck`); **D14. Saygı** — hiçbir görüş doğru ilan edilmez, astroloji görevi her iki yanıtı da gerekçeli kabul eder; **D16. Sorumluluk** — sınanamayan ya da doğrudan gözlenemeyen iddialar karşısında ölçüt iddiasının yükü (`otherContext`, `objectionAssessment`); **OB1. Bilgi Okuryazarlığı** — iddianın kanıt/kanıtsızlık ayrımı ve delil ağırlığının değerlendirilmesi doğrudan metinde. **OB4. Görsel Okuryazarlık için doğrudan metin karşılığı yoktur** (vaka yazılı bir sahnedir); **SDB2.1/SDB2.2** yalnız üç öğrencinin jüri önündeki tartışmasıyla zayıf bağlanır |

Program dışına çıkılmıyor: vakanın dışarıda bıraktıkları (bilimin tarihsel gelişimi, bilim dallarının
sınıflandırması, belirli bilim felsefecilerinin kuramları, "yasa" kavramı) dosyanın hem başlık
notunda hem `components[0]`'ta açıkça yazılıdır. Program kodu yalnız `F10_U9`'un kendi kodlarından
alınmıştır (SBAB14; D3/D14/D16; OB1/OB4; SDB2.1/SDB2.2; E1.1/E3.7/E3.10) — başka ünitenin kodu bu
ünite için kanıt sayılmamıştır. Vaka metni özgündür: dosya "Düşünür adı ve alıntı yok" der;
ölçümde 10.9 dosyasında hiçbir düşünür adı bulunmadı, düşünce deneyi de özgün kurulmuştur (aynı
tohum tarlasına bakan iki kişi, farklı ölçüm günleri).

## Vakanın yapısı

| Alan | İçerik |
| --- | --- |
| Vaka | Okul bilim şenliğinde bir stantın "dolunayda ekilen tohum daha hızlı büyür" iddiası; jüri üyesi üç öğrenci — Kerem, Lale ve Mert |
| İki görüş | Kerem: "Gözlemle sınanabilen bir iddia bilimseldir; sınanamayan bilimsel değildir." ↔ Lale: "Gözlem kuramdan bağımsız değildir; neyi nasıl ölçeceğimizi bir kuram belirler. Bu yüzden gözlemle sınama, bir iddianın bilimsel olup olmadığını tek başına belirleyemez." |
| İki problem | (a) bilim nedir? — bilimi bilim olmayandan neyin ayırdığı · (b) gözlem kuramı sınar mı? — gözlem, hipotez ve kuram arasındaki ilişki |
| Üçüncü ses | Mert: "Bilimsel olup olmadığını bilim insanlarının ortak çerçevesi belirler; çerçevenin dışında kalan bir soruya bilimsel ya da değil demek anlamsızdır." |
| Örtük öncül | `hiddenPremise`: "Gözlem, iddiayı kuramdan bağımsız olarak sınayabilen tarafsız bir hakemdir ve sınanabilirlik bilimsel olmak için hem gerekli hem yeterlidir." `strainedAssumption`: "sınanabilirliğin bilimsel olmak için hem gerekli hem yeterli olduğu." |
| Üçüncü sesin örtük öncülü | `thirdVoice.implicitNote`: ölçütün çerçeveden başka bir şey olmadığını varsayar; çerçeve dışı soruya "bilimsel" demek gerçekten anlamsızsa farklı çerçevelerdeki iddialar (bir astroloji topluluğunun kendi çerçevesi) karşılaştırılamaz hâle gelir |
| Kapsam notu | `components[1]`: belirli bilim felsefecilerinin kuramları ve bilimin tarihsel gelişimi kapsam dışı; iki problem ayrılır. `components[0]` ayrıca "bilim dallarının sınıflandırması" ve "yasa" kavramının dışarıda bırakıldığını yazar |

## İnceleme için önerilen noktalar

1. **Kapsam ayrımı korunuyor ve çerçeve tamamen kapsanıyor.** 10.8'de dört problemden ikisi
   kapsanırken burada çerçevedeki iki problem de (Bilimin Ne Olduğu, Bilimi Oluşturan Unsurlar)
   vakanın içindedir; iki problem `components[1]`'te açıkça ayrılmıştır. Ancak **"yasa" kavramı
   üzerinde dosya içi bir çelişki vardır**: başlık notu ve `components[0]` "yasa"yı kapsam dışı
   bırakırken `answer` alanı temel kavram listesine "yasadır" diye alıyor. Bu bir program ihlali
   değildir ("yasa" program anahtar kelimesidir), ama model cevabın vakanın sınırlarıyla
   çelişmesi öğrenciye yanlış sınır aktarabilir. Karar öncesinde iki alandan birinin
   düzeltilmesi gerekiyor: ya `answer` alanından "yasa" çıkarılmalı, ya da kapsam notu
   gevşetilmeli. Bu paket vaka dosyasına dokunmaz; düzeltme vaka sahibinin kararıdır.
2. **Üçüncü sesin örtük öncülü sınanan önsel olarak sunuluyor.** Mert'in geçişi diğer iki
   geçişten tür olarak ayrı: başlık notunun kendi ifadesiyle "betimlemeden norma" (bir olguyu
   betimlemekten, ölçütü bir çerçeveye bağlamaya). `implicitNote` bunu sınanan bir varsayım olarak
   sunuyor ve astroloji topluluğu karşı örneğini getiriyor. 10.4/10.5/10.6/10.7'deki kalıp burada
   da korunuyor: çelişki hata olarak değil, önsel olarak sunuluyor. Öğretmen incelemesinde özellikle
   Mert'in sesinin "yumuşatılmadığı" (başlık notu) ve astroloji override'ının bu sesi zayıflatmadan
   gerçekten sınıyor olup olmadığına bakılmalı.
3. **A/B çeşitliliği korunuyor.** `slots`, `twoExplanations`, `everyday`, `createArgument`,
   `otherContext`, `newReasonExample` alanları doludur; 2 `overrides` görevi vardır (Lale'in
   "gözlem kuram yüklü" geçişinin örtük öncülü; Mert'in ölçütüne göre astroloji topluluğu
   sorusuna iki yanıt). Öğretmen incelemesinde özellikle `otherContext` örneğinin (yalnız dolaylı
   ölçümlerle sınanan gözlenemeyen parçacık) öğrenciye yeni bir yol açıp açmadığına bakılmalı —
   bu örnek Kerem'in ölçütünün daralıp daralmadığını gösteren en somut sınamadır.
4. **Alıntı sadakati** (10.4/10.6'da yakalanan hata sınıfı). Ölçüm: öğrenci sesini taşıyan dört alan —
   `claim`, `objection`, `thirdVoice.claim` ve `conclusionQuote` — vaka metninde (`context`)
   **birebir** geçiyor (programatik doğrulama; dört alanın dördü de `true`). Dosyadaki ≥25
   karakterlik tırnaklı ifadeler **8 adet** (7 benzersiz metin) ve şu sırayla sınıflandırıldı:
   - **5'i öğrenci/aktör sesi** — stantın iddiası "dolunayda ekilen tohum daha hızlı büyür" (39
     karakter; `context`'te ve `conceptDefs`'in hipotez tanımında olmak üzere **iki kez** geçiyor),
     Kerem'in sözü (74), Lale'nin sözü (168), Mert'in sözü (145). Dördü de `context`'te birebir
     var; tırnaklı kalabilirler.
   - **1'i öğrenci sesinin birebir olmayan kesiti**: "gözlem kuramdan bağımsız değildir" (33
     karakter, `overrides[0].key` içinde) — `context`'te bu hâliyle **yok**; metinde
     "**G**özlem kuramdan bağımsız değildir" büyük harfle başlıyor. Bu, PR #301'de 10.5 havuzunda
     yakalanan "küçük harfle başlayan kesiti birebir değil" sınıfıdır: havuz yazımında birebir
     yapılmalı ya da tırnaksız yazılmalıdır.
   - **2'si analist ifadesi ve tırnaklı**: "gözlem sınama işi göremez" (25) ve "bilim topluluğunun
     kabul ettiği bilgi" (37). İkisi de metinde bulunmuyor; biri Lale'nin görüşünü adlandıran
     analist karşılaştırma terimidir, diğeri reddedilen bir tanımdır. Analist cümlesi tırnaksız
     kalmalıdır (PR #301 kuralı) — 10.8'de bu sınıfta bir ihlal yoktur.
   Bu dosya, 10.7'deki "6 tırnaklı ifadenin 4'ü öğrenci sesi, 2'si analist" kalıbından farklıdır:
   burada iki analist ifade tırnaklı kaldığı için düzeltilecek **üç** nokta vardır.
5. **Onayın niteliği.** Bu vakanın onayı **havuz onayından ayrıdır**: vaka üretime bağlıdır,
   havuz görevleri `grade10PoolContentApproval` kapısına tabidir. Öğretmen onayı ikisini
   ayırmalıdır. Ayrıca dosya başındaki mevcut "ÖĞRETMEN ONAYI" notu ile resmî kayıt arasındaki
   uyum sağlanmalıdır: kayıt yazılırken not, 10.4/10.5/10.6'daki biçime ("Vaka onayı: <tarih> —
   kayıt grade10CaseContentApproval içindedir.") getirilebilir; geçmiş kayıt yeniden yazılmaz.

## Karar gereken

- FEL.10.9.1 vaka içeriği **onaylanıyor mu**? (Dosya başındaki not onayı bildiriyor; bu inceleme
  paketi kararı yeniden teyit eder.)
- Onaylanırsa: `grade10CaseContentApproval` içine `FEL.10.9.1` kaydı yazılır (onaylayan ve
  tarih), sözleşme testi (`tests/philosophy-grade10-case-approval.test.mjs`) kayıt listesi bu
  çıktıyla güncellenir — kayıt listesi `deepEqual` ile tam eşleşme denetlendiği için test
  değiştirilmeden yeni kayıt eklenemez. Dosya başındaki not, kaydı bildiren biçime getirilebilir.
  Onay kaydı **havuz kaydı değildir**: `grade10PoolContentApproval` içine yazılmadığı sürece
  FEL.10.9.1 havuzu üretime girmez ve A/B kapasitesi **2'de (40 ordinal)** kalır.
- "yasa" çelişkisi (nokta 1) ve üç tırnaklı ifade (nokta 4) onay öncesinde mi düzeltilmeli, yoksa
  havuz yazımında mı ele alınacak? Bu paket düzeltme yapmaz; karar öğretmendir.
- Sıradaki adım havuz taslağıdır: 4 bileşen × 30 = 120 özgün görev, TYMM izi bu ünitenin kanonik
  kodlarıyla (SBAB14 + D3/D14/D16 değerleri, OB1/OB4 okuryazarlık, SDB2.1/SDB2.2,
  E1.1/E3.7/E3.10 eğilimleri) ve PR #301'de sabitlenen üç kural uygulanacaktır: birebir alıntı
  disiplini, havuz-bağlam sözleşmesi ayrımı, ordinal kapasite güncellemesi.

Sıra (P2 planı): ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → ~~10.7~~ → **10.8 → 10.9** → (10.1.1 / 10.2.1 /
10.2.2 jenerik yuvalar). Açık içerik maddesi: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni
(onaylı içerik, ayrı inceleme).

Yerel: 10 Aralık 2026 · gönderen: MCode

## Karar ve canlı ölçüm (11-12 Aralık 2026)

**Karar (öğretmen, 11 Aralık 2026):** FEL.10.9.1 vaka içeriği **onaylandı**. Kayıt
`grade10CaseContentApproval` haritasına yazıldı (`{ approvedBy: 'Aytekin YILMAZ', approvedAt:
'2026-12-11' }`), sözleşme testi kayıt listesi altı onaylı vakaya güncellendi. Bu **vaka
onayıdır**: havuz kapısını açmaz - FEL.10.9.1 in A/B kapasitesi 2'de (40 ordinal) kalır.

**Onay öncesi düzeltmeler (karar gereken üç nokta çözüldü):**
1. "yasa" çelişkisi: `answer` alanındaki kavram listesinden "yasa" çıkarıldı; kapsam notu
   ("bilimin tarihsel gelişimi ... ve yasa kavramı bu vakada ele alınmaz") **değiştirilmedi**.
2. Tırnaklı analist ifadeleri tırnaksız yazıldı (PR #301 kuralı: analist cümlesi tırnak almaz):
   "gözlem kuramdan bağımsız değildir" ve "gözlem sınama işi göremez" ifadeleri.
3. Tanım eleştirisindeki "bilim topluluğunun kabul ettiği bilgi" ifadesi de tırnaksız yazıldı.

| Ölçüm | Değer |
| --- | --- |
| PR | #318 -> merge `6d921c6` (main) |
| CI (main push) | başarılı |
| Deploy | başarılı - canlı Workers sürümü `e2a73a4a-5580-4b3c-bedd-c93d1eb5f96e` |
| Canlı doğrulama | 21/21 işaret VAR + 4 yeni #318 işareti VAR, 58 JS parçası, 0 erişilemeyen |
| foposophos.com / www / workers.dev | 200 / 200 / 200 |
| Vaka onayı işareti | **Canlı pakette yok** (ölçüldü): onay haritası istemci paketine girmiyor. |

**Sonraki adım:** FEL.10.9.1 havuz taslağı (4 bileşen x 30 = 120 özgün görev; TYMM izi SBAB14 +
D3/D14/D16, OB1/OB4 okuryazarlık, SDB2.1/SDB2.2, E1.1/E3.7/E3.10), PR #301 kurallarıyla.
Kapı kapalı yazılır; havuz onayı ayrı kayıttır.

Yerel: 12 Aralık 2026 · gönderen: MCode
