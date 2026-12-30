import type { Task } from './philosophy-early-units-2026.ts';
import { task } from './philosophy-grade11-units-2026.ts';

// Kaynak: 2026 Felsefe Öğretim Programı s. 19, FEL.10.2.2 a–c.
// Öğretmen zenginleştirmesi: özgün görevler; resmî program metni veya alıntı değildir.
// Her bileşene düzey başına altışar görev eklenir (bileşen başına 30). Yeni içerik için öğretmen onayı kaydı oluşturulmaz.
type Rubric = [string, string, string];
function reviewed(level: Task['level'], stem: string, key: string, rubric: Rubric): Task {
  const criterion = (label: string): [string, string] => [label, label];
  return task(level, stem, key + ' Gerekçeli ve sorunun kapsamına uygun alternatif yanıtlar kabul edilir.', criterion(rubric[0]), criterion(rubric[1]), criterion(rubric[2]));
}

// ---- Bileşen 0: mantık ve argümantasyonun temel kavramları ----
const extras0: Task[] = [
  // uA1
  reviewed("understand",
    "Metinde atlasın kayıtlı olduğu sonucuna ulaşılırken hangi mantık işleminin yapıldığını belirtiniz ve bu işlemi, öncül ile sonuç arasındaki ilişkiyi açıklayarak tanımlayınız.",
    "Yapılan işlem tümdengelimdir: genel kural olan “Bütün okul kitapları kayıtlıdır” ifadesi, özel durum bilgisi olan “Bu atlas bir okul kitabıdır” bilgisi üzerine uygulanır ve bundan “Bu atlas kayıtlıdır” sonucu çıkar. Bu ilişkide sonuç, öncüller doğru olduğunda zorunlu olarak doğrudur. İşlem, öncüllerin fiilen doğru olduğunu tek başına kanıtlamaz.",
    ["Tümdengelim işleminin doğru adlandırılması", "Genel kuralın özel duruma uygulanmasının açıklanması", "Öncül doğruluğunun ayrıca denetlenmesi gerektiğinin belirtilmesi"]),
  // uA2
  reviewed("understand",
    "Bir öğrenci, bir kitabı hem çok ilginç hem de hiç ilginç olmadığını söylüyor. Metindeki çelişkili sözde olduğu gibi, iki ifadenin çelişki sayılmasının hangi koşullara bağlı olduğunu açıklayınız.",
    "Çelişki, aynı şeyin aynı anda ve aynı bakımdan hem doğru hem de yanlış sayılmasıdır. Metinde aynı atlas için kayıtlı olma ile kayıtlı olmama aynı anda ileri sürülür. Yeni örnekte de aynı kitap ve aynı ölçüt esas alındığı için çelişki vardır; ölçüt değiştirilseydi iki ifade birbirini dışlamazdı.",
    ["Çelişkinin aynı zaman ve bakımdan koşulunun açıklanması", "Metindeki çelişkili sözle bağlantının kurulması", "Farklı ölçüt seçilse çelişkinin oluşmayacağının belirtilmesi"]),
  // uA3
  reviewed("understand",
    "Metindeki öğrenci, atlasın kayıtlı olduğu yargısını “çünkü sınıfta herkes öyle düşünüyor” gerekçesiyle desteklemektedir. Bu gerekçenin dayandığı mantık sorununu adlandırınız ve sorunu açıklayınız.",
    "Bu gerekçe çoğunluğa başvurmadır: yargının doğruluğu, o yargıyı benimseyen kişi sayısına bağlanmaktadır. Bir yargının çok kişi tarafından kabul edilmesi, onun doğru olduğunun kanıtı değildir; herkesin aynı yanlış inançta bulunması da mümkündür. Metindeki kurala dayalı çıkarım ise yargıyı kişilerin inancından bağımsız olarak destekler.",
    ["Çoğunluğa başvurma sorununun adlandırılması", "Kabul eden sayısının doğruluk kanıtı sayılmadığının açıklanması", "Gerekçenin kurala dayalı çıkarımla karşılaştırılması"]),
  // uA4
  reviewed("understand",
    "Metinde kurulan çıkarımın geçerli olması, atlasın gerçekten kayıtlı olduğu yargısının da doğru olduğunu gösterir mi? Gerekçenizi metindeki ayrımlara dayanarak yazınız.",
    "Göstermez. Geçerli çıkarım, öncüller doğruysa sonucun da doğru olacağını söyler; öncüllerin fiilen doğru olduğunu tek başına kanıtlamaz. Metinde kayıt kuralının ve atlasın okul kitabı olması bilgisinin gerçeklik ayrıca incelenmelidir. Bu nedenle argümanın değerlendirilmesinde geçerlilik ve doğruluk iki ayrı adımdır.",
    ["Geçerli çıkarımın doğruluk garantisi vermediğinin belirtilmesi", "Öncüllerin gerçekliğinin ayrıca incelenmesi gerektiğinin açıklanması", "Ayrımın metindeki atlas çıkarımına uygulanması"]),
  // uA5
  reviewed("understand",
    "Metinde atlasın kayıtlı olduğu sonucunu destekleyen iki ifadeden biri bütün okul kitaplarını kapsayan genel bir bilgi, diğeri tek bir kitaba ilişkin özel bir bilgidir. Bu iki bilginin çıkarımdaki farklı işlevlerini açıklayınız.",
    "Genel bilgi, kuralı taşıdığı için sonucu üretebilir; özel bilgi ise kuralın uygulanacağı durumu belirler. İkisi birleştiğinde özel durum için sonuç çıkarılır. Genel bilgi tek başına atlas hakkında bir şey söylemez, özel bilgi de tek başına sonucu vermez. Sıralamaları değiştirmek çıkarımı bozmaz; ikisinin birlikte bulunması gerekir.",
    ["Genel bilginin kural işlevinin açıklanması", "Özel bilginin durum belirleme işlevinin açıklanması", "İki bilginin birlikte gerekliliğinin gösterilmesi"]),
  // uA6
  reviewed("understand",
    "Metinde aynı yargıya iki farklı yoldan ulaşılmıştır: biri kural ve özel durum bilgisine, diğeri bir kişi grubunun inancına dayanmaktadır. Bu iki yolun ortaya koyduğu dayanağın gücü bakımından aynı türden olup olmadığını açıklayınız.",
    "Aynı türden değildir. Kurala ve özel durum bilgisine dayanan yol, yargıyla arasında denetlenebilir bir mantıksal bağ kurar. Kişilerin inancına dayanan yol ise yargının doğruluğunu benimseyen sayısına indirger. Bu nedenle metinde ikinci yol, ilk yol kadar güçlü bir gerekçe değildir.",
    ["İki dayanak yolunun ayrı ayrı belirlenmesi", "Denetlenebilir mantıksal bağın gerekçe olarak gösterilmesi", "İnanca dayalı yolun daha zayıf sayıldığının açıklanması"]),
  // pA1
  reviewed("apply",
    "Bir öğrenci şu argümanı kurmuştur: Bütün kayıtlı öğrenciler sınavdan not alır; bu öğrenci sınavdan not almıştır; öyleyse bu öğrenci kayıtlıdır. Argümanın hangi öncülü eksiktir; eksik öncülü yazınız.",
    "Eksik öncül şudur: Not alabilmek için kaydın tamamlanmış olması gerekir. Metindeki çıkarımda genel kural ile özel durum bilgisi birlikte bulunduğu için sonuç çıkarılmıştır. Verilen argümanda ise kural eksik olduğu için not alma bilgisi kayıt bilgisini doğrulamaz.",
    ["Eksik öncülün doğru biçimde belirlenmesi", "Eksik öncülün genel kural biçiminde yazılması", "Metindeki çıkarımla eksik öncül arasındaki farkın açıklanması"]),
  // pA2
  reviewed("apply",
    "Bir öğrenci, aynı öğrencinin sınıfın başarılı öğrencilerinden biri olduğunu ve aynı zamanda sınıfın başarısız öğrencilerinden biri olduğunu söylüyor. Metindeki çelişkili sözde olduğu gibi, bu iki ifadeyi değerlendiriniz ve durumu belirleyen ek bilginin ne olduğunu belirtiniz.",
    "İki ifade aynı öğrenci hakkında, aynı ölçüt olan başarı bakımından ve aynı anda ileri sürüldüğü için çelişki oluşturur. Ancak çelişkinin oluşması, ifadelerden hangisinin yanlış olduğunu tek başına göstermez. Durumu belirleyen ek bilgi, iki ifadenin hangi zaman aralığına ait olduğudur; öğrenci yıl boyunca başarılı, yalnız son dönemde başarısız olmuş olabilir.",
    ["Çelişkinin oluştuğunun gerekçesiyle belirtilmesi", "Çelişkinin hangi ifadenin yanlış olduğunu göstermediğinin açıklanması", "Durumu belirleyen zaman bilgisinin tanımlanması"]),
  // pA3
  reviewed("apply",
    "Metinde atlasın kayıtlı olduğu yargısı, sınıftaki herkesin inancına dayandırılarak desteklenmektedir. Aynı yargıyı, kişilerin inancına değil denetlenebilir bir bilgiye dayandıran bir gerekçe yazınız ve iki gerekçe arasındaki mantıksal farkı belirtiniz.",
    "Özgün gerekçe örneği: Kayıt defterinde atlasın kayıt satırının bulunması. Fark şudur: ilk gerekçe yargının doğruluğunu benimseyen kişi sayısına bağlar, ikincisi doğrulanabilir bir kayda dayanır. Denetlenebilir bilgi daha güçlü bir dayanaktır; ancak tek bir kayıt kontrolü diğer kitaplar için genel bir yöntem sayılmaz.",
    ["Denetlenebilir dayanağa dayanan gerekçenin yazılması", "İnanç temelli ile denetim temelli gerekçenin farkının açıklanması", "Tek bir kontrolün genel yöntem sayılmadığının belirtilmesi"]),
  // pA4
  reviewed("apply",
    "Şu iki bilgiyi bir sonuçla tamamlayınız ve tamamladığınız metni iki öncül ve bir sonuç olarak yazınız: Bütün denizciler cankurtaran botlarla görev yapar; Kaan denizci değildir.",
    "Öncül 1: Bütün denizciler cankurtaran botlarla görev yapar; öncül 2: Kaan denizci değildir; sonuç: Kaan cankurtaran botlarla görev yapmaz. Metindeki çıkarımda genel kural ile özel durum bilgisi birleştiğinde sonuç çıkar, bu durumda da aynı düzen kurulmuştur. Yazılışta farklı sözcükler kullanılabilir.",
    ["Genel kuralın öncül olarak yazılması", "Kişi bilgisinin öncül olarak yazılması", "Kişinin durumuna uygun sonucun çıkarılması"]),
  // pA5
  reviewed("apply",
    "Şu argümanı inceleyiniz: Bütün sınıfın ön sıradaki öğrencileri sınıf başkanı seçilmiştir; bu öğrenci sınıf başkanı seçilmiştir; öyleyse bu öğrenci sınıfın ön sıradaki öğrencilerinden biridir. Bu argümanın sonucu için hangi bilginin doğruluğunun sınanması gerektiğini belirtiniz.",
    "Sınanması gereken bilgi, sınıfın ön sıradaki öğrencilerinin listesidir; yalnızca bu liste doğruysa sonuç doğrudur. Argümanın biçimi geçerlidir, ancak biçim öncüllerin doğruluğunu kanıtlamaz. Metindeki kayıt durumunda da atlasın okul kitabı olması ve kayıt kuralı ayrıca denetlenmelidir.",
    ["Doğruluğu sınanması gereken bilginin belirlenmesi", "Argümanın biçiminin doğruluk garantisi vermediğinin açıklanması", "Metindeki kayıt durumuna benzer bir örnek gösterilmesi"]),
  // pA6
  reviewed("apply",
    "Şu argümanın sonucunun öncüllerden zorunlu olarak çıkıp çıkmadığını belirleyiniz ve gerekçenizi metindeki çıkarımla karşılaştırarak yazınız: Bütün şarkıcılar nota bilir; bu kişi şarkıcıdır; öyleyse bu kişi nota bilir.",
    "Sonuç öncüllerden zorunlu olarak çıkar: nota bilme, şarkıcı olmanın sonucudur. Metindeki kayıt çıkarımıyla aynı düzen kurulmuştur; her ikisinde de genel kural özel duruma uygulanmıştır. Yapı geçerlidir, ancak kişinin gerçekten şarkıcı olduğu ve notayı bildiği ayrıca denetlenmelidir.",
    ["Sonucun öncüllerden zorunlu çıktığının belirlenmesi", "Çıkarımın metindeki çıkarımla aynı düzeni kurduğunun gösterilmesi", "Genel kuralın geçerliliğinin ayrıca denetlenmesi gerektiğinin belirtilmesi"]),
  // aA1
  reviewed("analyze",
    "Şu iki gerekçeyi karşılaştırınız: birincisi, bütün kayıtlı öğrencilerin deneme sınavına katıldığı ve bu öğrencinin katıldığı bilgilerine dayanarak not aldığını söylüyor; ikincisi, sınıftaki herkesin not aldığını söylüyor. Hangi dayanağın neden daha güçlü olduğunu açıklayınız.",
    "Birinci gerekçe, denetlenebilir iki bilgiye dayanır ve sonucu bir kuraldan türetir; ikinci gerekçe yalnızca benimseme sayısına dayanır. Metinde çoğunluğa dayalı gerekçenin kurala dayalı çıkarımdan daha zayıf olduğu belirtilir. Bu nedenle birinci gerekçe daha güçlüdür; ancak o da öncüllerin doğruluğunu kendiliğinden kanıtlamaz.",
    ["İki gerekçenin dayandığı bilgilerin karşılaştırılması", "Denetlenebilir bilgiye dayanmanın avantajının açıklanması", "Birinci gerekçenin de doğruluk garantisi vermediğinin belirtilmesi"]),
  // aA2
  reviewed("analyze",
    "Metindeki üçüncü öğrenci, atlasın kayıtlı olduğu yargısını sınıftaki herkesin inancına dayandırmaktadır. Bu gerekçenin arkasında yatan örtük varsayımı belirleyiniz ve varsayımın doğru olup olmadığını tartışınız.",
    "Örtük varsayım şudur: sınıftaki herkesin doğru inandığı şey doğrudur. Bu varsayım doğru değildir; insanlar aynı yanlış inançta bulunabilir ya da doğruyu yanlış biçimde formüle edebilir. Metinde asıl dayanak, sınıftaki inanç değil; kayıt kuralı ile atlasın okul kitabı olması bilgisidir.",
    ["Örtük varsayımın açıkça formüle edilmesi", "Varsayımın doğru olmadığının gerekçesiyle gösterilmesi", "Metindeki gerçek dayanağın ayırt edilmesi"]),
  // aA3
  reviewed("analyze",
    "Metinde bir kişi, atlasın hem kayıtlı hem kayıtlı değildiğini söyleyerek çıkarımı çürüttüğünü ileri sürmektedir. Bu iddianın, çıkarımın geçerliliği ile sonucun doğruluğu arasındaki ayrım çerçevesinde çözümleyiniz.",
    "Çelişkili söz, çıkarımın biçimini bozmaz; çıkarım hâlâ geçerli kurulmuştur. Çelişki, atlasın kayıtlı olduğu sonucunun doğruluğunu tartışmaya açar. Yani söylenen çelişki, sonucun doğruluğu hakkındadır; çıkarımın geçerliliği hakkında değildir. Bu ayrım, metindeki değerlendirme adımlarının ayrı ayrı yapılmasını gerektirir.",
    ["Çelişkinin sonucun doğruluğunu tartıştığının gösterilmesi", "Çıkarımın geçerliliğinin çelişkiden etkilenmediğinin açıklanması", "İki değerlendirme adımının ayrılması"]),
  // aA4
  reviewed("analyze",
    "Metindeki iki kişinin aynı atlas hakkında söylediklerini birbirine tutarlılık açısından değerlendiriniz; bu değerlendirmenin neyi, neyi denetlemediğini belirtiniz.",
    "İki söz, aynı nesne hakkında karşıt yargılar içerdiği için birbiriyle tutarsızdır. Bu denetim yalnızca ifadelerin birbirine uyumunu gösterir; çıkarımın kurala uygun kurulup kurulmadığını göstermez. Metinde bu nedenle tutarlılık, çıkarım ilişkisi ve öncül-sonuç ayrımı ayrı ayrı incelenir.",
    ["İki sözün tutarsızlığının gerekçesiyle gösterilmesi", "Tutarlılık denetiminin sınırlarının belirtilmesi", "Ayrı ayrı incelenmesi gereken başka denetimlerin sayılması"]),
  // aA5
  reviewed("analyze",
    "İki çıkarımı karşılaştırınız: birincisi, bütün okul kitaplarının kayıtlı olduğu ve atlasın okul kitabı olduğu bilgilerinden atlasın kayıtlı olduğu sonucunu çıkarıyor; ikincisi, bütün kayıtlı kitapların okul kitabı olduğu ve atlasın kayıtlı olduğu bilgilerinden atlasın okul kitabı olduğu sonucunu çıkarıyor. İki çıkarımın benzer yapısını ve farklı sonucunu belirtiniz.",
    "İkisi de aynı düzeni kurar: genel bir kural özel bir duruma uygulanır ve sonuç çıkar. Fark, uygulanan genel kuralın ve özel durumun yer değiştirmesidir; birinde kayıt kuralı ile atlasın okul kitabı olması vardır, diğerinde bunlar yer değiştirmiştir. Metindeki çıkarımın kendisi birincisine uyar.",
    ["İki çıkarımın ortak düzeninin belirlenmesi", "Genel kural ile özel durumun yer değiştirmesinin gösterilmesi", "Metindeki çıkarımla benzerliğin ortaya konması"]),
  // aA6
  reviewed("analyze",
    "Bir argümanı değerlendirirken mantıksal ilişkinin doğruluğu ile ifadelerin birbirine tutarlılığı birbirinden ayrı denetlenmelidir. Bu iki denetim arasındaki ilişkiyi çözümleyiniz; birinin diğerini yerine geçirip geçirmediğini belirtiniz.",
    "İkisi birbirinin yerine geçmez. Mantıksal ilişkinin doğruluğu, ifadelerin birbirini tutarlı biçimde destekleyip desteklemediğine; tutarlılık ise çelişkili ifadelerin bulunup bulunmadığına bakar. Metindeki atlas çıkarımı mantıksal olarak kuruludur; buna karşılık aynı atlas için ileri sürülen karşıt ifade tutarsızlık gösterir. İki bulgu birlikte değerlendirilmelidir.",
    ["İki denetimin ayrı işlevlerinin belirlenmesi", "Birinin diğerini yerine geçirmediğinin açıklanması", "Metindeki çıkarım ve karşıt ifadeye uygulanması"]),
  // eA1
  reviewed("evaluate",
    "Bir öğrenci, atlasın kayıtlı olduğu yargısının sınıftaki herkes tarafından benimsendiği için kanıtlanmış sayılması gerektiğini ileri sürüyor. Bu yargıyı değerlendiriniz.",
    "Yargı desteklenmez. Bir yargının çok kişi tarafından benimsenmesi, onun doğruluğunun kanıtı değildir; metinde bu gerekçenin çoğunluğa başvurma olduğu belirtilir. Kanıt, yargıyla ilgili bağımsız ve denetlenebilir bir bilgiye dayanmalıdır. Metindeki tümdengelim bu tür bir dayanak sunar; benimseme sayısı sunmaz.",
    ["Çoğunluğun kanıt sayılmadığının gerekçesiyle gösterilmesi", "Denetlenebilir bilgiye ihtiyaç duyulduğunun belirtilmesi", "Metindeki tümdengelimle benimseme gerekçesinin karşılaştırılması"]),
  // eA2
  reviewed("evaluate",
    "Bir kişi, atlas için hem kayıtlı hem kayıtlı değildiğini söyleyen ifadeyi duyduğu için atlasın kayıtlı olmadığının kesin olduğunu ileri sürüyor. Bu yargıyı değerlendiriniz.",
    "Yargı kesin değildir. Çelişkili ifade, iki ifadeden en az birinin doğru olmadığını gösterir; hangisinin yanlış olduğunu tek başına belirlemez. Metindeki tümdengelim ise atlasın kayıtlı olduğu yönünde bir destek sunar. Bu nedenle çelişkili söz, atlasın kayıtlı olmadığını kanıtlamaz; yalnızca tartışma konusu açar.",
    ["Çelişkinin hangi ifadenin yanlış olduğunu belirlemediğinin açıklanması", "Metindeki tümdengelemin yönünün gösterilmesi", "Yargının kesinlik derecesinin değerlendirilmesi"]),
  // eA3
  reviewed("evaluate",
    "Şu çıkarımı değerlendiriniz: Bütün okul yarışmalarına katılan öğrenciler ön elemeye geçmiştir; bu öğrenci ön elemeye geçmiştir; öyleyse bu öğrenci okul yarışmasına katılmıştır. Bu çıkarımın sonucu öncüllerden zorunlu olarak çıkıyor mu?",
    "Çıkmaz. Ön elemeye geçmek, yarışmaya katılmış olmanın sonucu değildir; ön elemeye geçmek için yarışmaya katılmış olmak gerekir, tersi yeterli değildir. Metindeki çıkarımda olduğu gibi genel kuralın özel duruma uygulanması gerekir; burada eksik olan, ön elemeye geçmenin yarışmaya katılmaya bağlı olduğu bilgisidir. Sonuç öncüllerden zorunlu olarak çıkmadığı için çıkarım geçerli değildir.",
    ["Sonucun zorunlu olarak çıkmadığının gerekçesiyle gösterilmesi", "Eksik öncülün açıkça belirlenmesi", "Metindeki çıkarım biçimiyle karşılaştırılması"]),
  // eA4
  reviewed("evaluate",
    "Bir öğrenci, metinde kurulan çıkarımın, atlasın okul kitabı olduğu bilgisi olmadan da geçerli olabileceğini ileri sürüyor. Bu yargıyı değerlendiriniz.",
    "Yargı doğru değildir. Çıkarımın ikinci öncülü atlasın okul kitabı olmasıdır; bu öncül çıkarıldığında atlasın kayıtlı olduğu sonucu artık öncüllerden çıkmaz. Metinde iki öncülün birlikte bulunması, sonucun zorunlu olarak çıkmasını sağlar. Öncülü kaldırmak çıkarımın biçimini değil, sonucun dayanağını ortadan kaldırır.",
    ["İkinci öncülün kaldırılmasının sonucu çıkarmadığının gösterilmesi", "İki öncülün birlikte bulunmasının gerekliliğinin açıklanması", "Geçerlilik ile dayanak eksikliğinin ayrılması"]),
  // eA5
  reviewed("evaluate",
    "Bir öğrenci, bir film hakkında, sınıftaki herkes bu filmi beğendiği için film kesinlikle başarılı olacaktır diyor. Bu yargıyı değerlendiriniz.",
    "Yargı desteklenmez. Beğenme sayısı, filmin başarılı olacağına ilişkin bir kanıt değildir; burada çoğunluğa başvurma vardır. Ayrıca film hakkında yargı, filmle ilgili denetlenebilir bilgilere dayanmalıdır. Metinde geçerli çıkarımın öncüllerin doğruluğunu tek başına kanıtlamadığı belirtilir; geleceğe ilişkin bir başarı yargısı için ise hiçbir güvence verilmez.",
    ["Çoğunluğa başvurmanın yargıyı taşımadığının gösterilmesi", "Başarı yargısı için denetlenebilir bilgiye ihtiyaç duyulduğunun belirtilmesi", "Geleceğe ilişkin bir güvence verilmediğinin açıklanması"]),
  // eA6
  reviewed("evaluate",
    "Bir öğrenci, metindeki atlas çıkarımının geçerli olmasının, çıkarımın güçlü olduğunu gösterdiğini ileri sürüyor. Bu yargıyı metindeki dayanakları kullanarak değerlendiriniz.",
    "Yargı sınırlı olarak doğrudur ancak eksiktir. Geçerli bir çıkarım, sonucun öncüllerden ne kadar zorunlu çıktığını gösterir; bu, sonucun kesin doğruluğunu göstermez. Metinde kayıt kuralı ve atlasın okul kitabı olması bilgisi çıkarımın gücünü artırır, ancak bu iki bilginin de doğruluğu denetlenmelidir.",
    ["Geçerli çıkarımın güç ile doğruluğun karıştırılmadığının gösterilmesi", "Metindeki iki bilginin dayanak değerinin açıklanması", "Öncül doğruluğunun denetlenmesi gerektiğinin belirtilmesi"]),
  // cA1
  reviewed("create",
    "Metindeki mantık kavramlarını sınayan, birbirinden farklı yönlere yönelik üç soruluk kısa bir test yazınız; her sorunun hangi kavramı ölçtüğünü sorunun altına yazınız.",
    "Örnek test: (1) Bir kişi, atlasın kayıtlı olduğu yargısına genel bir kuralı uygulayarak varıyor; bu varışta hangi mantık işlemi işletilmiştir (tümdengelim)? (2) Bir kişi, atlasın kayıtlı olduğunu, çünkü herkesin öyle düşündüğünü ileri sürüyor; bu gerekçe hangi soruna dayanır (çoğunluğa başvurma)? (3) Bir kişi, atlasın hem kayıtlı hem kayıtlı değildiğini söylüyor; bu sözde ne vardır (çelişki)? Her soru tek bir kavramı ölçer ve metinde görülen bir duruma dayanır.",
    ["Üç sorunun da metinde görülen durumlara dayanması", "Her sorunun tek bir kavramı sınadığının belirtilmesi", "Ölçülen kavramların soruların altında yazılması"]),
  // cA2
  reviewed("create",
    "Metinde kurulan çıkarımın, aynı biçimde kurulmuş ama sonucu ters yönde değişen bir karşı örneğini yazınız ve aralarındaki farkı belirtiniz.",
    "Örnek karşı örnek: Bütün okul kitapları kayıtlıdır; bu atlas bir okul kitabı değildir; öyleyse bu atlas kayıtlı değildir. Metindeki çıkarımda atlas bir okul kitabı olduğu için kayıtlı sayılmıştı; burada atlasın okul kitabı olmaması sonucu ters yönde çevirmektedir. Biçim aynıdır; değişen, özel durum bilgisidir. Her iki çıkarım da metinle aynı mantıksal düzeni gösterir.",
    ["Sonucu ters yönde çeviren karşı örneğin yazılması", "Değişen öğenin özel durum bilgisi olduğunun gösterilmesi", "İki çıkarımın aynı mantıksal düzeni taşıdığının belirtilmesi"]),
  // cA3
  reviewed("create",
    "Metindeki mantık kavramlarının öğrenilmesini hedefleyen bir sınıf etkinliği tasarlayınız; etkinliğin amacını, uygulanışını ve öğrencilerin göstereceği beceriyi yazınız.",
    "Örnek etkinlik: Öğrenciler ikişerli eşleşerek biri tümdengelemi diğeri çoğunluğa dayalı gerekçeyi savunur; dinleyen kalan öğrenciler gerekçenin dayanağını söyleyerek hangisinin güçlü olduğunu tartışır. Amaç, geçerli çıkarımla benimseme gerekçesini ayırt etmektir. Gösterilen beceri, gerekçenin hangi türden olduğunu adlandırıp karşı gerekçe üretmektir.",
    ["Etkinliğin amaç ve uygulanışının birlikte yazılması", "Öğrencilerin göstereceği becerinin belirtilmesi", "Etkinliğin metindeki kavramlara bağlanması"]),
  // cA4
  reviewed("create",
    "Metindeki çıkarımın geçerliliği ile sonucun doğruluğu arasındaki farkı, en çok üç cümlelik bir pano metni olarak yazınız.",
    "Örnek pano metni: Geçerli çıkarım, öncüller doğruysa sonucun da doğru olacağını söyler. Geçerli olmak, atlasın gerçekten kayıtlı olduğunu kanıtlamaz. Bu yüzden kayıt kuralını ve atlasın okul kitabı olmasını da denetlemek gerekir. Metin, pano metninin üç cümleye sığan özünü verir; daha kısa ya da daha uzun yazımlar da kabul edilir.",
    ["Üç cümleyle sınırlı pano metninin yazılması", "Geçerlik ile doğruluğun farkının metinde belirtilmesi", "Denetim gereğinin pano metnine eklenmesi"]),
  // cA5
  reviewed("create",
    "Metindeki çıkarımı, öncül–sonuç–çıkarım ilişkisi görünür olacak biçimde kâğıt üzerinde gösteren bir şema çiziniz; şemada hangi öğenin hangi öğeden çıktığını belirtiniz.",
    "Örnek şema: Genel kural ve özel durum bilgisi oklarla birleşir ve ortak bir sonuç kutusuna bağlanır; kutunun altına çıkarım türü yazılır. Çizimde okların yönü, hangi öğeden hangi öğeye çıkarıldığını göstermelidir. Metin, şemanın içeriğini belirler; çizim biçimi özgün olabilir.",
    ["Öncül ve sonucu gösteren şemanın çizilmesi", "Okların çıkarım yönünü göstermesi", "Çıkarım türünün şemada belirtilmesi"]),
  // cA6
  reviewed("create",
    "Bu derste öğrencilerin kazanmasını istediğiniz mantık becerisini tek bir ölçüt cümlesi biçiminde yazınız ve bu ölçütün metindeki hangi değerlendirmede kullanılabileceğini belirtiniz.",
    "Örnek ölçüt: Öğrenci, bir argümanın sonucunu öncüllerinden çıkaran mantıksal ilişkiyi gösterir ve bu ilişkinin doğruluğunu doğruluktan ayırır. Bu ölçüt, metindeki atlas çıkarımının değerlendirilmesinde kullanılabilir: öğrenci çıkarımı kurar ve ayrıca onun doğruluğunu denetleme gereğini gösterir. Ölçütün öğrenci davranışını tarif etmesi beklenir.",
    ["Tek cümleyle davranışı tarif eden ölçütün yazılması", "Ölçütün metindeki hangi değerlendirmede kullanılacağının belirtilmesi", "Doğruluk ile geçerliliğin ayrımının ölçütte korunması"]),
];

