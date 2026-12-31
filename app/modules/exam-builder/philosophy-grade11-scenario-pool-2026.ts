import type { Focus, Task } from './philosophy-early-units-2026.ts';
import { task, type Criterion } from './philosophy-grade11-units-2026.ts';

// 11. sınıf Felsefe için öğretmen örneklerinden hareketle hazırlanmış özgün ek görevler.
// Her süreç bileşenine beş bilişsel düzeyde birer görev eklenir. Metinler örnek senaryoların
// kopyası değildir; aynı kazanım alanını yeni durumlarla ölçer. Üretim havuzuna eklenir,
// mevcut senaryo dağılımı ve puan ağırlıkları değiştirilmez.

const U: [Criterion, Criterion, Criterion] = [
  ['Ek havuz – kavramı açıklama', 'kavramı doğru tanımlar ve metindeki anlamıyla ilişkilendirir'],
  ['Ek havuz – metin dayanağı', 'açıklamasını verilen durumdan uygun bir ayrıntıyla destekler'],
  ['Ek havuz – açık anlatım', 'yanıtını açık, tutarlı ve kendi cümleleriyle ifade eder'],
];
const A: [Criterion, Criterion, Criterion] = [
  ['Ek havuz – durumun kavranması', 'yeni durumu temel özellikleriyle doğru kavrar'],
  ['Ek havuz – görüşün uygulanması', 'seçilen görüşü yeni duruma uygun biçimde uygular'],
  ['Ek havuz – uygulama tutarlılığı', 'uygulamasını görüşün ölçütleriyle tutarlı biçimde tamamlar'],
];
const N: [Criterion, Criterion, Criterion] = [
  ['Ek havuz – unsurların ayrılması', 'iddia, gerekçe, varsayım veya kavramları doğru ayırır'],
  ['Ek havuz – varsayımın gösterilmesi', 'görüşün dayandığı açık ya da örtük varsayımı belirler'],
  ['Ek havuz – çözümlemenin gerekçesi', 'çözümlemesini metindeki ayrıntılarla gerekçelendirir'],
];
const E: [Criterion, Criterion, Criterion] = [
  ['Ek havuz – yargının kurulması', 'değerlendirmeye ilişkin açık bir yargı belirtir'],
  ['Ek havuz – gerekçelendirme', 'yargısını uygun felsefi ölçüt ve metin dayanağıyla gerekçelendirir'],
  ['Ek havuz – karşı noktanın tartılması', 'yargısına yöneltilebilecek bir karşı noktayı dikkate alır'],
];
const C: [Criterion, Criterion, Criterion] = [
  ['Ek havuz – özgün ürün', 'istenen soruyu, öneriyi veya kısa argümanı özgün biçimde oluşturur'],
  ['Ek havuz – göreve uygunluk', 'oluşturduğu ürünü ilgili felsefi problemle ilişkilendirir'],
  ['Ek havuz – ürünün tutarlılığı', 'ürünü kendi içinde ve metindeki bilgilerle tutarlı kurar'],
];

type Code = 'FEL.11.1.1' | 'FEL.11.1.2' | 'FEL.11.2.1' | 'FEL.11.2.2' | 'FEL.11.3.1' | 'FEL.11.3.2';

