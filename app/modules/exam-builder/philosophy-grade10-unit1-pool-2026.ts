import type { Task } from './philosophy-early-units-2026.ts';
import { task } from './philosophy-grade11-units-2026.ts';

// Kaynak: 2026 Felsefe Öğretim Programı s. 14, FEL.10.1.1 a–e.
// Öğretmen zenginleştirmesi: özgün görevler; resmî program metni veya alıntı değildir.
// Her bileşene düzey başına altışar görev eklenir (bileşen başına 30). Yeni içerik için öğretmen onayı kaydı oluşturulmaz.
// Bileşen sırası FEL.10.1.1'in beş süreç bileşeniyle birebir aynıdır:
// 0 felsefenin anlamı ve ortak tanımın imkânı · 1 felsefi düşüncenin özellikleri ve tarihsel gelişimi
// 2 felsefi sorunun özellikleri ve felsefi soru sorma · 3 felsefenin bilim, din ve sanatla ilişkisi
// 4 felsefenin bireysel ve toplumsal işlevleri.
// Tırnak içindeki her ifade kök metinde birebir bulunur; dört ve daha çok sözcüklük alıntı uydurulmamıştır.
// Anahtarlar metinden çıkarılamayacak sonuçları yargıdan ayırır; mevcut 10 şablon görev korunur ve yeniden yazılmaz.
type Rubric = [string, string, string];
function reviewed(level: Task['level'], stem: string, key: string, rubric: Rubric): Task {
  const criterion = (label: string): [string, string] => [label, label];
  return task(level, stem, key + ' Gerekçeli ve sorunun kapsamına uygun alternatif yanıtlar kabul edilir.', criterion(rubric[0]), criterion(rubric[1]), criterion(rubric[2]));
}

const extras0: Task[] = [
  // uA1
  reviewed("understand",
    "Metinde felsefe, “bilgeliği arama” biçiminde tanımlanmıştır. Bu tanımdaki sözcükleri ayırarak hangi etkinliğin, hangi amaca yönelik olarak adlandırıldığını açıklayınız.",
    "Tanımda adlandırılan etkinlik aramadır, amacı ise bilgeliktir; yani sözcükler bir eylemi ve onun hedefini birlikte belirtir. Metinde bu yön, insanın nasıl yaşaması gerektiğini anlamaya çalışmayla ilişkilendirilir. Tanımın diğer yönü içermediği, metindeki iki tanım arasındaki farkın bir sonucu olarak söylenebilir.",
    ["Tanımdaki eylem ile amacın ayrılması", "Bilgelik arayışının yaşamı anlamayla bağlanması", "Sözcüklerin metindeki yönle örtüşmesinin gösterilmesi"]),
  // uA2
  reviewed("understand",
    "Metindeki ikinci tanımda “kabullerimizi gerekçeleriyle sorgulama” denir. Bu ifadede hangi üç öge bulunduğunu ayırınız ve sorgulama eyleminin neye yöneldiğini açıklayınız.",
    "İfadede sorgulanan şey kabuller, sorgulamada kullanılan araç gerekçeler, eylemin kendisi ise sorgulamaktır. Metinde bu yön, doğru kabul edilen görüşlerin hangi gerekçelere dayandığını sorgulamaya yöneliktir. Kabullerin sorgulanması, kabullerin doğrudan reddedilmesi anlamına gelmez.",
    ["Kabuller, gerekçeler ve sorgulama ögelerinin ayrılması", "Sorgulamanın görüşlerin gerekçelerine yönelmesi", "Sorgulama ile reddetme arasındaki farkın anlaşılması"]),
  // uA3
  reviewed("understand",
    "Metinde iki öğrencinin felsefenin iki etkinliği “birbiriyle ilişkili olabileceğini” kabul ettiği yazılıdır. Bu ifade metnin hangi tür bir kayıtsızlık taşıdığını açıklayınız.",
    "“Olabileceğini” ifadesi, iki etkinliğin ilişkisinin kesin olarak kurulmadığını, yalnızca mümkün görüldüğünü belirtir. Metin bu ilişkinin varlığını reddetmez, ama zorunluluğunu da ortaya koymaz. Kayıtsızlık, metinde bir belirsizlik olarak durur.",
    ["Olabileceğini ifadesindeki kesinlik eksikliğinin açıklanması", "İlişkinin ne kadar güçlü kurulduğunun belirlenmesi", "Metnin belirsizliği bir sonuç gibi göstermediğinin anlaşılması"]),
  // uA4
  reviewed("understand",
    "Metinde iki öğrencinin “felsefeyi tanımlarken farklı yönlere ağırlık verir” olduğu belirtilir. Bu deyimin, bir tanımın başka yönleri yanlışladığı anlamına gelip gelmediğini açıklayınız.",
    "Ağırlık vermek, bir yönü öne çıkarmaktır; bu, öteki yönün yanlışlandığı anlamına gelmez. Nitekim metinde iki öğrenci etkinliklerin birbiriyle ilişkili olabileceğini kabul eder. Ağırlık farkı, tanımın bütününden önce bir öncelik sırası bildirir.",
    ["Ağırlık vermenin öncelik bildirdiğinin açıklanması", "Yanlışlama ile öncelik arasındaki ayrımın yapılması", "İlişkili olma kabulüyle bağlantının kurulması"]),
  // uA5
  reviewed("understand",
    "Metinde birinci öğrencinin insanın nasıl yaşaması gerektiğini anlamaya çalışmanın önemini vurgulduğu yazılıdır. Bir kişinin bir görüşün önemini vurgulaması, o görüşün diğer görüşlerden daha doğru olduğunu gösterir mi?",
    "Vurgulamak, bir görüşün önemine dikkat çekmektir; doğruluk derecesi hakkında bir hüküm değildir. Metin, iki öğrencinin farklı yönleri öne çıkardığını söyler; hangisinin doğru olduğunu söylemez. Önem vurgusu ile doğruluk arasındaki bu fark, metindeki ortak tanım tartışmasının da temelidir.",
    ["Önem vurgusunun doğruluk bildirmediğinin açıklanması", "Metnin iki görüşü eşit değerlendirdiğinin gösterilmesi", "Bu ayrımın ortak tanım tartışmasıyla ilişkisinin kurulması"]),
  // uA6
  reviewed("understand",
    "Metinde iki öğrenci felsefenin iki etkinliğinin “birbiriyle ilişkili olabileceğini” kabul eder. Bu kabulün, iki tanımı birleştirme girişimi açısından ne anlama geldiğini açıklayınız.",
    "Kabul, iki yönün birbirini dışlamadığını ve birleştirilebileceğini belirtir; ancak ilişkinin hangi biçimde kurulacağını söylemez. Bu yüzden kabul, ortak tanımın var olacağını da yok olacağını da göstermez. Metinde ortak tanımın imkânı açık bırakılmıştır.",
    ["Birleştirilebilirlik kabulünün anlamının belirlenmesi", "İlişkinin kurulma biçiminin belirsiz bırakılması", "Kabulün ortak tanımın varlığını kanıtlamadığının gösterilmesi"]),
  // pA1
  reviewed("apply",
    "Bir okul kulübünde Ali felsefeyi doğru bildiğini sandığın şeyi sınamanın sanatı olarak tanımlıyor. Bu tanımın metindeki iki yönden hangisine daha çok yakın durduğunu belirtiniz ve kulübün tek bir ortak tanım yazma girişiminin önünde ne çıkacağını açıklayınız.",
    "Ali'nin tanımı görüşlerin gerekçelerini sınama yönüne yakın durur; tanımda yaşamı anlamaya yönelik bir arayış öne çıkmaz. Kulüp üyeleri farklı yönleri öne çıkardığında, herkesin kabul edeceği ortak bir tanım üzerinde anlaşmaya varılması güçleşir. Ancak bu zorluk, ortak tanımın imkânsız olduğunu kanıtlamaz.",
    ["Yeni tanımın hangi yöne yakın olduğunun belirlenmesi", "Uzlaşma güçlüğünün vurgu farkına bağlanması", "İmkânsızlık sonucuna geçilmemesi"]),
  // pA2
  reviewed("apply",
    "Metindeki iki yönü birleştiren bir tanım önerisi yazılıp öğrencilere dağıtıldı: Felsefe, insanın nasıl yaşaması gerektiğini anlamaya çalışırken kabullerini gerekçeleriyle sormaktır. Bu önerinin metindeki hangi bilgilere dayandığını ve tek başına neleri göstermediğini açıklayınız.",
    "Öneri, metindeki iki yönü de içerdiği için iki tanımın ilişkili olabileceğini kabul eden kabulden yararlanır. Ancak metinde belirtildiği gibi birleştirici bir öneri tek başına herkesin uzlaşacağını göstermez. Önerinin kabul görmesi, ayrıca gerekçelerin karşılaştırılmasını gerektirir.",
    ["Birleştirici önerinin metindeki kabulden yararlanması", "Önerinin uzlaşmayı tek başına göstermediğinin belirtilmesi", "Önerinin dayanağının iki yönle ilişkilendirilmesi"]),
  // pA3
  reviewed("apply",
    "Bir öğrenci felsefeyi hayatın anlamını bulma çabası olarak tanımlıyor. Metindeki bilgilere dayanarak bu tanımın hangi yönü öne çıkardığını ve hangi yönü görünmez kıldığını belirtiniz.",
    "Tanım, metindeki bilgelik arayışı yönünü öne çıkarır; çünkü yaşamı anlamayla ilgilidir. Gerekçeleri sorgulama yönü ise tanımda görünmez olur. Metin, iki yönün birbirini dışlamadığını söylediği için bu görünmezlik bir çelişki değil, bir eksikliktir.",
    ["Tanımın öne çıkardığı yönün belirlenmesi", "Görünmez kılınan yönün gösterilmesi", "Eksiklik ile çelişki arasındaki ayrımın yapılması"]),
  // pA4
  reviewed("apply",
    "Bir öğrenci kendi felsefe tanımını tek ve doğru tanım olarak sunuyor ve buna göre herkesin kabul edeceği bir ortak tanımdan söz ediyor. Metindeki bilgilere dayanarak bu girişimin hangi noktada zorlandığını açıklayınız.",
    "Girişim, ortak tanımı ararken metinde öngörülen zorluğa değinir: farklı yönlere ağırlık veren kişiler herkesin kabul edeceği bir tanım üzerinde uzlaşmayı güçleştirebilir. Ancak bu zorluk, ortak tanımın imkânsız olduğunu kanıtlamaz. Ayrıca “tek doğru tanım” iddiasının kendisi metinde temellendirilmemiştir.",
    ["Uzlaşma güçlüğünün girişimdeki karşılığının gösterilmesi", "Zorluğun imkânsızlık sayılmadığının belirtilmesi", "Tek doğru tanım iddiasının temelsizliğinin ortaya konması"]),
  // pA5
  reviewed("apply",
    "Bir öğrenci, felsefeyi insanın dünyadaki yerini anlamaya çalışması olarak tanımlayan bir arkadaşına, bu tanımın felsefeyi yeterince tanımlayıp tanımlamadığını yoksa yalnızca bir yönünü mü verdiğini soruyor. Metindeki bilgilere dayanarak bu soruya nasıl yanıt verilebileceğini açıklayınız.",
    "Tanım bir yöne ağırlık verir ve metindeki iki yönün biridir; bu, onu yetersiz ya da yanlış kılmaz. Metin, iki yönün birbirini dışlamadığını ve vurgu farkının ortak tanımı güçleştirebileceğini söyler. Tanımın yeterliliği ancak başka bir yönün dışlanıp dışlanmadığı sorusuyla tartılabilir.",
    ["Tanımın tek yöne ağırlık verdiğinin tespit edilmesi", "Yetersizlik ile yanlışlık arasındaki ayrımın korunması", "Tanımın yeterliliğinin başka yön üzerinden tartılması"]),
  // pA6
  reviewed("apply",
    "Bir yayıncı, kitapların arkasına “felsefe nedir?” başlıklı bir metin koymak istiyor ve kabul edilen tek bir tanımı yazmak zorunda olduklarını söylüyor. Metindeki bilgilere dayanarak bu isteğin nasıl karşılanabileceğini öneriniz.",
    "Metin, herkesin kabul edeceği tek bir tanımın varlığını zorunlu kılmaz; iki yönü de içeren bir tanım önerilebilir. Bununla birlikte önerinin herkesin uzlaşacağını göstermediği metinde belirtilir. Bu yüzden yayıncının isteği, “ortak bir tanım bulundu” iddiasıyla değil, “iki yönü de kapsayan bir açıklama” olarak karşılanabilir.",
    ["Tek tanım zorunluluğunun metinde desteklenmediğinin gösterilmesi", "İki yönü kapsayan bir önerinin ortaya konması", "Uzlaşma garantisi verilmediğinin belirtilmesi"]),
  // nA1
  reviewed("analyze",
    "Metnin sonunda felsefe, insanın kendisi ve dünya hakkındaki kabullerini gerekçeleriyle sorguladığı bir bilgelik arayışı olarak tanımlanır. Bu tanımın metindeki iki yönü birleştirip birleştirmediğini çözümleyiniz.",
    "Tanım hem bilgelik arayışını hem kabullerin gerekçeleriyle sorgulanmasını içerir; iki yönü birleştirir. Bu, metindeki iki tanımın ilişkili olabileceği kabulüyle uyumludur. Ancak birleştirilmiş bir tanımın herkesin kabul edeceği ortak tanım olduğu sonucu metinden çıkmaz.",
    ["Birleştirilmiş tanımın iki yönü içerdiğinin gösterilmesi", "İlişkili olma kabulüyle uyumun kurulması", "Uzlaşma garantisinin tanımdan çıkarılmaması"]),
  // nA2
  reviewed("analyze",
    "Metinde tanımlar birbirini dışlamaz; yalnızca farklı yönlere ağırlık verir. Bu yapının, ortak tanımın imkânı hakkındaki yargıyla nasıl ilişkili olduğunu çözümleyiniz.",
    "Tanımların birbirini dışlamaması, vurgu farkının bir çelişki olmadığını gösterir. Yine de ağırlık farkı, farklı kişilerin farklı yönleri öncelikli görmesine yol açar ve bu, uzlaşmayı güçleştirebilir. Yani hem birleştirme imkânı hem de uzlaşma güçlüğü aynı bilgiden çıkar.",
    ["Dışlamama ile vurgu farkının ayrı ayrı ele alınması", "Uzlaşma güçlüğü yargısının bu yapıyla bağlanması", "İki sonucun aynı bilgiden çıkarıldığının gösterilmesi"]),
  // nA3
  reviewed("analyze",
    "Bir öğrenci metinden şu sonucu çıkarıyor: felsefenin farklı tanımları olması, felsefenin bir alan olmadığını gösterir. Bu çıkarımın hangi adımı metnin bilgileriyle destekleniyor, hangi adımı desteklenmiyor?",
    "Desteklenen adım, farklı kişilerin farklı yönleri öncelikli görmesinin ortak tanım üzerinde uzlaşmayı güçleştirebileceğidir. Desteklenmeyen adım, bundan felsefenin alan olmadığının çıkarılmasıdır; metin böyle bir sonuca gitmez. Metindeki sınır, vurgu farkının imkânsızlık anlamına gelmediğini belirtir.",
    ["Desteklenen adımın metinle eşleştirilmesi", "Alan olmama sonucunun metinde bulunmadığının gösterilmesi", "Metindeki sınırın çıkarımda ayırt edilmesi"]),
  // nA4
  reviewed("analyze",
    "Aşağıdaki iki bilgiyi ayırınız: (1) birinci tanımın bilgelik arayışına, ikinci tanımın gerekçeli sorgulamaya ağırlık vermesi; (2) bu iki yönün birbirini dışlamaması. Bu bilgilerin ortaklaşa hangi yargıyı kurduğunu çözümleyiniz.",
    "İki bilgi birlikte, farklı vurguların bir çelişki olmadığını ama uzlaşmayı güçleştirebileceğini gösterir. Yargı, alansal bir sonuç değil, tanım üzerindeki uzlaşma güçlüğüdür. Bu yargı, ortak tanımın kesin olarak var ya da yok olduğunu belirlemez.",
    ["İki metin bilgisinin birbirinden ayrılması", "Ortak yargının uzlaşma güçlüğü olarak kurulması", "Yargının kesin sonuç vermediğinin belirtilmesi"]),
  // nA5
  reviewed("analyze",
    "Metindeki bilgilerden “Felsefenin anlamı nedir?” sorusuna hangi cevabın verilebileceğini ve hangi cevabın verilemeyeceğini çözümleyiniz.",
    "Verilebilecek cevap, felsefenin iki yönüne ilişkin bir açıklamadır: yaşamı anlamaya yönelik bilgelik arayışı ve kabullerin gerekçeleriyle sorgulanması. Verilemeyecek cevap, bütün kişilerin kabul edeceği tek bir tanımın verilmesidir; metin böyle bir tanımı ortaya koymaz. Sınır, ortak tanımın imkânsız olduğunu da göstermez.",
    ["Verilebilecek cevabın iki yönle kurulması", "Verilemeyecek cevabın belirlenmesi", "İmkânsızlık sınırının ayrıca belirtilmesi"]),
  // nA6
  reviewed("analyze",
    "Metindeki üç kavramı (tanım, ağırlık, uzlaşma) kısa tanımlarla açıklayınız ve aralarındaki ilişkiyi gösteriniz.",
    "Tanım, felsefeyi tarif eden ifadedir; ağırlık, tanımın bir yönüne verdiği önceliktir; uzlaşma ise kişilerin bir tanım üzerinde anlaşmasıdır. Aralarındaki ilişki şudur: ağırlık farkı, uzlaşmanın güçleşmesine yol açabilir. Tanımın tek ve nihai olması ise metinde önerilmez.",
    ["Üç kavramın tanımlarının doğru verilmesi", "Ağırlık ile uzlaşma arasındaki ilişkinin gösterilmesi", "Tanımın tek ve nihai olmadığının belirtilmesi"]),
  // eA1
  reviewed("evaluate",
    "Bir öğrenci, gerçek felsefenin insanın nasıl yaşaması gerektiğini sormak olduğunu, yalnızca kabullerini sorgulayanın ise felsefe olmadığını söylüyor. Bu yargıyı metindeki bilgilere dayanarak değerlendiriniz.",
    "Yargı, metindeki birinci öğrencinin vurgusunu tek başına felsefenin ölçüsü sayar. Metin, ikinci yönün de felsefe etkinliği olduğunu kabul eder ve iki yönün birbirini dışlamadığını belirtir. Bu yüzden yargı metinle uyumsuzdur; farklı bir felsefi gerekçeye dayandırıldığı açıkça belirtilirse ayrı bir tartışma konusu olarak ele alınabilir.",
    ["Yargının tek yönü ölçü saydığının tespit edilmesi", "Metindeki iki yönün ilişkisinin karşıda gösterilmesi", "Uyumsuzluğun gerekçeli bir biçimde belirtilmesi"]),
  // eA2
  reviewed("evaluate",
    "Bir yazar, felsefenin ortak bir tanımı olamamasının onun henüz olgunlaşmamış bir alan olduğunun kanıtı olduğunu söylüyor. Bu değerlendirmeyi metindeki bilgilere göre iki yönden ele alınız: hangi kısım desteklenir, hangi kısım desteklenmez?",
    "Desteklenen kısım, farklı yönlere ağırlık veren kişilerin ortak tanım üzerinde uzlaşmasının güçleşebileceğidir. Desteklenmeyen kısım, bundan olgunlaşmamışlık ya da zayıflık çıkarılmasıdır; metin alanın olgunluğu hakkında bir yargı içermez. Ayrıca vurgu farkının ortak tanımı imkânsız kıldığı da metinde söylenmez.",
    ["Desteklenen kısmın metinle eşleştirilmesi", "Olgunlaşmamışlık yargısının metinde bulunmadığının gösterilmesi", "İmkânsızlık sınırının da hatırlatılması"]),
  // eA3
  reviewed("evaluate",
    "Bir okul müdürü, felsefe dersinin ancak herkesin kabul ettiği bir tanım varsa anlamlı olduğunu söylüyor. Bu iddiayı metindeki bilgilerin ışığında değerlendiriniz; gerekçeli kararınızı yazınız.",
    "İddianın dayandığı varsayım, ortak tanımın hem var olması hem de gerekli olmasıdır. Metin, ortak tanım üzerinde uzlaşmanın güçleşebileceğini söyler ve bunun imkânsızlık anlamına gelmediğini belirtir. Metinde ortak tanımın ders için zorunlu olduğuna dair bir bilgi yoktur; bu yüzden karar, metinden çok öğretmenin amacına bağlıdır.",
    ["İddianın varsayımının açıkça ortaya konması", "Metnin iddiaya dair ne söylemediğinin belirtilmesi", "Kararın metin ile kişisel amaç arasındaki sınırının korunması"]),
  // eA4
  reviewed("evaluate",
    "Metinde iki tanımın birbirini dışlamadığı belirtilir. Bu ifadenin, ortak tanım üzerinde uzlaşma güçlüğü yargısının dayandığı yer açısından ne anlama geldiğini değerlendiriniz.",
    "Birbirini dışlamamak, iki yönün aynı anda geçerli olabileceğini söyler; bu, uzlaşma güçlüğünün neden var olduğunu açıklar: yönler birbirine karşı çıkıyor değil, farklı öncelik taşıyor. Yargı, uzlaşmanın zorluğunu açıklar; imkânsızlığını kanıtlamaz.",
    ["Dışlamama ile öncelik farkının ilişkilendirilmesi", "Uzlaşma güçlüğünün bu ifadeyle açıklanması", "İmkânsızlık kanıtlamama sınırının korunması"]),
  // eA5
  reviewed("evaluate",
    "Bir öğrenci kendi tanımını kesin, nihai ve doğru felsefe tanımı olarak sunuyor. Bu sunumun metindeki bilgilerle ne ölçüde bağdaştığını değerlendiriniz.",
    "Metin, felsefenin iki yönüne ağırlık veren iki tanım sunar ve ikisinin de ilişkili olabileceğini kabul eder; hiçbir tanımı kesin ve nihai olarak göstermez. Bu yüzden öğrencinin sunumu metnin sunduğundan daha kesin bir iddiadır. Metinden bağımsız bir felsefi gerekçe getirdiği belirtilirse ayrı bir tartışma olarak kabul edilebilir.",
    ["Öğrencinin kesinlik iddiasının metinle karşılaştırılması", "Metnin hiçbir tanımı nihai göstermediğinin belirtilmesi", "Gerekçeli alternatif konumun kabul koşulunun yazılması"]),
  // eA6
  reviewed("evaluate",
    "Metinde aynı konuyu tanımlayan iki öğrenciden biri diğerinin felsefeyi yanlış anladığını söylüyor. Bu söylemi, metindeki vurgu farkı bilgisiyle değerlendiriniz.",
    "Metin, iki tanımı birbirini dışlamayan iki yöne yerleştirir; bu, birinin diğerini yanlış anladığı anlamına gelmez. Yönü farklı görmek, tanımın doğruluğu konusunda bir hüküm değildir. Buna karşılık metin, tanımın hangi yönü öne çıkardığını önemli sayar; bu yüzden ayrım “farklı vurgu” olarak kalır.",
    ["Yanlış anlama iddiasının metindeki yerinin belirlenmesi", "Doğruluk ile öncelik ayrımının uygulanması", "Ayrımın vurgu farkı olarak korunması"]),
  // cA1
  reviewed("create",
    "Metindekilerden farklı, felsefenin iki yönünü birlikte kapsayan yeni bir tanım önerisi yazınız; önerinizin hangi metin bilgisine dayandığını ve hangi sonucu kanıtlamadığını belirtiniz.",
    "Örnek öneri: Felsefe, insanın dünyadaki yerini anlamaya çalışırken kendi kabullerini gerekçeleriyle sorguladığı bir uğraştır. Dayanak, metindeki iki yönün birlikte anılmasıdır. Ancak öneri, herkesin bu tanımı kabul edeceğini ya da ortak tanımın var olduğunu kanıtlamaz.",
    ["İki yönü kapsayan yeni bir tanımın yazılması", "Önerinin dayanağının metin bilgisiyle eşleştirilmesi", "Uzlaşma kanıtlamama sınırının belirtilmesi"]),
  // cA2
  reviewed("create",
    "Metindekilerden farklı, iki kişinin felsefeyi farklı yönlere göre tanımladığı ve yine de ortak bir tanım arayışına girdiği kısa bir durum yazınız; durumun metindeki hangi ilişkiyi gösterdiğini açıklayınız.",
    "Örnek durum: Bir yayıncı, felsefe başlıklı bir dergi hazırlayan iki editörü aynı tanımı yazmaya çağırır; biri okurların hayatını anlamaya çalıştığını, öteki okurların iddialarını sorguladığını yazar. Durum, vurgu farkının ortak tanım arayışını güçleştirebileceğini gösterir; ortak tanımın imkânsız olduğunu göstermez.",
    ["Farklı vurgulanan iki kişilik yeni bir durumun yazılması", "Durumun uzlaşma güçlüğü ilişkisini göstermesi", "İmkânsızlık iddiasından kaçınılması"]),
  // cA3
  reviewed("create",
    "Felsefe kulübü için, metindeki iki yönü de kullanarak felsefeyi tanıtan kısa bir tanıtım metni yazınız; metnin sonunda ortak tanım bulunamadığını söyleyen bir öğrenciye vereceğiniz yanıtı da ekleyiniz.",
    "Örnek tanıtım: Felsefe iki yönde ilerler: insanın nasıl yaşaması gerektiğini anlamaya çalışmak ve kabullerini gerekçeleriyle sorgulamak. Yanıt: Herkesin kabul edeceği tek bir tanım bulunmaması, iki yönün de felsefe etkinliği olduğunun göstergesidir; metin, vurgu farkının ortak tanımı imkânsız kıldığını söylemez.",
    ["İki yönü birlikte kullanan bir tanıtım metni yazılması", "Metinde ortak tanım bulunmamasının gerekçeli karşılanması", "İmkânsızlık ile uzlaşma güçlüğünün ayrılması"]),
  // cA4
  reviewed("create",
    "Felsefenin ortak bir tanımı olmalı mıdır? sorusunu metindekilerden farklı biçimde yeniden yazınız ve metne dayanan, gerekçeli bir yanıt veriniz.",
    "Örnek soru: Felsefeyi tanımlarken bir yönü öne çıkarmak, diğer yönü yanlışlamak anlamına mı gelir? Yanıt: Öne çıkarmak öncelik bildirir, yanlışlama değildir; metin iki yönün birbirini dışlamadığını kabul eder. Bu yüzden ortak tanımın zorluğu, tanımın olmaması anlamına gelmez.",
    ["Ortak tanım sorusunun yeni bir biçimde yazılması", "Yanıtın metindeki iki yön bilgisine dayandırılması", "Yanıtta sınırın belirtilmiş olması"]),
  // cA5
  reviewed("create",
    "Metindeki iki öğrencinin felsefe tanımı üzerine yaptığı kısa bir diyalog yazınız; diyalogda her iki tarafın da birbirini dışlamadığı, ama ortak bir tanıma varamayacağı noktasında anlaşması sağlansın.",
    "Örnek diyalog: Öğrenci: Felsefe nasıl yaşanacağını aramaktır. Arkadaşı: Ben de aynı felsefeden yana çıkıyorum; bana göre felsefe gerekçeleri sorgulamaktır. Öğrenci: O zaman senin tanımın benimkinin yerine geçer mi? Arkadaşı: Geçmez ama yanılmaz; ikimizin de vurguladığı yönler felsefenin birbirine bağlı iki yönü. Diyalog, vurgu farkının birbirini dışlamadığını ve ortak tanım arayışını zorlaştırdığını göstermelidir.",
    ["İki öğrencinin farklı vurgularını içeren bir diyalog yazılması", "Diyalogda dışlamama ilkesinin korunması", "Uzlaşma güçlüğünün diyalogla gösterilmesi"]),
  // cA6
  reviewed("create",
    "Bir öğretmen, felsefe tanımı yazarken iki yönü birlikte anlatmayı ve tek bir tanım iddiasında bulunmamayı bir ilke olarak ders kitabına koymak istiyor. Bu ilkenin metindeki hangi bilgilere dayandığını ve kendi içinde taşıdığı riski yazınız.",
    "İlke, metindeki iki yönün birlikte anılmasına ve vurgu farkının çelişki olmadığı bilgisine dayanır. Riski, birleştirici bir önerinin tek başına herkesin uzlaşacağını göstermemesidir; metin bunu açıkça belirtir. Ayrıca ilkenin ders kitabında yer alması, ortak tanımın var olduğu anlamına gelmez.",
    ["İlkenin metindeki iki bilgiye dayandırılması", "Birleştirici öneriye ilişkin riskin belirlenmesi", "İlkenin uzlaşma kanıtı sayılmaması"]),
];