// ---- Bileşen 1: ifadeleri bağlamını koruyarak öncül ve sonuca ayırma ----
const extras1: Task[] = [
  // uB1
  reviewed("understand",
    "Metinde temsilcinin sözündeki üç cümlenin hangi işlevleri üstlendiğini belirleyiniz; bir ifadenin öncül sayılmasının ölçütünü kendi cümlelerinizle açıklayınız.",
    "İlk cümle kural, ikinci cümle kişi hakkındaki bilgi, üçüncü cümle ise sonuçtur. Bir ifade, başka bir yargının dayanağı olarak kullanıldığında öncül olur; yani ölçüt sıra değil, dayanak ilişkisidir. Metin, iki öncülün birlikte sonucu doğurduğunu gösterir.",
    ["Üç cümlenin işlevlerinin ayırt edilmesi", "Öncül sayılma ölçütünün dayanak ilişkisi olarak açıklanması", "Metindeki iki öncülün sonucu birlikte doğurduğunun belirtilmesi"]),
  // uB2
  reviewed("understand",
    "Metindeki temsilcinin kuralında geçen “yalnız” sözcüğünün, kurala kattığı sınırlamayı açıklayınız; bu sınırlamanın sonucu nasıl belirlediğini belirtiniz.",
    "Yalnız sözcüğü, girişin yalnız kulüp üyelerine özgü olduğunu söyler; yani üye olmayan birinin girememesi kuralın sonucudur. Sınırlamanın kaldırılması, üye olmayanların da girebileceği bir kural bildirmiş olurdu ve o durumda Deniz hakkındaki sonuç da değişirdi. Sınırlayıcı sözcük, çıkarımın dönüşüm noktasıdır.",
    ["Yalnız sözcüğünün sınırlama işlevinin açıklanması", "Sınırlamanın kaldırılmasının sonucu değiştireceğinin belirtilmesi", "Sınırlayıcı sözcüğün çıkarımdaki yerinin gösterilmesi"]),
  // uB3
  reviewed("understand",
    "Metinde “bu hafta” ifadesi hem kuralda hem sonuçta geçmektedir. Zaman sınırının iki yerde korunmasının neden önemli olduğunu açıklayınız.",
    "Kuralın hangi dönemde geçerli olduğu ve ulaşılan sonucun hangi dönemi kapsadığı aynı sınırla belirtilmiştir. Sonucta zamanın tekrarlanması, kuralın bu haftayla sınırlı olduğunu hatırlatır ve sonucun başka dönemlere genişletilmesini zorlaştırır. Zaman yalnız sonuçta bulunsaydı kuralın kapsamı belirsizleşirdi.",
    ["Zaman sınırının kural ve sonuçta yer aldığının belirtilmesi", "Tekrarlamanın genişletmeyi zorlaştırdığının açıklanması", "Zamanın yalnız sonuçta kalmasının yaratacağı belirsizliğin gösterilmesi"]),
  // uB4
  reviewed("understand",
    "Metindeki arkadaşın sözü, “Demek ki Deniz hiçbir zaman kütüphaneye giremez” biçimindedir. Bu sözün, temsilcinin sözünden neyi eklediğini belirleyiniz.",
    "Arkadaş, temsilcinin sözünden bir kural ile bir durum bilgisini almış, ancak bu hafta sınırını hiçbir zamana çevirerek sonucun kapsamını genişletmiştir. Eklenen, kuralın gelecekte de aynı biçimde geçerli olacağı varsayımıdır. Metin, bu varsayımın verilmediğini belirtir.",
    ["Arkadaşın sözünün genişletilmiş kapsamının belirlenmesi", "Varsayılan zaman genişletmesinin açığa çıkarılması", "Varsayımın metinde verilmediğinin belirtilmesi"]),
  // uB5
  reviewed("understand",
    "Metindeki kural ile durum bilgisi birlikte hangi sorulara cevap verir, hangi sorulara cevap vermez? Sınırları belirleyiniz.",
    "Verilen bilgiler, kulüp üyesi olmayanların bu hafta kütüphaneye girememesi ve arkadaşın bu sonucu genişletmesi konusunda cevap verir. Verilmediği konular üye olanların kesinlikle girebildiği, gelecekte üyeliğin değişip değişmeyeceği ve başka dönemlerdeki kuralın ne olacağıdır. Metin, bu sınırları aşan sonuçlara izin vermez.",
    ["Verilen bilgilerin cevapladığı soruların belirlenmesi", "Metnin cevaplamadığı soruların saptanması", "Metnin sınırı aşan sonuçlara izin vermediğinin açıklanması"]),
  // uB6
  reviewed("understand",
    "Metindeki kural tek başına Deniz hakkında hiçbir şey söylemez. Kuralın tek başına neden yeterli olmadığını açıklayınız.",
    "Kural, hangi koşulun sağlanması hâlinde girişin mümkün olduğunu söyler; kimin o koşulu sağladığını söylemez. Sonuç için kuralın yanı sıra kişi hakkındaki bilgi de gerekir; ikisi birlikte sonucu doğurur. Metin, iki öncülün birlikte kullanılmasını gösterir.",
    ["Kuralın kişi hakkında hüküm vermediğinin belirtilmesi", "Kişi bilgisinin sonuç için gerekliliğinin açıklanması", "İki öncülün birlikte işlevinin gösterilmesi"]),
  // pB1
  reviewed("apply",
    "Aşağıdaki cümle, metindeki sözün zaman sınırını yitirmiş hâlidir: Deniz kütüphaneye giremez. Cümleyi eksik öğeyi ekleyerek yeniden yazınız ve hangi bağlam öğesini eklediğinizi belirtiniz.",
    "Eksik öğe zaman sınırıdır; düzeltilmiş cümle, Deniz bu hafta kütüphaneye giremez biçimindedir. Böylece hem kuralın dönemi hem sonucun dönemi korunur. Zaman eklenmeden yazılan hâl, metinde verilmeyen bir bütünlük iddiası taşır.",
    ["Eksik bağlam öğesinin zaman sınırı olarak belirlenmesi", "Düzeltilmiş cümlenin bağlamla yazılması", "Zamanın eklenmesinin anlamı koruduğunun gösterilmesi"]),
  // pB2
  reviewed("apply",
    "Şu iki kuralı karşılaştırınız: metindeki kural, bu hafta kütüphaneye yalnız kulüp üyelerinin girebileceğini bildirmektedir; ikinci kural ise bu hafta kütüphaneye yalnız kulüp üyelerinin giremediğini bildirmektedir. İki kuralın taşıdığı anlam aynı mıdır; gerekçenizi yazınız.",
    "Aynı değildir. Birinci kural, girişin yalnız üyelere özgü olduğunu, yani üye olmayanların giremediğini söyler. İkinci kural, üyelerin giremediğini ama üye olmayanların girebildiğini söyler; bu, metindeki kuralın tam tersidir. Böylece Deniz hakkındaki sonuç da tersine döner.",
    ["İki kuralın anlamının karşılaştırılması", "Üye olmayanların giriş durumunun ayrıştırılması", "Deniz hakkındaki sonucun değiştiğinin belirtilmesi"]),
  // pB3
  reviewed("apply",
    "Şu kuralı, metindeki gibi iki öncül ve bir sonuç olarak tamamlayınız: Bu ay yalnız fotoğraf kulübü üyeleri tiyatro salonuna girebiliyor. Sınıfa girmeyen bir öğrenci hakkında uygun bir kişi bilgisi ekleyiniz ve sonucu yazınız.",
    "Öncül 1: Bu ay tiyatro salonuna yalnız fotoğraf kulübü üyeleri girebilir. Öncül 2: Bu öğrenci fotoğraf kulübü üyesi değildir. Sonuç: Bu öğrenci bu ay tiyatro salonuna giremez. Zaman sınırı hem öncülde hem sonuçta korunmuştur.",
    ["Kuralın öncül olarak yazılması", "Üye olmayan kişi bilgisinin eklenmesi", "Zamanı koruyan sonucun çıkarılması"]),
  // pB4
  reviewed("apply",
    "Metinde temsilcinin sözü, kulüp üyelerinin girişini kesinleştirmez. Şu anlatımı bu eksikliği gidererek düzeltiniz: kulüp üyesi olan herkesin bu hafta kütüphaneye gireceğini bildiren bir cümle. Düzeltmenin, metindeki kurala ne biçimde uyduğunu açıklayınız.",
    "Düzeltilmiş anlatım, bu hafta kütüphaneye yalnız kulüp üyelerinin girebileceğini bildirir. Bu, metindeki kuralın aynısıdır ve üyelerin kesinlikle gireceğini iddia etmez. Metinde yalnızca girişin üyelere özgü olduğu belirtilir.",
    ["Düzeltilmiş anlatımın metindeki kurala uygun yazılması", "Üyelerin kesin girişinin örtük olmadığının gösterilmesi", "Düzeltmenin gerekçesinin ayrıca açıklanması"]),
  // pB5
  reviewed("apply",
    "Bir öğrenci, arkadaşın sözünü, Deniz'in bütün hayatı boyunca kütüphaneye giremeyeceği biçiminde düzeltmiştir. Bu düzeltme, arkadaşın sözünden neyi çözmüş ve neyi çözmemiştir?",
    "Düzeltme, kuralın yalnız bir haftayı kapsadığı yönündeki hatalı genişletmeyi ortadan kaldırmamıştır; yalnızca başka bir genişletme getirmiştir. Çözülen, hiçbir zaman yerine bütün hayatı boyunca denmesiyle bir sözcük değişikliğidir, kapsam değişikliği değildir. Doğru düzeltme, sonucu belirtilen dönemle sınırlamak olurdu.",
    ["Düzeltmenin kapsam genişletmesini gidermediğinin belirlenmesi", "Sözcük değişikliği ile kapsam değişikliğinin ayrılması", "Doğru düzeltmenin ilkesinin ayrıca açıklanması"]),
  // pB6
  reviewed("apply",
    "Metinde kural bildiren cümle ile Deniz'in üye olmadığını söyleyen cümle, sonucun birlikte dayanağıdır. Bu iki cümlenin sonuca bağlanma biçimini kendi cümlelerinizle açıklayınız; ikisi arasındaki bağ kurulmadan sonuç nasıl olurdu?",
    "Kural, genel bir koşulu bildirir; ikinci cümle, o koşulun Deniz için sağlanmadığını bildirir. İkisi birleştiğinde sonuç çıkar. Yalnız kural alınsa sonuç hakkında bir şey söylenemezdi; yalnız üyelik bilgisi alınsa da girişin üyelere özgü olduğu bilinmeden sonuç çıkmazdı.",
    ["Kural ile durum bilgisinin ortak işlevinin açıklanması", "Her birinin tek başına yetersizliğinin gösterilmesi", "İkisinin birleşmesiyle sonucun oluşmasının belirtilmesi"]),
  // aB1
  reviewed("analyze",
    "Metindeki arkadaşın sözü ile temsilcinin sözü arasındaki farkı, sonuçların kapsamı bakımından çözümleyiniz.",
    "Temsilcinin sonucu bir haftalık dönemle sınırlıdır ve yalnız kulüp üye olmayan bir kişi hakkındadır. Arkadaşın sonucu ise hem zamanı hem de kapsamı genişletmiştir: giriş hiçbir zaman mümkün değildir. Genişletme, öncül olarak verilen bilgilerde bulunmayan bir varsayıma dayanır.",
    ["İki sonucun kapsam farkının belirlenmesi", "Zaman ve kişi kapsamının genişletildiğinin gösterilmesi", "Genişletmenin öncüllerde bulunmayan varsayıma bağlandığının belirtilmesi"]),
  // aB2
  reviewed("analyze",
    "Metindeki sözde zaman sınırının kaldırılması hâlinde, hangi ifadelerin hangi yönde değişeceğini çözümleyiniz.",
    "Kural artık yalnız bu haftayı değil, genel olarak geçerli olur; sonuç da artık bu haftayla sınırlı kalmaz, Deniz hiç giremez. Yani zaman ifadesinin kaldırılması hem öncülün kapsamını hem sonucun kapsamını değiştirir. Bu, metin ile arkadaşın sözü arasındaki farkın özünü gösterir.",
    ["Kuralın kapsamının nasıl değişeceğinin belirlenmesi", "Sonucun kapsamının nasıl değişeceğinin gösterilmesi", "İki değişikliğin birlikte ele alınması"]),
  // aB3
  reviewed("analyze",
    "Metinde üyelik ile giriş arasındaki ilişki, metinde verilen bilgilerle ne tür bir bağıntıdır; bu bağıntının gerekli koşul mu yeterli koşul mu olduğunu çözümleyiniz.",
    "Metinde üyelik, giriş için gerekli koşuldur: üye olmayan giremez. Ancak metin, üye olanın gireceğini söylemez; dolayısıyla üyelik tek başına yeterli koşul değildir. Kural bir gereklilik bildirir, yeterlilik bildirmez.",
    ["Üyeliğin gerekli koşul işlevinin belirlenmesi", "Yeterli koşul olmadığının gerekçesiyle gösterilmesi", "Kuralın gereklilik bildirdiği yönün ortaya konması"]),
  // aB4
  reviewed("analyze",
    "Metindeki arkadaşın sözünün, hangi örtük öncüle dayandığını çözümleyiniz.",
    "Arkadaşın sözü, kuralın yalnız bu haftayı değil, bütün zamanlar için geçerli olduğu örtük öncülüne dayanır. Metin bu öncülü vermez; verdiği bilgi, kuralın bu haftayla sınırlı olmasıdır. Örtük öncülün kendisi doğru olabilir, ancak metne dayandığı söylenemez.",
    ["Örtük öncülün açıkça belirlenmesi", "Örtük öncülün metinde verilmediğinin gösterilmesi", "Doğruluk ile metne dayanma ayrımının yapılması"]),
  // aB5
  reviewed("analyze",
    "Metindeki iki öncülün biri kural, diğeri durum bilgisi olduğuna göre, bu iki tür bilginin çıkarımdaki ağırlıkları eşit değildir. Farkı çözümleyiniz.",
    "Kural olmadan durum bilgisi hiçbir şey ifade etmez; durum bilgisi olmadan kural hiçbir kişi hakkında hüküm vermez. Buna rağmen sonucu doğuran ve onu taşıyan genel yapı kuraldır; durum bilgisi yalnızca kuralın uygulanacağı durumu seçer. Metin, iki bilgiyi birlikte vererek bu ayrımı görünür kılar.",
    ["İki bilgi türünün işlev farkının gösterilmesi", "Kuralın taşıyıcı rolünün açıklanması", "Metnin iki bilgiyi birlikte vermesinin öneminin belirtilmesi"]),
  // aB6
  reviewed("analyze",
    "Metindeki arkadaşın sözünün, metindeki hangi bilgiyi aynı biçimde kullanıp hangi bilgiyi farklı biçimde kullandığını çözümleyiniz.",
    "Arkadaş, kulüp üyesi olmama bilgisini ve girişin üyelere özgü olduğu kuralını olduğu gibi kullanmıştır. Kullandığı tek farklı unsur, zaman sınırıdır: bu hafta yerine hiçbir zaman demiştir. Böylece söz, metinde verilmeyen bir gelecek bilgisine dayanmaktadır.",
    ["Kullanılan bilgilerin aynı biçimde aktarıldığının gösterilmesi", "Tek farklı unsurun zaman sınırı olduğunun belirlenmesi", "Arkadaşın metinde verilmeyen bilgiye dayandığının belirtilmesi"]),
  // eB1
  reviewed("evaluate",
    "Bir öğrenci, metindeki kuralın, kulüp üyesi olan herkesin kütüphaneye gireceğini bildirdiğini ileri sürüyor. Bu yargıyı değerlendiriniz.",
    "Yargı metne uymaz. Kural yalnız kulüp üyelerinin girebileceğini bildirir; üye olanların geri kalanının gireceğini bildirmez. Metin, girişin üyelere özgü olduğunu söyleyen bir sınırlama yapar; sınırlama, üye olanların da her koşulda gireceği anlamına gelmez. Gerekçeli değerlendirmeler kabul edilir.",
    ["Kuralın sınırlama yönünün doğru okunduğunun gösterilmesi", "Yeterlilik hükmünün metinden çıkarılmadığının belirtilmesi", "Yargıya gerekçeli bir karar verilmesi"]),
  // eB2
  reviewed("evaluate",
    "Bir öğrenci, arkadaşın sözünün yanlış olduğunu, çünkü Deniz'in gelecekte kulüba üye olabileceğini ileri sürüyor. Bu yargıyı, metnin verdiği bilgilerin sınırları çerçevesinde değerlendiriniz.",
    "Gerekçe metnin dışındadır. Metin, Deniz'in gelecekteki üyeliği hakkında bilgi vermez; yalnızca bu haftaki durumu ve kuralı bildirir. Arkadaşın sözü, verilmemiş bir bilgiye dayandığı için öncüllerden çıkmaz; ama hatanın kaynağı geleceği bilmemek değil, bu haftalık kuralı bütün zamanlara genişletmektir.",
    ["Gerekçenin metnin dışındaki bir bilgiye dayandığının gösterilmesi", "Arkadaşın sözünün öncüllerden çıkmadığının belirtilmesi", "Hatanın kaynağının doğru saptanması"]),
  // eB3
  reviewed("evaluate",
    "Bir öğrenci, temsilcinin sözündeki üç cümlenin hepsinin öncül olduğunu ileri sürüyor. Bu yargıyı değerlendiriniz.",
    "Yargı doğru değildir. Üçüncü cümle, diğer ikisinden çıkan sonuçtur; öncül değildir. Öncül, sonucun dayanağı olan ifadelerdir. Metin, iki öncülün bir sonucu doğurduğunu gösterdiği için bu ayrım gereklidir; öncül sayısını fazla saymak çıkarımın yapısını gizler.",
    ["Sonucun öncül sayılmadığının belirlenmesi", "Öncül sayısının belirsiz bırakılmasının eleştirilmesi", "Metindeki iki öncül bir sonucu yapısının gösterilmesi"]),
  // eB4
  reviewed("evaluate",
    "Bir öğrenci, arkadaşın sözünün, temsilcinin sözünden daha güçlü olduğunu, çünkü bir kişinin daha çok şey bildiğini ileri sürüyor. Bu yargıyı değerlendiriniz.",
    "Yargı desteklenmez. Bir kişinin daha çok bilgi sahibi olması, onun sözünün dayanağı olması anlamına gelmez; dayanağın metinde verilmiş olması gerekir. Arkadaşın sözü, metinde verilmeyen bir zaman bilgisini kullandığı için daha zayıf bir temele dayanır. Metin, kişi sayısına değil dayanağa bakmayı gerektirir.",
    ["Bilgi miktarının dayanak yerine geçmediğinin gösterilmesi", "Arkadaşın sözünün daha zayıf temele dayandığının belirtilmesi", "Metnin dayanak ölçütünün yargıya uygulanması"]),
  // eB5
  reviewed("evaluate",
    "Bir öğrenci, arkadaşın sözünün, temsilcinin sözünün bir devamı olduğunu ileri sürüyor. Bu yargıyı değerlendiriniz.",
    "Yargı doğrudur ve bu yüzden tehlikelidir: arkadaşın sözü, temsilcinin sözünden türetilmiş görünmektedir. Ancak türetilen kısım, metinde verilmeyen bir varsayımdır. Bir yargının bir öncekinden çıkması, o öncekinin verdiği bilgiyle sınırlıdır; çıkarsamanın geçerli olması için dayanağın doğru kurulmuş olması gerekir.",
    ["Türetilen sözün metinde verilmeyen varsayıma dayandığının gösterilmesi", "Dayanak ile varsayım arasındaki farkın açıklanması", "Yargının gerekçeli biçimde değerlendirilmesi"]),
  // eB6
  reviewed("evaluate",
    "Bir öğrenci, arkadaşın sözündeki genişletmenin, yalnızca bir zaman hatası olduğunu ileri sürüyor. Bu yargıyı değerlendiriniz.",
    "Yargı eksiktir. Genişletme yalnızca bir zaman hatası değildir; arkadaşın sözü, gelecekte üyelik durumu değişse bile girişin hiç kapanmayacağı anlamına gelir. Metin, hangi bilgilerin verildiğini ve hangi çıkarımların verilmediğini ayırır; yalnız zamanı görmek bu ayrımı kaçırır.",
    ["Genişletmenin yalnız zaman hatası olmadığının gösterilmesi", "Arkadaşın sözünün yarattığı ek sonucun belirlenmesi", "Metindeki bilgi sınırının yargıya uygulanması"]),
  // cB1
  reviewed("create",
    "Metinde verilen türden, kendi seçtiğiniz bir kurum ve bir kişi için iki öncül ve bir sonucu içeren kısa bir durum yazınız; zaman sınırını koruyunuz.",
    "Örnek durum: Bu hafta bisiklet parkına yalnız bisiklet kulübü üyeleri girebiliyor; Ayşe bisiklet kulübü üyesi değil; bu yüzden Ayşe bu hafta bisiklet parkına giremiyor. Öncül 1 kural, öncül 2 kişi bilgisi, sonuç zamanı koruyan yargıdır. Benzer özgün durumlar kabul edilir.",
    ["Kural ve kişi bilgisinin iki öncül olarak yazılması", "Zamanı koruyan bir sonucun oluşturulması", "Durumun metinden farklı bir kurum ve kişi içermesi"]),
  // cB2
  reviewed("create",
    "Metindeki arkadaşın sözünü, metindeki kapsamı aşmayacak biçimde yeniden ifade ediniz; hangi öğeyi koruduğunuzu belirtiniz.",
    "Yeniden ifade: Demek ki Deniz bu hafta kütüphaneye giremez. Korunan öğe, sonucun yalnız belirtilen dönemle sınırlı olmasıdır. Genişletilmiş anlam yerine metinde verilen anlam kullanılmıştır; kural, kişi bilgisi ve zaman korunmuştur.",
    ["Yeniden ifadenin metindeki dönemle sınırlı yazılması", "Korunan öğenin (zamanın) belirtilmesi", "Genişletilmiş anlamın kullanılmadığının gösterilmesi"]),
  // cB3
  reviewed("create",
    "Metinde bir kuralın, bir kişi hakkındaki bilgiyle birlikte kullanılması gerekmektedir. Kendi seçtiğiniz bir konu için bu iki tür bilgiyi içeren, ancak sonucu fazla genişletmeyen bir ifade yazınız.",
    "Örnek ifade: Bu ay sergi salonuna yalnız öğrenci kartı olanlar girebiliyor; bu öğrencinin kartı yok; bu yüzden bu öğrenci bu ay sergi salonuna giremiyor. İfade iki öncülü de içerir ve sonucu yalnız bu ayla sınırlar. Benzer özgün ifadeler kabul edilir.",
    ["Kural ile kişi bilgisinin birlikte bulunması", "Sonucun dar kapsamda tutulması", "Özgün bir konu ve durumun seçilmesi"]),
  // cB4
  reviewed("create",
    "Metindeki durumu, bir öğrencinin anlatımını denetleyen üç soruluk bir kontrol listesi yazınız; her sorunun neyi denetlediğini belirtiniz.",
    "Örnek kontrol listesi: (1) Kural hangi dönem için geçerli? (2) Sonuç hangi kişi hakkında ve hangi dönem için? (3) Sonuç, verilen bilgilerden mi çıkıyor, yoksa ek bir bilgi mi katıyor? Bu sorular, metindeki iki öncül ile arkadaşın genişletilmiş sözünü ayırt etmeyi sağlar.",
    ["Denetim sorularının metindeki bağlamı hedeflemesi", "Her sorunun denetlediği şeyin belirtilmesi", "Soruların arkadaşın genişletmesini yakalayabilmesi"]),
  // cB5
  reviewed("create",
    "Metindeki kuralın kendisine benzeyen, ancak başka bir alanda geçerli olan bir örneği yazınız; yazdığınız örnekte kuralı, durum bilgisini ve sonucu ayırınız.",
    "Örnek: Bu hafta yüzme havuzuna yalnız yüzme kulübü üyeleri girebiliyor; Kaan yüzme kulübü üyesi değil; bu yüzden Kaan bu hafta yüzme havuzuna giremiyor. Kural, durum bilgisi ve sonuç ayrılmış, zaman sınırı korunmuştur. Benzer özgün örnekler kabul edilir.",
    ["Yeni bir alana ait kuralın yazılması", "Kural, durum bilgisi ve sonucun ayrılması", "Zaman sınırının örnekte korunması"]),
  // cB6
  reviewed("create",
    "Metindeki arkadaşın sözünü, temsilcinin kuralını ve durum bilgisini içeren bir tabloya ekleyiniz; eklenen satırın tabloyu nasıl değiştirdiğini açıklayınız.",
    "Arkadaşın sözü tabloya üçüncü bir satır olarak eklenir, ama bu satır iki öncülün türettiği sonuçtan farklıdır: kapsamı geniştir. Tablo böylece iki sonucu bir arada gösterir ve hangisinin metinde dayanağı bulunduğunu görünür kılar. Bu, öğrencinin kendi tablosunu sınadığı bir çalışmadır.",
    ["Arkadaşın sözünün ayrı bir satır olarak eklenmesi", "Eklenecek satırın kapsamının geniş olduğunun gösterilmesi", "İki sonucun karşılaştırılabilir hâle getirilmesi"]),
];

