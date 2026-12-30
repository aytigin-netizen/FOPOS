import type { Focus, Task } from './philosophy-early-units-2026.ts';
import { task, W } from './philosophy-grade11-units-2026.ts';
import { grade11Unit3 } from './philosophy-grade11-unit3-2026.ts';

// Kaynak: 2026 Felsefe Öğretim Programı s. 59–60, FEL.11.3.2 a–c.
// Öğretmen zenginleştirmesi: özgün görevler; resmî program metni veya alıntı değildir.
// Her bileşene düzey başına altışar görev eklenir (bileşen başına 30). Yeni içerik için öğretmen onayı kaydı oluşturulmaz.
// Bileşen sırası FEL.11.3.2 kaydındaki sırayla birebir aynıdır:
// 0 = felsefi argümanların çözümlenmesi, 1 = görüş ve argüman oluşturulması, 2 = felsefi metin yazılması.
// Alıntı sadakatı: kökte tırnak içinde verilen dört ve daha çok sözcüklük her ifade metinde birebir bulunur.
// Ölçütler: 0, 1 ve 2. bileşende görev köküne özgü kısa etiketler; programın 7 ölçütlü yazım anahtarı (W)
// yalnız 2. bileşenin create düzeyindeki altı görevinde kullanılır.

type Rubric = [string, string, string];
function reviewed(level: Task['level'], stem: string, key: string, rubric: Rubric): Task {
  const criterion = (label: string): [string, string] => [label, label];
  return task(level, stem, key + ' Gerekçeli ve sorunun kapsamına uygun alternatif yanıtlar kabul edilir.', criterion(rubric[0]), criterion(rubric[1]), criterion(rubric[2]));
}
function written(level: Task['level'], stem: string, key: string, extended = false): Task {
  return task(level, stem, key + ' Ölçütleri karşılayan gerekçeli ve kapsama uygun alternatif yanıtlar kabul edilir.', W[0], W[1], W[2], extended ? 'extended' : undefined);
}
// 2. bileşende programın 7 ölçütlü yazım anahtarı (W) yalnız create düzeyindeki görevlerde taşınır;
// diğer düzeyler görev köküne özgü kısa etiketleri kullanır.
function composed(level: Task['level'], stem: string, key: string, rubric: Rubric): Task {
  const criterion = (label: string): [string, string] => [label, label];
  return task(level, stem, key + ' Ölçütleri karşılayan gerekçeli ve kapsama uygun alternatif yanıtlar kabul edilir.', criterion(rubric[0]), criterion(rubric[1]), criterion(rubric[2]));
}