const extras1: Task[] = [
  // uB1
  reviewed("understand",
    "Çalışma kâğıdında Antik Yunan geleneğinin “doğa ve varlık” üzerine tartışmalar içerdiği yazılıdır. Bu iki konu alanının ortak niteliğini kendi cümlelerinizle açıklayınız.",
    "Doğa ve varlık, dünyada ne var olduğunu ve dünyanın kendisini konu alan sorulardır. Ortak nitelikleri, gözlemlenen olayların ötesinde varlığın kendisini ve yapısını sorgulamalarıdır. Bu yönüyle metindeki diğer iki geleneğin konu alanlarından ayrılırlar.",
    ["Doğa ve varlık sorularının içeriğinin açıklanması", "Ortak niteliğin olayların ötesini sorgulamak olduğunun belirtilmesi", "Diğer geleneklerle ayrımın gösterilmesi"]),
  // uB2
  reviewed("understand",
    "Çalışma kâğıdında Türk-İslam geleneğinde “akıl ve bilgi” üzerine tartışmalar bulunduğu yazılıdır. Bu iki başlığın birbirinden farklı sorulara işaret ettiğini açıklayınız.",
    "Akıl, düşünme ve akıl yürütme yeteneğiyle ilgili sorulara işaret eder; bilgi ise elde edilen ve doğrulanabilen bilgiye. Biri yetenek, öteki sonuç tarafını gösterir. Metin bu ayrımı ayrıntılandırmaz, yalnız geleneğin bu iki başlıkta çalıştığını belirtir.",
    ["Akıl ve bilgi başlıklarının ayrı sorulara işaret etmesi", "Yetenek ile sonuç ayrımının ortaya konması", "Metnin ayrıntı vermediğinin not edilmesi"]),
  // uB3
  reviewed("understand",
    "Çalışma kâğıdında, aynı şehirlerde bazı dönemlerde yeni bir düşünce üretilmediği “belirtilir”. Bu ifade kâğıdın hangi tür bir bilgi verdiğini açıklayınız.",
    "“Belirtilir” ifadesi, kâğıdın bu bilgiyi kendi veri toplama biçimiyle değil, bir kaynaktan aktardığını gösterir. Bunun kanıt gücü, aktarılan kaynağın niteliğine bağlıdır ve metinde ölçülmez. Yine de bilgi, kâğıdın içeriği olarak ortaya konmuştur.",
    ["Belirtilir ifadesinin aktarım anlamının açıklanması", "Kanıt gücünün kaynağın niteliğine bağlanması", "Bilginin yine de kâğıdın içeriği olduğunun gösterilmesi"]),
  // uB4
  reviewed("understand",
    "Çalışma kâğıdının üç ayrı gelenekten söz etmesi, metindeki hangi bilgiyle ilişkilidir? Açıklayınız.",
    "Kâğıdın üç geleneğe yer vermesi, farklı geleneklerin farklı soruları öne çıkardığı bilgisiyle ilişkilidir. Bu çeşitlilik, felsefenin tek bir kültüre indirgenememesiyle uyumludur. Yani kâğıttaki çeşitlilik, bir sonuç değil, o sonucu destekleyen bir gözlemdir.",
    ["Kâğıttaki çeşitliliğin soru çeşitliliği bilgisiyle eşleştirilmesi", "Tek kültüre indirgenememe bilgisiyle uyumun kurulması", "Gözlem ile sonuç arasındaki ilişkinin belirtilmesi"]),
  // uB5
  reviewed("understand",
    "Çalışma kâğıdı, tartışmaların belli ortamlarda “sürdüğü” bildirir. Bu ifade ile “bazı dönemlerde ise aynı şehirlerde yeni bir düşünce üretilmediği” bilgisi birlikte okunduğunda ne anlaşılır?",
    "Tartışmaların sürmesi, düşüncenin bir dönemde ortaya çıkıp bitmesi değil, belirli ortamlarda devam etmesi demektir. Dönemsel istisna ise bu sürmenin kesintisiz olmadığını gösterir. Birlikte okunduğunda, düşüncenin gelişimi zaman içinde düzensiz ve koşullara bağlı bir süreçtir.",
    ["Sürme ifadesinin devamlılık anlamının açıklanması", "Dönemsel istisnanın kesintili süreç anlamına bağlanması", "Gelişimin koşullara bağlılığının belirtilmesi"]),
  // uB6
  reviewed("understand",
    "Metinde aynı şehirlerin hem tartışmaların sürdüğü hem de yeni bir düşünce üretilmediği yerler olarak geçtiğini görüyorsunuz. Bu birlikteliği açıklayınız.",
    "Birliktelik, şehirlerin kendisinde değil zamanın farklı dönemlerinde yatar. Aynı şehir bir dönemde tartışma ortamı olabilmiş, başka bir dönemde olmamış olabilir. Bu ayrım, ortamın tek başına yeterli olmadığını gösterir; metin bu yönde kesin bir açıklama vermez.",
    ["Zaman farklılığının birlikteliğin nedeni olduğunun gösterilmesi", "Ortamın tek başına yeterli olmadığının anlaşılması", "Metnin açıklama konusundaki sınırının not edilmesi"]),
  // pB1
  reviewed("apply",
    "Metindeki bilgileri şu yeni duruma uygulayınız: Bir üniversite kentinde farklı disiplinlerden araştırmacılar düzenli olarak bir araya geliyor, ancak herkes yalnız kendi alanından söz açıyor. Bu ortamda felsefi düşüncenin gelişmesini bekleyip beklemediğinizi, metindeki hangi bilgilere dayandığınızı göstererek açıklayınız.",
    "Ortamda farklı görüşler bir arada dinlenmekte, ancak karşılıklı bir dinleme ve karşılaştırma gerçekleşmemektedir. Metindeki tartışma ortamı bilgisi, görüşlerin birlikte dinlenmesinin önemli olduğunu gösterir; dönemsel istisnalar da tek koşulun yeterli olmadığını gösterir. Gelişimin sınırlı kalması beklenebilir; kesin bir yargı verilemez.",
    ["Ortamdaki eksik koşulun metinle eşleştirilmesi", "Gelişim beklentisinin gerekçeye bağlanması", "Kesin yargıdan kaçınılması"]),
  // pB2
  reviewed("apply",
    "Metindeki bilgileri şu duruma uygulayınız: Bir liman şehrinde yüzyıllardır ticaret yapılıyor ve yabancı tüccarlar geliyor, ancak şehirde farklı görüşlerin konuşulduğu bir toplantı ortamı oluşmamış. Bu şehirde felsefi düşüncenin gelişeceğini bekleyip beklemediğinizi gerekçelendiriniz.",
    "Şehirde metindeki iki koşuldan yalnız biri (ticaret yolu üzerindeki şehir) vardır; farklı görüşlerin bir arada dinlendiği ortam yoktur. Metin, bu ortamın düşüncenin gelişimini kolaylaştırmış olabileceğini ve tek başına yeterli olmadığını birlikte söyler. Gelişim beklenmez; ancak metin kesin bir sonuç da koymaz.",
    ["Var olan ve bulunmayan koşulların ayrılması", "Tek koşulun yeterliliğinin metinle gösterilmesi", "Beklentinin kesinlik sınırıyla birlikte verilmesi"]),
  // pB3
  reviewed("apply",
    "Metindeki bilgileri şu duruma uygulayınız: Yalnız bir kişinin, kimseyle tartışmadan yazılar yazdığı bir sürgün dönemi anlatılıyor. Bu durum, metindeki “farklı görüşlerin bir arada dinlendiği ortamlar” bilgisiyle nasıl ilişkilendirilir?",
    "Sürgündeki tek kişinin yazıları, metindeki tartışma ortamı koşulunun gerçekleşmediği bir durumdur. Metin, böyle ortamlarda gelişimin kolaylaştırılmış olabileceğini söyler; tek başına üretilen düşüncenin var olmadığını söylemez. İlişki, ortam koşulunun gerekli olup olmadığı sorusuna götürür.",
    ["Tek kişilik durumunun ortam koşuluna göre konumlandırılması", "Metnin tek başına üretim yargısını içermediğinin gösterilmesi", "Gerekli koşul sorusuna yönlendiren ilişkinin kurulması"]),
  // pB4
  reviewed("apply",
    "Metindeki bilgileri şu duruma uygulayınız: Bir şehirde yaşayan bir düşünürün farklı ülkelerden gelen düşünürlerle yaptığı tartışmalar yalnız kitaplarda anlatılıyor, hiçbiri o şehri ziyaret etmiyor. Bu durum metindeki hangi bilgiyle ilişkilidir?",
    "Tartışmaların kitap aracılığıyla aktarılması, düşüncenin o şehirde yeni bir biçimde üretilmiş olabileceğini gösterir. Metin, tartışmaların birlikte dinlendiği ortamlarda sürdüğünü ama aynı şehirlerde üretilmediği dönemler de olduğunu söyler. Bu yüzden aktarım ile üretim aynı şey değildir.",
    ["Aktarılan tartışma ile üretilen düşüncenin ayrılması", "Dönemsel istisna bilgisiyle ilişkinin kurulması", "Ortam bilgisinin metinde nasıl geçtiğinin gösterilmesi"]),
  // pB5
  reviewed("apply",
    "Metindeki bilgileri şu duruma uygulayınız: Bir kasabada haftalık panoda herkes görüşünü asıyor, görüşler bir arada okunuyor ancak kimse başkasının gerekçesini savunmuyor. Bu kasabada felsefi düşüncenin gelişmesini bekleyip beklemediğinizi açıklayınız.",
    "Kasabada görüşler birlikte görülmekte, fakat metindeki tartışma ortamının canlı karşılığı yoktur; görüşler birbirine cevap vermemektedir. Metin, düşüncenin gelişimini kolaylaştıran etkenlerden söz eder ve aynı şehirlerde üretim olmadığı dönemleri de gösterir. Gelişim beklenmez; bu yargı metinde kesinleşmez.",
    ["Görülme ile tartışmanın farkının belirlenmesi", "Metindeki koşul bilgisine göre beklentinin gerekçelenmesi", "Beklentinin kesin olmayışının korunması"]),
  // pB6
  reviewed("apply",
    "Metindeki bilgileri şu duruma uygulayınız: Bir üniversite kütüphanesinde farklı düşünürlerin yüzlerce kitabı vardır ama şehirde düşüncelerini karşılıklı tartışan bir ortam oluşmamıştır. Bu kütüphanenin varlığı, metindeki hangi bilgiyle ilişkilendirilir?",
    "Kütüphane, farklı geleneklerde farklı soruların ele alındığı birikimi temsil eder; metindeki çeşitlilik bilgisiyle ilişkilendirilir. Ancak metinde gelişimi kolaylaştıran etkenler arasında tartışma ortamı sayılır; kitapların varlığı tek başına bu ortamın yerini tutmaz. Kütüphane, gelişim için zorunlu bir koşul olarak metinde gösterilmez.",
    ["Kitapların çeşitlilik bilgisiyle ilişkilendirilmesi", "Kütüphanenin ortam koşulunun yerini tutmadığının gösterilmesi", "Zorunlu koşul iddiasının metinde bulunmadığının belirtilmesi"]),
  // nB1
  reviewed("analyze",
    "Metinde gelişimi kolaylaştıran iki etken sayılıyor: ticaret yolları üzerindeki şehirler ve farklı görüşlerin bir arada dinlendiği ortamlar. Bu ikisinin aynı şey olup olmadığını çözümleyiniz.",
    "İkisi aynı şey değildir; biri yerleşim ve ulaşım, öteki etkileşim biçimidir. Metin ikisini birlikte anar ve gelişimin birden çok koşulun birlikte etkisiyle ele alınması gerektiğini söyler. Aynı şehirlerde üretim olmadığı dönemler, bu iki etkenin tek başına yeterli olmadığını gösterir.",
    ["Yerleşim ile etkileşimin farkının ortaya konması", "İki etkenin birlikte anıldığı bilgisinin kullanılması", "Dönemsel istisnanın yeterlilik sınırına bağlanması"]),
  // nB2
  reviewed("analyze",
    "Aynı şehirlerde yeni bir düşünce üretilmediği dönemler, metindeki hangi iki koşulun tek başına yeterli olmadığını gösterir? Çözümleyiniz.",
    "Bu dönemler, ticaret yolları üzerindeki şehirde bulunmanın tek başına ve görüşlerin bir arada dinlendiği ortamda bulunmanın tek başına yeterli olmadığını gösterir. Yani her iki koşul da zaman zaman gerçekleşmiş olsa bile gelişim olmamıştır. Bu, başka etkenlerin varlığına işaret eder; metin bu etkenleri saymaz.",
    ["İki koşulun tek başına yetersizliğinin gösterilmesi", "Dönemsel istisnanın zamansal bağlamla ilişkilendirilmesi", "Metnin saymadığı etkenlere dikkat çekilmesi"]),
  // nB3
  reviewed("analyze",
    "Metinde “bazı dönemlerde ise aynı şehirlerde yeni bir düşünce üretilmediği” denir. Bu “bazı” ifadesinin, metindeki genelleme yapılırken neden önemli olduğunu çözümleyiniz.",
    "“Bazı” ifadesi istisnanın sınırlı kaldığını bildirir; her dönemde böyle olmadığını gösterir. Bu yüzden metindeki kolaylaştırıcı etkenler mutlak bir kural değil, genel bir eğilim olarak okunmalıdır. Genel kurala dönüştürülen yargı, metnin istisna bilgisini görmezden gelir.",
    ["Bazı ifadesinin sınırlı istisna anlamının açıklanması", "Genel eğilim ile mutlak kural arasındaki farkın gösterilmesi", "Genelleme yaparken istismanın gözetilmesi"]),
  // nB4
  reviewed("analyze",
    "Çalışma kâğıdında Hint ve Çin geleneklerinin aynı alanda (yaşam ve düzen) tartıştığı yazılıdır. Bu durum metindeki hangi bilgiyle ilişkilidir ve neden beklenmedik bir bilgi sayılabilir?",
    "Aynı alanda çalışan iki gelenek, metindeki farklı gelenekler farklı soruları öne çıkarır bilgisini doğrulayan bir gözlemdir. Beklenmedik sayılabilir çünkü farklı kültürlerin tamamen ayrı sorularla uğraştığı düşünülebilir. Bu gözlem, felsefenin tek bir kültüre indirgenememesiyle de uyumludur.",
    ["Aynı alanda çalışmanın soru çeşitliliği bilgisiyle ilişkilendirilmesi", "Beklenmediklik gerekçesinin açıklanması", "Tek kültüre indirgenememe ile uyumun gösterilmesi"]),
  // nB5
  reviewed("analyze",
    "Metindeki bilgilere göre tarihsel gelişimi açıklamak için neden tek bir koşul yeterli değildir? Bu çerçeveyi metindeki bilgilerle çözümleyiniz.",
    "Tek koşul yeterli değildir; çünkü üç bilgi birlikte çok koşullu bir tablo çizer. Gelenekler farklı sorular öne çıkarır; şehirler ve tartışma ortamları gelişimi kolaylaştırmış olabilir; aynı şehirlerde üretim olmadığı dönemler vardır. Bu üçü birlikte, tarihsel gelişimi birden çok koşulun birlikte etkisiyle ele almayı gerektirir.",
    ["Üç metin bilgisinin birlikte anılması", "Tek koşulun yetersizliğinin sonuçlardan gösterilmesi", "Çok koşullu çerçevenin sonuç olarak kurulması"]),
  // nB6
  reviewed("analyze",
    "Bir öğrenci, çalışma kâğıdındaki “Türk-İslam geleneğinde akıl ve bilgi üzerine tartışmalar bulunduğu” bilgisini, felsefenin tek bir kültüre indirgenememesi felsefenin tek bir kültüre indirgenememesi yargısına kanıt olarak kullanıyor. Bu kullanımı metne göre çözümleyiniz.",
    "Öğrencinin kullandığı bilgi, gerçekten metinde vardır ve felsefenin tek bir kültüre indirgenemediğini gösteren gözlemlerden biridir. Ancak tek bir geleneğin varlığı, yargının bütününü tek başına kanıtlamaz; metin aynı zamanda başka gelenekleri de sayar. Kanıt gücü, öğrencinin bu bilgiyi tek başına taşımasıyla sınırlıdır.",
    ["Öğrencinin kullandığı bilginin metinde bulunduğunun gösterilmesi", "Tek geleneğin bütün yargıyı kanıtlamadığının belirtilmesi", "Kanıt gücünün sınırının açıkça yazılması"]),
  // eB1
  reviewed("evaluate",
    "Bir öğrenci, Antik Yunan geleneğinde doğa ve varlık üzerine düşünüldüğü için felsefenin orada daha çok geliştiğini söylüyor. Bu yargıyı metindeki bilgilere dayanarak değerlendiriniz.",
    "Yargının dayandığı gözlem metinde vardır: Antik Yunan geleneğinde doğa ve varlık üzerine tartışmalar bulunmaktadır. Ancak metin, konu alanı ile gelişim miktarı arasında bir ilişki kurmaz. Gelişimi açıklayan etkenler olarak şehirler ve tartışma ortamları sayılır; konu alanının seçimi tek başına açıklayıcı değildir.",
    ["Yargının dayandığı gözlemin metinde bulunduğunun gösterilmesi", "Konu alanı ile gelişim arasında ilişki kurulmadığının anlaşılması", "Metindeki açıklayıcı etkenlere yönlendirme yapılması"]),
  // eB2
  reviewed("evaluate",
    "Bir yazar, felsefenin tek bir kültüre indirgenememesinin hiçbir kültürde felsefe gelişmediği anlamına geldiğini söylüyor. Bu çıkarımı metindeki bilgilere dayanarak değerlendiriniz.",
    "Çıkarım, indirgenemez ile gelişmemiş kavramlarını birbirine karıştırır. Metin, felsefenin tek bir kültürle sınırlı olmadığını ve farklı geleneklerde farklı sorularla uğraşıldığını gösterir; bu, gelişim olmadığı anlamına gelmez. Metin ayrıca belirli şehir ve ortamlarda gelişimden söz eder.",
    ["Kavram karıştırmasının gösterilmesi", "Metindeki gelişim bilgisinin karşıda konması", "Çıkarımın daraltılmış hâlinin yazılması"]),
  // eB3
  reviewed("evaluate",
    "Bir öğrenci, ticaret yolları üzerindeki şehirlerin felsefenin gelişimi için yeterli olduğunu söylüyor. Bu yargıyı metindeki hangi bilgiye dayanarak değerlendirirsiniz?",
    "Metin, ticaret yolları üzerindeki şehirlerin ve tartışma ortamlarının gelişimi kolaylaştırmış olabileceğini söyler; ancak aynı şehirlerde yeni bir düşünce üretilmediği dönemleri de bildirir. Bu dönemsel istisna, tek başına ticaret yolunun yeterli olmadığını gösterir. Yeterli koşul iddiası metinle desteklenmez.",
    ["Kolaylaştırıcı etkenin metinden aktarılması", "Dönemsel istisnanın yeterlilik karşısında kullanılması", "Yeterli koşul iddiasının desteklenmediğinin bildirilmesi"]),
  // eB4
  reviewed("evaluate",
    "Bir kişi, o şehirde felsefe hiç üretilmemişse orada hiçbir zaman felsefe olmayacağını söylüyor. Bu yargıyı metindeki bilgilere dayanarak değerlendiriniz.",
    "Metin, aynı şehirlerin bazı dönemlerde düşünce üretmediğini söyler; bu, o dönemle sınırlı bir bilgidir. Yargı, dönemsel bir bilgiyi şehrin bütün tarihine yaymaktır. Metindeki bilgiler, şehirlerin başka dönemlerde düşünce üretmiş olabileceğini ima eder; bu yüzden yargı desteklenmez.",
    ["Dönemsel bilginin tarihsel genellemeye dönüştürülmesinin gösterilmesi", "Metnin ima ettiği diğer dönemlerin hatırlatılması", "Yargının desteklenmediğinin gerekçeli biçimde bildirilmesi"]),
  // eB5
  reviewed("evaluate",
    "Çalışma kâğıdının kesinlikten uzak ifadelerle verdiği bilgiyi, bir tarihsel iddianın kanıt gücü açısından değerlendiriniz.",
    "Kâğıdın belirtilir ve sürdüğü gibi ifadelerle verdiği bilgi, iddialarını kesinlikten uzak tutar; okur, bunların aktarılmış bilgi olduğunu görür. Bu da metinde bir belirsizliktir, bir tutarsızlık değil. Ancak bu yumuşaklık, kâğıttaki bilgilerin sorulmaya değer olmasını ortadan kaldırmaz; onlar soru ve çerçeve sağlar.",
    ["Yumuşak ifadelerin kesinlikten uzak tuttuğunun gösterilmesi", "Belirsizliğin tutarsızlık sayılmadığının belirtilmesi", "Bilgilerin soru değerinin korunması"]),
  // eB6
  reviewed("evaluate",
    "Bir öğrenci, felsefenin gelecekte de bugünkü gibi ticaret yolları üzerindeki şehirlerde doğacağını söylüyor. Bu çıkarımı metindeki bilgilerin ışığında değerlendiriniz.",
    "Metin geçmişte sürdürülen tartışmalardan ve gelişimi kolaylaştıran etkenlerden söz eder; gelecek hakkında bir bilgi vermez. Bu yüzden çıkarım, metindeki düzenlilikten gelen bir genişletmedir ve metinle doğrulanamaz. Genişletilmiş hâli, ticaret yolları ve tartışma ortamları gelişimi kolaylaştırabilir biçiminde yazılabilir.",
    ["Geçmiş bilgiden gelecek iddiasına geçişin gösterilmesi", "Genişletmenin doğrulanamayacağının belirtilmesi", "Daraltılmış yargının yazılması"]),
  // cB1
  reviewed("create",
    "Çalışma kâğıdındaki üç geleneğin soru alanlarını gösteren bir pano metni yazınız; metinde her geleneğin tek bir cümleyle tanımlanan soru alanı yer alsın.",
    "Örnek metin: Hint ve Çin geleneklerinde yaşam ve düzen, Antik Yunan geleneğinde doğa ve varlık, Türk-İslam geleneğinde akıl ve bilgi üzerinde tartışmalar yürütülmüştür. Metin, farklı geleneklerin farklı soruları öne çıkardığını göstermelidir. Metinde tek bir kültüre indirgenememe bilgisi görünür olmalıdır.",
    ["Üç geleneğin soru alanlarını içeren bir pano metni yazılması", "Her geleneğin tek cümleyle tanımlanması", "Metnin çeşitlilik bilgisini görünür kılması"]),
  // cB2
  reviewed("create",
    "Metindeki “Felsefe ticaret yapılan yerlerde doğar” yargısını sınamak isteyen bir öğrenci için kısa bir gözlem planı yazınız; hangi karşılaştırmayı yapacağını ve sonucu nasıl yorumlayacağını belirtiniz.",
    "Örnek plan: Aynı dönemde bir ticaret yolu üzerindeki şehirle, ticaret yolu dışındaki ama aynı ölçekte bir şehir karşılaştırılır; her ikisinde de tartışma ortamı bulunup bulunmadığı not edilir. Yalnız ticaretin olduğu yerde düşünce üretilmemişse, ticaret tek başına yeterli değildir. Sonuç kesin bir yasa çıkarılamaz; tek gözlem genel yargıyı doğrulamaz.",
    ["Karşılaştırılacak iki ölçütün belirlenmesi", "Gözlemin neye bakacağının belirtilmesi", "Sonucun kesin yasa olarak yorumlanmaması"]),
  // cB3
  reviewed("create",
    "Bir sunumda, felsefenin gelişimini tek bir nedenle açıklamanın neden yetersiz olduğu sorusunu ve metne dayanan bir yanıtı yazınız.",
    "Örnek yanıt: Çalışma kâğıdının iki bilgisi birlikte çok koşullu bir tablo çizer: farklı gelenekler farklı sorular öne çıkarır; ticaret yolları üzerindeki şehirler ve tartışma ortamları gelişimi kolaylaştırmış olabilir; ama aynı şehirlerde üretim olmadığı dönemler de vardır. Bu yüzden tarihsel gelişimi tek koşulla değil, birden çok koşulun birlikte etkisiyle ele almak gerekir.",
    ["Tek nedenle açıklamanın yetersizliğinin gerekçelenmesi", "Yanıtta metindeki en az iki bilginin kullanılması", "Yanıtın çok koşullu çerçeve olarak kurulması"]),
  // cB4
  reviewed("create",
    "Çalışma kâğıdını öğretmeniniz genişletmek istiyor. Kâğıda eklenmesi gereken, ancak metinde olmayan bilgi türlerinden üçünü yazınız.",
    "Örnek yanıt: Kâğıtta olmayanlar arasında tartışmaların tam olarak nerede ve hangi yıllarda yürütüldüğü, kimin katıldığı, o dönemde hangi kavramların tartışıldığı ve üretim ile tartışmanın nasıl ayırt edileceği sayılabilir. Eklenen bilgiler, metindeki çerçeveyi değiştirmemeli; onu doğrulamalı ya da sınırlamalıdır.",
    ["Metinde olmayan üç bilgi türünün sayılması", "Eksik bilgilerin somutlaştırılması", "Eklenen bilginin mevcut çerçeveyi bozmaması gerektiğinin belirtilmesi"]),
  // cB5
  reviewed("create",
    "Aynı şehirde iki farklı dönemi karşılaştıran kısa bir anlatı yazınız: bir dönemde tartışmalar sürerken, diğer dönemde aynı şehirde yeni bir düşünce üretilmediğini gösteriniz.",
    "Örnek anlat: Birinci dönemde liman kenti, farklı ülkelerden tüccarların ve düşünürlerin buluştuğu bir ortam olarak canlı bir tartışma merkezidir. İkinci dönemde aynı liman canlıdur, tüccarlar gelir, ancak görüşler bir arada dinlenmez, tartışma kurulmaz. Anlat, ortamın tek başına yeterli olmadığını göstermelidir.",
    ["Aynı şehirde iki farklı dönemin karşılaştırılması", "Bir dönemde tartışmanın sürdüğünün gösterilmesi", "Diğer dönemde üretim olmadığının nedenlerinin açıklanması"]),
  // cB6
  reviewed("create",
    "Felsefe kulübünün “Felsefe nerede doğar?” başlıklı tartışması için bir soru ve bu soruya metne dayanan kısa bir yanıt yazınız.",
    "Örnek soru: Felsefenin gelişimi için şehirler yeterli midir, yoksa ortam mı belirleyicidir? Yanıt: Çalışma kâğıdı, şehirleri ve tartışma ortamlarını birlikte anar ve aynı şehirlerde üretim olmadığı dönemleri bildirir; bu nedenle tek bir koşul yeterli değildir. Yanıtta ortamın kolaylaştırıcı, tek başına belirleyici olmayan bir rolü bulunmalıdır.",
    ["Kulüp tartışmasına uygun bir soru yazılması", "Yanıtın metindeki koşul bilgisine dayandırılması", "Kolaylaştırıcı rol ile belirleyici rolün ayrılması"]),
];