// ---- Bileşen 2: ifadeleri anlamını değiştirmeden nesnel biçimde yeniden ifade etme ----
const extras2: Task[] = [
  // uC1
  reviewed("understand",
    "Metindeki duyurudaki iki ifade birbirinin yerine geçmez; ikisi birlikte okunduğunda anlamlı bir bütün oluşturur. Bu bütünlüğü kendi cümlelerinizle açıklayınız.",
    "Birinci ifade yağışın varlığına, ikinci ifade yağışın yokluğuna bağlıdır; ikisi birlikte, hava durumu ne olursa olsun etkinliğin nerede yapılacağını belirler. Yalnız bir dalı okumak, diğer hâlde ne olacağını belirsiz bırakır. Metin, iki dalın birlikte okunmasını gerektirir.",
    ["İki dalın birbirini tamamlama niteliğinin açıklanması", "Tek dalın yarattığı belirsizliğin gösterilmesi", "Dalların birlikte okunması gerektiğinin belirtilmesi"]),
  // uC2
  reviewed("understand",
    "Metindeki duyuruda yağışlı havada etkinliğin salona alınacağı bildirilmektedir. Bu ifadenin, olmuş bir olayı mı yoksa olacak bir durumu mu bildirdiğini açıklayınız.",
    "Ifade, olmuş bir olayı değil, bir planı ya da hüküm bildirmektedir; eylemin gelecekte gerçekleşececeğini söyler. Burada kastedilen, etkinliğin bahçeden içeri alınmasıdır. Metin, duyurunun geleceğe ilişkin bir hüküm olduğunu gösterir; bu yüzden yeniden ifade edilirken zaman kipinin korunması gerekir.",
    ["İfadenin geleceğe ilişkin hüküm bildirdiğinin anlaşılması", "Yer değiştirme bilgisinin açıklanması", "Zaman kipinin korunması gerektiğinin belirtilmesi"]),
  // uC3
  reviewed("understand",
    "Metindeki duyuruda hangi tür yargılar bulunmaz? Bu yargıların bulunmaması, duyurunun nesnel olmasına nasıl katkı sağlar? Açıklayınız.",
    "Duyuruda beğeni, övgü, suçlama ya da tahmin türü yargılar yoktur; yalnız yer, zaman ve hava koşuluna bağlı hükümler vardır. Nesnel anlatım, kişisel yorum eklememe ve yalnız verilen bilgilerle yetinme özelliğidir. Metindeki duyurunun bu özellik taşıması, yeniden ifade sırasında korunması gereken bir niteliktir.",
    ["Yorum ve değerlendirme türü yargıların bulunmadığının belirtilmesi", "Yalnız yer, zaman ve koşul bilgilerinin bulunduğunun gösterilmesi", "Neselliğin kişisel yorum eklememe olarak açıklanması"]),
  // uC4
  reviewed("understand",
    "Metindeki duyuruda hangi bilgiler verilmemiştir? Metnin sınırına giren bu eksik bilgileri belirtiniz.",
    "Duyuruda etkinliğin iptal edilmesi, başka etkinliklerin durumu, düzenleyen kişinin kim olduğu ya da etkinliğin neden yapılacağı hakkında bilgi yoktur. Metin, yalnız iki koşul, iki yer, bir gün ve tek bir etkinlik hakkında hüküm verir. Bu eksikler, yeniden ifade sırasında doldurulmamalıdır.",
    ["Verilmemiş bilgilerin tek tek sayılması", "Metnin veri sınırının belirlenmesi", "Eksik bilgilerin yeniden ifadede doldurulmaması gerektiğinin söylenmesi"]),
  // uC5
  reviewed("understand",
    "Metindeki duyurunun açık hava etkinliği niteliğini, duyurudaki yer bilgileriyle birlikte okuyunuz. Bu iki bilginin birlikte anlamı nasıl kurduğunu açıklayınız.",
    "Açık hava etkinliği olması, etkinliğin planlanan yerinin dışarıda olduğunu bildirir; duyurudaki salon bilgisi ise bunun yağış hâlinde değişebileceğini gösterir. İkisi birlikte, etkinliğin hem açık havada planlandığını hem de koşula bağlı olduğunu anlatır. Metin, plan ile koşullu yer bilgisinin birbirini tamamladığını gösterir.",
    ["Planlanan yerin açık hava olduğunun açıklanması", "Koşul bağlı yer bilgisinin anlatılanla uyumunun gösterilmesi", "İki bilginin birlikte anlam kurduğunun belirtilmesi"]),
  // uC6
  reviewed("understand",
    "Metindeki öğrenci duyuruyu kısaltarak özetlemiştir. Özetlemenin, yeniden ifade etmekten nasıl farklı olduğunu metindeki bu iki davranış üzerinden açıklayınız.",
    "Özetleme, duyurudaki bilgilerin bir kısmını seçip kısaltarak aktarmaktır; metindeki öğrenci böyle yapmış ve bir dal düşmüştür. Yeniden ifade etme ise anlamı koruyarak başka bir söyleyişle aktarmaktır. Aradaki fark, kısaltmanın hangi öğelerin aktarılacağına karar vermesi, yeniden ifadenin ise hepsini korumasıdır.",
    ["Özetleme ile yeniden ifade etmenin ayrımının yapılması", "Metindeki öğrencinin yaptığı işlemin özetleme olarak belirlenmesi", "Anlamı koruma ile kısaltma arasındaki farkın gösterilmesi"]),
  // pC1
  reviewed("apply",
    "Şu duyuruyu, anlamını değiştirmeden kendi cümlelerinizle yeniden yazınız: Salı günkü öğrenci atölyesi, atölye salonu boşsa büyük salonda, doluysa küçük salonda yapılacaktır. Koruduğunuz öğeleri belirtiniz.",
    "Örnek yeniden ifade: Salı günkü öğrenci atölyesi, atölye salonu boş olduğunda büyük salonda, dolu olduğunda küçük salonda gerçekleştirilecektir. Korunan öğeler: gün, tek bir atölye, iki koşul ve iki yer. Metindeki duyurunun yaptığı gibi yalnız verilen bilgiler aktarılmış, yorum eklenmemiştir.",
    ["Yeni duyurunun anlamını koruyarak yeniden yazılması", "Gün ve tek etkinlik bilgisinin korunması", "İki koşulun iki yerle eşleşmesinin korunması"]),
  // pC2
  reviewed("apply",
    "Metindeki duyuruyu, iki cümlelik yapısını koruyarak fakat her cümleyi yeniden kurarak yeniden ifade ediniz; hangi değişikliği yaptığınızı belirtiniz.",
    "Örnek yeniden ifade: Cuma gününün açık hava etkinliği, hava durumuna göre yer değiştirecektir; yağış varsa salona alınacak, yağış yoksa bahçede yapılacaktır. Değişiklik, ifadelerin yeniden kurulması ve bir bağlaçla iki dalın birbirine bağlanmasıdır. Koşullar, yerler, gün ve tek etkinlik bilgisi korunmuştur.",
    ["Her cümlenin yeniden kurulduğunun gösterilmesi", "İki dalın birbirine bağlanmasının korunması", "Değişikliğin yalnız biçimde kaldığının belirtilmesi"]),
  // pC3
  reviewed("apply",
    "Metindeki öğrencinin özetini, duyurunun anlamını koruyacak biçimde yeniden yazınız; özetinde eksik kalan bilgiyi belirtiniz.",
    "Düzeltilmiş yazım: Cuma günkü açık hava etkinliği, yağış olursa salona alınacak, yağış olmazsa bahçede yapılacaktır. Eksik kalan bilgi, yağış olmaması hâlinde etkinliğin bahçede yapılacağıdır. Metin, iki dalın da aktarılmasını ve tek bir etkinlikten söz edilmeyi gerektirir.",
    ["Eksik dalın eklenerek özetin düzeltilmesi", "Düzeltmede tek etkinlik kapsamının korunması", "Düzeltmenin anlamı değiştirmediğinin belirtilmesi"]),
  // pC4
  reviewed("apply",
    "Metindeki duyuruyu, koşulları ters sırada vererek yeniden yazınız: önce yağış olmaması, sonra yağış olması hâli. Anlamın korunup korunmadığını gerekçenizle belirtiniz.",
    "Örnek yeniden ifade: Cuma günkü açık hava etkinliği, yağış olmazsa bahçede yapılacaktır; yağış olursa salona alınacaktır. Anlam korunur; çünkü her iki dal, aynı yer–koşul eşleşmesiyle ve aynı günle verilmiştir. Sıralamanın değişmesi, koşulların bağlanma biçimini değiştirdiği hâlde anlamı değiştirmez.",
    ["Koşulların ters sırada verildiği yeniden yazımın yapılması", "Yer–koşul eşleşmesinin korunduğunun gösterilmesi", "Sıra değişikliğinin anlamı bozmadığının gerekçelendirilmesi"]),
  // pC5
  reviewed("apply",
    "Şu duyuruyu, anlamını değiştirmeden yeniden yazınız: Perşembe günkü robot atölyesi, elektrik kesintisi olursa bilgisayar laboratuvarında, kesinti olmazsa atölyede yapılacaktır.",
    "Örnek yeniden ifade: Perşembe günkü robot atölyesi, elektrik kesintisi olduğunda bilgisayar laboratuvarında, kesinti olmadığında atölyede yapılacaktır. Metindeki duyurunun yaptığı gibi iki koşul, iki yer, bir gün ve tek bir etkinlik korunmuştur; yeni bilgi ya da yorum eklenmemiştir.",
    ["Yeni duyurunun yeniden yazılması", "İki koşulun iki yerle birlikte korunması", "Yorum veya ek bilgi katılmadığının belirtilmesi"]),
  // pC6
  reviewed("apply",
    "Metindeki duyuruyu, okul web sitesi için tek satırlık bir bilgi notuna dönüştürünüz; notta anlamın korunup korunmadığını açıklayınız.",
    "Örnek bilgi notu: Cuma günkü açık hava etkinliği, yağışlı havada salonda, yağışsız havada bahçede yapılacaktır. Tek satıra sıkıştırılmış olsa da iki koşul, iki yer, gün ve tek etkinlik korunmuştur. Metin, sıklaştırmanın bilgi taşıma yükünü ortadan kaldırmadığını gösterir.",
    ["Tek satırlık bilgi notunun yazılması", "İki koşulun ve iki yerin sıklaştırmada korunması", "Korumanın gerekçesinin ayrıca açıklanması"]),
  // aC1
  reviewed("analyze",
    "Metindeki duyuruyu oluşturan parçaları ayırınız ve her parçanın hangi bilgiyi taşıdığını gösteriniz; parçalar arasındaki bağı da belirtiniz.",
    "Parçalar şunlardır: gün (cuma günü), etkinliğin niteliği (açık hava etkinliği), ilk koşul ve ona bağlı yer (yağış olursa salona alınacak), ikinci koşul ve ona bağlı yer (yağış olmazsa bahçede yapılacak). İlk iki parça tek bir duyuru öznesini belirler, son iki parça birbirini tamamlayan koşul–sonuç çiftidir.",
    ["Dört parçanın birbirinden ayrıştırılması", "Her parçanın taşıdığı bilginin gösterilmesi", "Koşul–sonuç çiftinin tamamlayıcılığının belirtilmesi"]),
  // aC2
  reviewed("analyze",
    "Metindeki öğrencinin özeti, duyurunun hangi hâlinden hangi hâle geçtiğini çözümleyiniz; dönüşümün hangi bilgiyi yok ettiğini gösteriniz.",
    "Duyuru, koşullu bir hükümken özet, koşulsuz bir hükme dönüşmüştür. Koşulun düşmesiyle yağışsız hâlde ne olacağı bilgisi ortadan kalkmış, yer bilgisi de tek bir etkinliğe bağlı olmaktan çıkarak bütün etkinlikleri kapsayacak biçimde genişlemiştir. Metin, bu iki kaymanın anlamı değiştirdiğini gösterir.",
    ["Koşullu hükümden koşulsuz hükme geçişin gösterilmesi", "Koşul kaybının sonuç üzerindeki etkisinin açıklanması", "Kapsam genişlemesinin ayrı bir kayma olarak gösterilmesi"]),
  // aC3
  reviewed("analyze",
    "Aynı duyurunun iki farklı yeniden ifadesini karşılaştırınız: birinde yerler cümle başına, diğerinde tek bir cümlede verilmiştir. Hangisinin anlamı daha iyi koruduğunu gerekçenizle belirtiniz.",
    "İkisi de aynı ölçüde anlamı korur; fark yalnız bilgi yerleşimindedir. Yerleri ayrı cümlelerde veren yazım, eşleşmeyi gözle görülür kıldığı için okunabilir bakımından daha güçlüdür. Tek cümlelik yazım ise daha kısa olmakla birlikte eşleşmeyi okurun kendi kurmasını gerektirir. Metin, koşul–yer eşleşmesinin korunmasını asıl ölçüt sayar.",
    ["İki farklı yazımın birbirine karşılaştırılması", "Eşleşmenin korunmasının ölçüt sayıldığının belirtilmesi", "Okunabilirlik ile kısalık arasındaki farkın gerekçelendirilmesi"]),
  // aC4
  reviewed("analyze",
    "Metindeki duyuru ile öğrencinin özetini, bilgi taşıma bakımından karşılaştırınız; hangi öğenin aktarıldığını, hangisinin aktarılmadığını çözümleyiniz.",
    "Aktarılan öğeler gün (cuma), iki koşulun kendisi, salon bilgisi ve etkinliğin açık hava niteliğidir; aktarılmayan ya da değişen öğeler yağışsız hâlde bahçe yapılması ve tek etkinlik kapsamıdır. Metin, özetin kısalık kazancının bu kayıpları gerekçelendirmediğini gösterir.",
    ["Aktarılan öğelerin tek tek sayılması", "Aktarılmayan öğelerin açıkça belirlenmesi", "Kısalığın kayıpları gerekçelendirmediğinin gösterilmesi"]),
  // aC5
  reviewed("analyze",
    "Metindeki duyurunun hangi öğeleri anlamı taşımakta zorunludur, hangi öğeleri taşımakta yardımcıdır? Bu ayrımı gerekçenizle çözümleyiniz.",
    "Anlamı taşımakta zorunlu olan, iki koşulun iki yerle eşleşmesidir; bu eşleşme bozulursa duyuru başka bir hüküm bildirir. Yardımcı olanlar gün, etkinliğin adı ve açık hava niteliğidir; bunlar olmasa duyuru hangi etkinliğin hangi gün yapılacağını söyleyemez ama koşullu yer bilgisi yine anlaşılır. Metin, koşullu eşleşmeyi korumanın asıl ölçüt olduğunu gösterir.",
    ["Zorunlu ve yardımcı öğelerin ayrılması", "Koşul–yer eşleşmesinin zorunluluğunun gerekçelendirilmesi", "Gün ve etkinlik adının belirleyici rolünün gösterilmesi"]),
  // aC6
  reviewed("analyze",
    "Metindeki duyurudan zaman sınırı çıkarılırsa, okuyucu hangi yanlış yargılara varabilir? Bu çözümlemeyi yapınız.",
    "Zaman çıkarılırsa, duyuru genel bir hüküm gibi okunur ve okuyucu etkinliğin hangi gün yapılacağını bilemez; ayrıca etkinliğin düzenli olarak yapılacağı izlenimi doğar. Oysa metin, duyurunun tek bir cuma gününe ilişkin olduğunu gösterir. Metin, zamanın anlam yükünün bir parçası olduğunu ortaya koyar.",
    ["Zamanın çıkarılmasıyla oluşan yanlış anlamaların sayılması", "Etkinliğin düzenli yapılması izleniminin açıklanması", "Zamanın anlam taşıyan öğe olduğunun gösterilmesi"]),
  // eC1
  reviewed("evaluate",
    "Bir öğrenci, duyuruyu, yağışlı havada etkinliğin bahçede yapılacağı biçiminde yeniden ifade etmiştir. Bu ifade özgün duyurunun anlamını koruyor mu; gerekçeli bir karar veriniz.",
    "Anlamı korumaz. Özgün duyuruda yağışlı havada yer salondur, bahçe değildir; öğrenci iki yeri yer değiştirmiştir. Koşullar doğru verilmiş olsa da yer–koşul eşleşmesinin bozulması, duyuruya başka bir hüküm yükler. Metin, eşleşmenin korunmasını ölçüt sayar.",
    ["Yerlerin yer değiştirildiğinin gösterilmesi", "Eşleşme bozulunca duyurunun başka hüküm yüklediğinin açıklanması", "Gerekçeli kararın açıkça verilmesi"]),
  // eC2
  reviewed("evaluate",
    "Bir öğrenci, duyuruyu, yağış olmazsa bahçede, yağış olursa salonda yapılacak biçiminde yeniden ifade etmiştir. Bu ifade özgün duyurunun anlamını koruyor mu; değerlendiriniz.",
    "Anlamı korur. Her iki koşul ve ona bağlı yer doğru verilmiş, yalnız sıralama değiştirilmiştir; gün ve tek etkinlik bilgisi de korunmuştur. Metin, koşulların sırasını değil yer–koşul eşleşmesini anlamın taşıyıcısı sayar. Gerekçeli kabul ve ret yanıtları değerlendirilir.",
    ["Her iki koşul ve yerin doğru verildiğinin gösterilmesi", "Sıralama değişikliğinin anlamı bozmadığının gerekçelendirilmesi", "Gerekçeli bir değerlendirme kararının verilmesi"]),
  // eC3
  reviewed("evaluate",
    "Bir öğrenci, duyuruyu, etkinliğin kesinlikle yapılacağını belirtecek biçimde yeniden ifade etmiştir. Bu ifade özgün duyurunun anlamını koruyor mu; değerlendiriniz.",
    "Anlamı korumaz. Metindeki duyuru, etkinliğin iki koşula bağlı yerini bildirmektedir; kesinlik bildiren bir ifade eklemek, metinde bulunmayan bir güvence hükmü katmaktır. Metin, yalnız verilen bilgilerle yetinilmesini ve yeni iddia eklenmemesini gerektirir.",
    ["Eklenen kesinlik ifadesinin tanınması", "Metinde bulunmayan bir hükmün katıldığının gösterilmesi", "Metnin ek iddia yasağının uygulanması"]),
  // eC4
  reviewed("evaluate",
    "Bir öğrenci, duyuruyu, yağışlı havada içeride, yağışsız havada dışarıda yapılacağı biçiminde yeniden ifade etmiştir. Bu ifade özgün duyurunun anlamını koruyor mu; gerekçenizi yazınız.",
    "Anlamı korur. İçeride ve dışarıda sözcükleri sırasıyla salon ve bahçe anlamına gelir; iki koşul, iki yer, gün ve tek etkinlik bilgisi korunmuştur. Metin, anlamın korunup korunmadığını ölçer, sözcük seçimini değil. Aynı biçimde karşı örnek kabul edilir.",
    ["İçeride ve dışarıda sözcüklerinin doğru karşılıklarının gösterilmesi", "Koşul, gün ve etkinlik bilgisinin korunduğunun belirtilmesi", "Anlamın ölçüt olarak alındığının gerekçelendirilmesi"]),
  // eC5
  reviewed("evaluate",
    "Bir öğrenci, duyuruyu, yağmur olduğu için etkinliğin bahçede yapılmayacağı biçiminde yeniden ifade etmiştir. Bu ifade özgün duyurunun anlamını koruyor mu; değerlendiriniz.",
    "Anlamı korumaz. Özgün duyuruda yağmur yağarsa etkinlik salona alınır, yani etkinlik yapılır; öğrenci ise etkinliğin yapılmayacağı hükmünü katmıştır. Metin, iptal hükmünü duyurunun dışında bırakır ve yeniden ifadede yeni iddia eklenmemesini ister.",
    ["İptal hükmünün duyuruda bulunmadığının gösterilmesi", "Eklemenin anlamı değiştirdiğinin açıklanması", "Metnin sınırına uyulması gerektiğinin belirtilmesi"]),
  // eC6
  reviewed("evaluate",
    "Bir öğrenci, duyuruyu, iki koşulu da koruyarak etkinlikler yerine bütün etkinlikler diye yeniden ifade etmiştir. Bu ifadenin anlamı koruyup korumadığını değerlendiriniz.",
    "Kısmen korur, tam olarak değil. Koşullar ve yerler doğru verilmiştir, ancak tek bir etkinlik bütün etkinliklere genişletilmiştir. Bu genişletme, metinde bulunmayan bir kapsam iddiası eklediği için anlam değişmiştir. Metin, kapsamın korunmasını da ister.",
    ["Koşul ve yerlerin doğru verildiğinin gösterilmesi", "Tek etkinliğin genişletilmesinin yeni iddia sayıldığının açıklanması", "Kısmi korumanın neden yetmediğinin gerekçelendirilmesi"]),
  // cC1
  reviewed("create",
    "Metindeki duyurudan farklı, iki koşula göre yeri değişen tek bir etkinlik duyurusu yazınız ve duyuruyu anlamını değiştirmeden yeniden ifade ediniz; hangi ögeleri koruduğunuzu belirtiniz.",
    "Örnek duyuru: Cumartesi günkü bisiklet gezisi, yağış yağarsa spor salonunda, yağmazsa bahçede yapılacaktır. Örnek yeniden ifade: Cumartesi günkü bisiklet gezisi, yağışlı havada spor salonunda, yağışsız havada bahçede gerçekleştirilecektir. Korunan öğeler: gün, tek bir etkinlik, iki koşul ve iki yer. Metinden farklı bir olay ve yer seçilmelidir.",
    ["Metinden farklı bir etkinlik ve yer çiftinin seçilmesi", "Yazılan duyurunun anlamını koruyarak yeniden ifade edilmesi", "Korunan öğelerin tek tek sayılması"]),
  // cC2
  reviewed("create",
    "Metindeki duyurunun iki farklı yeniden ifadesini yazınız; ikisinin de anlamı koruduğunu, ikisi arasındaki farkın yalnız biçimde olduğunu gerekçenizle gösteriniz.",
    "Örnek iki yazım: (1) Cuma günkü açık hava etkinliği, yağış olursa salona alınacak, yağış olmazsa bahçede yapılacaktır. (2) Yağmur yağarsa cuma gününün etkinliği salonda, yağmur yağmazsa bahçede gerçekleştirilecektir. İkisi de aynı gün, iki koşul ve iki yeri taşır; fark, cümlelerin kuruluş biçimidir.",
    ["İki farklı yeniden ifadenin yazılması", "İkisinin de aynı öğeleri taşıdığının gösterilmesi", "Farkın yalnız biçimde olduğunun gerekçelendirilmesi"]),
  // cC3
  reviewed("create",
    "Metindeki öğrencinin yaptığı gibi hatalı bir özet yazınız, ardından bu özetin hangi hatayı taşıdığını belirtiniz ve doğru hâlini veriniz.",
    "Örnek hatalı özet: Cuma günü etkinlikler salonda yapılacaktır. Hata, koşulun düşürülmesi ve tek etkinliğin bütün etkinliklere genişletilmesidir. Doğru hâl: Cuma günkü açık hava etkinliği, yağış olursa salona alınacak, yağış olmazsa bahçede yapılacaktır.",
    ["Bilinçli hatalı özetin yazılması", "Hata türlerinin (koşul kaybı ve kapsam genişlemesi) belirlenmesi", "Doğru hâlin birlikte verilmesi"]),
  // cC4
  reviewed("create",
    "Öğrencilere, bir duyuruyu anlamını değiştirmeden yeniden ifade etmelerinde yol gösterecek dört maddelik kısa bir rehber yazınız; maddeler metindeki sorunlara dayansın.",
    "Örnek rehber: (1) İki koşulu da aktarın, birini unutmak duyuruyu eksik bırakır; (2) her koşulun yerini doğru yazın, salon ve bahçe yer değiştirmesi anlamı bozar; (3) günü ve tek etkinliği belirtin, genelleme yapmayın; (4) yorum, beğeni ya da iptal yorumu eklemeyin. Maddeler metindeki kayıp ve genişlemelere göre yazılmalıdır. Rehber, öğrencilere yol gösterecek kısa bir yardımdır.",
    ["Dört maddenin anlaşılır biçimde yazılması", "Maddelerin metindeki somut sorunlara bağlanması", "Anlamı koruma ilkesinin rehberin merkezinde tutulması"]),
  // cC5
  reviewed("create",
    "Yeni bir okul duyurusu için, özgün duyuru ile yeniden ifade ile özeti üç sütuna ayıran bir karşılaştırma tablosu hazırlayınız ve tabloyu doldurunuz.",
    "Örnek tablo: Özgün duyuru, iki koşulu, iki yeri, günü ve tek etkinliği taşır; yeniden ifade aynı öğeleri farklı sözcüklerle taşır; özet ise yağışsız hâli atlayabilir ve kapsamı genişletebilir. Tablo, hangi öğenin hangi yazımda korunup korunmadığını görünür kılar.",
    ["Üç sütunlu tablonun kurulması", "Yeni bir duyuruyla tablonun doldurulması", "Korunan ve kaybolan öğelerin sütunlara yerleştirilmesi"]),
  // cC6
  reviewed("create",
    "Metindeki duyuruya benzer, iki koşulun da farklı sonuçlar doğurduğu yeni bir duyuru yazınız ve onu iki farklı üslupla yeniden ifade ediniz; anlamın korunduğunu belirtiniz.",
    "Örnek duyuru: Perşembe günkü söyleşi, salondaki koltuklar yetersizse sınıfta, yeterliyse salonda yapılacaktır. Örnek iki üslup: (resmî) Perşembe günkü söyleşi, salondaki koltuk sayısı yetersiz olduğunda sınıfta, yeterli olduğunda salonda gerçekleştirilecektir. (günlük) Perşembe söyleşisi, koltuklar yetmezse sınıfta, yeterse salonda yapılacak. Her ikisinde de iki koşul, iki yer, gün ve tek etkinlik korunmuştur.",
    ["İki koşulun iki farklı sonucu doğurduğu yeni duyurunun yazılması", "İki farklı üslupla yeniden ifadenin yapılması", "Anlamın korunduğunun açıkça belirtilmesi"]),
];

export const grade10Unit22Extras: Task[][] = [extras0, extras1, extras2];