const contexts: Record<Code, string[]> = {
  'FEL.11.1.1': [
    'Bir ilçede yeni bir yol yapılması planlanır. Yol, ulaşımı kısaltacaktır; ancak güzergâh üzerindeki yaşlı ağaçların ve kuşların yaşam alanı ortadan kalkacaktır. Bir öğrenci yalnızca insanların kazancını, bir diğeri her canlının değerini, üçüncüsü ise bölgedeki canlı ve cansız unsurların oluşturduğu ekolojik bütünü dikkate almak gerektiğini savunur.',
    'Bir göl kıyısında turistik tesis yapılması gündemdedir. Tesis yöre halkına gelir sağlayabilir; buna karşılık sazlık alan daralacak ve göçmen kuşların konaklama alanı küçülecektir. Tartışmada insan yararı, canlıların kendi değeri ve ekosistemin bütünlüğü farklı ölçütler olarak öne çıkar.',
    'Okulun yanındaki boş arazi otoparka dönüştürülmek istenir. Arazide ağaçlar, böcekler ve kuşlar yaşamaktadır. Bazı kişiler alanın insanlara sağlayacağı kolaylığı, bazıları canlıların yaşam hakkını, bazıları da doğal dengenin korunmasını temel gerekçe sayar.',
  ],
  'FEL.11.1.2': [
    'Bir kasabanın içme suyu kaynağı, bugünkü tüketimi karşılamak için hızla kullanılmaktadır. Uzmanlar suyun aynı hızla tüketilmesi hâlinde ileride yaşayanların temiz suya erişiminin zorlaşabileceğini belirtir. Belediye, bugünkü ihtiyaçlarla gelecek kuşakların hakları arasında karar vermek zorundadır.',
    'Bir fabrikanın atıkları yakındaki dereye bırakılmaktadır. Kirlilik bugün yaşayanları etkilediği gibi derenin uzun vadeli durumunu da değiştirmektedir. Bir öğrenci, henüz doğmamış insanların bugünkü kararların sonuçlarından etkilenebileceğini ve bu nedenle onların da hesaba katılması gerektiğini savunur.',
    'Bir şehirde ormanlık alanın bir bölümü konut yapımı için ayrılır. Proje bugünkü barınma ihtiyacına katkı sağlayacaktır; ancak gelecek kuşaklar aynı doğal alanı kullanamayacaktır. Karar vericiler bugünkü yarar ile gelecekteki yaşam koşullarını birlikte değerlendirmelidir.',
  ],
  'FEL.11.2.1': [
    'Dağ köyünde elektrik kesintileri yaşanmaktadır. Köylüler, ihtiyaç duydukları kadar enerji üreten, bakımını yerel olarak yapabilecekleri küçük güneş panelleri kurmayı tartışır. Bir başka grup ise çevresel etkisini ve ihtiyacı değerlendirmeden en güçlü sistemi satın almak ister.',
    'Bir öğrenci, çevrim içi bankacılığın güvenli olmadığını düşündüğü için bütün dijital işlemlerden kaçınır. Arkadaşı ise her yeni uygulamayı, ihtiyacı olup olmadığına bakmadan kullanır. Öğretmen, teknolojiyi reddetmekle sorgulamadan benimsemek arasındaki farkı tartışmaya açar.',
    'Bir şirket, üretim hızını artırmak için yeni bir otomasyon sistemi kurar. Sistem verimlilik sağlayabilir; ancak çalışanların eğitimi, güvenlik koşulları ve çevresel etkiler değerlendirilmeden devreye alınması planlanmaktadır.',
  ],
  'FEL.11.2.2': [
    'Bir işe alım platformu adayları yalnızca sayısal puanlarına göre sıralar. Adayların yaşam koşulları ve deneyimleri dikkate alınmaz; sistemin hangi ölçütlerle karar verdiği de açıklanmaz. İnsan kaynakları uzmanı, kararın sorumluluğunun yalnızca yazılıma bırakılamayacağını savunur.',
    'Bir aile akşam yemeğinde aynı masada oturmasına rağmen herkes telefonuna bakar. Aile üyeleri çevrim içi ortamda çok sayıda kişiyle bağlantı kurar; fakat yüz yüze konuşmaları giderek azalır. Bir öğrenci, teknolojinin ilişki kurmayı kolaylaştırırken ilişkinin niteliğini de değiştirebildiğini söyler.',
    'Bir dağıtım şirketi çalışanlarını yalnızca günlük teslimat sayısına göre değerlendirir. Çalışanların sağlık durumu, müşterilerle kurdukları iletişim ve işin niteliği puanlamaya katılmaz. Bir çalışan, insanın tek bir işleve indirgenmesine itiraz eder.',
  ],
  'FEL.11.3.1': [
    'Deniz, “Tanrı’nın var olduğunu kabul ediyorum.” der. Ece ise Tanrı’ya güvendiğini, bu güvenin yaşamındaki kararlarını etkilediğini söyler. Sınıftaki üçüncü öğrenci, inancın akıl yoluyla temellendirilip temellendirilemeyeceğini tartışmaya açar.',
    'Bir öğrenci, ailesinden gördüğü için bir inancı benimser. Daha sonra bu inancın gerekçelerini araştırır ve kendi değerlendirmesini oluşturur. Arkadaşı ise inancın kanıtlanmasının gerekli olmadığını, bağlılığın esas olduğunu savunur.',
    'Bir kişi, yalnızca bir düşüncenin doğru olduğunu kabul etmekle o düşünceye güvenerek yaşamanın aynı şey olmadığını söyler. Sınıfta inanç, iman, akıl ve gönül kavramlarının birbirleriyle ilişkisi tartışılır.',
  ],
  'FEL.11.3.2': [
    'Bir düşünür, dinin ve felsefenin aynı hakikati farklı yöntemlerle aradığını savunur. Başka bir düşünür, dinî anlatımın tasavvurlara, felsefi anlatımın ise kavramlara dayandığını ileri sürer. Üçüncü bir görüş, dinî yaşantının insanı eyleme yönelttiğini vurgular.',
    'Bir öğrenci, dinî bir metindeki ifadeyle felsefi bir argümanın farklı biçimlerde kurulmasının onların zorunlu olarak çatıştığını göstermediğini söyler. Arkadaşı, iki alanın yöntem ve anlatım biçimlerinin aynı olmadığını belirtir.',
    'Bir tartışmada dinin insanın yaşamına yön veren bir pratik olduğu, felsefenin ise iddiaları kavramlar ve gerekçeler üzerinden incelediği öne sürülür. Öğrenciler bu iki etkinliğin birbirini dışlayıp dışlamadığını sorgular.',
  ],
};