const extras2: Task[] = [
  // uC1
  reviewed("understand",
    "Metindeki “Bilgi sahibi olmak insanı bilge yapar mı?” sorusu hangi iki kavramı sorgulamaktadır? Açıklayınız.",
    "Soru, bilgi ile bilgelik kavramlarını sorgular ve aralarındaki ilişkiyi sorar. Bilgi sahibi olmak ifadesi bir edinme durumunu, bilge yapmak ise bir nitelik değişimini anlatır. Bu yüzden soru, iki kavramın ilişkisini kayıtlarla değil kavramsal bir tartışmayla ele alır.",
    ["Bilgi ve bilgelik kavramlarının soruda belirlenmesi", "Edinme ile nitelik değişimi ayrımının açıklanması", "Sorunun kavramsal niteliğinin gösterilmesi"]),
  // uC2
  reviewed("understand",
    "Kütüphaneci, üçüncü sorunun “ödünç kayıtlarına bakılarak cevaplanabileceğini” belirtir. Bu yanıtın dayanağı nedir?",
    "Dayanak, ödünç kayıtlarının ilgili sorunun cevabını içermesidir. Kütüphaneci, cevabın nerede bulunacağını göstererek üçüncü soruyu olgusal bir soru sayar. Yanıt cevabın kolay olduğunu değil, kayda bağlı olduğunu belirtir.",
    ["Ödünç kayıtlarının cevabı içermesinin dayanak sayılması", "Kütüphanecinin yanıtının olgusal niteliğinin açıklanması", "Kolaylık ile kayda bağlılığın ayrılması"]),
  // uC3
  reviewed("understand",
    "Öğrenci üçüncü soruyu cevabının zorluğu nedeniyle felsefi sayarken kütüphaneci onu ödünç kayıtlarıyla cevaplanabilir buluyor. İki kişinin kullandığı ölçütleri karşılaştırınız.",
    "Öğrencinin ölçütü cevabın güçlüğüdür; kütüphanecinin ölçütü cevabın nerede ve nasıl bulunacağıdır. Metinde belirleyici olan ikincisidir: felsefi sorular olgusal kayıtla değil, temel kavram ve kabullerin sorgulanmasıyla cevaplanır. Güçlüğü ölçüt saymak, metindeki ölçütün yerine geçmez.",
    ["Güçlük ölçütü ile kayda bağlılık ölçütünün ayrılması", "Metindeki belirleyici ölçütün gösterilmesi", "Öğrencinin ölçütünün reddedildiğinin gerekçelendirilmesi"]),
  // uC4
  reviewed("understand",
    "Metinde felsefi sorular temel kavram ve kabullerin sorgulanmasıyla ilişkilendirilir. Bu bağı kendi cümlelerinizle açıklayınız.",
    "Kavramsal sorgulama, bir terimin ya da kabullenmen ne anlama geldiğini ve birbiriyle nasıl ilişkili olduğunu sorgular. Felsefi soru, cevabını bir kayıttan okuyamaz; çünkü cevabı, kavramların neye göre anlaşıldığını tartışmaktadır. Bu yüzden ölçüt, sorunun zorluğu değil, cevaplanma biçimidir.",
    ["Kavramsal sorgulamanın içeriğinin açıklanması", "Felsefi sorunun kayıttan okunamadığının gerekçelendirilmesi", "Ölçütün cevaplanma biçimi olduğunun belirtilmesi"]),
  // uC5
  reviewed("understand",
    "Metinde öğrencinin üçüncü sorunun felsefi olduğunu söylediği yazılıdır. Bu sözün bir tespit mi yoksa bir yargı mı olduğunu açıklayınız.",
    "Söz bir yargıdır; öğrenci üçüncü soruya bir nitelik atfetmektedir. Tespit ise sorunun kayıtlarla cevaplanabilir olduğu yönündedir. Metin, öğrencinin yargısını kabul etmez; kütüphanecinin yanıtıyla sınırlar. Aradaki fark, yargının kanıtsız olduğunda aranmalıdır.",
    ["Sözün yargı niteliğinin belirlenmesi", "Kütüphanecinin tespitiyle karşılaştırılması", "Metnin yargıyı sınırladığının gösterilmesi"]),
  // uC6
  reviewed("understand",
    "Bir sorunun felsefi olup olmadığını anlamak için “nasıl cevaplanır?” sorusunun neden belirleyici olduğunu metindeki üç sorunun birbirine göre durumu üzerinden açıklayınız.",
    "Metindeki üç sorunun farkı, cevaplanma biçimindedir: kapanış saati ve ödünç sayısı kayıtlarla, bilgi-bilgelik ilişkisi ise kavramların anlamını sorgulayarak ele alınır. “Nasıl cevaplanır?” sorusu bu ayrımı görünür kılar. Zorluğa ilişkin bir izlenim ise cevaplanma biçimini göstermez.",
    ["Cevaplanma biçiminin belirleyici olduğunun gösterilmesi", "Metindeki üç sorunun ayrımına dayanılması", "Zorluk izleniminin ölçüt olmadığının belirtilmesi"]),
  // pC1
  reviewed("apply",
    "Metindeki ölçütü şu iki soruya uygulayınız: ayın en çok satılan kitabımız hangisi sorusuna ve bir kitabı başarılı saymak ne demektir sorusuna. Hangisinin felsefi olduğunu gerekçelendirerek belirtiniz.",
    "İlk soru satış kayıtlarıyla cevaplanır, olgusal bir bilgidir. İkinci soru başarılı kavramının anlamını ve hangi ölçütlere dayandığını sorguladığı için felsefidir. Ölçüt, cevabın nerede bulunduğudur; cevabın zor olup olmaması değil.",
    ["İki sorunun cevaplanma biçiminin ayrılarak belirlenmesi", "Kavramsal sorgulayan sorunun felsefi sayıldığının gerekçelendirilmesi", "Zorluk ölçütünün devre dışı bırakılması"]),
  // pC2
  reviewed("apply",
    "Bir öğrenci, bu iddianın en az iki kişi tarafından doğru bulunduğunu gördüğünü ve bunun iddiayı doğru kıldığını söylüyor. Bu sözü metindeki ölçütle ilişkilendirerek değerlendiriniz.",
    "Söz, bir iddianın doğruluğunu onay sayısına bağlar; metindeki ölçüt ise sorunun kavramsal mı olgusal mı olduğudur. İddianın çok kişi tarafından doğru bulunması onu olgusal bir kayda dönüştürmez. Söz, bir doğruluk ölçütü değil, bir kanıt ölçütü olarak okunduğunda ele alınabilir.",
    ["Onay sayısının doğruluk ölçütü sayılmasının eleştirilmesi", "Metindeki ölçütün ne olduğunun belirtilmesi", "Sözün okuma biçiminin koşullu değerlendirilmesi"]),
  // pC3
  reviewed("apply",
    "Bir öğretmen, öğrencilerden “Bu hafta en çok ödünç alınan kitap hangisi?” sorusunu felsefi bir soruya dönüştürmelerini istiyor. Metindeki ölçüte göre öğrencilerin nasıl bir soru yazması gerektiğini açıklayınız.",
    "Dönüştürülmüş soru, bir kitap yerine bir kavramın anlamını ya da ilişkisini sorgulamalıdır. Örnek: “Bir kitabı okumak, onu anlamış olmak mıdır?” Metindeki ölçüt, sorunun kayıtlarla cevaplanamaması ve kavramları sorgulamasıdır. Yalnız konuyu değiştirip cevabı zorlaştırmak yeterli değildir.",
    ["Dönüştürülmüş sorunun kavram sorgulaması içermesinin sağlanması", "Ölçütün kayıtla cevaplanamama olarak uygulanması", "Yalnız zorlaştırmanın yetersizliğinin belirtilmesi"]),
  // pC4
  reviewed("apply",
    "Metindeki ölçütü şu duruma uygulayınız: Bir kütüphaneye yeni bir sistem kurulur; artık hangi kitapların ödünç alındığı kayıtlardan görülebilir. Bu durumda felsefi olmayan bir sorunun da cevaplanabilir olması, metindeki ölçütü çürütür mü?",
    "Çürütmez. Ölçüt, cevabın kayıtla bulunabilmesi değil, sorunun kavram ve kabullerin sorgulanmasıyla cevaplanmasıdır. Kayıtlarla cevaplanabilen soru olgusal kalır; kayıt sistemi değişse de bu değişmez. Metin, felsefi soruların kayıtlarla cevaplanamamasını temel alır.",
    ["Kayıt sistemi değişiminin ölçütü değiştirmediğinin gösterilmesi", "Olgusal sorunun olgusal kaldığının belirtilmesi", "Ölçütün cevaplanma biçimi olarak korunması"]),
  // pC5
  reviewed("apply",
    "Bir öğrenci, felsefi sorunun cevabı bulunmayan soru olduğu yönünde bir kural ortaya atmak istiyor. Metindeki ölçütü kullanarak bu kuralı nasıl düzeltmeniz gerektiğini açıklayınız.",
    "Kural, “cevabı olmayan soru” yerine “kavram ve kabullerin sorgulanmasıyla cevaplanan soru” biçiminde düzeltilmelidir. Metinde bilgi-bilgelik sorusu felsefi sayılırken cevabının bulunmadığı söylenmez; yalnız kayıtlarla cevaplanmadığı belirtilir. Düzeltilmiş kural, metindeki ölçütle birebir örtüşür.",
    ["Eski kuralın hatalı ölçütünün gösterilmesi", "Düzeltilmiş kuralın metindeki ölçütle örtüştürülmesi", "Cevabın bulunmaması ile cevaplanamamasının ayrılması"]),
  // pC6
  reviewed("apply",
    "Metindeki ölçütü şu iki soruya uygulayınız: ayın en çok kullanılan kelimesi hangisi sorusuna ve okuma bir kişiyi nasıl değiştirir sorusuna. Hangi sorunun felsefi olduğunu gerekçelendirerek belirtiniz.",
    "İlk soru kullanım kayıtlarıyla cevaplanır, olgusal bir bilgidir. İkinci soru okumanın anlamını ve kişide neyi değiştirdiğini sorguladığı için felsefidir. Metindeki ölçüt, sorunun kavramsal sorgulama içermesidir; cevabın zorluğu değil.",
    ["İlk sorunun kayıtlarla cevaplanan türde olduğunun gösterilmesi", "İkinci sorunun kavram sorguladığının belirtilmesi", "Kararın cevaplanma biçimine dayandırılması"]),
  // nC1
  reviewed("analyze",
    "Metindeki öğrenci ile kütüphaneci aynı soru üzerinde anlaşamıyor. İki konuşmacının kullandığı ölçütleri ayırıp bu anlaşmazlığın kaynağını çözümleyiniz.",
    "Öğrenci cevabın zorluğunu, kütüphaneci ise cevabın kayda bağlı olmasını ölçüt alır. Anlaşmazlığın kaynağı, iki ölçütün farklı sorulara bakmasıdır: biri cevabın zorluğunu, öteki cevabın yerini ve yolunu. Metin, ikinci bakışı esas alır; felsefi olan üçüncü soru değil, kavramsal sorgulayan sorudur.",
    ["İki konuşmacının ölçütlerinin ayrılarak belirlenmesi", "Anlaşmazlığın kaynağının iki bakış farkı olarak açıklanması", "Metnin esas aldığı ölçütün gösterilmesi"]),
  // nC2
  reviewed("analyze",
    "Metindeki kayıtla cevaplanan sorular ile kavramsal sorgulama gerektiren soru arasındaki bağıntıyı çözümleyiniz; bu bağıntı tek yönlü midir?",
    "Metin, kayıtlarla cevaplanan soruların olgusal, kavramsal sorgulama gerektirenlerin felsefi olduğunu gösterir. Bu bağıntı tek yönlüdür: kayıtlarla cevaplanabilmek bir soruyu felsefi yapmaz. Metin, felsefi soruların kayıtlarla cevaplanamamasını vurgular; tersi yönde bir genelleme yapılmaz.",
    ["İki tür sorunun metindeki karşılıklarının gösterilmesi", "Bağıntının tek yönlü olduğunun ortaya konması", "Ters yönde genelleme yapılmadığının belirtilmesi"]),
  // nC3
  reviewed("analyze",
    "Metinde öğrencinin cevabın zor bulunmasını felsefilik gerekçesi olarak kullandığını çözümleyiniz: bu gerekçe metindeki hangi ölçütün yerine geçiyor?",
    "Öğrencinin gerekçesi cevabın erişilebilirliğine, metindeki ölçüt ise sorunun cevaplanma biçimine dayanır. Yerine geçen ölçüt, “cevap kayıtlarda var mıdır?” sorusudur. Kütüphanecinin yanıtı bu ölçütü doğru bulur; metin onaylar.",
    ["Gerekçedeki ölçütün açıkça belirlenmesi", "Metindeki ölçütün karşılaştırılması", "Ölçütün metinle uyumunun gösterilmesi"]),
  // nC4
  reviewed("analyze",
    "Metindeki örnekte felsefi sorunun hangi ölçütle belirlendiğini çözümleyiniz; ölçütü tek cümleyle ifade ediniz.",
    "Ölçüt, sorunun olgusal kayıtla mı yoksa temel kavram ve kabullerin sorgulanmasıyla mı cevaplanacağıdır. Kütüphane kaçta kapanıyor sorusu ve en çok ödünç alınan kitap sorusu kayıtlarla; bilgi-bilgelik sorusu ise kavramsal sorgulamayla ele alınır. Cevabın zorluğu ölçüte girmez.",
    ["Ölçütün cevaplanma biçimine göre belirlenmesi", "Üç sorunun ölçüte göre yerleştirilmesi", "Ölçütün tek cümleyle ifade edilmesi"]),
  // nC5
  reviewed("analyze",
    "Metindeki ölçütü kullanarak bir soruyu felsefi olmayan bir sorudan ayırmanın nasıl mümkün olduğunu çözümleyiniz; bu ayrımda hangi iki soru sorulmalıdır?",
    "İlk soru, sorunun cevabının bir kayıtta bulunup bulunmadığıdır. İkinci soru, sorunun bir kavramın ya da kabulün anlamını sorgulayıp sorgulamadığıdır. Metinde felsefi olan üçüncü soru ikinci soruya evet der. Güçlüğe ilişkin izlenim bu iki sorunun yerini tutmaz.",
    ["Kayıtta bulunma sorusunun belirlenmesi", "Kavram sorgulama sorusunun belirlenmesi", "İki sorunun birlikte ölçüt oluşturduğunun gösterilmesi"]),
  // nC6
  reviewed("analyze",
    "Metinde kütüphanecinin üçüncü sorunun cevaplanabileceğini söylemesi, metindeki ölçütün sınırları hakkında ne söyler? Çözümleyiniz.",
    "Kütüphanecinin yanıtı, ölçütün bir soruyu felsefi olmaktan çıkarmadığını, yalnız onun türünü belirlediğini gösterir. Üçüncü soru felsefi olmak zorunda değildir; ölçüt onu olgusal sayar. Metin, felsefi olmayan soruların var olduğunu kabul ettiği için ölçüt seçici bir ölçüttür.",
    ["Kütüphanecinin yanıtının ölçütün sınırını göstermesi", "Felsefi olmayan soruların varlığının kabul edilmesi", "Ölçütün seçici işlevinin belirlenmesi"]),
  // eC1
  reviewed("evaluate",
    "Bir öğrenci, bir kurumda kayıt sistemi yoksa orada felsefenin de yoktur olduğunu söylüyor. Bu yargıyı metindeki bilgilere dayanarak değerlendiriniz.",
    "Yargı, kayıtlarla cevaplanabilmeyi felsefilik ölçütü sanma hatasını yapar. Metinde kayıtlarla cevaplanan sorular olgusal, kavramsal sorgulama gerektiren sorular felsefidir; iki tür arasındaki fark kaydın varlığında değil sorunun cevaplanma biçimindedir. Bu yüzden yargı metinle uyumsuzdur.",
    ["Kayıt varlığının felsefilik ölçütü sayılmasının eleştirilmesi", "Metindeki ölçütün doğru biçimde konması", "Uyumsuzluğun gerekçeli biçimde gösterilmesi"]),
  // eC2
  reviewed("evaluate",
    "Bir öğrenci, felsefi bir sorunun kavramsal sorgulama gerektirdiği için kesin bir cevabı olmadığını söylüyor. Bu yargıyı metindeki bilgilere dayanarak değerlendiriniz.",
    "Metin, felsefi soruların kayıtlarla cevaplanamamasını söyler; kesin bir cevabın bulunamayacağını söylemez. Kavramsal sorgulama, birçok savunulabilir yanıta yer açan bir tartışmadır. Bu yüzden yargı, metinde bulunmayan bir sonuç ekler; daraltılırsa metinle uyumludur.",
    ["Cevaplanamama ile kesin cevap bulunamamasının ayrılması", "Metinde bulunmayan sonucun gösterilmesi", "Yargının daraltılmış hâlinin belirtilmesi"]),
  // eC3
  reviewed("evaluate",
    "“Bilgi sahibi olmak insanı bilge yapar mı?” sorusunun felsefi olması, bilgi ile bilgelik arasında kesin bir fark bulunduğunu gösterir mi? Değerlendiriniz.",
    "Sorunun felsefi olması, iki kavramın anlamının ve ilişkisinin sorgulanmasıyla açıklanır. Yani soru, farkın varlığını kanıtlamaz; farkın var olup olmadığı tartışmasını başlatır. Metin, kavramların ilişkisinin sorgulanmasıyla felsefi bir sorunun doğduğunu gösterir, kavramların kesin sınırlarını vermez.",
    ["Felsefi olmanın kavramları sorguladığının gösterilmesi", "Sorgulamak ile kanıtlamak arasındaki farkın açıklanması", "Metnin kavramlara kesin sınır vermediğinin belirtilmesi"]),
  // eC4
  reviewed("evaluate",
    "Bir kişi, felsefi sorunun herkes tarafından anlaşılamayan soru olduğunu söylüyor. Bu yargıyı metindeki bilgilerle değerlendiriniz.",
    "Metin, felsefi soruların kavramsal sorgulama gerektirmesiyle tanımlandırır; anlaşılmazlıkla bir ölçüt vermez. Metindeki öğrenci üçüncü soruyu zor olduğu için felsefi saymış, metin onu düzeltmiştir. Yani anlaşılırlık ya da anlaşılmazlık, metindeki ölçütün yerini tutmaz.",
    ["Metindeki ölçütün anlaşılmazlık ölçütü olmadığının gösterilmesi", "Öğrencinin hatasının düzeltilmesinin hatırlatılması", "Yargının metinle uyumsuzluğunun gerekçelendirilmesi"]),
  // eC5
  reviewed("evaluate",
    "Kütüphanecinin yanıtının, üçüncü sorunun felsefi olmadığını kanıtladığını düşünen bir öğrenci vardır. Bu düşünceyi metindeki bilgilerle değerlendiriniz.",
    "Kütüphaneci üçüncü sorunun kayıtlarla cevaplanabileceğini söyler; bu, sorunun olgusal olduğunu gösterir. Ancak kolaylık, kütüphanecinin gerekçesinin parçası değildir; dayanak kayıtların varlığıdır. Metinde kütüphanecinin kolay olduğu için dediği bir yer yoktur; bu yüzden kolaylığa dayanan gerekçe metinden çıkmaz.",
    ["Kütüphanecinin dayanağının kolaylık olmadığının gösterilmesi", "Kayıt varlığının dayanak olarak belirlenmesi", "Kolaylığa dayalı gerekçenin metinden çıkmadığının belirtilmesi"]),
  // eC6
  reviewed("evaluate",
    "Bir kulüp, oldukça zor soruların felsefi soru olduğu yönünde bir kural benimsemek istiyor. Bu kuralın metindeki ölçüte uyup uymadığını değerlendiriniz.",
    "Kural, metinde açıkça reddedilen güçlük ölçütünü benimser. Metin, zorluğun tek başına felsefi olmayı sağlamadığını söyler ve ölçütü cevaplanma biçimine bağlar. Böyle bir kural kabul edilirse kulübün metindeki ölçütten saptığı gerekçelendirilebilir; kuralın gerekçesi açıkça belirtilmelidir.",
    ["Kuralın güçlük ölçütüne dayandığının gösterilmesi", "Metindeki ölçütün kurala göre karşılaştırılması", "Kabul ya da ret kararının gerekçeye bağlanması"]),
  // cC1
  reviewed("create",
    "Metindeki öğrenci ile kütüphaneci arasındaki anlaşmazlığı çözecek kısa bir diyalog yazınız; diyalogda her iki tarafın da kullandığı ölçüt açıkça geçsin.",
    "Örnek diyalog: Öğrenci: Cevabı zor bulduğum için bu soru felsefidir. Kütüphaneci: Zor olması değil, kayıtta bulunması ölçüt; ödünç kayıtlarına bakınca cevabı bulursunuz. Öğrenci: Peki felsefi olan hangi soru? Kütüphaneci: Bilgi sahibi olmak insanı bilge yapar mı? Onu kayıtta arayamazsınız. Diyalog, iki tarafın ölçütünü karşılaştırmalıdır.",
    ["İki tarafın ölçütünü içeren kısa bir diyalog yazılması", "Diyalogda kavramsal soruya geçişin gerçekleşmesi", "Zorluk ölçütünün metinle eleştirilmesi"]),
  // cC2
  reviewed("create",
    "Felsefe kulübüne, felsefi sorunun nasıl sorulacağını anlatan başlıklı kısa bir kılavuz yazınız; kılavuzda sorunun felsefi olup olmadığını anlamak için bakılacak iki ölçüt bulunmalı.",
    "Örnek kılavuz: Birinci ölçüt: Sorunun cevabı bir kayıtta, listede ya da sayımda bulunabiliyor mu? Bulunabiliyorsa soru olgusal bir sorudur. İkinci ölçüt: Soru, bir kavramın ya da kabulün anlamını sorguluyor mu? Sorguluyorsa felsefi bir sorudur. Zorluğa bakmak ölçüt değildir.",
    ["İki ölçütü içeren bir kılavuz metni yazılması", "Ölçütlerin kayıt ve kavram sorgusuna bağlanması", "Kolaylık ölçütünün dışarıda bırakılması"]),
  // cC3
  reviewed("create",
    "Felsefe günü etkinliği için, kayıtlarla cevaplanamayan ve kavramsal sorgulama gerektiren üç soru yazınız; her sorunun hangi kavramı sorguladığını belirtiniz.",
    "Örnek sorular: (1) Adalet, herkese aynı payı vermek midir? — adalet kavramı. (2) Bir bilginin doğru sayılması neye dayanır? — doğruluk kavramı. (3) Söz verilmiş bir sözü tutmak neden önemlidir? — söz tutma kavramı. Her sorunun kavramsal sorgulama içermesi ve kavramının belirtilmesi gerekir.",
    ["Üç kavramsal sorunun yazılması", "Her sorunun sorguladığı kavramın belirtilmesi", "Soruların kayıtlarla cevaplanamayacak biçimde kurulması"]),
  // cC4
  reviewed("create",
    "Metindeki öğrencinin, zorluğu gerekçe göstererek soruyu felsefi saydığı yargısını savunan kısa bir metin yazınız; ardından bu metne metindeki ölçüte dayanan bir karşı argüman ekleyiniz.",
    "Savunma metni, üçüncü sorunun cevabının kayıtlarda bulunmasının güçlü bir zorluk olduğunu ve felsefi soruların güçlü düşünce gerektirdiğini ileri sürebilir. Karşı argüman, metindeki ölçütü hatırlatmalı: felsefi soru, kavram ve kabullerin sorgulanmasıyla cevaplanır; zor olması yeterli değildir. Karşı argüman metnin sınırına da yer vermelidir.",
    ["Savunma metninin öğrencinin yargısını içermesi", "Karşı argümanın metindeki ölçüte dayandırılması", "Metnin sınırının karşı argümanda korunması"]),
  // cC5
  reviewed("create",
    "Kütüphanenin duyuru panosuna asılacak kısa bir metin yazınız; metin hem bir olgusal soru hem bir felsefi soru içersin ve hangisinin neden felsefi olduğu açıkça belirtilsin.",
    "Örnek duyuru: “Bu hafta en çok ödünç alınan kitap hangisi?” sorusunu ödünç kayıtlarından yanıtlayabilirsiniz. “Bir kitabı okumuş olmak onu anlamış olmak mıdır?” sorusunun ise kayıtlarda cevabı yoktur; bu soru okumanın anlamını sorgular. Metin, ikinci sorunun felsefi olduğu gerekçesini açıkça vermelidir.",
    ["Bir olgusal ve bir felsefi soru içeren duyuru yazılması", "Felsefi sorunun gerekçesinin metinde belirtilmesi", "Duyurunun okul dilinde anlaşılır kurulması"]),
  // cC6
  reviewed("create",
    "Metindekilerden farklı, bilgi ve bilgelik kavramlarını sorgulayan yeni bir soru yazınız ve soruya metne dayanan gerekçeli bir yanıt veriniz.",
    "Örnek soru: Bir kitap okumak, o kitaptaki bilgiyi edinmek için yeterli midir? Yanıt: Bu soru, bilgi edinme ile bilgeliğe ulaşma arasındaki ilişkiyi sorguladığı için felsefi bir sorudur; cevabı kayıtlarda bulunmaz. Metin, kavramsal sorgulamanın felsefi soruları belirlediğini gösterir.",
    ["Bilgi ve bilgelik kavramlarını sorgulayan bir soru yazılması", "Yanıtın sorunun felsefi niteliğini gerekçelendirmesi", "Yanıtta kayıtlarla cevaplanamama ölçütünün kullanılması"]),
];