// ---------- BİLEŞEN 0: akıl-inanç ilişkisiyle ilgili felsefi argümanların çözümlenmesi ----------
const extras0: Task[] = [
  // uA1
  reviewed("understand",
    "Augustinus’un alıntısındaki “önce” sözcüğü, inanç ile anlamayı hangi türden bir öncelik ilişkisiyle bağladığını açıklayınız; bu bağlantının notun hangi bilgisiyle uyumlu olduğunu belirtiniz.",
    "Sözcük, inancın anlamadan önce gelmesi gerektiğini bildirir; yani sıralama kurar. Notta inanç anlamaya açılan bir başlangıç olduğundan bu öncelik, anlamayı dışlayan bir yön değildir. Yalnız “önce” ifadesinin kendisi, anlamanın gereksiz olduğunu göstermez.",
    ["“Önce” sözcüğünün kurduğu öncelik ilişkisinin açıklanması",
     "Sıralamanın anlamayı dışlama anlamına gelmediğinin gösterilmesi",
     "Açıklamanın notun bilgi notuna bağlanması"]),
  // uA2
  reviewed("understand",
    "Gazali’nin notunda güvenin “yeniden” kazanılmasından söz edilmesi, bu güvenin başlangıçta hiç bulunmadığı anlamına mı gelir? Açıklayınız; cevabınızı metindeki bilgiye dayandırınız.",
    "“Yeniden” ifadesi, güvenin bir kez kurulmuş olup sonradan kaybedildiğini ima eder; güvenin hiç bulunmadığı anlamına gelmez. Notta güvenin yeniden kazanılması aydınlanmaya bağlanır ve aklın ilkeleri yeniden kabul edilebilir görünür. Böylece güvenin kaynağı ile güvenilen ilkeler ayrı şeyler olarak gösterilir.",
    ["Güvenin önceden var olduğu yönündeki okumanın açıklanması",
     "Yeniden kazanma ile ilk kez kurma arasındaki farkın gösterilmesi",
     "Açıklamanın metindeki güven kaynağı bilgisiyle ilişkilendirilmesi"]),
  // uA3
  reviewed("understand",
    "Kierkegaard’ın notundaki söz, Johannes de silentio adlı anlatıcının konuşmasıdır. Bu sözü anlamak için neleri birbirinden ayırt etmek gerektiğini açıklayınız.",
    "Önce sözün içeriği, sonra onu söyleyenin konumu ve anlatıcının metindeki işlevi ayırt edilmelidir. Notta anlatıcı, inancı düşüncenin kuşatamadığı bir paradoks olarak ele alır. Sözün bir karaktere ait olması, onun bir genel yasa gibi okunmasını gerektirmez; not da bu yönde bir sınır koyar.",
    ["Sözün içeriği ile onu söyleyenin konumunun ayrılması",
     "Notta anlatıcıya verilen rolün doğru belirtilmesi",
     "Karakterin konuşmasından bir genel yasa çıkarılmaması"]),
  // uA4
  reviewed("understand",
    "Metinde her düşünürün alıntısından sonra bir bilgi notu verilmiştir. Bu notların okuma ve çözümleme sırasındaki işlevini açıklayınız; Augustinus’un notundan bir örnek getiriniz.",
    "Bilgi notları, alıntının anlamını sınırlar ve hangi okumanın mümkün olduğunu gösterir. Augustinus’un notunda, anlamanın gereksiz olduğu yönünde bir yargının metinde bulunmadığı belirtilir; not, alıntının aklı dışlayan bir yönde okunmasını engeller. Böylece çözümleme, notun izin verdiği yargıyla sınırlı kalır.",
    ["Bilgi notlarının alıntıyı sınırlandıran işlevinin açıklanması",
     "Augustinus’un notundan doğru bir örnek getirilmesi",
     "Çözümlemenin notun izin verdiği yargıyla sınırlı tutulması"]),
  // uA5
  reviewed("understand",
    "Metnin sonundaki inceleme sorusu hangi iki kavramı içerir ve hangi varsayımı taşır? Sorunun biçimini inceleyiniz.",
    "İnceleme sorusu, inancın temellendirilmesinde aklın ve gönlün rolünü sorar. Soru, her iki kavramın da bir role sahip olduğu ve rollerin birbirine göre belirlenebileceği varsayımını taşır; bu varsayım, sorunun tek bir doğru cevabı olduğu anlamına gelmez. Soruyu bir notların özeti olarak okumak, metnin asıl işlevini gözden kaçırır.",
    ["Soruda geçen iki kavramın belirlenmesi",
     "Sorunun taşıdığı varsayımın ortaya konması",
     "Sorunun tek doğru cevap isteyen bir sınav sorusu olmadığının gösterilmesi"]),
  // uA6
  reviewed("understand",
    "Metin, notların üç düşünürün bütün görüşlerini kapsamadığını söylemektedir. Bu sınırlamanın, bir argüman çözümlemesinde ne tür bir sorumluluk doğurduğunu açıklayınız.",
    "Sınırlama, notların yalnız alıntı ve bilgi notlarından oluştuğunu gösterir. Bu yüzden çözümlemede düşünürün başka bir görüşüne ilişkin yargı kurulamaz; kurulabilecek yargı, metinde bulunan ifadelerin ne anlama geldiğiyle sınırlıdır. Bütün görüşlere ilişkin iddialar ayrıca kaynakla doğrulanmalıdır.",
    ["Notların kapsamının sınırlı olduğunun gösterilmesi",
     "Bütün görüşlere ilişkin yargı kurulamayacağının belirtilmesi",
     "Çözümlemenin metinle sınırlı tutulması gerektiğinin açıklanması"]),
  // pA1
  reviewed("apply",
    "Bir okul panosundaki yazı şunu ileri sürer: akıl her şeyi kanıtlayabildiği için, inanmak için gerekçe aramak gereksizdir. Bu yazıdaki argümanı öncül, sonuç ve örtük öncül olarak çözümleyiniz.",
    "Öncül: akıl her şeyi kanıtlayabilir. Sonuç: inanmak için gerekçe aramak gereksizdir. Örtük öncül: gerekçe aramanın yalnız akla dayalı kanıtlamaya dayandığı. Notlardaki ayrım bu örtük öncülü sınırlar: aklın ilkeleri yeniden kabul edilebilir göründüğü kadar, güvenin yeniden kazanılması aydınlanmaya da bağlanabilir. Yani gerekçesizlik, aklın gücünden değil güvenin kaynağının ne olduğundan çıkar.",
    ["Argümanın öncül ve sonuç olarak ayrılması",
     "Örtük öncülün açıkça adlandırılması",
     "Notlardaki güven ayrımının çözümlemeye katılması"]),
  // pA2
  reviewed("apply",
    "Bir ders kitabının özeti şöyle yazıyor: Gazali, aklın işe yaramadığını savunur. Özeti metindeki Gazali notuyla karşılaştırın; notun hangi yönde bir sınır koyduğunu yazınız.",
    "Özet, notta bulunmayan bir yargıyı notun varmış gibi aktarmaktadır. Not, aklın ilkelerini bütünüyle reddetmediğini belirtir ve güvenin yeniden kazanılmasının aydınlanmaya bağlandığını ekler. Notun koyduğu sınır şudur: aklın ilkeleri yeniden kabul edilebilir görünür, ama güvenin kaynağı yalnız kanıt kurmakla açıklanmaz.",
    ["Özetteki yargının metinde bulunmadığının gösterilmesi",
     "Notun aklın ilkelerini koruyan yönünün belirtilmesi",
     "Güvenin kaynağı ile aklın kullanımının ayrılması"]),
  // pA3
  reviewed("apply",
    "Bir öğrenci şunu yazıyor: Kierkegaard’ın anlatıcısı inancı paradoks saydığına göre, hiçbir inanç akılla sınanamaz. Bu çıkarımı çözümleyiniz; eksik olan örtük öncülü adlandırınız.",
    "Çıkarım, anlatıcının inancı paradoks saydığı yargısına dayanır; ancak bu yargıdan, hiçbir inancın akılla sınanamayacağı sonucu kendiliğinden çıkmaz. Eksik örtük öncül, düşüncenin kuşatamadığı her şeyin akılla sınanamayacağıdır. Not, bunun her gerekçesiz iddianın doğru olduğu anlamına gelmediğini de belirtir; bu nedenle sınırlı bir sınama ile inancın tümüyle sınanamazlığı birbirine karıştırılmamalıdır.",
    ["Çıkarımın dayandığı yargının belirlenmesi",
     "Eksik örtük öncülün açıkça adlandırılması",
     "Notun koyduğu sınırın çözümlemeye katılması"]),
  // pA4
  reviewed("apply",
    "Bir grup öğrenci, Augustinus’un notunu şu gerekçeyle savunuyor: anlamaya başlamadan önce inanmak gerektiği için, anlamaya hiç gerek yoktur. Notun başlangıç ile amaç arasında kurduğu ilişkiyi kullanarak bu gerekçeyi çözümleyiniz.",
    "Gerekçe, notun verdiği sıralamayı bir gereksizlik sonucuna dönüştürmektedir. Notta inanç, anlamaya açılan bir başlangıç olarak sunulur; başlangıç, ulaşılacak amaç yerine geçmez. Doğru okuma şudur: inanç aramayı başlatır, anlamayı gereksiz kılmaz. Notta anlamanın gereksiz olduğu yönünde bir yargı bulunmaz.",
    ["Gerekçedeki sonucun notu aşıp aşmadığının gösterilmesi",
     "Başlangıç ile amaç arasındaki ilişkinin doğru kurulması",
     "Notun izin vermediği yargının dışlanması"]),
  // pA5
  reviewed("apply",
    "Bir kişi, yakınının verdiği bilgiyi doğru kabul ederken şunu söyler: bu bilginin doğruluğu, tanıdığımın daha önce doğru bilgi vermesiyle açıklanır. Gazali’nin notundaki güven ayrımını bu duruma uygulayın; hangi noktada durmanız gerektiğini belirtiniz.",
    "Durumda güvenin kaynağı, tanıdığın geçmiş doğruluğudur; bu, güvenilen şeyin kendisinden ayrı bir kaynaktır. Notta da güvenin kaynağı ile güvenilen ilkeler ayrıdır: ilkeler yeniden kabul edilebilir görünür, ama güvenin yeniden kazanılması aydınlanmaya bağlanır. Uygulama şu noktada durur: tanıdığın güvenilirliği makul bir gerekçedir, ancak bilginin doğruluğunu tek başına kanıtlamaz.",
    ["Durumda güvenin kaynağının belirlenmesi",
     "Nottaki güven ayrımının duruma uygulanması",
     "Uygulamanın sınırının belirtilmesi"]),
  // pA6
  reviewed("apply",
    "Bir yazar şunu ileri sürer: düşünmenin sona erdiği yerde başlayan şey, artık düşünceyle değerlendirilemez. Bu yargıyı metindeki anlatıcı notuna dayanarak yeniden kurunuz; yargının hangi bölümünü desteklediğini belirtiniz.",
    "Yeniden kuruluş: Öncül: inanç tam da düşünmenin sona erdiği yerde başlar. Sonuç: inanç, düşünceyle değerlendirilemez. Desteklenen bölüm, düşüncenin bir sınırına işaret eden ilk yargıdır. Desteklenmeyen bölüm, değerlendirmenin tümüyle kalktığı sonucudur; not, aklın hiçbir rol oynamadığını söylemez, yalnız inancın düşüncenin kuşatamadığı bir paradoks olarak ele alındığını belirtir.",
    ["Yargının öncül ve sonuç olarak yeniden kurulması",
     "Notun desteklediği bölümün gösterilmesi",
     "Desteklenmeyen bölümün ve eksik öncülün belirlenmesi"]),
  // hA1
  reviewed("analyze",
    "Augustinus’un notundaki bilgi notu olmasaydı, alıntının nasıl okunabileceğini düşününüz: notun metne eklenmesi, alıntının hangi yönde okunmasını engellemiştir? Gerekçenizi belirtiniz.",
    "Not olmasaydı alıntı, inancın anlamayı gereksiz kıldığı yönde okunabilirdi. Not, inancın anlamaya açılan bir başlangıç olduğunu söyleyerek bu okumanın önünü keser; yani not yalnız açıklama değil, bir okuma sınırıdır. Böylece alıntının kendisi ile notun birlikte kurduğu anlam, tek başına alıntıdan çıkarılamaz.",
    ["Notun olmadığı durumdaki okumanın belirlenmesi",
     "Notun okumayı sınırlayan işlevinin gösterilmesi",
     "Not ile alıntının birlikte oluşturduğu anlamın ayrılması"]),
  // hA2
  reviewed("analyze",
    "Gazali’nin alıntısı ile bilgi notu arasındaki ilişkiyi çözümleyiniz: not, alıntının bildirdiği yargıyı doğruluyor mu, sınırlıyor mu, yoksa genişletiyor mu? Cevabınızı gerekçelendiriniz.",
    "Alıntı, aklın ilkelerinin yeniden kabul edilebilir göründüğünü bildirir. Not, bu bildirimi hem sınırlar hem genişletir: yeniden kabulün nedeni yalnız bir kanıt kurmak değil, gönle verilen aydınlanmadır; ama not aklın ilkelerini bütünüyle reddetmez. Yani not, alıntının yargısını korurken ona bir açıklama ve bir sınır ekler.",
    ["Alıntı ile not arasındaki ilişkinin niteliğinin belirlenmesi",
     "Notun koruduğu yargının gösterilmesi",
     "Notun eklediği açıklama ve sınırın ayrılması"]),
  // hA3
  reviewed("analyze",
    "Üç notu, akla verilen rol bakımından ortak bir eksende karşılaştırın: her notta akıl nereye konumlandırılmıştır? Karşılaştırmanın dayanağını belirtiniz.",
    "Augustinus’ta akıl, inancın ulaştığı amaçtır. Gazali’de aklın ilkeleri korunur, ancak güvenin kaynağı başka yerde aranır. Kierkegaard’ın anlatıcısında ise düşünce bir sınırı gösterir; inanç, düşüncenin kuşatamadığı bir paradoks olarak ele alınır. Ortak eksen, aklın inanç karşısındaki konumudur; bu konum üç notta aynı değildir.",
    ["Her notta akla verilen rolün doğru belirlenmesi",
     "Notların ortak eksende karşılaştırılması",
     "Karşılaştırmanın metindeki ifadelerle dayandırılması"]),
  // hA4
  reviewed("analyze",
    "Metnin inceleme sorusunun taşıdığı varsayımları çözümleyiniz: soru, akıl ile gönlün rollerinin ne tür bir bölüşüm içerdiği varsayımında mıdır?",
    "Soru, aklın ve gönlün rollerini ayrı ayrı sorar; bu, rollerin birbirine karıştırılamayacağı ve birinin diğerinin yerine geçemeyeceği varsayımını taşır. Notlar bu varsayımı sınırlar: Augustinus’ta inanç anlamaya açılan bir başlangıçtır, Gazali’de güvenin kaynağı aydınlanmayla ilişkilidir. Yani sorunun bölüşüm varsayımı, notlardaki rollerin birbirini dışladığı anlamına gelmez.",
    ["Sorunun taşıdığı bölüşüm varsayımının gösterilmesi",
     "Notların bu varsayımı nasıl sınırladığının açıklanması",
     "Rollerin birbirini dışladığı yorumunun eleştirilmesi"]),
  // hA5
  reviewed("analyze",
    "Augustinus’un alıntısındaki öncelik, yalnız zaman sırası olarak mı okunmalıdır? Sıralama ile gerekçe arasındaki ilişkiyi çözümleyiniz.",
    "Sıralama okuması, yalnız bir zaman ilişkisi kurar ve tek başına gerekçe üretmez. Not, inancın anlamaya açılan bir başlangıç olduğunu belirterek ilişkiye bir yön verir: inanç aramayı başlatır. Böylece öncelik, yalnız kronolojik bir sıra değil, anlamaya giden yolda bir konumdur; ancak bu konum anlamayı gereksiz kılmaz.",
    ["Sıralama okumasının sınırlarının belirlenmesi",
     "Notun önceliğe verdiği yönün açıklanması",
     "Önceliğin anlamayı dışlamadığının gösterilmesi"]),
  // hA6
  reviewed("analyze",
    "Kierkegaard’ın notundaki söz bir anlatıcıya aittir. Anlatıcının konuşması ile düşünürün kendi görüşü arasındaki fark, bu sözü temellendirme yolumuzu nasıl etkiler? Çözümleyiniz.",
    "Anlatıcı bir karakterdir; bu yüzden sözün kabul edilmesi, onu bir kanıt gibi sunmamayı gerektirir. Not, anlatıcının inancı paradoks saydığını ve bunun her gerekçesiz iddianın doğru olduğu anlamına gelmediğini belirtir. Temellendirme yolu, sözün içeriğini notun verdiği bilgilerle karşılaştırmaktır; karakterin konuşması tek başına bir yargının doğruluğunu göstermez.",
    ["Anlatıcı ile düşünürün konumlarının ayrılması",
     "Notun anlatıcıya ilişkin sınırının gösterilmesi",
     "Sözü temellendirme yolunun belirlenmesi"]),
  // dA1
  reviewed("evaluate",
    "Bir yorum şunu ileri sürer: Gazali’nin notunda akıl, güvenin kaynağı olmaktan çıkarılmıştır. Bu yorumu metindeki bilgiye dayanarak değerlendiriniz; yorumun güçlü ve zayıf yanını belirtiniz.",
    "Güçlü yan: Not, güvenin yeniden kazanılmasının yalnız bir kanıt kurmaya bağlanmadığını, gönle verilen aydınlanmaya bağladığını belirtir; bu, aklın güvenin kaynağı olmadığı yönünde bir yargıyı destekler. Zayıf yan: Not aynı anda aklın ilkelerinin yeniden kabul edilebilir göründüğünü ve aklın ilkelerini bütünüyle reddetmediğini belirtir. Yorumun, aklın hiçbir rolü olmadığı biçiminde genişletilmesi notla uyuşmaz.",
    ["Yorumun desteklenen yönünün gösterilmesi",
     "Yorumun aşırı genişletilen yönünün sınırlanması",
     "Değerlendirmenin notun iki bilgisiyle gerekçelendirilmesi"]),
  // dA2
  reviewed("evaluate",
    "Bir okuma kitapçısı şunu yazıyor: Kierkegaard’ın anlatıcısının inancı paradoks sayması, inancın akıla karşı bir savunmasıdır. Bu okumayı metindeki notla ilişkilendirerek değerlendiriniz.",
    "Okuma, anlatıcının inancı paradoks saydığını doğru aktarır; ancak paradoksun bir savunma stratejisi olduğu, notta verilmez. Not, inancın düşüncenin kuşatamadığı bir paradoks olduğunu ve bunun her gerekçesiz iddianın doğru olduğu anlamına gelmediğini belirtir. Savunma okumasının dayandığı örtük öncül, paradoksun akla karşı bir konum alışıdır; bu öncül notta bulunmaz, ayrıca gerekçelendirilmelidir.",
    ["Okumanın doğru aktardığı yargının belirlenmesi",
     "Eksik örtük öncülün gösterilmesi",
     "Notun koyduğu sınırın değerlendirmeye katılması"]),
  // dA3
  reviewed("evaluate",
    "Metnin yöntem önerisi, argümanların öncül, sonuç ve örtük öncüller bakımından çözümlenebilmesidir. Bu yöntemi, neyi sağladığı ve neyi sağlamadığı bakımından değerlendiriniz.",
    "Yöntem, bir yargının hangi parçalara dayandığını görünür kılar ve metinde açıkça yazılmayan örtük öncülleri ortaya çıkarabilir. Ancak metin, çözümlemenin görüşlerden birinin doğru olduğunu kanıtlamadığını belirtir. Yöntem bu nedenle değerlendirme aracıdır; doğruluk ölçütü değildir.",
    ["Yöntemin sağladığı kazanımın belirtilmesi",
     "Yöntemin kanıtlamadığı şeyin gösterilmesi",
     "Değerlendirmenin metindeki sınırla ilişkilendirilmesi"]),
  // dA4
  reviewed("evaluate",
    "Metindeki bilgi notlarının, okuru yorumlamaya zorlamak için konulduğu ileri sürülebilir. Bu yorumu, notların metindeki işlevi bakımından değerlendiriniz.",
    "Notlar, alıntıların anlamını sınırlar ve belirli okumaları kapatır; bu, okuru yönlendirmektir. Ancak notların amacı bir yargıyı dayatmak değil, çözümlemenin sınırını göstermektir. Augustinus’un notu anlamanın gereksiz olmadığını belirtir; Gazali’nin notu aklın ilkelerinin reddedilmediğini; Kierkegaard’ın notu ise anlatıcının paradoksunun her şeyi doğrulamadığını. Yorum, bu işlevi olduğundan daha dar ya da daha geniş göstermeye eğilimlidir.",
    ["Notların yönlendirme işlevinin gösterilmesi",
     "Notların yargı dayatma ile sınır gösterme arasındaki yerinin ayrılması",
     "Yorumun üç nota göre gerekçelendirilmesi"]),
  // dA5
  reviewed("evaluate",
    "Bir yorum şunu savunur: üç düşünür de aynı soruyu çözümlediği için görüşleri de aynıdır. Bu savunmayı metindeki bilgilere dayanarak değerlendiriniz.",
    "Savunma, ortak sorunun (akıl-inanç ilişkisi) varlığını, görüşlerin özdeşliğine kanıt sayar. Notlarda roller farklılaşır: Augustinus’ta inanç anlamaya açılan bir başlangıçtır, Gazali’de güvenin kaynağı aydınlanmayla ilişkilidir, Kierkegaard’ın anlatıcısında ise inanç paradoksal olarak ele alınır. Ayrıca notlar, dönem ve gelenek farkları korunur. Ortak soru, ortak görüşü doğrulamaz.",
    ["Ortak soru ile ortak görüş arasındaki geçersiz geçişin gösterilmesi",
     "Notlardaki farklı rollerin karşılaştırmaya katılması",
     "Dönem ve gelenek farklarının korunması"]),
  // dA6
  reviewed("evaluate",
    "Şu yargıyı değerlendiriniz: Kierkegaard’ın anlatıcısı inancı düşüncenin kuşatamadığı bir paradoks saydığı için, o düşünür düşünceye hiç değer vermez. Yargının güçlü ve zayıf yanlarını belirtiniz.",
    "Güçlü yan: Anlatıcının inancı paradoks sayması, düşüncenin inancı tam olarak kapsayamadığına işaret eder. Zayıf yan: Not, anlatıcının bu anlatımının her gerekçesiz iddianın doğru olduğu anlamına gelmediğini belirtir; dolayısıyla düşünceye değer vermeme yargısına geçiş için ek bir öncül gerekir. Notta böyle bir yargı bulunmaz.",
    ["Yargının desteklenen yönünün belirtilmesi",
     "Geçişin gerektirdiği ek öncülün gösterilmesi",
     "Notun sınırlamasının değerlendirmeye katılması"]),
  // yA1
  reviewed("create",
    "Üç notu birlikte düşünerek, aklın inanç içindeki yerini belirleyen tek cümlelik bir ara sonuç yazınız; her bölümünü hangi notla desteklediğinizi belirtiniz.",
    "Örnek ara sonuç: Aklın inanç içindeki yeri, düşüncenin sınırına kadar gider; sınırın ötesinde inanç, anlamaya açılan bir başlangıç ve gönle verilen aydınlanma olarak ortaya çıkar. Augustinus başlangıç, Gazali aydınlanma ve güvenin kaynağı, Kierkegaard’ın anlatıcısı ise düşüncenin sınırı yönünde destek verir. Tek cümlelik ara sonuçlar, her biri bir notla gerekçelendirilen başka ara sonuçlar kabul edilir.",
    ["Tek cümlelik ara sonucun yazılması",
     "Cümlenin her bölümünün hangi nota dayandığının gösterilmesi",
     "Ara sonucun notların sınırlarını aşmaması"]),
  // yA2
  reviewed("create",
    "Augustinus’un notundaki başlangıç anlayışını bir karşı örnek yardımıyla sınayın: hangi durumda önce inanmak, anlamayı başlatmak yerine anlamayı durdurur? Örneğinizi açıklayınız.",
    "Örnek: Bir kişi, çevresinin kendisine verdiği bir inancı, doğruluğunu sorgulamadan bir dünya görüşü hâline getirir; burada inanç aramayı başlatmak yerine başka soruların sorulmasını durdurur. Karşı örnek, başlangıç kavramının kendiliğinden yeterli olmadığını gösterir; notta inancın anlamaya açılan bir başlangıç olduğu belirtilir, ama bu koşul her zaman sağlanmış sayılmaz.",
    ["Karşı örneğin yazılması ve açıklanması",
     "Örnekle notun başlangıç anlayışı arasındaki ilişkinin gösterilmesi",
     "Örneğin notta olmayan bir genelleme yapmadan sınırlandırılması"]),
  // yA3
  reviewed("create",
    "Kierkegaard’ın anlatıcısının paradoks anlatımından yararlanarak, inancın kişisel boyutunu bir gündelik karar örneğinde gösteren kısa bir senaryo yazınız; senaryoda hangi önce-sonra ilişkisinin kurulduğunu belirtiniz.",
    "Örnek senaryo: Bir kişi, yakınının hastalığıyla ilgili olarak doktorun açıklamasından önce bir iyileşme beklentisini benimser ve bu beklentiyi daha sonra doktorun verileriyle karşılaştırır. Kurulan ilişki şudur: beklenti önce, açıklamaya dayalı değerlendirme sonra gelir; ama değerlendirme mümkün olduğunda inanç boşa çıkmış sayılmaz. Başka senaryolar, inanç ile düşünce arasında kurulan önce-sonra ilişkisini açıkça gösterdiği ölçüde kabul edilir.",
    ["Gündelik karara dayalı senaryonun yazılması",
     "Kurulan önce-sonra ilişkisinin belirlenmesi",
     "Senaryonun metindeki paradoks anlatımıyla ilişkilendirilmesi"]),
  // yA4
  reviewed("create",
    "Sunum için aklın inanç karşısındaki yeri başlıklı bir slayt taslağı hazırlayınız: başlığın altında notlardan çıkarılabilecek üç yargı ve her birinin dayanağı yer alsın.",
    "Örnek taslak: Başlık: Aklın İnanç Karşısındaki Yeri. Birinci yargı: İnanç, anlamaya açılan bir başlangıçtır; dayanak, Augustinus’un bilgi notu. İkinci yargı: Güvenin kaynağı aydınlanmayla ilişkilidir, ama aklın ilkeleri korunur; dayanak, Gazali’nin bilgi notu. Üçüncü yargı: Düşünce inancı tam olarak kuşatamaz; dayanak, Kierkegaard’ın notundaki anlatıcı. Her yargının dayanağı yalnız metindeki bilgilere bağlanır.",
    ["Üç yargının madde hâlinde yazılması",
     "Her yargının dayanağının notla eşleştirilmesi",
     "Yargıların metindeki sınırları aşmaması"]),
  // yA5
  reviewed("create",
    "Gazali’nin notundaki güven ile Kierkegaard’ın anlatıcısının paradoksu arasında bir “ya da” ilişkisi kurunuz: bu okuma hangi yargıyı destekler, hangi yargıyı desteklemez?",
    "Örnek ilişki: Ya güvenin kaynağı aydınlanmadır ve aklın ilkeleri korunur, ya da güven yalnız aklın ilkelerine dayanır. İkinci dal, notla bağdaşmaz; ancak “ya da” ilişkisi bir aralar seçeneği kurarken notlardaki farklı vurguları birbirine dönüştürme riski taşır. Bu yüzden desteklenen yargı, aklın ilkelerinin korunduğu ve güvenin kaynağının başka olduğudur; güvenin aydınlanmayla kurulması ve paradoksal anlatım ise birbirinin yerine geçmez.",
    ["İki not arasındaki seçenek ilişkisinin açıkça kurulması",
     "Desteklenen ve desteklenmeyen yargıların ayrılması",
     "İlişkinin notlardaki farklı vurguları özdeşleştirmemesi"]),
  // yA6
  reviewed("create",
    "Bu notların çözümlemesinde kullanılabilecek, metinde açıkça verilmeyen bir değerlendirme ölçütü öneriniz; bu ölçütü Gazali’nin notuna uygulayın.",
    "Örnek ölçüt: Bir notun yargısı, metinde verilen bir bilgiyi aşmıyor mu, denetlenebilir. Uygulama: Gazali’nin notu, aklın ilkelerinin yeniden kabul edilebilir göründüğünü ve bütünüyle reddedilmediğini belirtir; notta yer almayan, aklın hiçbir işe yaramadığı yargısı bu ölçüte göre aşırıdır. Başka ölçütler, metindeki bilgilere uygulanabilirlikleri ölçüldüğünde kabul edilir.",
    ["Yeni bir değerlendirme ölçütünün açıkça önerilmesi",
     "Ölçütün Gazali’nin notuna uygulanması",
     "Uygulamanın metindeki bir bilgiye dayandırılması"]),
];