function tasksFor(code: Code, context: string): Task[] {
  if (code === 'FEL.11.1.1') return [
    task('understand', 'Metindeki üç yaklaşımın doğaya hangi ölçütle değer verdiğini kendi cümlelerinizle açıklayınız.',
      'İnsan merkezli yaklaşım doğayı insan ihtiyaçlarına sağladığı yarar bakımından değerlendirir. Canlı merkezli yaklaşım her canlının kendi başına değeri olduğunu savunur. Çevre merkezli yaklaşım canlı ve cansız unsurların oluşturduğu ekolojik bütünü değerli görür.', U[0], U[1], U[2]),
    task('apply', 'Metindeki yaklaşımlardan ikisini seçiniz ve yol ya da tesis projesine nasıl yaklaşacaklarını ayrı ayrı açıklayınız.',
      'İnsan merkezli yaklaşım ulaşım veya gelir yararıyla doğaya verilecek zararı karşılaştırır. Canlı merkezli yaklaşım ağaçların ve hayvanların kendi değerini dikkate alır. Çevre merkezli yaklaşım alanın ekolojik bütünlüğünü gözetir. Seçilen iki yaklaşımın ölçütleri doğru uygulanmalıdır.', A[0], A[1], A[2]),
    task('analyze', 'Üç yaklaşımın dayandığı “değerin kaynağı” varsayımlarını birbirinden ayırınız.',
      'İnsan merkezli yaklaşımda değer insan ihtiyaçlarıyla; canlı merkezli yaklaşımda canlı olma ve yaşama ile; çevre merkezli yaklaşımda ekolojik bütünlükle ilişkilendirilir. Yaklaşımlar aynı çevre olayına farklı değer ölçütleri uygular.', N[0], N[1], N[2]),
    task('evaluate', '“Bir proje insanlara yarar sağlıyorsa çevreye verdiği zarar önemsenmemelidir.” yargısını metindeki yaklaşımlardan hareketle değerlendiriniz.',
      'Yargı insan merkezli bir yarar hesabına dayanır; ancak yararın nasıl ölçüleceği ve canlıların ya da ekolojik bütünün değerinin hesaba katılıp katılmayacağı açık değildir. Canlı ve çevre merkezli yaklaşımlar, insan yararının tek ölçüt olmasına itiraz eder. Gerekçeli farklı değerlendirmeler kabul edilir.', E[0], E[1], E[2]),
    task('create', 'Metindekinden farklı bir çevre kararı içeren kısa bir durum yazınız. Durumda iki farklı etik yaklaşımın neden farklı karar verebileceğini açıklayınız.',
      'Öğrenci yeni bir çevre durumu kurmalı; iki yaklaşımın değer ölçütünü doğru kullanarak olası farklı kararları açıklamalıdır. Örneğin kıyı alanına tesis yapılması, insan yararı ile sulak alanın bütünlüğü arasında çatışma doğurabilir.', C[0], C[1], C[2]),
  ];
  if (code === 'FEL.11.1.2') return [
    task('understand', 'Metindeki sorunu gelecek kuşakların hakları ve bugünkü kuşağın sorumluluğu kavramlarıyla açıklayınız.',
      'Bugünkü su tüketimi ve kirlilik, gelecekte yaşayacak insanların temiz suya erişimini etkileyebilir. Gelecek kuşaklar bugün karar veremese de kararların sonuçlarından etkileneceği için bugünkü kuşağın sorumluluğu vardır.', U[0], U[1], U[2]),
    task('apply', 'Gelecek kuşaklara karşı sorumluluk düşüncesini metindeki karara uygulayarak bir koruma önlemi öneriniz.',
      'Örneğin su tüketimine sınır koymak, atıkları arıtmak, su kaynağını koruma alanı ilan etmek veya kaynak kullanımını uzun vadeli planlamak. Öneri bugünkü ihtiyacı ve gelecek kuşakların temiz suya erişimini birlikte gözetmelidir.', A[0], A[1], A[2]),
    task('analyze', 'Bugünkü ihtiyaçların karşılanması ile gelecek kuşakların haklarının korunması arasındaki çatışmayı çözümleyiniz.',
      'Bugünkü kuşak suyu kullanma ve ekonomik faaliyet yürütme ihtiyacına sahiptir; ancak aşırı kullanım gelecekteki insanların seçeneklerini ve yaşam koşullarını daraltır. Çatışma, bugünkü yararın gelecekte doğacak maliyetleri görünmez kılması riskinden kaynaklanır.', N[0], N[1], N[2]),
    task('evaluate', '“Henüz doğmamış insanlar bugünkü kararlarımızdan etkilenemeyeceği için onlara karşı sorumluluğumuz yoktur.” görüşünü gerekçeli biçimde değerlendiriniz.',
      'Görüşe katılmamak mümkündür; çünkü sorumluluk yalnız karşılıklı ilişki veya bugünkü itiraz imkânına dayanmaz. Bugünkü kararlar gelecekteki yaşam koşullarını belirleyebilir. Katılma yanıtı da tutarlı bir felsefi gerekçeyle savunulursa kabul edilir.', E[0], E[1], E[2]),
    task('create', 'Gelecek kuşakların çevre hakkını korumaya yönelik bir ilke yazınız ve ilkenin hangi durumda uygulanacağını örnekleyiniz.',
      'Örnek ilke: Bugünkü ihtiyaçlar karşılanırken gelecek kuşakların temel doğal kaynaklara erişimini ortadan kaldıracak kararlar alınmamalıdır. Öğrenci ilkeyi açıkça yazmalı ve su, orman veya temiz hava gibi bir örnekle ilişkilendirmelidir.', C[0], C[1], C[2]),
  ];
  if (code === 'FEL.11.2.1') return [
    task('understand', 'Metindeki örnekleri teknofobi, teknofili, teknolojik anarşi ve uygun teknoloji kavramlarından uygun olanlarla ilişkilendiriniz.',
      'Teknofobi teknolojiden zarar görme korkusuyla uzak durma; teknofili yeni teknolojiyi sorgulamadan benimseme; teknolojik anarşi sınır ve sorumluluk gözetmeden geliştirme; uygun teknoloji ise ihtiyaca ve koşullara uygun, etkileri gözetilen teknoloji yaklaşımıdır.', U[0], U[1], U[2]),
    task('apply', 'Köyün enerji ihtiyacına yönelik öneriyi uygun teknoloji anlayışıyla değerlendiriniz ve bir gerekçe yazınız.',
      'Küçük güneş panelleri yerel ihtiyaca, bakım imkânına ve çevresel koşullara uygunsa uygun teknoloji örneğidir. Karar yalnızca en güçlü veya en yeni sistemi seçmeye değil, ihtiyaca ve sonuçlarına bakmaya dayanmalıdır.', A[0], A[1], A[2]),
    task('analyze', 'Teknolojiyi bütünüyle reddetmek ile her yeniliği sorgulamadan kabul etmek arasındaki ortak ve farklı varsayımları çözümleyiniz.',
      'İki tutum da teknolojiyi eleştirel değerlendirme yerine uç bir tepkiyle ele alır. Teknofobi zarar ihtimalini genelleyerek uzak durur; teknofili yeniliği kendiliğinden iyi sayar. Uygun teknoloji yaklaşımı ise ihtiyaç, yarar, risk ve koşulları birlikte değerlendirir.', N[0], N[1], N[2]),
    task('evaluate', '“Bir teknolojiyi geliştirebiliyorsak onu mutlaka kullanmalıyız.” iddiasını etik ve toplumsal sonuçları bakımından değerlendiriniz.',
      'Teknik olarak mümkün olmak, kullanımın ahlaki ve toplumsal açıdan doğru olduğunu göstermez. Güvenlik, adalet, çevre, mahremiyet ve insan üzerindeki etkiler incelenmelidir. İddia ancak sınırlı ve gerekçeli koşullarla savunulabilir.', E[0], E[1], E[2]),
    task('create', 'Okulunuzda kullanılacak yeni bir dijital araç için üç maddelik sorumlu kullanım ilkesi oluşturunuz.',
      'İlkeler ihtiyaca uygunluk, kişisel verilerin korunması, erişilebilirlik, güvenlik, şeffaflık veya çevresel etki gibi ölçütleri içerebilir. Her madde açık ve uygulanabilir olmalıdır.', C[0], C[1], C[2]),
  ];
  if (code === 'FEL.11.2.2') return [
    task('understand', 'Metindeki dijital sistemin insanı hangi özellikleri bakımından değerlendirme dışı bıraktığını açıklayınız.',
      'Sistem insanı yalnız sayısal puan veya üretim ölçütüne indirger; deneyim, koşullar, ihtiyaçlar ve kişisel bütünlük görünmez hâle gelir. Bu durum insanın bir işleve veya veriye indirgenmesi eleştirisiyle ilişkilidir.', U[0], U[1], U[2]),
    task('apply', 'Metindeki duruma teknolojinin insan ilişkilerini ve kararlarını biçimlendirmesi açısından bir çözüm önerisi getiriniz.',
      'Karar ölçütleri açıklanmalı, insan denetimi ve itiraz yolu bulunmalı, kişisel veriler korunmalı ve sistemin değerlendirmesi insanın bütün özelliklerini tek puana indirgememelidir. Öneri somut ve durumla ilişkili olmalıdır.', A[0], A[1], A[2]),
    task('analyze', 'İşe alım platformunun kararında teknik verimlilik ile adalet ve sorumluluk arasındaki gerilimi çözümleyiniz.',
      'Hızlı sıralama verimlilik sağlayabilir; fakat açıklanmayan ölçütler ayrımcılık ve hatalı eleme doğurabilir. Kararın algoritmaya bırakılması, tasarlayan ve kullanan kişilerin sorumluluğunu ortadan kaldırmaz.', N[0], N[1], N[2]),
    task('evaluate', '“Algoritmanın verdiği karar tarafsızdır; bu nedenle insan denetimine gerek yoktur.” yargısını değerlendiriniz.',
      'Algoritma verileri ve tasarım tercihlerini kullanır; bu nedenle önyargı veya hatalı ölçüt taşıyabilir. Şeffaflık, adalet, mahremiyet ve hesap verebilirlik ilkeleri insan denetimini gerekli kılar. Gerekçeli farklı yargılar kabul edilir.', E[0], E[1], E[2]),
    task('create', 'Teknoloji kullanımının insanı yalnızca bir işleve indirgemesini önlemek için kurumların uygulayabileceği bir ilke ve örnek yazınız.',
      'Örnek: Çalışan değerlendirmesi tek bir sayısal veriye dayandırılmamalı; işin niteliği, güvenlik, emek koşulları ve insan ilişkileri de dikkate alınmalıdır. İlke uygulanabilir bir örnekle açıklanmalıdır.', C[0], C[1], C[2]),
  ];
  if (code === 'FEL.11.3.1') return [
    task('understand', 'Metindeki iki kişinin sözlerinden hareketle “Tanrı’nın var olduğuna inanmak” ile “Tanrı’ya inanmak” arasındaki farkı açıklayınız.',
      'Tanrı’nın var olduğuna inanmak, Tanrı’nın varlığını doğru kabul etmektir. Tanrı’ya inanmak ise güven, bağlılık ve bu bağlılığın yaşamı yönlendirmesi boyutlarını içerir. İkinci tutum yalnızca bir varlık önermesini kabul etmekten daha kapsamlıdır.', U[0], U[1], U[2]),
    task('apply', 'Ailesinden gördüğü bir inancı daha sonra araştıran kişinin tutumunu taklidî iman ve delile dayalı iman kavramlarıyla ilişkilendiriniz.',
      'Başlangıçta aileden gördüğü için benimsemesi taklidî iman; gerekçeleri araştırıp akıl yürüterek benimsemesi delile dayalı iman olarak açıklanabilir. Öğrencinin geçişi ve kavramları doğru ilişkilendirmesi beklenir.', A[0], A[1], A[2]),
    task('analyze', 'İnancın akılla temellendirilmesini savunan yaklaşım ile aklın inanç için zorunlu olmadığını savunan yaklaşımın dayanaklarını karşılaştırınız.',
      'Temelcilik inancın akla ve sağlam dayanaklara göre temellendirilebileceğini savunur. Fideizm imanın akılla kanıtlanmasının zorunlu olmadığını, imanın önceliğini vurgular. Ayrım, aklın inanç karşısındaki rolüdür.', N[0], N[1], N[2]),
    task('evaluate', '“Bir inancın güçlü olması için mutlaka bilimsel deneyle kanıtlanması gerekir.” iddiasını felsefi açıdan değerlendiriniz.',
      'İddia, bütün inançların deneysel olarak sınanabilir olduğunu varsayar. Bazı inanç iddiaları farklı türden gerekçelerle ele alınır; akıl, deneyim, vahiy veya güvenin rolü tartışılabilir. Katılma veya karşı çıkma tutarlı gerekçeyle savunulabilir.', E[0], E[1], E[2]),
    task('create', 'Akıl ile inanç arasındaki ilişkiyi tartışmaya açan yeni bir felsefi soru yazınız ve iki farklı olası yanıt belirtiniz.',
      'Örnek soru: Bir inancın gerekçelendirilmesi için akıl yürütme zorunlu mudur? Bir yanıt aklın inancı temellendirebileceğini; diğer yanıt imanın aklın kanıt sınırlarını aşabileceğini savunabilir. Soru ve iki yanıt birbiriyle tutarlı olmalıdır.', C[0], C[1], C[2]),
  ];
  return [
    task('understand', 'Metindeki üç görüşün din ile felsefe arasındaki ilişkiyi nasıl açıkladığını özetleyiniz.',
      'Birinci görüş din ve felsefenin farklı yöntemlerle aynı hakikati aradığını; ikinci görüş içeriklerinin aynı olup anlatım biçimlerinin farklılaştığını; üçüncü görüş dinî yaşantının eyleme, felsefenin ise kavramsal düşünmeye ağırlık verdiğini savunur.', U[0], U[1], U[2]),
    task('apply', 'Din ve felsefenin aynı soruyu farklı yöntemlerle ele alabileceği bir örnek veriniz.',
      'Örneğin adalet sorusu dinî gelenekte vahiy ve ahlaki öğütler üzerinden, felsefede kavram çözümlemesi ve gerekçeli argümanlar üzerinden ele alınabilir. Örneğin iki yöntemin farkını doğru göstermelidir.', A[0], A[1], A[2]),
    task('analyze', 'Din ile felsefenin yöntemlerinin farklı olmasının onların zorunlu olarak çeliştiğini gösterip göstermediğini çözümleyiniz.',
      'Yöntem ve anlatım farkı tek başına içerik çatışması anlamına gelmez. İki alanın aynı soruya farklı yollarla yaklaşması mümkündür; ancak belirli iddialar arasında gerçek bir çelişki olup olmadığı ayrıca incelenmelidir.', N[0], N[1], N[2]),
    task('evaluate', '“Din ve felsefe birbirine düşmandır.” yargısını din-felsefe ilişkisine dair farklı yaklaşımları dikkate alarak değerlendiriniz.',
      'Yargı bütün yaklaşımları kapsayan zorunlu bir sonuç değildir. Bazı görüşler iki alanı aynı hakikatin farklı yolları sayar; bazıları yöntem ve anlatım farkına vurgu yapar. Gerçek çatışma iddia bazında incelenmelidir. Gerekçeli farklı değerlendirmeler kabul edilir.', E[0], E[1], E[2]),
    task('create', 'Din ve felsefenin ilişkisini açıklayan, önceki üç görüşten farklı veya onları uzlaştıran bir önerme yazınız; bir gerekçeyle savununuz.',
      'Öğrenci iki alanın hem ortak sorularını hem yöntem farklarını dikkate alan tutarlı bir önerme kurabilir. Önerme özgün olmalı ve en az bir gerekçeyle savunulmalıdır.', C[0], C[1], C[2]),
  ];
}

export function appendGrade11ScenarioTasks(registry: Record<string, Focus[]>) {
  const codes: Code[] = ['FEL.11.1.1', 'FEL.11.1.2', 'FEL.11.2.1', 'FEL.11.2.2', 'FEL.11.3.1', 'FEL.11.3.2'];
  for (const code of codes) {
    const focuses = registry[code];
    if (!focuses?.length) throw new Error(`11. sınıf ek soru havuzu için ${code} bileşenleri bulunamadı.`);
    registry[code] = focuses.map((focus, index) => {
      const context = contexts[code][index % contexts[code].length];
      const additions = tasksFor(code, context).map(item => ({ ...item, context }));
      const existing = focus.tasks ?? [];
      const stems = new Set(existing.map(item => item.stem.trim().toLocaleLowerCase('tr-TR')));
      for (const item of additions) {
        const normalized = item.stem.trim().toLocaleLowerCase('tr-TR');
        if (stems.has(normalized)) throw new Error(`11. sınıf ek soru havuzunda tekrar eden soru: ${code}`);
        stems.add(normalized);
      }
      return { ...focus, tasks: [...existing, ...additions] };
    });
  }
}