const extras3: Task[] = [
  // uD1
  reviewed("understand",
    "Metindeki üç kişi de suyla ilişkilidir ama üçü de su hakkında farklı şeyler yapar. Bu farkı kendi cümlelerinizle açıklayınız.",
    "Bilim insanı suyun bir koşulu araştırır, sanatçı ona bir anlam yükler, inanan ise onu bir uygulamayla ilişkilendirir. Yani nesne aynıdır ama etkinliğin amacı ve yöntemi değişir. Metinde farklı olan bu etkinlik biçimleridir, suyun kendisi değildir.",
    ["Üç etkinliğin amacının ayrı ayrı belirlenmesi", "Aynı nesnenin farklı ilişkilerdeki yerinin vurgulanması", "Farkın suyun kendisinde değil etkinlikte olduğunun belirtilmesi"]),
  // uD2
  reviewed("understand",
    "Metinde sanatçı suyu bir resimde “yalnızlığın simgesi olarak” işler. Bu ifade, sanatçının resimde yaptığı işi nasıl açıklar?",
    "Sanatçı, suyu doğrudan göstermekle kalmaz; ona yorum katar ve onu başka bir duygunun simgesi yapar. İfade, bir nesnenin anlamını yeni bir şeye bağlama işidir. Bu yüzden suyun simgesi sanatçının ortaya koyduğu bir anlam taşır.",
    ["Simge yapma işinin yorum katma olduğunun açıklanması", "Nesnenin anlamının başka bir duyguya bağlandığının gösterilmesi", "Sanatçının ortaya koyduğu anlamın vurgulanması"]),
  // uD3
  reviewed("understand",
    "Metinde inanan, suyu “dinî bir arınma pratiğiyle” ilişkilendirir. Bu ilişkilendirmenin, metinde anlatılan üç etkinlik arasındaki yerini açıklayınız.",
    "İlişkilendirme, bir nesneyi bir uygulamaya bağlamaktır; bu, sanatçının simge yüklemesinden farklı olarak uygulamayı öne çıkarır. Metin, dinî etkinliği inanç ve pratikle bağlılık yönünden ele alır. Üç etkinlik arasındaki fark, dayanaklarının niteliğindedir.",
    ["Uygulamayla ilişkilendirmenin anlamının açıklanması", "Sanatçı ve inanan arasındaki farkın gösterilmesi", "Farkın dayanak niteliğine bağlanması"]),
  // uD4
  reviewed("understand",
    "Metindeki öğrenci “Bilim ve sanat zaten her şeyi açıklıyor” der. Bu cümledeki “zaten” ve “her şeyi” sözcükleri iddiayı nasıl güçlendiriyor?",
    "“Zaten”, başka bir şeye ihtiyaç olmadığını; “her şeyi” ise açıklama kapsamının tümünü kapsadığını söyler. Birlikte, iddiayı felsefenin sorgulama ihtiyacını gereksiz kılan bir savunmaya dönüştürür. Metin, bu savunmanın dayanağını ele alır ve sorgulamanın ayrı bir etkinlik olduğunu gösterir.",
    ["Zaten sözcüğünün gereksizlik anlamının açıklanması", "Her şeyi sözcüğünün kapsam iddiasının belirlenmesi", "İkisinin birlikte iddiayı güçlendirmesinin açıklanması"]),
  // uD5
  reviewed("understand",
    "Metindeki üç etkinliğin ortak noktası nedir? Bu ortak noktanın, felsefenin bu alanlarla ilişkisini nasıl belirlediğini açıklayınız.",
    "Ortak nokta, üçünün de aynı nesneyle ilişkilidir; ama metin bu ortaklığı felsefî bir iş birliği olarak kurmaz. Ortak nesne, farklı etkinliklerin birbirinden ayrıldığı yeri gösterir. Felsefenin ilişkisi ise bu etkinliklerin kendi dayanaklarını sorgulamasıyla açılır.",
    ["Ortak nesnenin belirlenmesi", "Ortaklığın iş birliği olmadığının gösterilmesi", "Felsefi ilişkinin dayanak sorgusuyla kurulması"]),
  // uD6
  reviewed("understand",
    "Metindeki öğrencinin “felsefeye gerek yok” sözü, felsefenin alanların yerini alacağı anlamına gelir mi? Açıklayınız.",
    "Söz, felsefenin gereksiz olduğunu söyler; onun yerini alacağını söylemez. Yine de öğrencinin gerekçesi, bilim ve sanatın açıklayıcı gücüne dayanır. Metin, felsefenin bu alanların yerini almadığını, onların dayanaklarını sorguladığını belirtir; öğrencinin sözünün dayanağı bu yüzden eksiktir.",
    ["Gereksizlik ile yerini alma arasındaki farkın açıklanması", "Öğrencinin gerekçesinin açıklayıcı güce dayandığının belirtilmesi", "Metnin felsefenin yerini almadığının gösterilmesi"]),
  // pD1
  reviewed("apply",
    "Metindeki ayrımı şu duruma uygulayınız: Bir doktor ateşi ölçüyor, bir şair ateşten söz eden bir dize yazıyor, bir kişi ateşe dua ediyor. Bu üç etkinliği metindeki üç etkinlikle eşleştiriniz.",
    "Doktorun ölçümü bilimsel etkinlikle, şairin dizesi sanat etkinliğiyle, duanın ise dinî pratikle eşleşir. Eşleştirme, metindeki yöntem farkına göre yapılır: ölçüm, yorum ve ifade ile pratik. Aynı nesnenin üç etkinlikte farklı biçimlerde görünmesi metnin anahtar düşüncesidir.",
    ["Üç yeni etkinliğin metindeki üç etkinlikle eşleştirilmesi", "Eşleştirmenin yöntem farkına dayandırılması", "Aynı nesnenin farklı ilişkilerdeki görünümünün korunması"]),
  // pD2
  reviewed("apply",
    "Metindeki felsefi sorgulamanın biçimini şu soruya uygulayınız: bir anlatının anlamlı sayılıp sayılmayacağına kimin karar vermesi gerektiği sorusuna. Sorunun hangi dayanağa yöneldiğini ve hangi etkinliğin yerini almadığını açıklayınız.",
    "Soru, sanat alanında üretilen anlamın nasıl değerlendirildiğine yönelir; metinde sanat yorum ve ifadeyle anlamı öne çıkarır. Soru, anlamı yaratmaya değil, anlamın değerlendirme dayanağını sorgulamaya yönelir. Bu nedenle sanat etkinliğinin yerini almaz; metindeki sınır da alanların değersizliğine götürmez.",
    ["Sorunun sanat alanının dayanağına yöneldiğinin belirlenmesi", "Anlamı yaratma ile değerlendirmenin ayrılması", "Alanın yerini almadığının sınırla birlikte belirtilmesi"]),
  // pD3
  reviewed("apply",
    "Bir öğrenci bir tabloyu beğenmediğini “estetik olduğu için” savunuyor. Metindeki ilişkiyi bu duruma uygulayarak, öğrencinin savunmasının nasıl değerlendirilebileceğini açıklayınız.",
    "Öğrencinin savunması, bir eserin güzellik ölçütlerine dayandığını kabul eder; bu, metinde sanatın anlam ve ifade yönüne uyar. Ancak metin, bir eserin güzel sayılmasının dayanaklarının felsefi olarak sorgulanabileceğini belirtir. Savunma, eserin güzelliğini yalanlamaz; onun ölçütünü sorgulamaya açık tutar.",
    ["Savunmanın güzellik ölçütlerine dayandığının gösterilmesi", "Ölçütlerin sorgulanabilirliğinin metinle ilişkilendirilmesi", "Sorgulamanın eseri değersizleştirmediğinin belirtilmesi"]),
  // pD4
  reviewed("apply",
    "Bir öğrenci, deney yapan bilim insanı ile eser üreten sanatçının aynı şeyi yaptığını, ikisinin de ortaya bir şey koyduğunu söylüyor. Metindeki ayrımı kullanarak bu yargıyı değerlendiriniz.",
    "Ortaya bir şey koymak ortak nokta olsa da etkinliklerin yöntemi ve dayanağı farklıdır: biri deney ve gözlemle olguları, öteki yorum ve ifadeyle anlamı öne çıkarır. Metin, alanların birbirinin yerini almadığını belirtir. Bu yüzden yargı, ortak noktayı esas alarak farkları ortadan kaldırır.",
    ["Ortak noktanın varlığının kabul edilmesi", "Yöntem ve dayanak farklarının ayrılarak gösterilmesi", "Alanların birbirinin yerini almadığının belirtilmesi"]),
  // pD5
  reviewed("apply",
    "Metindeki ilişkiyi şu duruma uygulayınız: Bir hasta iyileştiğini dua ederek açıklıyor, bir doktor iyileşmeyi tedaviyle ilişkilendiriyor, bir ressam iyileşmeyi umut teması olarak resmediyor. Felsefi sorgulama hangi dayanağa yönelir?",
    "Sorgulama, her üçünün de dayanağına yönelebilir: tedavinin işe yaradığına dair inancın, duanın etkisine dair inancın ve resmin umut anlamının nasıl kurulduğuna dair soru. Metinde felsefe, kanıtın ne sayılacağı ve anlamın nasıl oluştuğu sorularını alanlardan birine bırakmaz. Sorgulama hiçbirini değersizleştirmez.",
    ["Üç dayanağa yönelen sorgulamanın gösterilmesi", "Kanıt ve anlam sorularının metinden aktarılması", "Hiçbir etkinliğin değersizleştirilmediğinin belirtilmesi"]),
  // pD6
  reviewed("apply",
    "Metindeki ayrımı bir okul etkinliğine uygulayınız: Öğrenciler fen kulübünde ölçüm yapıyor, sanat kulübünde resim yapıyor ve felsefe kulübünde bir eserin neden güzel sayıldığını tartışıyor. Üç etkinlikten hangisi felsefi sorgulamayı içerir?",
    "Felsefe kulübündeki etkinlik, bir eserin güzel sayılmasının dayanaklarını sorguladığı için felsefi sorgulamadır. Fen kulübündeki etkinlik bilimsel, sanat kulübündeki etkinlik sanatsal etkinliktir; metindeki ölçüte göre ikisi de kendi dayanağını sorgulamaz. Bu ayrım, alanların birbirinin yerine geçmesi değildir.",
    ["Üç etkinliğin metindeki alanlara yerleştirilmesi", "Felsefi sorgulamanın yalnız bir kulüpte olduğunun gösterilmesi", "Sorgulamanın alanın dışında kaldığının belirtilmesi"]),
  // nD1
  reviewed("analyze",
    "Metindeki üç etkinliği ayıran ölçüt nedir? Bu ölçütü metindeki üç örnekle ilişkilendirerek çözümleyiniz.",
    "Ölçüt, her etkinliğin dayandığı temel yöndür: bilim deney ve gözlemle olguları, sanat yorum ve ifadeyle anlamı, din ise inanç ve pratikle bağlılığı öne çıkarır. Üç örnek, bu ölçütün üç ayrı yüzünü gösterir. Ölçüt, alanları birbirine karıştırmadan ayırt etmeyi sağlar.",
    ["Ölçütün dayanağın niteliği olduğunun belirlenmesi", "Üç örneğin ölçütle ilişkilendirilmesi", "Ölçütün alanları ayırt ettiğinin gösterilmesi"]),
  // nD2
  reviewed("analyze",
    "Metinde üç etkinlik aynı nesneyle ilişkilendirilir. Bu ortaklığın, felsefi sorgulamanın yerini nasıl belirlediğini çözümleyiniz.",
    "Ortak nesne, etkinliklerin birbirine karıştırılmasını engeller; her biri nesneyi kendi yöntemiyle ele alır. Felsefi sorgulama ise bu ortak nesnenin içinde değil, etkinliklerin dayanaklarının dışında durur. Metin, felsefenin alanların yerini almadığını, onların iddialarını sorguladığını belirtir.",
    ["Ortak nesnenin ayırt edici işlevinin açıklanması", "Felsefi sorgulamanın etkinliklerin dışındaki yeri", "Metindeki yerini almaz bilgisinin kullanılması"]),
  // nD3
  reviewed("analyze",
    "Metindeki yöntem ayrımını, su dışında gündelik bir örneğe uygulayıp bilimsel, sanatsal ve dinî yaklaşımı gösteriniz.",
    "Örnek: Ateş. Bilimsel yaklaşım yanmanın oksijenle ilişkisini ölçer; sanatsal yaklaşım ateşi bir tabloda ısı ya da yıkım simgesi olarak işler; dinî yaklaşım ateşle arınma ya da koruma pratiği ilişkilendirir. Üç yaklaşım aynı nesneyi farklı yöntemlerle ele alır.",
    ["Su dışında bir nesne seçilmesi", "Üç yaklaşımın aynı nesneye uygulanması", "Yöntem farklarının her yaklaşımda görünür kılınması"]),
  // nD4
  reviewed("analyze",
    "Metin, felsefenin bu alanların yerini almadığını ve onların değersiz olduğu sonucunun çıkarılamayacağını belirtir. Bu sınır bilgisi, metindeki öğrencinin yargısını değerlendirmede nasıl kullanılır?",
    "Sınır, öğrencinin “felsefeye gerek yok” yargısının hem dayanağını hem eksikliğini gösterir. Yargı, bilim ve sanatın açıklayıcı gücüne dayanır; metin bu gücün her şeyi kapsamadığını gösterir. Ancak metin, bu alanların değersiz olduğunu ya da felsefenin onların yerini geçtiğini de söylemez; sınır her iki aşırılığı da kapatır.",
    ["Sınırın yargının dayanağı ve eksikliğini birlikte göstermesi", "Açıklayıcı güç iddiasının metinle sınırlanması", "Her iki aşırılığın da dışlandığının belirtilmesi"]),
  // nD5
  reviewed("analyze",
    "Metindeki üç etkinliğin sınırları karşısında öğrencinin “her şeyi açıklıyor” ifadesinin ne anlama gelebileceğini çözümleyiniz.",
    "Öğrenci, üç etkinliğin de kendi alanlarında kapsamlı bir açıklama sunduğunu düşünüyor olabilir. Ancak metin, bu etkinliklerin kendi dayanaklarını sorgulamadığını belirtir; yani hiçbiri tek başına bütün soruları kapsamaz. “Her şeyi” ifadesi bu yüzden aşırı genelleme olarak değerlendirilebilir.",
    ["Öğrencinin ifadesine olası bir anlam verilmesi", "Etkinliklerin dayanaklarını sorgulamamasının hatırlatılması", "İfadenin aşırı genelleme olarak değerlendirilmesi"]),
  // nD6
  reviewed("analyze",
    "Felsefenin bir sanat olmadığı ve bir din olmadığı yönündeki iki yargıyı metindeki bilgilere dayanarak çözümleyiniz.",
    "Her iki yargı da metnin felsefenin bu alanların yerini almadığı bilgisiyle uyumludur. Ancak metin, felsefenin sanat ya da din olmadığını söylemez; yalnız sorgulama işleviyle farklılaşır. Bu yüzden yargılar doğrudur ama eksiktir: farklı olmak, başka bir alanın işini yapmamak demektir.",
    ["İki yargının metinle uyumunun gösterilmesi", "Farklı olmanın başka işi yapmamak olduğunun açıklanması", "Yargıların eksikliğinin ortaya konması"]),
  // eD1
  reviewed("evaluate",
    "Bir sanatçı, eserin kendi yorumu olduğunu ve başka bir yorum aramadığını söylüyor. Bu söylemi metindeki sanat örneğiyle ilişkilendirerek değerlendiriniz.",
    "Metin, sanatın yorum ve ifade yönünü öne çıkardığını gösterir; sanatçının kendi yorumunu sahiplenmesi bu yönle uyumludur. Ancak metinde anlamın nasıl oluştuğu da felsefi bir soru olarak verilir. Söyle, bu soruyu kapatmaz; açık bırakır.",
    ["Söylemenin sanatın yorum yönüyle uyumunun gösterilmesi", "Anlamın oluşumu sorusunun felsefi sayıldığının belirtilmesi", "Söylemenin soruyu kapattığının reddedilmesi"]),
  // eD2
  reviewed("evaluate",
    "Bir kişi, dinî bir pratiğe inanmanın o pratiğin gerekçesini sorgulamayı yasakladığını söylüyor. Bu yargıyı metindeki din örneğine dayanarak değerlendiriniz.",
    "Metin, dinin inanç ve pratikle bağlılığı öne çıkardığını gösterir; bu, pratiğin gerekçesinin sorgulanamayacağı anlamına gelmez. Aynı metin, inancın nasıl temellendirildiğinin felsefi bir soru olduğunu belirtir. Yargı, metindeki bu soruyu görmezden gelir.",
    ["İnanç ile pratiğe bağlılığın anlamının açıklanması", "Temellendirme sorusunun metinde felsefi olduğunun gösterilmesi", "Yargının bu soruyu görmezden geldiğinin belirtilmesi"]),
  // eD3
  reviewed("evaluate",
    "Bir yazar, felsefenin sanatın yorum işini yaptığını ve bu yüzden sanata gerek olmadığını söylüyor. Bu iddiayı metindeki bilgilere dayanarak değerlendiriniz.",
    "Metin, sanatın anlam üretimini, felsefenin ise bu anlamın dayanağını sorguladığını gösterir; ikisi farklı işlerdir. Ayrıca metin, felsefenin alanların yerini almadığını belirtir. Yazarın iddiası, metinde olmayan bir eşitlik kurar ve felsefenin yerine geçmez.",
    ["Yorum ile dayanak sorgusunun farkının gösterilmesi", "Metnin yerini almama bilgisinin karşıda kullanılması", "İddianın kurduğu eşitliğin reddedilmesi"]),
  // eD4
  reviewed("evaluate",
    "Bir öğrenci, suyun üç farklı anlamda ele alınmasının bilim, sanat ve dinin birbirinden bağımsız olduğunu gösterdiğini söylüyor. Bu yargıyı metindeki bilgilere dayanarak değerlendiriniz.",
    "Metin, üç etkinliğin aynı nesneye farklı yönlerden yaklaştığını gösterir; bu, yöntemlerin farklı olduğunu kanıtlar. Bağımsızlık ise birbirlerini etkilememe ya da birbirinin yerini almama anlamına gelir; metin ikisini de söylemez. Yargı, örnekten daha güçlü bir sonuç çıkarır.",
    ["Yöntem farkının kanıtladığı sonucun sınırlanması", "Bağımsızlık kavramının ne anlama geldiğinin açıklanması", "Aşırı sonucun metinden çıkmadığının belirtilmesi"]),
  // eD5
  reviewed("evaluate",
    "Bir öğrenci, felsefi sorgulamanın zaten her alanda bulunduğunu ve ayrı bir felsefe alanına gerek olmadığını söylüyor. Bu yargıyı metindeki bilgilere dayanarak değerlendiriniz.",
    "Metin, üç etkinliğin kendi dayanaklarını sorgulamadığını belirtir; yani sorgulama bu alanlarda zaten yer almış değildir. Bu, öğrencinin iddiasını metne dayanarak zorlar. Ancak metin, felsefenin ayrı bir alan olması gerektiğini de söylemez; sonuç, sorgulamanın ayrı bir etkinlik olarak ele alınmasıdır.",
    ["Metindeki sorgulama bilgisinin iddiaya karşı kullanılması", "Sorgulamanın ayrı bir etkinlik olarak ele alındığının gösterilmesi", "Felsefenin alan olması gerektiği iddiasının kurulmaması"]),
  // eD6
  reviewed("evaluate",
    "Bir kişi, dinin inanç ve pratikle bağlılığa dayandığı için sorgulanamayacağını söylüyor. Metindeki din örneğini kullanarak bu yargıyı değerlendiriniz.",
    "Metin, dinin inanç ve pratikle bağlılığı öne çıkardığını, ama aynı kâğıtta inancın nasıl temellendirildiğinin felsefi bir soru olduğunu belirtir. Yani bağlılık ile temellendirilebilirlik farklı sorulardır. Yargı, metindeki ikinci soruyu yok sayar.",
    ["Bağlılık ile temellendirme arasındaki farkın açıklanması", "Metindeki temellendirme sorusunun gösterilmesi", "Yargının bu soruyu yok saydığının belirtilmesi"]),
  // cD1
  reviewed("create",
    "Metindeki öğrencinin “felsefeye gerek yok” yargısına karşı, felsefenin bu üç alana neden ihtiyaç duyduğunu gösteren kısa bir savunma metni yazınız.",
    "Örnek savunma: Bu üç etkinlik, dünyayı kendi yollarıyla ele alır; ancak kendi dayanaklarını sorgulamaz. Bir gözlemin kanıt sayılıp sayılmayacağı, bir eserin neden güzel sayıldığı ve bir inancın nasıl temellendiği soruları bu etkinliklerin dışında kalır. Felsefe bu soruları sormak için vardır; alanların yerine geçmez.",
    ["Öğrencinin yargısına karşı bir savunma metni yazılması", "Savunmanın üç alanın dayanak sorularına dayandırılması", "Savunmada alanların yerine geçilmediğinin belirtilmesi"]),
  // cD2
  reviewed("create",
    "Bir müze etiketi için, felsefenin bilim, din ve sanatla ilişkisini anlatan kısa bir metin yazınız; metinde her alanın ne yaptığı ve felsefenin ne eklediği açık olsun.",
    "Örnek etiket: Bilim olguları ölçer, din bağlılığı yaşar, sanat anlamı kurar. Felsefe bu üçünün neye dayandığını sorar: kanıt ne sayılır, anlam nasıl oluşur, inanç nasıl temellendirilir. Etiket, felsefenin hiçbir alanın yerini almadığını belirtmelidir.",
    ["Üç alanın işlevini anlatan bir etiket metni yazılması", "Felsefenin eklediği soruların sayılması", "Yerini almama vurgusunun metinde bulunması"]),
  // cD3
  reviewed("create",
    "Felsefe kulübü için, felsefenin bilim, din ve sanatın yerine geçip geçemeyeceği sorusunu ve metne dayanan bir yanıtı yazınız.",
    "Örnek yanıt: Hayır. Bilim, din ve sanat kendi yöntemleriyle çalışır; felsefe ise bu yöntemlerin dayanaklarını sorgular. Metin, felsefenin alanların yerini almadığını, onları değersizleştirmediğini belirtir. Yanıt, sorgulama ile etkinliğin birbirinin yerini almadığını göstermelidir.",
    ["Yerine geçme sorusunun yazılması", "Yanıtın metindeki yerini almama bilgisine dayandırılması", "Değersizleştirmenin de dışlandığının belirtilmesi"]),
  // cD4
  reviewed("create",
    "Metindeki su örneğinden farklı bir nesne seçiniz ve o nesnenin bilim, din ve sanat açısından üç ayrı ilişkisini gösteren kısa bir liste yazınız.",
    "Örnek: Ateş. Bilim: yanmanın ölçülebilir koşulları. Din: arınma ya da koruma pratiğiyle ilişkilendirme. Sanat: bir tabloda ısı ya da yıkım simgesi olarak işleme. Listede üç alanın aynı nesneye farklı yöntemle yaklaştığı görünmelidir.",
    ["Su dışında bir nesnenin seçilmesi", "Üç alan için ayrı ilişkilerin yazılması", "Her ilişkinin yöntem farkını göstermesi"]),
  // cD5
  reviewed("create",
    "Öğretmen, suyun üç alandaki kullanımını inceleyen bir sınıf etkinliği için kısa bir kılavuz yazınız; kılavuzda öğrencilerin görmesi gereken üç ayrı bakış açısı bulunmalı.",
    "Örnek kılavuz: Üç tablo hazırlanır: bilimsel tablo (koşullar, ölçüm), sanatsal tablo (simge, yorum), dinî tablo (pratik, bağlılık). Öğrenciler aynı nesnenin üç tabloda nasıl farklı iş gördüğünü karşılaştırır. Kılavuz, son aşamada bu üç etkinliğin kendi dayanaklarının sorgulanabileceğini de hatırlatmalıdır.",
    ["Üç bakış açısını içeren bir etkinlik kılavuzu yazılması", "Her bakışın neye bakacağının belirlenmesi", "Dayanak sorgusunun kılavuza eklenmesi"]),
  // cD6
  reviewed("create",
    "Metindeki öğrencinin yargısını kabul eden ama sonra metindeki bilgiyle sınırlayan iki cümlelik bir düzeltme yazınız.",
    "Örnek düzeltme: “Bilim ve sanat her şeyi açıklamaz; ikisi de kendi dayanaklarını sorgulamayan etkinliklerdir, o yüzden felsefeye ihtiyaç vardır.” Düzeltmede, öğrencinin yargısının dayandığı açıklama iddiasının korunması ama her şey kapsamının sınırlandırılması gerekir.",
    ["İki cümlelik bir düzeltme yazılması", "Öğrencinin yargısının bir ölçüde korunması", "Her şey iddiasının metinle sınırlandırılması"]),
];