// ---------- BİLEŞEN 1: akıl-inanç ilişkisiyle ilgili görüş ve argüman oluşturulması ----------
const extras1: Task[] = [
  // uB1
  reviewed("understand",
    "Augustinus’un alıntısı tek başına bir argüman mıdır? Bir yargıyı argümana dönüştürmek için metinden hangi bilgilere ihtiyaç olduğunu açıklayınız.",
    "Alıntı, bir yargıdır: inanç anlamadan önce gelmelidir. Argüman olması için bu yargının yanına bir gerekçe ve bir bağlantı gerekir. Metin bu bağlantıyı sağlar: inanç anlamaya açılan bir başlangıçtır. Ancak alıntının tek başına yeterli olmaması, metnin yargıyı desteklemediği anlamına gelmez; metin, argümanı kuracak malzemeyi verir.",
    ["Alıntının yargı olarak niteliğinin belirlenmesi",
     "Argüman için gereken gerekçe ve bağlantının açıklanması",
     "Metnin argüman kurulacak malzeme sağladığının gösterilmesi"]),
  // uB2
  reviewed("understand",
    "Metindeki notlar bir görüşün doğruluğunu değil, tutarlılığını gösterir. Bu ayrımı kendi cümlelerinizle açıklayınız ve bir örnek veriniz.",
    "Tutarlılık, bir görüşün iç bütünlüğüdür: kabul edilen öncüllerin ve çıkarılan sonucun birbirine uyması. Doğruluk ise görüşün gerçekliğiyle ilgilidir. Örnek: Augustinus’un notuna göre inancın anlamaya açılan bir başlangıç olduğu görüşü kendi içinde tutarlıdır; ama bu görüşün doğru olduğu, çözümlemeden anlaşılmaz. Aynı ayrım, argümanınızın güçlü olması için tek başına yeterli değildir.",
    ["Tutarlılık ile doğruluk kavramlarının ayrılması",
     "Metne dayalı bir örneğin verilmesi",
     "Ayrımın öğrencinin kendi argümanına uygulanması"]),
  // uB3
  reviewed("understand",
    "Şu görüşü değerlendiriniz: akıl inancın yerini tutamaz, çünkü inanç kişinin yaşamını düzenleyen bir bağlanmadır. Bu görüşün hangi tür bir argüman olduğunu ve hangi varsayımı taşıdığını açıklayınız.",
    "Görüş, öncül ve sonuç biçimindedir: öncül, inancın yaşamı düzenleyen bir bağlanma olduğudur; sonuç, aklın onun yerini tutamayacağıdır. Varsayım, aklın yalnız kanıt ve akılla ölçülebilir işler yaptığıdır. Metindeki notlar bu varsayımı sınırlar: Gazali aklın ilkelerini bütünüyle reddetmez, Kierkegaard’ın anlatıcısı ise inancın düşüncenin kuşatamadığı bir paradoks olduğunu belirtir. Yani görüş, metinle tamamen çelişmez.",
    ["Öncül ve sonucun görüşten ayrılması",
     "Görüşün taşıdığı varsayımın belirlenmesi",
     "Notların bu varsayımı sınırladığının gösterilmesi"]),
  // uB4
  reviewed("understand",
    "Metindeki notları kullanırken hangi yanlış anlamalardan kaçınılmalıdır? Örnek olarak, notun düşünürün bütün görüşlerini anlattığı yönündeki okumayı çözümleyiniz.",
    "Notlar, yalnız alıntı ve bilgi notlarından oluşur; metin bunların düşünürün bütün görüşlerini kapsamadığını belirtir. Bu yüzden notun bir görüşü çözümlemek, o görüşü benimsemekle aynı değildir; hatta notun dışındaki bir yargıyı notun görüşü gibi sunmak hatadır. Doğru kullanım, notta bulunan ifadeye dayanarak sınırlı bir yargı kurmaktır.",
    ["Notun kapsamı ile düşünürün bütün görüşlerinin ayrılması",
     "Çözümlemenin benimsemekle eşleştirilmemesi",
     "Doğru kullanımın somut biçiminin gösterilmesi"]),
  // uB5
  reviewed("understand",
    "Metinde her argümanın bir varsayıma dayandığı ve itiraza açık olduğu belirtilir. Bu iki ifadenin bir argüman kurma çalışmasındaki anlamını açıklayınız.",
    "Varsayıma dayanma, argümanın görünmeyen bir kabule bağlı olduğunu gösterir; bu kabul yazıya geçirilmediğinde argüman eksik kalır. İtiraza açıklık, argümanın başka bir görüş tarafından sorgulanabileceğini ve savunmanın gerekli olduğunu belirtir. Metindeki notlar böyle bir savunmayı hazırlar: her not, kendi yargısının sınırını da verir ve o sınır itirazın kaynağı olur.",
    ["Varsayım kavramının anlamının açıklanması",
     "İtiraza açıklığın argüman kurma çalışmasındaki yerinin belirtilmesi",
     "Notların sağladığı savunma alanının gösterilmesi"]),
  // uB6
  reviewed("understand",
    "Metnin sonundaki inceleme sorusu, kendi argümanınız için nasıl kullanılabilir? Bu sorudan yararlanarak bir argüman kurma için hangi iki kavramı kullanmanız gerektiğini belirtiniz.",
    "Soru, aklın ve gönlün rollerini sorar; bu iki kavram, argümanınızın hem öncül hem sonuç tarafında kullanılabilir. Argüman kurma biçimi şöyle olabilir: inancın temellendirilmesinde aklın sınırlı bir rolü vardır ve gönül, anlamanın ötesinde bir güven sağlar. Bu kurulum, sorunun içeriğine dayanır; soru, tek başına doğru cevabı vermez.",
    ["Sorunun argüman kurma için nasıl kaynak olabileceğinin açıklanması",
     "İki kavramın belirlenmesi",
     "Soru ile cevabın birbirine karıştırılmaması"]),
  // pB1
  reviewed("apply",
    "İnancın temellendirilmesinde ya akıl ya gönül etkili olduğunu söyleyen bir ikilem kurunuz; metindeki hangi bilgi bu ikilemin bir dalını zayıflatır?",
    "İkilem şöyle kurulabilir: İnanç ya akılla temellendirilir ya da gönle verilen aydınlanmayla; bu iki yoldan başka bir yol yoktur. Metindeki bilgi ikilemin bir dalını zayıflatır: Güvenin yeniden kazanılması yalnız bir kanıt kurmaya değil aydınlanmaya bağlanmış olsa da aklın ilkeleri korunmuştur. Yani iki dal, birbirini dışlayan iki yol olarak değil, birlikte işleyen iki yön olarak kurulmalıdır.",
    ["İkilemin iki dalıyla açıkça kurulması",
     "Metindeki bilginin hangi dalı neden zayıflattığının gösterilmesi",
     "İkilemin dalının doğru biçimde yeniden kurulması"]),
  // pB2
  reviewed("apply",
    "Aklın inancı temellendirmesinin mümkün olup olmadığına ilişkin bir argüman kurunuz; argümanınızın hangi öncülü Gazali’nin notundan, hangi öncülü ise metinde bulunmayan bir varsayımdan aldığını belirtiniz.",
    "Örnek argüman: Öncül 1: Aklın ilkeleri yeniden kabul edilebilir göründüğüne göre akıl inancın değerlendirilmesinde rol oynayabilir. Öncül 2: Güvenin kaynağı aydınlanmayla ilişkilidir. Sonuç: Akıl, inancın tamamını temellendiremez ama rolü vardır. Metinden alınan öncüller bunlardır. Metinde bulunmayan varsayım, inancın tamamının akıyla değerlendirilebileceği ve bu değerlendirmenin anlamlı olduğudur; bu varsayım ayrıca gerekçelendirilmelidir.",
    ["Argümanın en az bir öncül ve bir sonuçla açık kurulması",
     "Metinden alınan öncülün metinde bulunmayan varsayımdan ayrılması",
     "Varsayımın gerekçelendirilmesi gerektiğinin belirtilmesi"]),
  // pB3
  reviewed("apply",
    "Kendi inançla ilgili bir kararınızı (örneğin bir sınav sonucuna ilişkin bir inancınızı) destekleyen kısa bir argüman kurunuz; argümanınızda akıl ve gönül kavramlarını metindeki anlamlarıyla kullanınız.",
    "Örnek: Öncül: Sonuçtan emin olmadığım hâlde, metindeki yaklaşımı bir başlangıç olarak kullanmak istiyorum. Sonuç: Sınav sonucunu beklerken bu inancı, aklın bütün işini bırakması anlamında değil, bir gerekçe sormadan önce bir yön bulmuş olmak anlamında taşıyorum. Argüman, Augustinus’un başlangıç vurgusuna dayanır. Başka kararlara dayanan, metindeki kavramları yerinde kullanan argümanlar kabul edilir.",
    ["Kişisel karara ilişkin argümanın öncül ve sonuçla kurulması",
     "Akıl ve gönül kavramlarının metindeki anlamlarıyla kullanılması",
     "Argümanın metindeki bir nota bağlanması"]),
  // pB4
  reviewed("apply",
    "Kendinize ait bir argüman kurunuz: iki nottan yararlanarak inancın akılla temellendirilmesi konusundaki görüşünüzü bir öncül ve bir sonuçla ifade ediniz. Metindeki sınırlama ve notların kapsamıyla ilgili uyarıyı göz önünde bulundurarak, bu argümanın öncülünü güçlendirmenin taşıdığı riski açıklayınız ve bir öneride bulununuz.",
    "Risk, metinde bulunmayan bir yargının öncül olarak eklenmesidir: notlar üç düşünürün bütün görüşlerini kapsamaz. Öneri: Öncülü güçlendirmek yerine metinde gerçekten bulunan bilgiye dayanın ve eklediğiniz her yargının kendi gerekçesini yazın. Böylece argüman, notların verdiği sınırı aşmadan güçlenir.",
    ["Öncülü güçlendirmenin riskinin belirlenmesi",
     "Metindeki kapsam sınırının gerekçeye bağlanması",
     "Uygulanabilir bir güçlendirme önerisinin sunulması"]),
  // pB5
  reviewed("apply",
    "İki notu birlikte kullanan bir argüman taslağı yazınız: iki öncül ve bir sonuç belirtiniz; hangi nottan hangi öncülü aldığınızı gösteriniz.",
    "Örnek taslak: Öncül 1 (Augustinus): İnanç anlamaya açılan bir başlangıçtır. Öncül 2 (Gazali): Güvenin yeniden kazanılması aydınlanmaya bağlıdır ve aklın ilkeleri korunur. Sonuç: İnanç, anlamayı başlatan bir adımken akıl da değerlendirmede rolünü korur; ikisi birbirinin yerine geçmez. Taslak, notların dönem ve gelenek farklarını birleştirmeden yazılmalıdır.",
    ["İki öncül ve bir sonucun açıkça yazılması",
     "Her öncülün kaynağının gösterilmesi",
     "Notların farklı bağlamlarının korunması"]),
  // pB6
  reviewed("apply",
    "Bir arkadaşınız şunu savunur: gönül bana bir şeyin doğru olduğunu söylediyse, o doğrudur; akıl ise bu konuda hiçbir şey söyleyemez. Bu argümanı metindeki notlardan biriyle karşılaştırın ve arkadaşınıza tek cümlelik bir karşı görüş yazınız.",
    "Karşılaştırma: Notta aklın ilkeleri yeniden kabul edilebilir göründüğü ve bütünüyle reddedilmediği belirtilir; bu, aklın bu konuda hiçbir şey söyleyemediği yargısını sınırlar. Tek cümlelik karşı görüş: Arkadaşınızın yargısı, aklın güvenin kaynağı olmaması ile aklın hiçbir rol oynamaması arasındaki farkı görmez. Argümanın tutarlı olması, tek başına doğruluğunu göstermez.",
    ["Arkadaşın argümanının metindeki nota göre çözümlenmesi",
     "Tek cümlelik karşı görüşün yazılması",
     "Karşı görüşün metindeki ayrıma dayandırılması"]),
  // hB1
  reviewed("analyze",
    "Şu iki argüman taslağını karşılaştırın: A taslağı, Gazali’nin notundaki aklın ilkelerinin yeniden kabul edilebilir göründüğü bilgisinden yola çıkarak aklın güvenin kaynağı olduğu sonucunu çıkarır. B taslağı ise güvenin kaynağının aydınlanma olduğu bilgisinden yola çıkarak aklın ilkelerinin yeniden kabulünün tek başına yeterli olmadığı sonucunu çıkarır. Her iki taslağın hangi öncül ve bir sonuç ilişkisine dayandığını açıklayınız; ikisi aynı şeyi mi söylüyor?",
    "Örnek çözümleme: A taslağı — Öncül: aklın ilkelerinin yeniden kabul edilebilir görünmesi. Sonuç: akıl güvenin kaynağıdır. B taslağı — Öncül: güvenin kaynağının aydınlanma olması. Sonuç: aklın ilkelerinin yeniden kabulü tek başına yeterli değildir. İki taslak aynı şeyi söylemez: A taslağı, notun ayrımına göre eksiktir, çünkü güvenin kaynağı aydınlanmayla ilişkilendirilir; B taslağı eksik değildir, ancak notta aklın ilkelerinin korunduğu eklenmelidir. A ve B, aynı notun iki farklı vurgusunu farklı sonuçlara bağlar.",
    ["İki taslağın farklı sonuçlarının belirlenmesi",
     "A taslağının eksik bıraktığı yönün gösterilmesi",
     "B taslağının koruması gereken yönün gösterilmesi"]),
  // hB2
  reviewed("analyze",
    "Önce kendi argümanınızı kurunuz: Gazali’nin bilgi notundan yararlanarak inancın anlamayı başlatıp bitirmesi arasındaki ilişkiye ilişkin görüşünüzü bir öncül ve bir sonuçla yazınız. Sonra bu argümanın hangi örtük öncüle dayandığını çözümleyiniz; örtük öncülün doğru olup olmadığını tartışınız.",
    "Örnek: Argüman şöyle kurulur — Öncül: inanç, anlamaya açılan bir başlangıçtır. Sonuç: inanç, anlamayı tamamlamaz. Örtük öncül, başlangıç güveninin soru sormayı engellemediğidir. Bu öncülün doğruluğu tartışmaya açıktır: notta inancın anlamaya açılan bir başlangıç olduğu belirtilir, ama başlangıç güveninin soruyu kapatacağı söylenmez. Tartışma, öncülün kendisine yönelmelidir.",
    ["Argümanın örtük öncülünün açıkça belirlenmesi",
     "Öncülün doğruluğunun ayrıca tartışılması",
     "Notun sınırının tartışmaya katılması"]),
  // hB3
  reviewed("analyze",
    "Metinde inancın temellendirilmesi, aklın inancı temellendirmesi ve güvenin kurulması gibi birbirine yakın ifadeler geçmektedir. Bu ifadelerin her birinin neyi gösterdiğini çözümleyiniz; hangi ifadenin bir öncül ve bir sonuç ilişkisi kurduğunu, hangisinin yalnız bir yön bildirdiğini Augustinus’un ve Gazali’nin notlarına göre belirtiniz.",
    "Örnek çözümleme: İnancın temellendirilmesi genel bir sorudur: inanç hangi dayanağa bağlanır. Aklın inancı temellendirmesi, bu sorunun akıl yoluyla yanıtlanabileceği teklifidir. Güvenin kurulması ise Gazali’nin anlatımıyla ortaya çıkan, güvenin yeniden kazanılması ve aydınlanmayla ilişkilendirilmesi boyutudur. Aklın inancı temellendirdiği yönde argüman şöyle kurulur: Öncül: inanç, akıl yoluyla temellendirilebilir bir şeydir. Sonuç: akıl, inancın temellendirilmesinde rol oynayabilir. Üç ifade aynı soruyu değil, üç farklı düzeyi gösterir; argüman kurarken hangi düzeyde konuşulduğu açıkça belirtilmelidir.",
    ["Üç ifadenin gösterdiği farklı düzeylerin ayrılması",
     "Güvenin kurulmasının metindeki anlatımla ilişkilendirilmesi",
     "Argüman kurarken düzeyin belirtilmesi gerektiğinin gösterilmesi"]),
  // hB4
  reviewed("analyze",
    "Metni okuyan biri size aklın hiçbir işe yaramadığını, başka biri ise gönlün tek başına yeterli olduğunu söylüyor. Bu iki okumanın hangi bilgiyi gözden kaçırdığını çözümleyiniz; her iki okumada hangi öncül ve bir sonuç ilişkisinin varsayıldığını Augustinus’un ve Gazali’nin notlarına göre belirtiniz.",
    "Örnek: İlk okumanın varsaydığı Öncül: aklın hiçbir işe yaramaması. Sonuç: akıl, inancın temellendirilmesinde rol oynamaz. İkinci okumanın varsaydığı Öncül: gönlün tek başına yeterli olması. Sonuç: gönül, inancın temellendirilmesinde tek yeterlidir. İlk okuma, notun aklın ilkelerini bütünüyle reddetmediğini gözden kaçırır; ikinci okuma ise Gazali’nin notunun güvenin kaynağını aydınlanmaya bağladığını, ama bunun aklın rolünü ortadan kaldırmadığını görmez. Ayrıca notlar, üç düşünürün bütün görüşlerini kapsamaz; bu da okumaların sınırını belirtir.",
    ["Her iki okumanın kaçırdığı bilginin gösterilmesi",
     "Notlardaki ayrımın okumalara uygulanması",
     "Notların kapsam sınırının değerlendirmeye katılması"]),
  // hB5
  reviewed("analyze",
    "Gazali’nin notundaki yeniden kabul ifadesi ile Kierkegaard’ın anlatıcısının paradoks anlatımı, inancın durumu hakkında farklı şeyler söylüyor. Bu farkı çözümleyiniz; her iki notun hangi öncül ve bir sonuç ilişkisini kurduğunu belirtiniz.",
    "Örnek: Gazali’nin notundaki argüman şöyle kurulur — Öncül: aklın ilkeleri yeniden kabul edilebilir görünür. Sonuç: akıl yoluyla varılan ilkeler yeniden kabul edilir durumdadır. Kierkegaard’ın anlatıcısının argümanı ise şöyle kurulur — Öncül: inanç, düşüncenin kuşatamadığı bir paradokstur. Sonuç: inancın durumu, düşüncenin sınırlarıyla açıklanamaz. İlki bir güven ve kabul durumundan, ikincisi bir açıklama sınırından söz eder; bu nedenle ikisi aynı türden yargılar değildir.",
    ["İki notun farklı yönlerinin doğru belirlenmesi",
     "Farkın ortak bir yargıya indirgenmemesi",
     "Çözümlemenin metindeki ifadelerle dayandırılması"]),
  // hB6
  reviewed("analyze",
    "Üç notta da inançtan söz edilir; ancak her notta bu kavram farklı bir bağlamda geçmektedir. Bu iddiayı çözümleyiniz ve her not için kavramın işlevini belirtiniz; Augustinus’ta inancın başlangıç, Gazali’de güvenin kaynağı, Kierkegaard’ın anlatıcısında ise paradoks olarak geçtiğini, bu farkın öncül ve bir sonuç ilişkisini nasıl değiştirdiğini gösteriniz.",
    "Örnek: İddia doğrudur. Augustinus’ta inanç, anlamaya açılan bir başlangıçtır ve öncelik taşır; bu yönde Öncül: inanç, anlamayı başlatan bir adımdır. Sonuç: inanç, aramaya başlangıçtır. Gazali’de inanç, aydınlanmayla yeniden kazanılan bir güvenle ilişkilendirilir; burada Öncül: güvenin kaynağı aydınlanmadır. Sonuç: güven kanıta indirgenemez. Kierkegaard’ın anlatıcısında ise inanç, düşüncenin kuşatamadığı bir paradoksun içeriğidir; burada Öncül: düşünce inancı kuşatamaz. Sonuç: inancın durumu düşünceyle açıklanamaz. Aynı sözcük, üç notta üç farklı işlev görür; karşılaştırmada kavramların eşdeş sayılmaması gerekir.",
    ["İddianın doğruluğunun gösterilmesi",
     "Her not için inanç kavramının işlevinin belirlenmesi",
     "Kavramların eşdeş sayılmamasının gerekçelendirilmesi"]),
  // dB1
  reviewed("evaluate",
    "Önce kendi argümanınızı kurunuz: inancın anlamaya açılan bir başlangıç olduğu yönündeki görüşünüzü Augustinus’un notuna dayanarak bir öncül ve bir sonuçla ifade ediniz. Sonra bu argümanı metindeki notların koyduğu sınırlar bakımından değerlendiriniz: argümanınız hangi yargıyı aşmış olabilir?",
    "Örnek değerlendirme: Argüman şöyle kurulur — Öncül: inanç, anlamaya açılan bir başlangıçtır. Sonuç: inanç, anlamaya giden yolda bir adımdır. Notların sınırı şudur: Augustinus’ta anlamanın gereksiz olmadığı belirtilir, Gazali aklın ilkelerini bütünüyle reddetmez. Argümanın aştığı yer, aklı dışlayan bir sonuçtur; bu sonuç ancak notların dayandığı yargıları değiştirirse savunulabilir. Sonucun daraltılması önerilir; değerlendirmenin kendi argümanınızı da sınırlaması beklenir.",
    ["Argümanın aştığı yargının belirlenmesi",
     "Notların sınırının gerekçeye bağlanması",
     "Daraltma önerisinin gerekçeli biçimde sunulması"]),
  // dB2
  reviewed("evaluate",
    "Bir öğrenci şunu söylüyor: bu üç not, inancın temellendirilmesinde aklın rolünü kesin olarak ortaya koyduğu için, başka bir görüşe gerek yoktur. Bu yargıyı değerlendiriniz; yargının hangi öncül ve bir sonuç ilişkisine dayandığını Augustinus’un ve Gazali’nin notlarına göre çözümleyiniz.",
    "Örnek: Yargının dayandığı Öncül: notlar, aklın rolünü kesin olarak ortaya koymuştur. Sonuç: başka bir görüşe gerek yoktur. Yargı aşırıdır. Metin, notların üç düşünürün bütün görüşlerini kapsamadığını belirtir ve argüman çözümlemenin görüşlerden birinin doğru olduğunu kanıtlamadığını söyler. Notlar, birbiriyle karşılaştırılabilecek yaklaşımlar sunar; hangisinin doğru olduğunu seçmek metnin yaptığı bir iş değildir. Yargı, metnin sunduğu çeşitlilikle bağdaşmaz.",
    ["Yargının metnin verdiği sınırla karşılaştırılması",
     "Metnin kanıtlamadığı sonucun gösterilmesi",
     "Gerekçeli bir değerlendirme yargısının kurulması"]),
  // dB3
  reviewed("evaluate",
    "Metindeki notlardan yararlanarak argüman kurma yönteminin güçlü ve zayıf yanlarını değerlendiriniz; değerlendirme yaparken hangi öncül ve bir sonuç ilişkisini kurduğunuzu ve bunun Kierkegaard’ın notundaki paradoks vurgusuyla ilişkisini açıklayınız.",
    "Güçlü yan: Notlar, argümanın dayanacağı somut bilgileri ve sınırları birlikte verir; öğrenci kendi görüşünü bu malzemeye bağlayabilir. Zayıf yan: Notlar sınırlı olduğu için, yalnız bu notlardan kurulan argüman başka bir görüşe yanıt vermekte zorlanabilir; ayrıca argümanın tutarlı olması doğruluğunu göstermez. Değerlendirme şöyle kurulur: Öncül: notlar, argüman kurmaya elverişli bir malzeme sunar. Sonuç: yöntem, metnin çözümlemesini sınırlı ama dayanıklı biçimde genişletir. Başka bir değerlendirme, metinde bulunmayan bir kaynakla güçlendirilen bir argümanı da kapsayabilir.",
    ["Yöntemin güçlü yanının gösterilmesi",
     "Yöntemin zayıf yanının notların kapsamıyla ilişkilendirilmesi",
     "Değerlendirmenin tutarlılık ile doğruluk ayrımını görmesi"]),
  // dB4
  reviewed("evaluate",
    "Önce inancın anlamaya açılan bir başlangıç olduğu yönündeki argümanı kurunuz: Augustinus’un notuna dayanarak bir öncül ve bir sonuçla yazınız. Ardından bu argümanı, Kierkegaard’ın anlatıcısının paradoks anlatımı karşısında ne kadar savunulabilir olduğunu değerlendiriniz.",
    "Değerlendirme şu yönde ilerleyebilir: Argüman şöyle kurulur — Öncül: inanç, anlamaya açılan bir başlangıçtır. Sonuç: inanç, anlamaya giden yolda bir adımdır. Anlatıcının paradoks anlatımı, inancın düşüncenin kuşatamadığı bir yanı olduğunu belirtir; bu, başlangıç adımının yeterli olmadığı yönünde bir uyarıdır. Argüman, bu uyarıya rağmen savunulabilir, ancak anlamayı tamamlama iddiasından vazgeçmelidir.",
    ["Argümanın notlardaki dayanağının gösterilmesi",
     "Paradoks anlatımının argümana yönettiği sınırın belirlenmesi",
     "Argümanın savunulabilirlik yargısının gerekçelendirilmesi"]),
  // dB5
  reviewed("evaluate",
    "Bir görüşünüzü, metindeki iki notun birini destekleyip diğerini sınırlaması biçiminde kurunuz: Augustinus’un notu ile Gazali’nin notunu kullanarak görüşünüzü bir öncül ve bir sonuçla ifade ediniz ve bu durumda argümanınızı nasıl sınırlandırırsınız?",
    "Örnek: Augustinus’un notu, inancın anlamaya açılan bir başlangıç olduğunu destekler; Gazali’nin notu ise güvenin kaynağının aydınlanmayla ilişkili olduğunu söyleyerek bu başlangıcın tek başına yeterli olmadığını sınırlar. Görüş şöyle kurulur: Öncül: inanç, anlamaya açılan bir başlangıçtır. Sonuç: inanç aramayı başlatır ve aklın rolü korunur. Sınırlama şöyle yapılır: sonuç, inancın anlamayı tamamladığı biçiminde bir iddia kurulmaz.",
    ["İki notun birbirini nasıl ilişkilendirdiğinin gösterilmesi",
     "Argümanın sonucunun daraltılmasının gerekçelendirilmesi",
     "Sınırlandırmanın metinle uyumunun belirtilmesi"]),
  // dB6
  reviewed("evaluate",
    "Önce kendi savunduğunuz görüşünüzü bir öncül ve bir sonuçla kurunuz: Augustinus’un notuna dayanan bir argüman yazınız. Sonra bu görüşün metindeki bir notla çeliştiğini fark ediyorsanız, argümanı nasıl yeniden kurarsınız?",
    "Örnek: Görüşüm şöyle kurulur — Öncül: aklın inancın yerini tuttuğu. Sonuç: inancın temellendirilmesinde akıl yeterlidir. Not ise aklın ilkelerinin bütünüyle reddedilmediğini belirtir. Yeniden kurulum şu yönde olur: Aklın rolü sınırlı olarak tanımlanır ve sonuç, aklın değerlendirmede rolü olduğu biçiminde ifade edilir. Böylece görüşün dayanağı değişmiş olur; çelişkiyi görmezden gelmek yerine argümanın sınırını baştan belirlemek gerekir.",
    ["Çelişkinin hangi yargı üzerinde olduğunun belirlenmesi",
     "Argümanın sınırlandırılarak yeniden kurulması",
     "Görüşün dayanağındaki değişikliğin açıklanması"]),
  // yB1
  reviewed("create",
    "Önce kendi akıl-inanç görüşünüzü bir öncül ve bir sonuçla kurunuz; sonra bu görüşe itiraz eden bir kişiyle, sizin de metindeki bir bilgi notuna dayanan yanıtınızı içeren kısa bir diyalog yazınız.",
    "Örnek diyalog: Karşı konuşma — Öncül: inanç anlamadan önce gelmelidir. Sonuç: anlamaya başlamadan önce hiçbir gerekçe aranmaz. Yanıt konuşması — Öncül: Augustinus’un notunda inanç anlamaya açılan bir başlangıçtır. Sonuç: başlangıç, gerekçeyi ortadan kaldırmak yerine aramayı başlatır. Karşı konuşma öncülü ve sonucunu açıkça belirtir; yanıt da metindeki bir bilgi notuna dayanır. Başka diyaloglar kabul edilir.",
    ["Karşı görüşün konuşmasının öncül ve sonuçla kurulması",
     "Yanıtın metindeki bir bilgiye dayandırılması",
     "İki konuşmanın birbirine bağlanması"]),
  // yB2
  reviewed("create",
    "Önce kendi argümanınızı kurunuz: Augustinus’un notuna dayanarak inancın anlamaya açılan bir başlangıç olduğu görüşünü bir öncül ve bir sonuçla yazınız. Sonra bu argümanı tek bir cümleye indirgeyin: hangi öncülden hangi sonuca varıyorsunuz? Cümlenin hangi bölümünü metne dayandırdığınızı belirtiniz.",
    "Örnek cümle: İnanç anlamaya açılan bir başlangıç olduğu için, anlamaya başlamak için önce inanmak gerekir. Kurulan argüman şöyle yazılır: Öncül: inanç, anlamaya açılan bir başlangıçtır. Sonuç: anlamaya başlamak için önce inanmak gerekir. Cümlenin öncül bölümü Augustinus’un notundan, sonuç bölümü ise bu öncülden çıkarılan ve metinde verilmeyen bir yorumdur. Başka tek cümlelik formüller, metinle bağlantısı belirtildiği sürece kabul edilir.",
    ["Tek cümlelik argümanın yazılması",
     "Cümlenin öncül ve sonuç bölümlerinin ayrılması",
     "Metinden alınan bölümle yorumun ayrılması"]),
  // yB3
  reviewed("create",
    "Önce kendi argümanınızı kurunuz: metindeki bilgi notlarından yararlanarak inancın akılla temellendirilmesi konusundaki görüşünüzü bir öncül ve bir sonuçla yazınız. Sonra bu argümana karşı bir karşı örnek getiriniz: argümanın geçersiz olduğunu gösteren, metindeki notlarla çelişmeyen bir durum yazınız.",
    "Örnek karşı örnek: Argüman şöyle kurulur — Öncül: inanç, anlamaya açılan bir başlangıçtır. Sonuç: inanç, anlamayı kolaylaştırır. Karşı örnek: Bir kişi, çevresinin güvenilir bir kaynak olarak gördüğü bir inancı benimsediğinde, doğrulamasını bekleyen bir soruyu hiç sormamış olur; burada inanç aramayı başlatmak yerine aramayı durdurmuştur. Bu durum notla çelişmez; yalnız argümanın her durumda geçerli olmadığını gösterir.",
    ["Argümanı çürüten bir karşı örneğin yazılması",
     "Örneğin metindeki notlarla çelişmediğinin gösterilmesi",
     "Örnekle argümanın sınırlandırılması"]),
  // yB4
  reviewed("create",
    "Metindeki üç bilgi notu kullanan, birbirine karşıt iki kısa görüş yazınız; her görüşü bir öncül ve bir sonuçla ifade ediniz, dayanağını belirtiniz ve iki görüş arasındaki farkı adlandırınız.",
    "Örnek: Birinci görüş — Öncül: inanç, anlamaya açılan bir başlangıçtır. Sonuç: akıl da araştırmada rol oynayabilir. Dayanak: Augustinus’un notu. İkinci görüş — Öncül: güvenin kaynağı aydınlanmayla ilişkilidir. Sonuç: aklın rolü sınırlıdır ve inanç, düşüncenin kuşatamadığı bir paradoks olarak kalır. Dayanak: Gazali’nin notu ile Kierkegaard’ın anlatıcısı. Fark, akla verilen rolün genişliğidir. İki görüşün de metinle uyumlu olması beklenir.",
    ["Karşıt iki görüşün açıkça yazılması",
     "Her görüşün notla dayandırılması",
     "İki görüş arasındaki farkın adlandırılması"]),
  // yB5
  reviewed("create",
    "Önce kendi görüşünüzü bir öncül ve bir sonuçla ifade ediniz; sonra bu görüşü, karşı görüşü savunan bir kişinin ağzından yeniden yazınız: bu kişi hangi öncülü reddediyor? Reddedilen öncülü Gazali’nin notuna göre belirtiniz.",
    "Örnek: Kendi görüşüm şöyle kurulur — Öncül: akıl, inancın temellendirilmesinde değerlendirme rolü oynayabilir. Sonuç: akılın rolü sınırlıdır. Karşı görüşü savunan kişi şunu söyleyebilir: Öncül: inanç, kişisel bir bağlanmadır. Sonuç: kişisel olan ortak bir kanıtla gösterilemez. Bu kişi, benim argümanımdaki aklın değerlendirmede rol oynayabileceği öncülünü reddettiğini belirtmelidir. Karşı görüş, benim savunduğum sonucu doğrudan yıkmak zorunda değildir; yeterlidir ki hangi öncülü reddettiğini açıkça söylesin.",
    ["Karşı görüşün kendi ağzından yeniden yazılması",
     "Reddedilen öncülün belirlenmesi",
     "Yeniden yazımın savunulan görüşün içeriğini koruması"]),
  // yB6
  reviewed("create",
    "Metin temelli bir argüman görevi hazırlayınız: soru kökünde Augustinus’un ya da Gazali’nin notuna dayanan bir öncül ve bir sonuç kurmayı istemek, beklenen gerekçeyi ve ölçütleri yazınız; görev, öğrencinin yalnız notlardan yararlanmasına izin vermelidir.",
    "Örnek görev: Soru kökü: Aklın inanç içindeki yerini, metindeki iki notu kullanarak bir öncül ve bir sonuçla savununuz. Beklenen gerekçe: Argümanın hangi bilgiye dayandığı ve hangi yargıyı aştığı. Ölçütler: Metne bağlanma, öncül-sonuç açıklığı, sonucun sınırlandırılması. Hazırlanan görevin örnek çözümü şöyle olabilir: Öncül: inanç, anlamaya açılan bir başlangıçtır. Sonuç: akıl, inancın temellendirilmesinde sınırlı bir rol oynayabilir. Görevin notların dışına çıkan bir yargı talep etmemesi, öğrencinin hangi kaynakla çalıştığını görünür kılar. Başka görev taslakları kabul edilir.",
    ["Soru kökünün ve beklenen gerekçenin yazılması",
     "Ölçütlerin göreve uygun biçimde belirlenmesi",
     "Görevin metnin dışına çıkmayan yargı talep etmemesi"]),
];

// ---------- BİLEŞEN 2: akıl-inanç ilişkisiyle ilgili felsefi metin yazılması ----------
// Bu bileşende create düzeyindeki altı görevin ölçütü, programın 7 ölçütlü Felsefi Metin Yazımı anahtarının 32/32/36 gruplamasıdır (W); diğer düzeyler görev köküne özgü kısa etiketleri kullanır.
const extras2: Task[] = [
  // uC1
  composed("understand",
    "Metnin sonundaki inceleme sorusu, bir felsefi metinde çözülecek problemi nasıl ifade eder? Sorunun içerdiği kavramları belirtiniz.",
    "Soruyu bir felsefi metnin problem cümlesi olarak okumak mümkündür: metin bir yargı vermez, iki kavramın birbirine nasıl iliştiğini sorar. Kavramlar akıl ve gönlün rolüdür. Problemin bu biçimde kurulması, metnin okurdan tek bir doğru cevap beklemediğini gösterir; her cevap, problemi değiştirmeden savunulan bir yargı olmalıdır.",
    ["Sorunun problem cümlesi olarak okunması (11.3.2 c yazım)", "Soruda geçen kavramların belirlenmesi (11.3.2 c yazım)", "Metnin tek bir doğru cevap beklemediğinin gösterilmesi (11.3.2 c yazım)"]),
  // uC2
  composed("understand",
    "Metindeki bilgi notları, yazılacak bir felsefi metinde hangi işlevi görür? Augustinus’un notundaki sınırlamayı örnek alarak açıklayınız.",
    "Notlar, okumanın sınırını önceden verir ve yazarın hangi yargıları kurabileceğini belirler. Augustinus’un notunda anlamanın gereksiz olduğu yönünde bir yargının metinde bulunmadığı belirtilir. Bu nedenle metinde anlamaya gerek yoktur biçiminde bir sonuç kurulmaz; kurulabilecek sonuç, inancın anlamayı başlatan bir adım olduğudur.",
    ["Bilgi notlarının okuma sınırı işlevinin açıklanması (11.3.2 c yazım)", "Augustinus notundan doğru örnek getirilmesi (11.3.2 c yazım)", "Notta bulunmayan yargının dışlanması (11.3.2 c yazım)"]),
  // uC3
  composed("understand",
    "Bir metin yazarken kanıt ile gerekçe arasındaki farkı, metindeki Gazali notundaki ayrımı kullanarak nasıl açıklarsınız?",
    "Kanıt, bir yargının doğruluğunu gösteren ve başka biri tarafından da sınanabilen dayanaktır; gerekçe ise yargıyı destekleyen ve savunulabilen açıklamadır. Notta güvenin yeniden kazanılması yalnız bir kanıt kurmaya değil aydınlanmaya bağlanır. Yani yazar, okuru ikna etmek için bir kanıt sunmak zorunda değildir; sunduğu şey gerekçedir. Bu ayrım, metinde kullanılan terimlerin özenli seçilmesini gerektirir.",
    ["Kanıt ile gerekçe kavramlarının ayrılması (11.3.2 c yazım)", "Gazali notundaki aydınlanma ayrımının kullanılması (11.3.2 c yazım)", "Yazarın sunduğu dayanağın türünün belirtilmesi (11.3.2 c yazım)"]),
  // uC4
  composed("understand",
    "Metin, notların üç düşünürün bütün görüşlerini kapsamadığını belirtmektedir. Yazacağınız metinde bu uyarıyı göz önünde bulundurmanın nasıl bir sorumluluk doğurduğunu açıklayınız.",
    "Sorumluluk, metinde yalnız notlarda bulunan ifadeleri dayanak almaktır. Düşünürün başka bir görüşüne, başka bir kaynağa veya metinde geçmeyen bir sözü atıf yapılamaz. Yazılan metin, kendi yargısının dayanağını açıkça gösterdiği ölçüte notların sınırına uyar; notların sınırı, yazarın kendi sınırlama cümlesiyle metinde görünür olmalıdır.",
    ["Notların kapsam sınırının yazı sorumluluğuna dönüştürülmesi (11.3.2 c yazım)", "Metinde geçmeyen bir görüşe atıf yapılmaması (11.3.2 c yazım)", "Yazarın kendi sınırlama cümlesiyle sınırın görünür kılınması (11.3.2 c yazım)"]),
  // uC5
  composed("understand",
    "Kierkegaard’ın notundaki söz bir anlatıcıya aittir. Yazılacak metinde bu sözü aktarırken nasıl bir yol izlemelisiniz? Gerekçenizi belirtiniz.",
    "Yazar, anlatıcının konuştuğunu belirtmeli ve gerektiğinde metnin kendi yargısıyla bu konuşma arasında bir ayrım bırakmalıdır. Not, anlatıcının inancı paradoks saydığını ve bunun her gerekçesiz iddianın doğru olduğu anlamına gelmediğini belirtir. Bu nedenle aktarım, görüşü düşünürün kendi görüşü gibi sunmaktan kaçınmalı; okuru, aktarılan görüşün sınırı konusunda aydınlatmalıdır.",
    ["Anlatıcının konuştuğunun belirtilmesi (11.3.2 c yazım)", "Aktarım ile metnin kendi yargısının ayrılması (11.3.2 c yazım)", "Aktarılan görüşün sınırının okurla paylaşılması (11.3.2 c yazım)"]),
  // uC6
  composed("understand",
    "Augustinus’un notu ile Kierkegaard’ın notunu karşılaştıran bir metinde bütünlük nasıl korunur? İki notu tek bir sonuca bağlamak için hangi tür bir geçiş cümlesi gerekir?",
    "Bütünlük, iki notun birbirinin yerine geçmeyen iki yön olarak sunulmasıyla korunur. Geçiş cümlesi, farkı bir sonuç olarak değil, bir sorunun iki görüşü olarak kurmalıdır. Örnek geçiş biçimi: Augustinus’ta inanç anlamaya açılan bir başlangıçtır; Kierkegaard’ın anlatıcısı ise inancı düşüncenin kuşatamadığı bir paradoks olarak ele alır. Bu cümle iki yönü birleştirmeden aralarındaki ilişkiyi görünür kılar.",
    ["İki notun birbirinin yerine geçmeyen yönler olarak sunulması (11.3.2 c yazım)", "Geçiş cümlesinin sorunun iki görüşünü kurması (11.3.2 c yazım)", "Bütünlüğün özdeşleştirme yapılmadan korunması (11.3.2 c yazım)"]),
  // pC1
  composed("apply",
    "Yazacağınız metinde ele alınacak problemi, okuru yönlendirecek iki cümlelik bir giriş olarak yazınız; problem en az bir nota dayansın.",
    "Örnek giriş: Bu metin, inancın temellendirilmesinde aklın ve gönlün rollerini soruşturur. Augustinus’un notunda inanç anlamaya açılan bir başlangıçtır; Kierkegaard’ın anlatıcısı ise inancı düşüncenin kuşatamadığı bir paradoks olarak ele alır. Giriş, problemi tanımlar ve hangi notlara dayandığını gösterir; iki cümlelik başka girişler kabul edilir.",
    ["İki cümlelik girişin yazılması (11.3.2 c yazım)", "Problemin tanımlanması (11.3.2 c yazım)", "Girişin nota dayanmasının gösterilmesi (11.3.2 c yazım)"]),
  // pC2
  composed("apply",
    "Kierkegaard’ın notuna dayanan dört cümlelik bir metin yazınız: birinci cümle problemi, ikinci ve üçüncü cümleler gerekçeyi, sonuncu cümle ise sınırlı sonucu versin.",
    "Örnek metin: Kierkegaard’ın anlatıcısının inancı düşüncenin kuşatamadığı bir paradoks sayması, aklın inanç karşısındaki rolünü nasıl sorunlaştırdığı sorusunu gündeme getirir. Anlatıcının konuşması, inancın düşünceyle ölçülebilir bir şey olmadığını ima eder. Not, bunun her gerekçesiz iddianın doğru olduğu anlamına gelmediğini de belirtir. Buradan çıkarılabilecek sonuç, aklın inancı tamamen dışladığı değil, inancın düşüncenin kuşatamadığı bir yönü olduğudur.",
    ["Dört cümlelik metnin yazılması (11.3.2 c yazım)", "Problem-gerekçe-sonuç sırasının korunması (11.3.2 c yazım)", "Sonucun notla sınırlandırılması (11.3.2 c yazım)"]),
  // pC3
  composed("apply",
    "Yazacağınız metinde gönül kavramını, metindeki notlardaki kullanımıyla uyumlu iki cümlelik bir tanımla ifade edin; tanımın dayanağını belirtiniz.",
    "Örnek tanım: Gönül, metinde inancın gönle verilen aydınlanmayla ilişkilendirilen yönünü belirtir. Tanım, notta güvenin yeniden kazanılmasının aydınlanmaya bağlandığı bilgisine dayanır; tanım, bu iki cümlenin dışına çıkan bir anlam yüklememelidir.",
    ["İki cümlelik tanımın yazılması (11.3.2 c yazım)", "Gönül kavramının metindeki kullanımla uyumunun gösterilmesi (11.3.2 c yazım)", "Tanımın dayanağının belirtilmesi (11.3.2 c yazım)"]),
  // pC4
  composed("apply",
    "Metnin sonuç paragrafını yazınız: sonuç, aklın ve gönlün rollerini nasıl ayırır ve hangi noktada durur?",
    "Örnek sonuç: Sonuç olarak metin, aklın inanç içinde sınırlı bir rol oynadığını, gönlün ise anlamanın ötesinde bir güven sağladığını söyleyebilir. Buradaki sınır şudur: metin, hangi görüşün doğru olduğunu kanıtlamaz; yalnız notların izin verdiği yargıları kurar ve aralarındaki bağlantıyı görünür kılar.",
    ["Sonuç paragrafının yazılması (11.3.2 c yazım)", "Aklın ve gönlün rollerinin ayrılması (11.3.2 c yazım)", "Metnin kanıtlamadığı yargının sınır olarak konulması (11.3.2 c yazım)"]),
  // pC5
  composed("apply",
    "Augustinus’un notundan Kierkegaard’ın anlatıcısının notuna geçen, iki not arasındaki farkı vurgulayan tek cümlelik bir geçiş yazınız.",
    "Örnek geçiş: Augustinus’ta inanç anlamaya açılan bir başlangıç olduğu hâlde, Kierkegaard’ın anlatıcısı onu düşüncenin kuşatamadığı bir paradoks olarak ele alır. Cümle, iki notu birbirinin yerine geçen iki görüş olarak değil, aynı sorunun iki farklı yönü olarak sunar.",
    ["Tek cümlelik geçişin yazılması (11.3.2 c yazım)", "İki not arasındaki farkın vurgulanması (11.3.2 c yazım)", "Notların özdeşleştirilmeden sunulması (11.3.2 c yazım)"]),
  // pC6
  composed("apply",
    "Yazacağınız metnin hangi soruyu çözmediğini belirten tek cümlelik bir sınır cümlesi yazınız; bu cümlenin dayanağı metindeki hangi bilgidir?",
    "Örnek sınır cümlesi: Bu metin, notların üç düşünürün bütün görüşlerini kapsamadığını göz önünde bulundurarak, inancın temellendirilmesi konusundaki tek bir doğru yanıtı vermek iddiasından vazgeçer. Dayanak, metindeki notların kapsamıyla ilgili uyarısıdır.",
    ["Tek cümlelik sınır cümlesinin yazılması (11.3.2 c yazım)", "Metnin çözmediği sorunun belirtilmesi (11.3.2 c yazım)", "Sınır cümlesinin dayanağının gösterilmesi (11.3.2 c yazım)"]),
  // hC1
  composed("analyze",
    "Şu metin parçasındaki çıkarımı çözümleyiniz: Aklın ilkeleri yeniden kabul edilebilir göründü. O hâlde güvenin kaynağı da akıl olmalıdır. Çıkarım hangi örtük öncüle dayanır?",
    "Paragraf, ilk cümleden ikinciye bir geçiş yapmaktadır. Örtük öncül, ilkelerin yeniden kabul edilebilir görünmesinin, onların güvenin kaynağı olduğu anlamına geldiğidir. Notta güvenin yeniden kazanılması aydınlanmaya bağlanır ve aklın ilkeleri korunur. Paragrafın sonucu bu nedenle nottan çıkmaz; çıkarılabilecek sonuç, aklın ilkelerinin korunduğu ama güvenin kaynağını tek başına açıklamadığıdır.",
    ["Paragraftaki geçişin çıkarım olarak tanınması (11.3.2 c yazım)", "Örtük öncülün açıkça belirlenmesi (11.3.2 c yazım)", "Nottan çıkan sınırlı sonucun belirlenmesi (11.3.2 c yazım)"]),
  // hC2
  composed("analyze",
    "Şu metin parçasını çözümleyiniz: Gazali’nin notunda aklın ilkeleri yeniden kabul ediliyor; aynı paragrafta ise aklın hiçbir işe yaramadığı söyleniyor. Bu iki ifade çelişiyor mu, çözümleyiniz.",
    "İki ifade ancak bir kavram karışıklığı varsa çelişir. Aklın ilkelerinin yeniden kabul edilmesi, aklın her türlü işlevinin yok sayılmasıyla aynı değildir; metin, aklın ilkelerini bütünüyle reddetmediğini belirtir. Doğru okuma, aklın güvenin kaynağı olmadığını söyleyen bir sınırlamadır; bu sınırlamayı aklın tamamen işe yaramaz biçiminde okumak, metni kendi ifadeleriyle çelişecek biçimde kullanmaktır.",
    ["Çelişkinin kavram karışıklığına bağlanması (11.3.2 c yazım)", "İlkelerin yeniden kabulü ile aklın bütünüyle reddinin ayrılması (11.3.2 c yazım)", "Notun koyduğu sınırlamanın doğru okunması (11.3.2 c yazım)"]),
  // hC3
  composed("analyze",
    "Şu metin parçasının çıkarımının kapsamını çözümleyiniz: Kierkegaard’ın anlatıcısının inancı paradoks saydığı belirtiliyor; paragraf buradan hiçbir inancın akılla sınanamayacağı sonucunu çıkarıyor. Bu çıkarımın dayandığı örtük öncül nedir?",
    "Örtük öncül, düşüncenin kuşatamadığı her inancın akıyla sınanamayacağıdır. Not, anlatıcının inancı paradoks olarak ele aldığını ve bunun her gerekçesiz iddianın doğru olduğu anlamına gelmediğini belirtir. Paragrafın çıkarımı, notun verdiği sınırın ötesine geçer; notta bulunan yargı, sınırlı bir sınamanın dışlanmasını gerektirmez.",
    ["Çıkarımın örtük öncülünün belirlenmesi (11.3.2 c yazım)", "Notun sınırının çıkarımın ötesine geçmemesi (11.3.2 c yazım)", "Sınırlı sınamanın dışlanmaması (11.3.2 c yazım)"]),
  // hC4
  composed("analyze",
    "Gazali’nin alıntısındaki göründü sözcüğü ile metnin anlatımı arasındaki ilişkiyi çözümleyiniz: bu sözcük, alıntının ne tür bir yargı taşıdığını gösterir?",
    "Göründü sözcüğü, bir kesinlik değil bir görünüş bildirir; alıntı, ilkelerin yeniden kabul edilebilir olduğunu söyler, ama bu kabulün nedenine ilişkin kesin bir açıklama vermez. Not, açıklamayı sonradan ekler: güvenin yeniden kazanılması aydınlanmaya bağlanır. Bu nedenle alıntıdaki yumuşak ifade, metnin bütününden çıkarılan iddianın sertliğiyle karşılaştırılmalıdır.",
    ["Göründü sözcüğünün kesinlik değil görünüş bildirmesi (11.3.2 c yazım)", "Alıntının yumuşak ifadesiyle metnin anlatımının karşılaştırılması (11.3.2 c yazım)", "Notun sonradan eklediği açıklamanın gösterilmesi (11.3.2 c yazım)"]),
  // hC5
  composed("analyze",
    "Şu metin parçasının bütünlük sorununu çözümleyiniz: Paragraf, Augustinus’un notuna göre inancın anlamaya başlangıç olduğunu, Gazali’nin notuna göre ise gönle verilen aydınlanmayla ilişkili olduğunu söylemekte; buradan aklın hiç rol oynamadığı sonucunu çıkarmaktadır. Paragrafın sorunu nedir?",
    "Paragraf, iki notun vurgularını aktarırken aralarındaki farkı korumamıştır. Augustinus’ta inanç anlamaya açılan bir başlangıçtır, Gazali’de ise güvenin kaynağı aydınlanmayla ilişkilidir; bu iki yüklemeyi birleştirmek, notların söylediğinden fazlasını söylemeye yol açar. Ayrıca notlar, aklın ilkelerini bütünüyle reddetmediğini belirttiği için sonuç, metnin kendi kaynağıyla çelişmektedir.",
    ["Paragrafın iki vurguyu birleştirme sorununun belirlenmesi (11.3.2 c yazım)", "Farkın korunmamasının metnin fazlasını söylemesine yol açması (11.3.2 c yazım)", "Sonucun metnin kendi kaynağıyla çelişmesinin gösterilmesi (11.3.2 c yazım)"]),
  // hC6
  composed("analyze",
    "Metinde Tanrı’nın gönlüne verdiği aydınlanma ifadesi geçmektedir. Yazılacak bir metinde bu ifadeyi kullanmanın argüman bakımından ne anlama geldiğini çözümleyiniz: kanıt mı, açıklama mı sayılır?",
    "Bu ifade, Gazali’nin notunda bir açıklama olarak iş görür: güvenin yeniden kazanılmasının nedeni olarak sunulur. Kanıt ise okurun bağımsız olarak sınayabileceği bir dayanaktır. Metinde aydınlanma, kanıt kurma yerine açıklama sağladığı için yazılan metin, bunu kanıt gibi sunmamalı; aksi hâlde metin, kendi dayanağının niteliğini değiştirmiş olur.",
    ["Aydınlanma ifadesinin açıklama olarak işlevinin belirlenmesi (11.3.2 c yazım)", "Kanıt ile açıklamanın ayrımının uygulanması (11.3.2 c yazım)", "Yazının dayanağının niteliğini değiştirmemesi (11.3.2 c yazım)"]),
  // dC1
  composed("evaluate",
    "Şu metin parçasını değerlendiriniz: Paragraf, Kierkegaard’ın anlatıcısının inancı paradoks saydığını doğrudan Kierkegaard’ın kendi görüşü gibi aktarmakta ve bundan akla karşı bir savunma çıkarıyor. Paragrafın sorunlu iki yeri nedir?",
    "Birinci sorun, anlatıcının konuşmasının düşünürün kendi görüşü gibi sunulmasıdır; metin, anlatıcıyı belirtir ve sözü ona bağlar. İkinci sorun, savunma yargısının notta bulunmamasıdır; not, anlatıcının inancı paradoks saydığını ve bunun her gerekçesiz iddianın doğru olduğu anlamına gelmediğini belirtir. Paragrafın aktarımı düzeltilip savunma yargısı sınırlandırılırsa metin daha savunulabilir hâle gelir.",
    ["Anlatıcı konuşmasının düşünürün görüşü gibi sunulmasının sorunu (11.3.2 c yazım)", "Savunma yargısının metinde bulunmaması (11.3.2 c yazım)", "Aktarımın düzeltilmesi ve yargının sınırlandırılması (11.3.2 c yazım)"]),
  // dC2
  composed("evaluate",
    "Şu metin parçasını değerlendiriniz: Paragraf, aklın yeniden kabul edilebilir görünen ilkelerini ve gönle verilen aydınlanmayı aynı türden dayanaklar olarak sıralıyor. Bu yaklaşım metnin argümanını güçlendiriyor mu, zayıflatıyor mu, gerekçenizi yazınız.",
    "Yaklaşım argümanı zayıflatır. Aklın ilkeleri ile aydınlanma, aynı türden dayanaklar değildir; not, güvenin yeniden kazanılmasını aydınlanmaya bağlayarak ikisini farklılaştırır. Aynı türden sayılmak, güvenin kaynağı ile aklın kullanımı arasındaki ayrımı siler ve notun koyduğu sınırı zayıflatır. Argüman, iki dayanağı ayrı ayrı ele aldığında güçlenir.",
    ["Aklın ilkeleri ile aydınlanmanın farklı dayanaklar olduğunun gösterilmesi (11.3.2 c yazım)", "Aynı türden saymanın argümanı zayıflatması (11.3.2 c yazım)", "İki dayanağın ayrı ayrı ele alınması (11.3.2 c yazım)"]),
  // dC3
  composed("evaluate",
    "Şu metin parçasını değerlendiriniz: Paragraf, üç düşünürün de inancın anlamadan önce geldiğini söylediğini ileri sürmekte. Bu genellemenin metindeki dayanağı var mıdır, gerekçenizi yazınız.",
    "Dayanağı yoktur. Yalnız Augustinus’un alıntısında bu sıralama açıkça yer alır. Gazali aklın ilkelerinin yeniden kabul edilebilir göründüğünü ve güvenin kaynağının aydınlanmayla ilişkili olduğunu belirtir; Kierkegaard’ın anlatıcısı ise inancı düşüncenin kuşatamadığı bir paradoks olarak ele alır. Ortak bir sıralama, üç notun farklı yönlerini tek bir yargıda birleştirmektedir; ayrıca notlar dönem ve gelenek farklarının korunmasını gerektirir.",
    ["Genellemenin dayanağının bulunmadığının belirtilmesi (11.3.2 c yazım)", "Üç notun farklı yönlerinin tek yargıda birleştirilmemesi (11.3.2 c yazım)", "Dönem ve gelenek farklarının korunması (11.3.2 c yazım)"]),
  // dC4
  composed("evaluate",
    "Şu metin parçasını kendi içindeki tutarlılık açısından değerlendiriniz: Gazali’nin notu aklın ilkelerinin yeniden kabul edilebilir göründüğünü söyler; paragraf ise aynı paragrafta bu ilkelerin hiçbir işe yaramadığını söylemektedir. Değerlendirmenizi gerekçelendiriniz.",
    "Paragraf kendi içinde gerilim taşır. Notta belirtilen, ilkelerin yeniden kabul edilebilir olması ve aklın ilkelerinin bütünüyle reddedilmemesidir; paragrafın bu olumsuz yargısı ise notta bulunmaz. Notu doğru aktaran bir metin, aklın ilkelerinin hiçbir işe yaramadığını ileri süremez. Değerlendirme, okura hangi cümlenin metne dayandığını ve hangi cümlenin metnin dışına çıktığını göstermelidir.",
    ["Paragrafın iç geriliminin belirlenmesi (11.3.2 c yazım)", "Notta bulunmayan olumsuz yargının gösterilmesi (11.3.2 c yazım)", "Hangi cümlenin metne dayandığının gösterilmesi (11.3.2 c yazım)"]),
  // dC5
  composed("evaluate",
    "Bir metinde herkes için geçerli bir sonuç ileri sürülmesi, metnin kapsamı açısından ne anlama gelir? Metindeki dönem ve gelenek farklarını göz önünde bulundurarak değerlendiriniz.",
    "Herkes için geçerli bir sonuç, notların ortak bir yargı taşıdığını varsayar; oysa notlar, dönem ve gelenek farkları korunur biçimde sunulur. Ayrıca metin, notların üç düşünürün bütün görüşlerini kapsamadığını belirtir. Bu nedenle genel bir sonuç, notların verdiği malzemeden fazlasını ister; metin, hangi soruya, hangi kaynakla ve hangi sınırlar içinde yanıt verdiğini açıkça belirtmelidir.",
    ["Genel sonucun notların ortak yargı taşıdığını varsayması (11.3.2 c yazım)", "Metnin kapsam uyarısının sonucu sınırlaması (11.3.2 c yazım)", "Metnin sorusunun, kaynağının ve sınırının belirtilmesi (11.3.2 c yazım)"]),
  // dC6
  composed("evaluate",
    "Yazımda bir yargının kanıt diye sunulması ile gerekçe diye sunulmasının farkını, metindeki Gazali notu üzerinden değerlendiriniz.",
    "Kanıt, yargının doğruluğunu gösteren ve sınanabilen bir dayanaktır; gerekçe ise yargıyı destekleyen ve savunulabilen açıklamadır. Notta güvenin yeniden kazanılmasının yalnız bir kanıt kurmaya değil aydınlanmaya bağlanması, bu ayrımın metin içindeki karşılığıdır. Değerlendirmeye göre yazar, sunduğu dayanağın türünü açıkça belirtmeli ve kanıt bekleyen bir yargıyı gerekçeyle sınırlandırmalıdır.",
    ["Kanıt ile gerekçe ayrımının metindeki karşılığının gösterilmesi (11.3.2 c yazım)", "Sunulan dayanağın türünün açıkça belirtilmesi (11.3.2 c yazım)", "Kanıt bekleyen yargının gerekçeyle sınırlandırılması (11.3.2 c yazım)"]),
  // yC1
  written("create",
    "Bir felsefi metin yazınız: metniniz en az 8 cümlelik olmalıdır. Konu, Augustinus’un notundaki başlangıç anlayışı ile Kierkegaard’ın anlatıcısının paradoks anlatımının karşılaştırılmasıdır. Metinde en az iki kavramı (akıl, inanç, gönül) kullanınız; görüşünüzü bir öncül ve bir sonuç olarak kurunuz ve karşı görüşe gerekçeli bir yanıt veriniz.",
    "Tek bir doğru metin yoktur. Problem, akıl ile inancın ilişkisinin başlangıç ve sınır kavramlarıyla nasıl ele alınabileceğidir. Augustinus’un notunda inanç anlamaya açılan bir başlangıçtır; Kierkegaard’ın anlatıcısı ise inancı düşüncenin kuşatamadığı bir paradoks olarak ele alır. Örnek görüş: İnanç aramayı başlatan bir adımdır, ama aramanın tamamını tek başına yürütmüş değildir. Karşı görüş: Bu ayrım, inancı aklın yerine geçen ikinci bir güç sayar. Yanıt: İkinci bir güç değil, aklın ulaşamadığı bir yön söz konusudur; not, aklın ilkelerini bütünüyle reddetmediğini belirtir. En az iki belirtilen kavram yerinde kullanılır; dönem ve gelenek farkları korunur. Performans görevinin küçültülmüş sınav biçimidir.",
    true),
  // yC2
  written("create",
    "Bir felsefi metin yazınız: metniniz en az 8 cümlelik olmalıdır. Konu, aklın ilkelerinin yeniden kabul edilebilir olmasının, güvenin kaynağını belirlemekten farklı bir şey olduğudur. Metinde en az iki kavramı kullanınız; görüşünüzü öncül ve sonuçla savununuz, karşı görüşe gerekçeli yanıt veriniz.",
    "Tek bir doğru metin yoktur. Problem, aklın ilkelerinin kabulü ile güvenin kuruluşu arasındaki ilişkidir. Notta ilkeler yeniden kabul edilebilir görünür, güvenin yeniden kazanılması ise aydınlanmaya bağlanır. Örnek görüş: Akıl, inancın doğruluğunun ölçütü değil, değerlendirmeye katılan bir yetenektir. Karşı görüş: O hâlde aklın hiçbir işlevi yoktur. Yanıt: Not, aklın ilkelerini bütünüyle reddetmediğini belirtir; değerlendirme ile temellendirme aynı iş değildir. En az iki kavram yerinde kullanılır; yalnız notlardaki bilgilere dayanılır. Performans görevinin küçültülmüş sınav biçimidir.",
    true),
  // yC3
  written("create",
    "Bir felsefi metin yazınız: metniniz en az 8 cümlelik olmalıdır. Konu, bir felsefi metinde anlatıcının görüşü ile düşünürün kendi görüşünün ayrılmasının gerekmesidir; Kierkegaard’ın notuna dayanınız. Metinde en az iki kavramı kullanınız; görüşünüzü öncül ve sonuçla destekleyiniz, karşı görüşe gerekçeli yanıt veriniz.",
    "Tek bir doğru metin yoktur. Problem, aktarılan sözün statüsü ve metnin kendi yargısı arasındaki ayrımdır. Kierkegaard’ın notu, sözü Johannes de silentio adlı anlatıcıya bağlar ve bunun her gerekçesiz iddianın doğru olduğu anlamına gelmediğini belirtir. Örnek görüş: Metin, bir karakterin konuşmasını aktarırken kendi yargısıyla arasına bir mesafe bırakmalıdır. Karşı görüş: Böyle bir mesafe, okuru metnin savunduğu yargıdan uzaklaştırır. Yanıt: Mesafe, yargının dayanağını göstermeyi engellemez; aktarım ile temellendirme ayrı işlemlerdir. En az iki kavram yerinde kullanılır. Performans görevinin küçültülmüş sınav biçimidir.",
    true),
  // yC4
  written("create",
    "Bir felsefi metin yazınız: metniniz en az 8 cümlelik olmalıdır. Konu, üç notun aynı problemi ele alıyor olmasının, karşılaştırmanın hem mümkün hem de sınırlı olduğudur. En az iki kavramı kullanınız; görüşünüzü öncül ve sonuçla savununuz, karşı görüşe gerekçeli yanıt veriniz.",
    "Tek bir doğru metin yoktur. Problem, karşılaştırmanın sınırını nasıl koruyacağıdır. Ortak soru, inancın temellendirilmesinde aklın ve gönlün rolüdür; notlar bu soruyu üç farklı bağlamda ele alır. Örnek görüş: Karşılaştırma, rolleri ortaklaştırmak için değil, farklılıklarını görünür kılmak için yapılmalıdır. Karşı görüş: Farklılıkları görünür kılmak, notları birbirinden ayırıp ortak bir problemden koparır. Yanıt: Ortak soru, notların birlikte okunmasını sağlar; dönem ve gelenek farkları korunduğu sürece bu ayrım bir kopuş değildir. En az iki kavram yerinde kullanılır. Performans görevinin küçültülmüş sınav biçimidir.",
    true),
  // yC5
  written("create",
    "Bir felsefi metin yazınız: metniniz en az 8 cümlelik olmalıdır. Konu, bir felsefi metinde alıntılanan söz ile metnin kendi yorumunun ayrılması gerektiğidir; Augustinus’un notundaki alıntıyı kullanınız. En az iki kavramı kullanınız; görüşünüzü öncül ve sonuçla savununuz ve karşı görüşe gerekçeli yanıt veriniz.",
    "Tek bir doğru metin yoktur. Problem, aktarım ile yorumun birbirine karışmamasıdır. Alıntı, inancın anlamadan önce gelmesi gerektiğini bildirir; metnin yorumu, bunun anlamaya açılan bir başlangıç olduğudur. Örnek görüş: Metin, önce ne söylendiğini, sonra bunun ne anlama geldiğini ve neden böyle okunduğunu ayrı ayrı kurmalıdır. Karşı görüş: Böyle bir ayrım, metni okuma güçlüğüne sokar. Yanıt: Ayrım, okurun hangi bölümün metnin yorumu olduğunu görmesini sağlar; metin, kendi yorumunun dayanağını yine açıkça verir. En az iki kavram yerinde kullanılır. Performans görevinin küçültülmüş sınav biçimidir.",
    true),
  // yC6
  written("create",
    "Bir felsefi metin yazınız: metniniz en az 8 cümlelik olmalıdır. Konu, bir görüşün tutarlı olması ile doğru olması arasındaki farktır; metindeki notlara dayanınız. En az iki kavramı kullanınız; görüşünüzü öncül ve sonuçla destekleyiniz ve karşı görüşe gerekçeli yanıt veriniz.",
    "Tek bir doğru metin yoktur. Problem, argümanın tutarlılığının yeterli ölçüt olup olmadığıdır. Augustinus’un notundaki başlangıç anlayışı kendi içinde tutarlıdır; ancak notlar, çözümlemenin hangi görüşün doğru olduğunu kanıtlamadığını belirtir. Örnek görüş: Tutarlılık, argümanın kurulabilirliğini gösterir; doğruluk ise ayrı bir sorudur. Karşı görüş: O hâlde tutarlı argüman kurmak, akıl-inanç ilişkisinde hiçbir şey söylememek demektir. Yanıt: Tutarlı argüman, görüşün dayanağını ve sınırını görünür kılar; bu, hiçbir şey söylememek değildir. En az iki kavram yerinde kullanılır. Performans görevinin küçültülmüş sınav biçimidir.",
    true),
];

// Dizi sırası FEL.11.3.2 kaydındaki bileşen sırasıyla birebir aynıdır.
export const grade11Unit32Extras: Task[][] = [extras0, extras1, extras2];

// Bileşen sayısı kayıtla uyuşmazsa havuz üretime bağlanamaz.
const unit32Focuses: Focus[] = grade11Unit3['FEL.11.3.2'];
if (grade11Unit32Extras.length !== unit32Focuses.length) {
  throw new Error('FEL.11.3.2 görev havuzu bileşen sayısı, kayıttaki bileşen sayısıyla uyuşmuyor.');
}