const extras4: Task[] = [
  // uE1
  reviewed("understand",
    "Metinde öğrenci, yaygın bir iddiayı paylaşmadan önce “kaynağını ve gerekçelerini sorgular”. Bu ifadede sorgulanan iki şeyi ayırınız ve aralarındaki farkı açıklayınız.",
    "Kaynak, iddianın nereden geldiğini gösteren izdir; gerekçe ise iddianın neden doğru sayıldığını açıklayan gerekçedir. Kaynak sorgulaması iddianın kökenine, gerekçe sorgulaması ise iddianın dayanağına yönelir. Metin, ikisini birlikte anarak kişinin kendi yargısını gözden geçirmesini sağlar.",
    ["Kaynak ile gerekçenin ayrılarak belirlenmesi", "Köken ile dayanak arasındaki farkın açıklanması", "İkisinin birlikte yargıyı gözden geçirmeye yol açtığının gösterilmesi"]),
  // uE2
  reviewed("understand",
    "Metinde sınıftaki öğrenciler “ortak karar almadan önce gerekçeleri karşılaştırır”. Karşılaştırmanın, birbirini dinlemekten farkı olan yanını açıklayınız.",
    "Karşılaştırma, gerekçeleri birbirinin yanına koyup hangisinin daha iyi dayandığını tartmak demektir. Dinlemek yalnız duymaktır; karşılaştırmada gerekçeler arasında ilişki kurulur. Metin, karşılaştırmanın ortak kararın dayanaklarını görünür kıldığını belirtir.",
    ["Karşılaştırmanın gerekçeleri yan yana koyma anlamı", "Dinleme ile karşılaştırma arasındaki farkın açıklanması", "Dayanakların görünür kılınmasıyla ilişkilendirilmesi"]),
  // uE3
  reviewed("understand",
    "Metindeki öğrenci, ders saatini aşan tartışma için “zaman kaybı” der. Bu değerlendirme hangi ölçütü kullanır ve metindeki hangi bilgiyle karşılaştırılmalıdır?",
    "“Zaman kaybı” değerlendirmesi, tartışmanın uzun sürmesini ve sonuç vermemesini bir ölçüt sayar; metindeki ölçüt ise yararın hızlı uzlaşmayla ölçülmemesidir. Karşılaştırma, tartışmanın uzun sürmesinin tek başına yararsızlık göstergesi olmadığını ortaya koyar. Metin, tartışmanın uzun sürmesi ile yararsız olması arasında bağ kurmaz.",
    ["Zaman kaybı ölçütünün süreye dayandığının belirlenmesi", "Metindeki yarar ölçütüyle karşılaştırılması", "Sürenin tek başına yararsızlık göstermediğinin belirtilmesi"]),
  // uE4
  reviewed("understand",
    "Metinde sınıfın tek bir öneride birleşemediği yazılıdır. Bu ifade metindeki hangi bilgiyle sınırlandırılır?",
    "İfade, uzlaşmanın gerçekleşmediğini bildirir; metin ise gerekçeleri karşılaştırmanın ortak kararın dayanaklarını görünür kıldığını, ancak uzlaşmayı garanti etmediğini söyler. Yani sınıfın birleşmemesi, sorgulamanın yararsız olduğunu göstermez. Metin, bu sınırı açıkça koyar.",
    ["Birleşmemenin uzlaşma garantisi vermediğinin belirtilmesi", "Yararsızlık sonucunun metinden çıkmadığının gösterilmesi", "Metindeki sınırın açıkça hatırlatılması"]),
  // uE5
  reviewed("understand",
    "Metindeki öğrencinin sosyal medyada davranışını iki işleme ayırınız: yaygın iddiayla ilgili olarak ne yapmaz, ne yapar?",
    "Öğrenci iddiayı hemen paylaşmaz; bunun yerine kaynağını ve gerekçelerini sorgular. Yani önce doğruluk ve dayanak denetimi yapar, sonra paylaşım kararını verir. Metin, bu davranışın kişinin kendi yargısını gözden geçirmesini sağladığını belirtir.",
    ["Hemen paylaşmama ile sorgulama arasındaki farkın ayrılması", "Kaynak ve gerekçenin sorgulanma sırasının belirtilmesi", "Davranışın yargıyı gözden geçirmeye bağlanması"]),
  // uE6
  reviewed("understand",
    "Metindeki iki etkinlikten hangisi bireysel, hangisi toplumsal bir işleve örnektir? Ayırmanın ölçütünü açıklayınız.",
    "Kaynağı sorgulayan öğrencinin etkinliği bireyseldir; kişinin kendi yargısıyla ilgilidir. Gerekçeleri karşılaştıran sınıfın etkinliği toplumsaldır; ortak yaşamın kararıyla ilgilidir. Ölçüt, etkinliğin kişinin kendi yargısını mı ortak kararın dayanaklarını mı görünür kıldığıdır.",
    ["İki etkinliğin bireysel ve toplumsal olarak ayrılması", "Ayrımın ölçütünün belirlenmesi", "Etkinliklerin sonuçlarının tanımlanması"]),
  // pE1
  reviewed("apply",
    "Metindeki işlevleri şu duruma uygulayınız: Aile toplantısında büyükler çocukların telefon kullanımına ilişkin farklı gerekçeler ileri sürüyor; tartışma uzar ve karar verilemez. Bu toplantıda hangi katkılar sağlandı?",
    "Gerekçelerin karşılaştırılması, ortak kararın dayanaklarını görünür kılar: kimin neden ne istediği artık bellidir. Karar verilememesi, bu katkının yokluğunu göstermez; metin, uzlaşmanın garanti edilmediğini belirtir. Toplantının yararı hızlı kararla ölçülemez.",
    ["Gerekçe karşılaştırmasının toplumsal katkısının gösterilmesi", "Karar verilememenin katkıyı ortadan kaldırmadığının belirtilmesi", "Yararın hızlı kararla ölçülmemesi ilkesinin uygulanması"]),
  // pE2
  reviewed("apply",
    "Metindeki işlevleri şu duruma uygulayınız: Bir öğrenci bir haberi paylaşmadan önce kaynağını buluyor, ancak haberin neden doğru sayıldığını sorgulamıyor. Bu öğrencinin davranışı metindeki hangi işlevin tamamına uyuyor?",
    "Öğrenci, iddianın kökenine ilişkin sorgulamayı yapmış, yani metindeki iki nesneden yalnız birini ele almıştır. Metinde kaynak ve gerekçe birlikte sorgulanır ve bu, kişinin kendi yargısını gözden geçirmesini sağlar. Davranış eksik olduğu için metindeki bireysel katkının tamamını gerçekleştirmez.",
    ["Kaynak sorgusunun metinde sayıldığının gösterilmesi", "Gerekçe sorgusunun eksikliğinin ortaya konması", "Bireysel katkının eksiksiz gerçekleşmediğinin belirtilmesi"]),
  // pE3
  reviewed("apply",
    "Metindeki işlevleri şu duruma uygulayınız: Sınıf kütüphanedeki raf düzenini tartışıyor; iki öneri gerekçeleriyle birlikte karşılaştırılıyor, ancak sınıf tek bir öneride birleşemiyor. Bu tartışma hangi katkıyı sağladı?",
    "Gerekçelerin karşılaştırılması, ortak kararın dayanaklarını görünür kılar; hangi önerinin hangi gerekçeye dayandığı artık tartışılabilir. Tek öneride birleşilememesi uzlaşma garantisi olmadığını gösterir, katkının yokluğunu değil. Metindeki sınır burada doğrudan uygulanır.",
    ["Dayanakların görünür kılınması katkısının gösterilmesi", "Birleşmemenin katkıyı ortadan kaldırmadığının açıklanması", "Metindeki sınırın duruma uygulanması"]),
  // pE4
  reviewed("apply",
    "Metindeki işlevleri şu duruma uygulayınız: Bir spor kulübünde antrenör seçimi için iki adayın gerekçeleri karşılaştırılıyor ve kulüp bir karara varıyor. Bu durumda metindeki hangi bilgi gözetilmelidir?",
    "Gerekçeleri karşılaştırmak, ortak kararın dayanaklarını görünür kılayan toplumsal işlevi yerine getirmiştir. Ancak metin, uzlaşmanın veya doğru kararın garantisini vermez; bu yüzden kararın doğru olduğu, gerekçelerin güçlü olduğu anlamına gelmez. Kararın sonucunun kendisi sorgulamanın yerini tutmaz.",
    ["Toplumsal işlevin durumda gerçekleştiğinin gösterilmesi", "Doğru karar garantisinin verilmediğinin belirtilmesi", "Kararın sorgulamayı yeterli kılmadığının anlaşılması"]),
  // pE5
  reviewed("apply",
    "Metindeki işlevleri şu duruma uygulayınız: Sınıf, ders saatinin azaltılması talebi için gerekçelerini karşılaştırıyor, ancak müdür farklı bir gerekçeyle isteği reddediyor. Sınıfın bu süreçte sağladığı katkı nedir?",
    "Sınıf, talebinin gerekçelerini karşılaştırarak ortak kararının dayanaklarını görünür kılmıştır. Reddedilme, uzlaşma ya da doğru karar garantisinin olmadığını gösterir; sorgulamanın yararsız olduğunu göstermez. Ayrıca müdürün farklı gerekçesi, öğrencilerin kendi gerekçelerinin geçersiz olduğunu kanıtlamaz.",
    ["Gerekçelerin görünür kılınmasının katkı sayılması", "Reddedilmenin sorgulamayı değersizleştirmediğinin belirtilmesi", "Karşı gerekçenin öğrencilerin gerekçesini çürütmediğinin anlaşılması"]),
  // pE6
  reviewed("apply",
    "Metindeki bireysel işlevi şu duruma uygulayınız: Bir öğrenci sınav notlarını paylaşmadan önce sınavın neyi ölçtüğünü soruyor ve aldığı notun bu ölçüyle uyup uymadığını gözden geçiriyor. Bu davranış hangi işleve örnektir?",
    "Bu davranış, kişinin kendi yargısını gözden geçirmesidir; metindeki bireysel işleve örnektir. Kaynak yerine ölçütün ne olduğu sorgulanmıştır; metin sorgulamanın nesnesini belirlemez, yalnız yargının gözden geçirilmesini öne çıkarır. Bu davranış da doğru bir sonuç garantisi vermez.",
    ["Davranışın bireysel işleve örnek olduğunun belirlenmesi", "Yargının gözden geçirilmesi sonucunun açıklanması", "Sonuç garantisinin verilmediğinin belirtilmesi"]),
  // nE1
  reviewed("analyze",
    "Metindeki “zaman kaybı” itirazının arkasındaki çıkarımı çözümleyiniz; bu çıkarım metindeki hangi ölçütü göz ardı ediyor?",
    "Çıkarım, tartışmanın uzun sürmesini ve tek öneride birleşilmemesini, sorgulamanın yararsız olduğunun göstergesi sayar. Metindeki ölçüt ise yararın hızlı uzlaşmayla ölçülmemesidir. Çıkarım, uzlaşmayı ölçüt sayarak bu ölçütü göz ardı eder; sorgulamanın bireysel ve toplumsal katkıları bu ölçütün dışında kalır.",
    ["Çıkarımın uzlaşmayı ölçüt saydığının gösterilmesi", "Metindeki yarar ölçütünün hatırlatılması", "Katkıların bu ölçütün dışında kaldığının belirtilmesi"]),
  // nE2
  reviewed("analyze",
    "Metindeki iki etkinliği toplumsal işlev bakımından karşılaştırınız; hangisi ortak yaşamın kararına, hangisi kişinin kendi yargısına yöneliktir?",
    "Kaynak sorgulayan öğrencinin etkinliği kişinin kendi yargısını gözden geçirmesine yöneliktir ve bireyseldir. Gerekçeleri karşılaştıran sınıfın etkinliği ortak kararın dayanaklarını görünür kılmaya yöneliktir ve toplumsaldır. İkisi birbirinin yerine geçmez; metin her ikisini de felsefenin işlevi olarak sayar.",
    ["İki etkinliğin yönelimlerinin ayrılarak belirlenmesi", "Bireysel ve toplumsal işlevlerin adlandırılması", "İkisinin birbirinin yerine geçmediğinin belirtilmesi"]),
  // nE3
  reviewed("analyze",
    "Metinde gerekçeleri karşılaştırmanın ortak kararın dayanaklarını görünür kıldığı söylenir. Bu ifadenin, uzlaşma hakkında ne söylemediğini çözümleyiniz.",
    "Görünür kılma, gerekçelerin karşılaştırılabilir hâle gelmesi demektir; dayanaklar görünür olur ama seçilmez. Metin, bunun uzlaşmayı garanti etmediğini açıkça ekler. Dolayısıyla ifade, ortak kararın gerekçelerinin tartışılabilirliği hakkındadır, kararın kendisi hakkında değil.",
    ["Görünür kılmanın gerekçeleri tartışılabilir kıldığı anlamının açıklanması", "Uzlaşma garantisinin ifadede yer almadığının gösterilmesi", "İfadenin kararın kendisi hakkında olmadığının belirtilmesi"]),
  // nE4
  reviewed("analyze",
    "Metinde ortak kararın dayanaklarının görünür olması ile kararın doğru olması arasındaki farkı çözümleyiniz; bu fark hangi bilginin sınırına dayanır?",
    "Dayanakların görünür olması, tartışmanın kalitesini artırır; kararın doğruluğunu garanti etmez. Metindeki sınır, sorgulamanın kesin doğru karar garantisi vermediğini belirtir. Ayrıca metin, sorgulamanın bireysel yargıyı gözden geçirmesini sağladığını da gösterir; katkı, sonuç garantisi değildir.",
    ["Görünürlük ile doğruluk arasındaki farkın ortaya konması", "Metindeki sonuç garantisi sınırına bağlanması", "Katkı ile sonuç garantisinin ayrılması"]),
  // nE5
  reviewed("analyze",
    "Metindeki üç olayı (iddiayı paylaşmadan sorgulama, gerekçeleri karşılaştırma, tek öneride birleşememe) birbirine bağlayarak çözümleyiniz.",
    "Sorgulama bireysel yargıyı gözden geçirir; gerekçe karşılaştırma bu yargıları toplumsal bir tartışmaya dönüştürür; birleşmeme ise toplumsal tartışmanın sonucunun garantisiz olduğunu gösterir. Üçü birlikte, felsefenin işlevini ve sınırını aynı anda tanımlar. Üçüncü olay ilk ikisinin değersiz olduğunu söylemez.",
    ["Üç olayın birbirine bağlanması", "Bireyselden toplumsala geçişin gösterilmesi", "Birleşmemenin ilk iki olayı değersizleştirmediğinin belirtilmesi"]),
  // nE6
  reviewed("analyze",
    "Metindeki tartışma hangi işlevi ölçer, hangi işlevi ölçmez? Çözümleyiniz.",
    "Tartışma, ortak kararın dayanaklarını görünür kıldığı için toplumsal işlevi ölçer. Bireysel işlevi, yani kişinin kendi yargısını gözden geçirmesini doğrudan ölçmez; metinde bu katkı sorgulama yapan bireyle ilişkilendirilir. Ayrıca tartışma uzlaşmayı ölçmez, çünkü uzlaşma garanti edilmez.",
    ["Ölçülen toplumsal işlevin belirlenmesi", "Ölçülmeyen bireysel işlevin gösterilmesi", "Uzlaşmanın ölçüt olmadığının belirtilmesi"]),
  // eE1
  reviewed("evaluate",
    "Bir kişi, herkesin zaten aynı şeyi düşündüğünü ve sorgulamaya gerek olmadığını söylüyor. Bu yargıyı metindeki bilgilere dayanarak değerlendiriniz.",
    "Metin, sorgulamayı gereksiz saymanın karşısındadır: kaynak sorgulama kişinin kendi yargısını gözden geçirmesini sağlar. “Herkes aynı şeyi düşünüyor” kabulu, metinde bir dayanak olarak sunulmaz; aksine farklı görüşlerin bir arada dinlendiği ortamlardan söz edilir. Yargı, metinde karşılığı olmayan bir kabule dayanır.",
    ["Sorgulamayı gereksiz sayma yargısının eleştirilmesi", "Metindeki farklı görüşler bilgisinin karşıda kullanılması", "Yargının metinde dayanağı olmayan kabule yaslandığının gösterilmesi"]),
  // eE2
  reviewed("evaluate",
    "Bir öğretmen, ders saatini aşan bir tartışmanın felsefe eğitiminde kullanılamayacağını söylüyor. Bu yargıyı metindeki bilgilere dayanarak değerlendiriniz.",
    "Yargı, tartışmanın uzun sürmesini tek ölçüt sayar. Metindeki ölçüt, yararın hızlı uzlaşmayla ölçülmemesidir; ayrıca sorgulamanın bireysel yargıyı gözden geçirmesini sağladığı belirtilir. Metin, tartışmanın uzun sürmesini yararsızlık göstergesi saymaz; bu yüzden yargı metinle desteklenmez.",
    ["Yargının süreyi tek ölçüt saydığının gösterilmesi", "Metindeki yarar ölçütünün karşıda konması", "Yargının metinle desteklenmediğinin bildirilmesi"]),
  // eE3
  reviewed("evaluate",
    "Bir öğrenci, doğru karar garantisi olmadığı için gerekçeleri karşılaştırmanın boşuna olduğunu söylüyor. Bu yargıyı metindeki bilgilere dayanarak değerlendiriniz.",
    "Yargı, katkıyı sonuç garantisiyle ölçmektedir. Metin, gerekçeleri karşılaştırmanın ortak kararın dayanaklarını görünür kıldığını ve bunun uzlaşmayı garanti etmediğini birlikte söyler. Katkı ile sonuç garantisi ayrılınca yargı düşer; bu yüzden yargı gerekçesizdir.",
    ["Katkının sonuç garantisiyle ölçülmesinin gösterilmesi", "Metindeki iki bilginin birlikte kullanılması", "Yargının gerekçesiz olduğunun sonuçta belirtilmesi"]),
  // eE4
  reviewed("evaluate",
    "Bir öğrenci, kaynağı sorgulayan kişinin iddianın doğru olduğunu kanıtlamış olacağını söylüyor. Bu yargıyı metindeki bireysel işleve dayanarak değerlendiriniz.",
    "Metin, kaynak sorgulamanın kişinin kendi yargısını gözden geçirmesini sağladığını belirtir; iddianın doğruluğunu kanıtladığını söylemez. Bu nedenle yargı, metindeki katkının kapsamını aşar. Metin, sorgulamanın kesin doğru karar garantisi vermediğini de ekler.",
    ["Yargının metindeki katkının kapsamını aştığının gösterilmesi", "Doğruluk kanıtlamanın metinde geçmediğinin belirtilmesi", "Metindeki sonuç garantisi sınırının hatırlatılması"]),
  // eE5
  reviewed("evaluate",
    "Bir öğrenci, sınıfın tek öneride birleşememesinin sınıf içi iletişimin kötü olduğunu gösterdiğini söylüyor. Bu yargıyı metindeki bilgilere dayanarak değerlendiriniz.",
    "Metin, birleşmemenin uzlaşmanın garanti edilmemesiyle ilgili olduğunu söyler; iletişimin kalitesi hakkında bir yargı vermez. Gerekçelerin karşılaştırılması ise iletişimin dayanakları görünür kıldığını gösterir. Bu yüzden yargı, metinde verilmeyen bir ölçüt ekler.",
    ["Birleşmemenin uzlaşmayla sınırlı bir bilgi olduğunun gösterilmesi", "Metnin iletişim kalitesi hakkında yargı vermediğinin anlaşılması", "Dayanakların görünür kılınmasıyla iletişim ilişkisinin kurulması"]),
  // eE6
  reviewed("evaluate",
    "Bir öğrenci, felsefi sorgulamanın yalnızca bireysel bir işlem olduğunu ve ortak kararlarda işe yaramadığını söylüyor. Bu yargıyı metindeki iki işleve dayanarak değerlendiriniz.",
    "Yargı, metindeki toplumsal işlevi yok sayar. Metin, gerekçeleri karşılaştırmanın ortak kararın dayanaklarını görünür kıldığını ve bunun ortak yaşamın kararını geliştirdiğini belirtir. Bireysel işlev tek başına anlatıldığında yargı desteklenebilir görünür; ancak metin iki işlevi birlikte verir.",
    ["Yargının toplumsal işlevi yok saydığının gösterilmesi", "Gerekçe karşılaştırmanın ortak karara katkısının belirtilmesi", "İki işlemin birlikte verildiğinin hatırlatılması"]),
  // cE1
  reviewed("create",
    "Metindeki “zaman kaybı” itirazına, metindeki bilgilere dayanan kısa bir yanıt yazınız; yanıtınız uzlaşma garantisi vermeden yararı gerekçelendirsin.",
    "Örnek yanıt: Tartışmanın uzun sürmesi, sorgulamanın yararsız olduğunu göstermez. Gerekçeleri karşılaştırmak ortak kararın dayanaklarını görünür kılar, kaynak sorgulamak ise kişinin kendi yargısını gözden geçirmesini sağlar. Bu yarar uzlaşmayla ölçülmez; metin, uzlaşmanın garantisini vermez.",
    ["Zaman kaybı itirazına gerekçeli bir yanıt yazılması", "Yanıtta iki katkının belirtilmesi", "Yanıtta uzlaşma garantisi verilmemesi"]),
  // cE2
  reviewed("create",
    "Sınıfın ortak bir karar alacağı bir konuda felsefi tartışma yürütmesi için kısa bir kılavuz yazınız; kılavuzda gerekçelerin nasıl karşılaştırılacağı belirtilmelidir.",
    "Örnek kılavuz: Her öğrenci gerekçesini bir cümleyle yazar ve kaynağını belirtir. Gerekçeler karşılaştırılır: hangisinin hangi ölçüte dayandığı ve hangi ölçütün tartışmaya açıldığı sorulur. Tartışmanın sonunda dayanaklar görünür kalmış olur; kararın oybirliğiyle mi başka bir ölçütle mi alındığı yazılır. Kılavuz, uzlaşmayı garanti etmemelidir.",
    ["Tartışma için adımlı bir kılavuz yazılması", "Gerekçe karşılaştırma adımının belirlenmesi", "Uzlaşma garantisi verilmemesi"]),
  // cE3
  reviewed("create",
    "Metindekilerden farklı, bireysel bir sorgulama içeren kısa bir durum yazınız; durumun sağladığı katkıyı ve vermediği garantiyi belirtiniz.",
    "Örnek durum: Bir öğrenci sınav öncesi çalışma planını bir arkadaşına gösterir ve arkadaşının “bu planı hangi gerekçeye dayandırıyorsun?” sorusuyla planın gerekçesini yeniden yazar. Katkı, kişinin kendi yargısını gözden geçirmesidir; planın doğru olduğu ya da daha iyi sonuç vereceği garanti edilmez.",
    ["Bireysel sorgulama içeren yeni bir durum yazılması", "Durumun katkısının belirlenmesi", "Doğruluk garantisinin verilmediğinin belirtilmesi"]),
  // cE4
  reviewed("create",
    "Metindeki sınıf tartışmasını bir okul gazetesinin kısa haberi olarak yazınız; haberde hangi katkıların görünür kılındığını belirtiniz.",
    "Örnek haber: Sınıf, kütüphane kullanım kurallarını iki ders saatinde tartıştı ve tek bir öneride birleşemedi. Öğrenciler kararın dayanaklarını kısa bir metinde topladı. Haber, tartışmanın uzun sürmesine rağmen ortak kararın dayanaklarının görünür hâle geldiğini belirtmelidir.",
    ["Tartışma bir gazete haberi biçiminde yazılması", "Haberde görünür kılınan katkının belirtilmesi", "Birleşmemenin haberde olumsuzluk gibi sunulmaması"]),
  // cE5
  reviewed("create",
    "Metindekilerden farklı, felsefi sorgulamanın yararını soran yeni bir soru yazınız ve soruya metne dayanan bir yanıt veriniz; yanıtta uzlaşma garantisi kurulmamalıdır.",
    "Örnek soru: Bir kararı tartışmak, onu değiştirmek için mi gereklidir? Yanıt: Gerekçeleri karşılaştırmak, kararın dayanaklarını görünür kılar; bu, ortak yaşamın kararını geliştirir. Yanıtta uzlaşmanın ya da doğru kararın garantisi verilmemeli; metin bunları vermez.",
    ["Yeni bir yarar sorusunun yazılması", "Yanıtın metindeki katkı bilgisine dayandırılması", "Yanıtta uzlaşma garantisinin kurulmaması"]),
  // cE6
  reviewed("create",
    "Metindekilerden farklı, toplumsal bir sorgulama içeren kısa bir durum yazınız; durumun sağladığı katkıyı ve metindeki sınırı gösteriniz.",
    "Örnek durum: Bir apartman toplantısında oturma düzeni üzerine iki görüş sunulur; komşular gerekçelerini yazılı olarak karşılaştırır, sonuçta bir öneri benimsenir. Katkı, ortak kararın dayanaklarının görünür kılınmasıdır. Sınır: benimsenen önerinin doğru olduğu ya da başka görüşlerin birleşeceği garanti edilmez.",
    ["Toplumsal sorgulama içeren yeni bir durum yazılması", "Durumun dayanak katkısının belirlenmesi", "Metindeki sınırın durumda gösterilmesi"]),
];

export const grade10Unit11Extras: Task[][] = [extras0, extras1, extras2, extras3, extras4];
