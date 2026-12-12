import type { ProductionOutcomeContent } from "./production-exam-content-2026.ts";

// Psikoloji dersi (MEB 2026 Psikoloji Dersi Öğretim Programı) için özgün "üretim içeriği".
//
// Biçim, sosyoloji motorunun biçimiyle aynıdır:
//   • çıktı düzeyinde bağlam metni ve beklenen anlam,
//   • bileşen düzeyinde, resmî süreç bileşenlerinin sırasına birebir uyan özgün yanıtlar,
//   • iki dayanak, karşı örnek, alternatif açıklama, sınama yolu, neden–sonuç ilişkisi,
//   • kurum bağlamı ve çözüm önerisi.
//
// İçerik sınıfsız (temel) çıktı kodlarıyla yazılır: PSK.1.1 … PSK.4.4.
// Sınıf damgalı kod (PSK.10.1.1) karşılığı temel kodla eşleştirilir.
//
// Kaynak: app/modules/annual-plan/psychology-annual-source-2026.json
// • Çıktı tanımları ve süreç bileşenleri bu dosyadaki 2026.1 sürümünden alınmıştır.
// • TYMM izleri, çıktının ait olduğu ünitenin competencyFramework listesinden seçilmiştir
//   (biri sosyal-duygusal, biri değer, biri okuryazarlık; kodlar resmî metinle aynıdır).
//
// Özgünlük ve etik ilkeler:
// • Metinler özgündür; resmî soru bankasından alıntı yapılmaz, gerçek kişilere söz
//   atfedilmez, uydurma istatistik, araştırma sonucu veya kitap alıntısı sunulmaz.
// • Uydurma uzman yorumu tırnak içinde verilmez; yorum ile ölçülebilir gözlem ayrılır.
// • Psikolojik değerlendirme tanı koyma işlemi değildir; gizlilik, gönüllülük, etiketlemeden
//   kaçınma ve bireyin onayı ilkesi gözetilir.
//
// İçerik öğretmen incelemesine tabidir; onay kaydı dolmadan üretime girmez.

export const psychologyProductionContent: Readonly<
  Record<string, ProductionOutcomeContent>
> = {
  "PSK.1.1": {
    context:
      "Okul rehberlik servisine gelen bir öğrenci, sınav öncesi ellerinin titrediğini anlatır. Aynı sınıftaki arkadaşı bunun kader olduğunu söyler. Öğretmen, bu iki yorumun hangi tür bilgi ürettiğini ayırt etmek ister.",
    answer:
      "Psikoloji, bireyin davranışını ve zihinsel süreçlerini bilimsel yöntemlerle inceleyen bilim dalıdır. Konusu gözlenebilir davranış ile ölçülebilir zihinsel süreçlerdir; amacı davranışı açıklamak, tahmin etmek ve gerektiğinde müdahale önerileri geliştirmektir.",
    concepts: [
      "psikolojinin tanımı ve konusu",
      "bilimsel yöntem ve kanıt",
      "psikolojinin alt dalları",
    ],
    components: [
      {
        step: "a",
        answer:
          "Psikolojinin tanımı, konusu ve amaçları birlikte verilir: tanım davranış ve zihinsel süreçleri inceleyen bilim dalını, konu bu süreçlerin kendisini, amaç ise açıklama, tahmin ve müdahale imkânını belirtir. Temel bileşenler arasında algı, bellek, düşünme, öğrenme, güdülenme, duygu ve kişilik sayılır.",
      },
      {
        step: "b",
        answer:
          "Alt dallar (gelişim, sosyal, kişilik, sağlık ve eğitim psikolojisi) sorun türüne göre farklılaşır ama aynı temel kavramları paylaşır. Yöntem ve teknikler (gözlem, görüşme, ölçek, deney) bütün alt dallar için ortak araçtır; böylece bir alt dalın bulgusu diğerinde de sınanabilir.",
      },
    ],
    facts: [
      "Danışma görüşmesinde öğrencinin anlattıkları gözlenebilir davranış bilgisidir; kader yorumu ise doğrulanması gereken bir iddiadır.",
      "Psikolojinin bütün alt dalları aynı yöntem setini paylaşır; yöntem, soruya göre seçilir.",
    ],
    counter:
      "Bir kişinin sezgisi de doğru olabilir; bu, psikolojik incelemenin her durumda zorunlu olduğu anlamına gelmez. Yöntemsiz bir açıklama ile denetimli bir açıklamanın farkı, sonradan ölçümle belirlenir.",
    alternative:
      "Öğrencinin titremesi uyku eksikliği, açlık ya da heyecan gibi durumsal etkenlerle de açıklanabilir; davranışsal bir açıklama tek olasılık değildir.",
    check:
      "Görüşme kaydı ile uyku süresi, öğün aralığı ve sınav tarihi gibi ölçülebilir bilgiler karşılaştırılır; gözlem ile ölçüm ayrı ayrı işaretlenir.",
    causal:
      "Sistemli veri toplama, davranışla ilgili yorumları tekrar edilebilir hâle getirir; yöntemsiz açıklamalar karşılaştırılamaz ve sınanamaz olduğu için güvenilirlik kazanamaz.",
    institution: "okul rehberlik servisi",
    solution:
      "Öğrenciye kısa bir uyku ve öğün gözlem tablosu hazırlanabilir; görüşme notları ile ölçümler birlikte değerlendirilerek yorum gözlemden ayrılır.",
    tymm: ["SDB1.1. Kendini Tanıma (Öz Farkındalık)", "D3. Çalışkanlık", "OB1. Bilgi Okuryazarlığı"],
  },
  "PSK.2.1": {
    context:
      "On iki yaşındaki bir öğrenci, geçen yıl sınıf başkanlığı seçimini kaybeden kuzeniyle konuşur. Aynı ailede büyükannesi, torununun bu yıl çok değiştiğini söyler. Öğrenci bu iki gözlemi gelişim açısından karşılaştırmak istiyor.",
    answer:
      "Gelişim psikolojisi, bireyin yaşam boyu büyüme, olgunlaşma ve değişme süreçlerini inceler; kalıtım, çevre ve etkileşimi birlikte ele alır. Temel kavramlar bir olayın yalnız ne olduğunu değil, hangi koşullarda ve hangi görevler çerçevesinde değiştiğini sorup yorumlamayı sağlar.",
    concepts: [
      "gelişim ilkeleri",
      "gelişimi etkileyen etmenler",
      "gelişim görevi",
    ],
    components: [
      {
        step: "a",
        answer:
          "Gelişim; bireyin yaşam boyu gözlenebilir ve ölçülebilir biçimde değişmesidir. Yapı, değişim, süreklilik, gelişimsel dönem ve gelişimsel görev kavramları, ne olduğu sorusunu hangi koşulda değişim sorusuna dönüştürür ve gözlemi tanımlanabilir hâle getirir.",
      },
      {
        step: "b",
        answer:
          "Etmenler kalıtım, olgunlaşma, çevre (aile, okul, akran çevresi), öğrenme deneyimi ve etkileşim başlıklarıyla sınıflandırılabilir. Sınıflandırma, tek bir etmene indirgeme yapılmamasını ve etmenlerin birlikte işlediğinin görülmesini sağlar.",
      },
      {
        step: "c",
        answer:
          "Yorum, dönem özellikleri ve gelişim görevleri dikkate alınarak yapılır. Bu yaşta böyle gözlemi ile kişinin tekil deneyimi birbirinden ayrılır; yorum hüküm olarak değil, sınanabilir bir hipotez olarak kurulur.",
      },
    ],
    facts: [
      "Kuzenin seçilememesi tek bir olay olarak alındığında, yaş değişkeninin gözden kaçma riski vardır.",
      "Büyükannenin çok değişti gözlemi, izlenebilir bir davranış değişikliğine dönüştürüldüğünde hangi becerinin ne zaman kazanıldığı sorgulanabilir.",
    ],
    counter:
      "Aynı sınıfta yaşıtlarının çoğunun benzer değişimler yaşadığı görülür; yaş, tek başına gelişim düzeyini belirleyen bir ölçüt olamaz.",
    alternative:
      "Ortam koşulları (beslenme, okul düzeni, akran ilişkileri) gözlenen değişimi yaşa bağlamaktan daha iyi açıklıyor olabilir.",
    check:
      "Aynı yaş grubundaki öğrencilerin benzer görevlerdeki performansı, sınıf içi gözlem notları ve ödev geçmişleri karşılaştırılarak değişim ile farklılık ayrımı veriye dayandırılır.",
    causal:
      "Gelişim, kalıtım ve olgunlaşmayla başlayan hazır nedenlerle çevrenin sunduğu fırsatların etkileşiminden doğar; fırsat koşulu değiştiğinde aynı yaştaki bireyin gösterdiği davranış da değişebilir.",
    institution: "aile ve okul",
    solution:
      "Aile içinde kısa bir gelişim izleme listesi tutulabilir; karşılaştırmada yaşın yanında fırsat ve çevre koşulları da not edilmelidir.",
    tymm: ["SDB1.3. Kendine Uyarlama (Öz Yansıtma)", "D16. Sorumluluk", "OB1. Bilgi Okuryazarlığı"],
  },
  "PSK.2.2": {
    context:
      "Aynı evde büyüyen iki kardeşten büyüğü üniversite sınavına hazırlanırken küçüğü sınıf arkadaşlarıyla oyun oynuyor. Aile toplantısında büyük anne, ikisi de aynı aileden olmasına rağmen çok farklı olduklarını söyler. Öğrenci bu farkın dönemler arası değişimle mi, süreklilikle mi açıklanabileceğini sorgulamak ister.",
    answer:
      "Gelişim dönemleri, değişimin yoğunlaştığı ve görevlerin toplandığı evrelerdir; her dönem kendi görevleriyle anlam kazanır. Gelişim birbirini izleyen değişimler ve süreklilikler birlikte gerçekleştiği için dönem karşılaştırmasında iki boyut birlikte aranmalıdır.",
    concepts: [
      "gelişim dönemleri",
      "gelişim görevleri",
      "değişim ve süreklilik",
    ],
    components: [
      {
        step: "a",
        answer:
          "Dönemler; bebeklik, erken çocukluk, oyun çağı, ergenlik, yetişkinlik ve yaşlılık olarak sınıflandırılabilir. Karşılaştırmalı bir tablo hazırlandığında her dönemin fiziksel, duygusal, toplumsal ve bilişsel özellikleri yan yana konur, benzer ve farklı yönler görünür olur.",
      },
      {
        step: "b",
        answer:
          "Döneme özgü gelişim görevleri sıralanabilir: örneğin oyun çağında dil ve düşünme becerilerinin gelişmesi, ergenlikte kimlik ve bağımsızlık konusundaki görevler. Sıralama, gelişimin hangi alanda öncelik taşıdığını ve her görevin neden o döneme yerleştirildiğini gösterir.",
      },
      {
        step: "c",
        answer:
          "Değişim ve süreklilik, neden-sonuç ilişkisi kurularak yorumlanır: fiziksel, duygusal ve toplumsal değişimler birbirini etkiler. Yorumda hangi değişimin hangi sonucu doğurduğu ile hangi özelliğin dönem boyunca sürdüğü ayrı ayrı gösterilir.",
      },
      {
        step: "ç",
        answer:
          "Sentez, dönem özellikleri, gelişim görevleri ve etmenleri tek bir bütün hâlinde birleştirir: kişi bu dönemde şu görevi yerine getirirken şu etmenlerden etkilenerek şu yönde değişiyor. Böylece parçacık bilgiler bireysel bir gelişim anlatısına dönüşür.",
      },
      {
        step: "d",
        answer:
          "Öngörü, gözleme dayalı çıkarımla sınırlıdır: şu dönemde şu değişim beklenir biçiminde, koşulları belirtilerek ve sınanabilir hâlde ifade edilir. Kişisel farklılık ve çevre koşulları nedeniyle öngörünün olasılık olduğu, kesinlik olmadığı açıkça belirtilir.",
      },
    ],
    facts: [
      "Büyük kardeşin sınava hazırlık dönemi ile küçüğün oyun çağı, aynı aile içinde farklı görevlerin yürütüldüğünü gösterir.",
      "İki kardeşin ortak özellikleri (dil, aile düzeni, kardeşlik ilişkisi) dönemler arası sürekliliğin izleridir.",
    ],
    counter:
      "Aynı aile, aynı okul ve benzer koşullarda yetişen iki kardeşin farklı gelişim hızları, aile koşulunun tek başına belirleyici olmadığını gösterir.",
    alternative:
      "Bireysel farklılıklar ve akran çevresinin niteliği, gözlenen farkı dönem etmenlerinden daha iyi açıklıyor olabilir.",
    check:
      "Aynı aileden farklı yaşlardaki öğrencilerin aynı tür görevlere ait ürünleri (ödev, proje, öz değerlendirme) dönem özellikleriyle karşılaştırılarak değişim ve süreklilik izleri aranır.",
    causal:
      "Dönemde yoğunlaşan gelişim görevleri, bireyin çevresine uyum kapasitesini ve etkileşim biçimlerini değiştirir; bu değişim aynı zamanda sonraki dönemin deneyimlerini biçimlendirir.",
    institution: "aile ve okul",
    solution:
      "Kardeşler için dönem farkı karşılaştırması yerine her biri için döneme özgü görevlere göre kısa bir hedef listesi tutulabilir; ortak ve farklı olan ayrı ayrı işaretlenmelidir.",
    tymm: ["SDB1.2. Kendini Düzenleme (Öz Düzenleme)", "D4. Dostluk", "OB4. Görsel Okuryazarlık"],
  },
  "PSK.2.3": {
    context:
      "Sınıfta yapılan bir grup projesinde öğrenciler, bir yapay zekâ aracının hazırladığı metni kendi yazdıklarıyla birlikte sunmuştur. Öğretmen, sunumun hangi bölümlerinin araçtan geldiğini ve hangi bölümlerin öğrenciye ait olduğunu nasıl belgeleyeceğini sorar.",
    answer:
      "İnsan zekâsı; muhakeme, dil, soyut düşünme, yaratıcılık ve duygusal anlama gibi özellikleriyle bedeni ve geçmişiyle birlikte çalışan bir sistemdir. Yapay zekâ ise veriden örüntü çıkarıp öngörüde bulunan, tasarlandığı göreve bağlı bir araçtır; ikisi arasında benzerlikler olduğu kadar işleyiş ve sınırlar bakımından farklar da vardır.",
    concepts: [
      "insan zekâsı",
      "yapay zekâ",
      "karşılaştırma ölçütleri",
    ],
    components: [
      {
        step: "a",
        answer:
          "İnsan zekâsının özellikleri; muhakeme, problem çözme, dil kullanımı, soyut düşünme, yaratıcılık ve sosyal anlama olarak sıralanabilir. Yapay zekânın özellikleri ise veriden örüntü çıkarma, tahmin yürütme, öneri üretme ve dar görevlerde tutarlılık olarak tanımlanır.",
      },
      {
        step: "b",
        answer:
          "Benzerlikler; ikisinin de veriyle çalışması, örüntü bulması, hata yapabilmesi ve geri bildirimle iyileştirilebilmesi olarak özetlenebilir. Bu ortaklıklar, yapay zekâyı insan zekâsının basit bir kopyası olmaktan ayırmak için de kullanılır.",
      },
      {
        step: "c",
        answer:
          "Farklılıklar; insanın bilinçli amaç ve değerlerle hareket etmesi, bedensel ve duygusal deneyimi, bağlamı yorumlama esnekliği ve sorumluluk üstlenmesi açısından belirgindir. Yapay zekâ ise verisine bağlı, tasarlandığı sınır içinde çalışır ve yeni durumlarda beklenmedik hatalar yapabilir.",
      },
    ],
    facts: [
      "Metnin kaynakça bölümünde kullanılan aracın belirtilmemiş olması, katkı payının ayrı kayıtla belgelenmesi gerektiğini gösterir.",
      "Aynı soruya verilen ikinci yanıtın farklı olması, örüntüye dayalı üretimin istikrarsız olabileceğine dair gözlemlenebilir bir bulgudur.",
    ],
    counter:
      "Bir insanın da sınırlı bilgisiyle hata yapması ve bazı dar hesaplama görevlerinde bir sistemin insanı geçmesi, taraflı bir üstünlük iddiasına dönüştürülemez.",
    alternative:
      "Metindeki benzerlikler, özgün yazım ile şablon kullanımı arasındaki farktan da kaynaklanmış olabilir; yazarın konuşma diline hâkimiyeti de benzerliği açıklayabilir.",
    check:
      "Üretim sürecine ilişkin kayıtlar (kullanılan araç, sürüm, kullanıcı düzeltmeleri) ile metnin dil ve özgünlük özellikleri karşılaştırılarak katkı payı belgelenir.",
    causal:
      "Veriden örüntüye dayalı üretim hızlı ve tutarlı çıktı sağlar; ancak amaç, niyet ve bağlam bilgisi insan katmanında kaldığı sürece çıktının doğruluğu denetim gerektirir.",
    institution: "ders programı ve sınıf projesi",
    solution:
      "Proje çalışmalarında kullanılan araçları ve öğrencinin kendi katkısını belirten kısa bir üretim süreci notu bulunabilir; değerlendirme görünür bir kayda dayanır.",
    tymm: ["SDB2.3. Sosyal Farkındalık", "D6. Dürüstlük", "OB2. Dijital Okuryazarlık"],
  },
  "PSK.2.4": {
    context:
      "Bir öğrenci, sınıf arkadaşlarının çevrim içi profillerinde sergiledikleri kişiliğin sınıfta sergilediklerinden farklı olduğunu fark eder. Aynı gün, arkadaşının paylaşımını beğenmeyen başka bir öğrenci yorum yazmak yerine sessizce paylaşımı beğenmeden çıkar. Öğrenci bu iki tutumu karşılaştırmak ister.",
    answer:
      "Kişilik, bireyin düşünme, hissetme ve davranma biçimlerini kapsayan görece kalıcı ve tutarlı özellikler bütünüdür; benlik-dijital benlik ise çevrim içi ortamlarda sergilenen ve kısmen düzenlenen ben imajıdır. İkisi benzerlik taşısa da biri çok sayıda durumda kendini gösterirken diğeri platformun kuralları ve seçimleriyle biçimlenir.",
    concepts: [
      "kişilik",
      "benlik-dijital benlik",
      "tutarlılık ve performans",
    ],
    components: [
      {
        step: "a",
        answer:
          "Kişiliğin özellikleri; davranışta görülen düzenlilik, duygu ve düşünce kalıpları, bireysel farklılıklar ve tutarlılık olarak tanımlanabilir. Benlik-dijital benliğin özellikleri ise seçilmiş bilgi, düzenlenmiş görsel, geri bildirim alanı ve platformun sunduğu beğenme ölçütü olarak sıralanır.",
      },
      {
        step: "b",
        answer:
          "Benzerlikler; ikisinin de benlik imajı taşıması, duruma ve gruba göre farklı yönler gösterebilmesi ve başkalarının izlenimlerine duyarlı olmasıdır. İkisi de çevresel onay ve geri bildirimle şekillenir.",
      },
      {
        step: "c",
        answer:
          "Farklılıklar; kişiliğin çok sayıda durumda ve çevrim dışında da kendini göstermesi, benlik-dijital benliğin ise belirli platform kuralları, algoritmik görünürlük ve düzenleme imkânı taşımasıdır. Gerçek kişilik ile performans arasındaki fark, mahremiyet ve etik sınırları da gündeme getirir.",
      },
    ],
    facts: [
      "Sessizce çekilen öğrencinin geri bildirim vermemesi, çevrim içi benliğin gerçek iletişimle birebir örtüşmediğine dair gözlenebilir bir örnektir.",
      "Aynı öğrencinin sınıfta bir konuda öne çıkarken çevrim içi paylaşımda kendini farklı göstermesi, performans ile kişilik arasındaki farkı gözlemlenebilir kılar.",
    ],
    counter:
      "Bazı platformlarda beğenilmeyen paylaşımlar, kişiliğin gerçekten sosyalleşmiş bir yönü olabilir; bütün çevrim içi davranışların gerçek olmayan benlik sayılması haksız bir genellemedir.",
    alternative:
      "Sessiz kalmanın nedeni profili düzenleme isteği değil, o anki konuşma güvenliği veya zaman baskısı olabilir; davranışın nedeni kişilikten bağımsız bir durum koşulundan kaynaklanmış olabilir.",
    check:
      "Öğrencilerin çevrim içi paylaşımları ile sınıf içi gözlenen davranışları, aynı hafta ve aynı konu başlıklarında karşılaştırılarak tutarlılık örüntüsü incelenir; veriler gönüllü ve isimsiz toplanır.",
    causal:
      "Platform tasarımı, hangi içeriğin görünür olacağını ve ödüllendirileceğini belirleyerek sergilenen benliği yönlendirir; görünürlük kuralı davranışın gerçek sıklığını göstermeyebilir.",
    institution: "sosyal medya platformu ve akran grubu",
    solution:
      "Çevrim içi kimlik ile sınıf içi davranış arasındaki farkın çelişki değil farklı bağlam ve düzenleme olabileceğini tartışan bir sınıf çalışması tasarlanabilir; katılım gönüllü ve kimlikler korunmalıdır.",
    tymm: ["SDB2.1. İletişim", "D8. Mahremiyet", "OB2. Dijital Okuryazarlık"],
  },
  "PSK.3.1": {
    context:
      "Okul atölyesinde öğrenciler ilk kez tutkalı bir kumaşa desen yapıyor. Öğretmen, öğrencilerin sadece tekrarladığını söyleyerek öğrenme ile tekrar arasındaki farkı somut bir örnekle açıklamak istiyor.",
    answer:
      "Öğrenme, deneyim yoluyla oluşan ve görece kalıcı biçimde değişen bilgi, beceri, tutum ya da davranış örüntüsüdür; aynı işlemi tekrar etmek öğrenme için gerekli ama tek başına yeterli değildir. Temel kavramlar arasındaki ilişki, bir davranışın neden ve nasıl öğrenildiğini ve nerede ölçülebileceğini belirler.",
    concepts: [
      "öğrenmenin tanımı",
      "öğrenme ve tekrar ayrımı",
      "öğrenmenin ölçülmesi",
    ],
    components: [
      {
        step: "a",
        answer:
          "Öğrenmenin temel kavramları; öğrenme, deneyim, alışkanlık, kalıcılık, transfer ve motivasyon olarak sıralanabilir. Her kavram gözlenebilir bir davranış ya da performans değişikliğine karşılık gelir; tanımlar somut örneklerle çalışılır.",
      },
      {
        step: "b",
        answer:
          "Kavramlar bir zincir oluşturur: motivasyon öğrenmeyi başlatır, deneyim ve geri bildirim alışkanlığı ve kalıcılığı geliştirir, transfer ise öğrenmeyi yeni bir duruma taşır. Bu nedenle aynı şekilde çalışıp öğrenmeyen öğrenci için açıklama kavramların birbirine bağlanmasıyla aranır.",
      },
    ],
    facts: [
      "Aynı işlemi üç kez yapan öğrencinin deseni değiştirmemesi, tekrarın kendiliğinden öğrenme olmadığını gösteren bir gözlemdir.",
      "Bir hafta sonra korunan desen, kalıcılık gözlemi için gereken sürenin uzunluğunu gösterir.",
    ],
    counter:
      "Kısa süreli deneyimle hızlı ve kalıcı performans gösteren öğrenciler vardır; çok tekrar etmek öğrenmenin tek yolu değildir.",
    alternative:
      "Gözlenen değişim, öğrenmeden çok ödevin kopyalanması ya da kısa süreli dikkatin artmasıyla açıklanabilir; kalıcılık ancak gecikmeli bir sınavla sınanabilir.",
    check:
      "Öğrencilerin önce ve sonra uyguladıkları çözüm yolları karşılaştırılır; bir hafta sonra tekrarlanan görevde hata sayısı ve süre ölçülerek kalıcılık izlenir.",
    causal:
      "Deneyim, dikkat ve geri bildirim birlikte çalıştığında öğrenme gerçekleşir; aynı süreli çalışma farklı geri bildirimle sonuçlandığında kalıcılık farklı olur.",
    institution: "okul atölyesi",
    solution:
      "Sınıf düzeyinde kısa bir öğrenme kanıtı dosyası tutulabilir; her öğrenci aynı görevi farklı günlerde çözerek kalıcılık farkını kendi gözlemiyle görebilir.",
    tymm: ["SDB2.1. İletişim", "D3. Çalışkanlık", "OB1. Bilgi Okuryazarlığı"],
  },
  "PSK.3.2": {
    context:
      "Sınıfa yeni geçen bir öğrenci ilk haftalarda konuşmaktan kaçınıyor; kendi çalışma düzenini kurduğunda ise sorulara katılmaya başlıyor. Öğretmen, bu iki davranışın kaynaklarını birbirinden ayırt etmek istiyor.",
    answer:
      "Öğrenmeyi etkileyen etmenler; kalıtım ve olgunlaşma, öğrenilmiş davranışlar, bireyin bireysel özellikleri, çevresel olanaklar, motivasyon ve öğrenme durumunun nitelikleri başlıklarıyla incelenir. Etmenler birlikte çalıştığı için tek bir nedenle açıklama yeterli değildir; sınıflandırma hangi etmenin hangi gözleme bağlandığını görünür kılar.",
    concepts: [
      "etmen sınıflandırması",
      "doğuştan, geçici ve öğrenilmiş davranış",
      "çevre ve hazır olma",
    ],
    components: [
      {
        step: "a",
        answer:
          "Doğuştan davranışlar biyolojik temele dayanır ve hızlı bir refleks tepkiyle ortaya çıkar. Geçici davranışlar çevresel etkiyle belirli bir süre içinde ortaya çıkıp kaybolur; öğrenilmiş davranışlar ise deneyim ve pekiştirme yoluyla oluşur ve daha kalıcıdır.",
      },
      {
        step: "b",
        answer:
          "Etmenler; bireyin özellikleri (ilgi, yetenek, öznel deneyim), çevrenin olanakları (materyal, öğretmen desteği, ev koşulları), öğrenme durumunun nitelikleri (amaç, strateji, süre, geri bildirim) ve motivasyon başlıklarıyla sınıflandırılabilir. Her etmen hangi gözlemle ilişkilendirilebilir.",
      },
      {
        step: "c",
        answer:
          "Yorum, her gözlem için hangi etmenin devrede olduğunu ve bunu destekleyen kanıtı göstererek yapılır. Tembel gibi yönlendirici nitelendirmeler yerine davranış, gözlenen koşul ve alternatif açıklamalar birlikte ele alınır.",
      },
    ],
    facts: [
      "Çalışma düzeni kurulduktan sonra katılımın artması, davranış değişiminin koşul değişikliğiyle ilişkili olabileceğini gösterir.",
      "İlk haftalarda kaydedilen düşük katılım, kalıcı bir özellik yorumundan önce çevresel koşulların incelenmesini gerektirir.",
    ],
    counter:
      "Ders çalışma düzeni kurulduğu hâlde katılımın artmadığı bir öğrenci, çevresel koşulların tek başına açıklama olmadığını gösteren bir sınırlama örneğidir.",
    alternative:
      "Katılımdaki artış, hazırlık düzeninden çok yeni ortama alışma (sosyal uyum) sürecinin kendisinden kaynaklanmış olabilir.",
    check:
      "Aynı dönemde gözlenen davranışlar; çalışma planına uyum, ders katılım kayıtları, önceki performans ve benzer durumdaki öğrencilerle karşılaştırılarak etmen-gözlem eşleşmesi denenir.",
    causal:
      "Çaba, destek ve geri bildirimin bulunduğu bir ortamda öğrenme daha hızlı ve kalıcı olur; eksik olan etmen (örneğin düzenli çalışma zamanı ya da geri bildirim) sonucu sınırlayabilir.",
    institution: "okul ve sınıf ortamı",
    solution:
      "Öğrenci için hazırlık, çalışma düzeni ve katılım kanıtlarını bir araya getiren kısa bir öz değerlendirme formu kullanılabilir; yorumda etiket yerine davranış ve koşul birlikte yazılmalıdır.",
    tymm: ["SDB2.2. İş Birliği", "D16. Sorumluluk", "OB1. Bilgi Okuryazarlığı"],
  },
  "PSK.3.3": {
    context:
      "Okulda öğrenme stilleri üzerine bir pano hazırlayan sınıf, görsel materyalle çalışanları görsel öğrenci, dinleyerek çalışanları işitsel öğrenci olarak etiketlemiştir. Öğretmen bu sınıflandırmayı öğrenme yaklaşımları açısından düzeltmek istiyor.",
    answer:
      "Öğrenme yaklaşımları; öğrencinin öğrenmeyi nasıl gerçekleştirdiğini, hangi etkinliği tercih ettiğini ve hangi stratejiyi izlediğini tanımlar. Bunlar bireye özgü sabit etiketler değil, koşullara göre değişebilen kullanılabilir yöntemlerdir; sınıflandırma ile yorum arasındaki fark korunmalıdır.",
    concepts: [
      "öğrenme yaklaşımı",
      "öğrenme stratejisi",
      "bireysel farklılık",
    ],
    components: [
      {
        step: "a",
        answer:
          "Öğrenme yaklaşımları; yaparak yaşayarak öğrenme, görsel-işitsel-okuma yazma yoluyla öğrenme, birlikte öğrenme, problem çözme ve yansıtıcı öğrenme gibi başlıklarla açıklanabilir. Her yaklaşım, hangi etkinlikle öğrenmeyi kolaylaştırdığını somut olarak tanımlar.",
      },
      {
        step: "b",
        answer:
          "Sınıflandırma, yaklaşımları etkili oldukları ortama göre gruplar: bireysel ve sosyal, pasif ve etkin, yüzeysel ve derin öğrenme eksenleri. Bu gruplama, hangi yaklaşımın hangi görevde işe yaradığını karşılaştırmak için kullanılır.",
      },
      {
        step: "c",
        answer:
          "Yorum, öğrencinin kullandığı yaklaşımı görev ve koşulla birlikte değerlendirir; hangi yaklaşımın işe yaradığı gözlenen performans ve öz değerlendirmeyle sınanır. Sabit etiketleme yerine duruma göre seçilen strateji üzerinde durulur.",
      },
    ],
    facts: [
      "Panodaki görsel öğrenci etiketinin hiçbir performans gözlemine dayanmaması, sınıflandırmanın veri olmadan yapıldığını gösterir.",
      "Aynı öğrencinin farklı derslerde farklı yöntemlerle daha iyi sonuç alması, yaklaşımın sabit bir özellik olmadığını gösteren bir gözlemdir.",
    ],
    counter:
      "Yalnızca tek bir yaklaşımla başarıya ulaşan öğrenciler vardır; yaklaşım çeşitliliğinin her öğrenci için zorunlu olduğu iddiası bu durumla sınırlanır.",
    alternative:
      "Panodaki görsel öğrenci ayrımı, sınav performansını değil sevdikleri materyal türünü yansıtıyor olabilir; tercih ile etkinlik arasındaki fark açıklanmalıdır.",
    check:
      "Aynı konuda farklı yaklaşımlarla hazırlanmış iki çalışma (örneğin harita özeti, şema, sözlü anlatım) karşılaştırılır; hangi yaklaşımın hangi öğrenciye daha yüksek performans sağladığı notlar üzerinden izlenir.",
    causal:
      "Kullanılan yaklaşım, dikkat süresini ve geri bildirim kalitesini etkileyerek öğrenmenin kalıcılığını değiştirir; bir konuda etkili olan yaklaşım başka bir konuda etkisini yitirebilir.",
    institution: "okul ve sınıf öğretimi",
    solution:
      "Panodaki etiketleme yerine öğrencilerin bir konuyu farklı yollarla hazırlayıp karşılaştırması sağlanabilir; sonuç her öğrencinin kendi strateji repertuvarı olarak sunulmalıdır.",
    tymm: ["SDB2.1. İletişim", "D9. Merhamet", "OB4. Görsel Okuryazarlık"],
  },
  "PSK.3.4": {
    context:
      "Okul kütüphanesindeki uygulama, bir öğrencinin okuduğu kitaplara göre benzer kitaplar öneriyor. Öğrenci önerilerin neden bu kadar isabetli olduğunu soruyor ve aynı işlemi, bir kütüphanecinin yaptığı gibi karşılaştırmak istiyor.",
    answer:
      "Makine öğrenmesi, verilen örneklerden örüntü çıkarıp yeni verilerde tahmin üreten sistemlerdir; insan öğrenmesi ise deneyim, açıklama ve amaç kurma yoluyla gerçekleşir. İkisi de veriye dayanır ve hata yapabilir; ancak kaynak, amaç ve açıklama kapasitesi bakımından farklı işleyişlere sahiptir.",
    concepts: [
      "makine öğrenmesi",
      "insan öğrenmesi",
      "örüntü ve tahmin",
    ],
    components: [
      {
        step: "a",
        answer:
          "İnsan öğrenmesinin özellikleri; kavram kurma, kural çıkarma, bilinçli çaba, öğrendiklerini sözlü olarak açıklama ve deneyimi başka bağlamlara aktarabilme olarak sıralanabilir. Makine öğrenmesinin özellikleri ise veriyle eğitilme, örüntü yakalama, tahmin üretme ve veri kalitesine duyarlılık olarak tanımlanır.",
      },
      {
        step: "b",
        answer:
          "Benzerlikler; ikisinin de geçmiş verilerden yararlanması, örüntü oluşturması, hata yapması, geri bildirimle iyileştirilebilmesi ve benzer durumlarda benzer çıktılar üretmesi olarak özetlenebilir. Bu ortaklıklar, ikisi arasındaki farkın ortak noktalardan değil, işleyişten çıkarılmasına yardımcı olur.",
      },
      {
        step: "c",
        answer:
          "Farklılıklar; insanın kuralı açıkça söyleyebilmesi, dünya bilgisiyle ilişkilendirebilmesi, amaç ve değer belirleyebilmesi ve öğrendiğini başka alanlara taşıyabilmesi açısından belirgindir. Makine öğrenmesi ise verisindeki örüntü sınırları içinde kalır ve beklenmedik durumlarda güvenilmez olabilir.",
      },
    ],
    facts: [
      "Uygulamanın önerilerinin öğrencinin geçmiş okuma kayıtlarıyla örtüştüğü, gözlenebilir bir eşleşme verir.",
      "Öneri listelerinde benzer kitapların tekrarlanması, sistemin veri dağılımına duyarlılığını gösteren bir gözlemdir.",
    ],
    counter:
      "Makine öğrenmesinin belirli sınırlı alanlarda insan performansını geçtiği örnekler, her alanda insanın üstün olduğu genellemesini sınırlar.",
    alternative:
      "Önerilerin isabetli görünmesi, kitapların popülerliği gibi tek bir etmenden de kaynaklanmış olabilir; öneri kalitesi okuma alışkanlığıyla da ilgili olabilir.",
    check:
      "Uygulamanın önerileri ile öğrencinin gerçek okuma geçmişi ve kütüphane kayıtları karşılaştırılır; önerilen kitapların ne kadarının gerçekten okunduğu kayıtla doğrulanır.",
    causal:
      "Veri miktarı ve çeşitliliği arttıkça sistem daha çok örüntü yakalar ve hata oranı düşer; ancak eğitim verisindeki eşitsizlikler modelin önerilerine de yansıyabilir.",
    institution: "okul kütüphanesi ve dijital platform",
    solution:
      "Sınıf kütüphanesi etkinliğinde öneri sistemleri ile insan önerisinin karşılaştırıldığı bir çalışma yapılabilir; kişisel okuma kayıtları gizlilik korunarak toplanmalıdır.",
    tymm: ["SDB2.2. İş Birliği", "D19. Vatanseverlik", "OB4. Görsel Okuryazarlık"],
  },
  "PSK.4.1": {
    context:
      "Evde gece uyku düzeni kurmaya çalışan bir öğrenci sınav kaygısı nedeniyle uyuyamıyor. Aynı okulda bir başka öğrenci ise arkadaş çevresiyle yaşadığı uyum sorunu nedeniyle devamsızlık yapıyor. Öğretmen iki durumu tek bir sorun etiketiyle birleştirmeden karşılaştırmak istiyor.",
    answer:
      "Uyum sorunu; bireyin çevrenin beklentileri ile kendi ihtiyaçları arasında uyumsuzluk yaşaması ve bu uyumsuzluğun günlük işlevlerini aksatmasıdır. Sorunlar kaynak, belirti ve çözüm yolu bakımından farklılaşabildiği için ortak bir etiketle tek türlü bir müdahale planı kurulamaz.",
    concepts: [
      "uyum",
      "uyum sorunu",
      "sorunun kaynağı ve belirtileri",
    ],
    components: [
      {
        step: "a",
        answer:
          "Uyum sorunlarının özellikleri; belirtilerin görünürlüğü (uyku, dikkat, ilişki, devamsızlık), sürekliliği, işlevsel etkisi ve kişinin yaşadığı zorluk düzeyi olarak belirlenebilir. Tanımlama, davranışın gözlenebilir hâlini kapsar ve yorumdan ayrı yazılır.",
      },
      {
        step: "b",
        answer:
          "Benzerlikler; her ikisinde de bireyin günlük işlevlerini yerine getirmede zorlanması, ruhsal sıkıntı belirtileri ve çevreden destek arayışı görülebilir. Bu ortak yönler, yaklaşım ilkelerinin (bilgi, destek, takip) ortak olmasını sağlar.",
      },
      {
        step: "c",
        answer:
          "Farklılıklar; sorunun kaynağı (aile içi çatışma, okul ortamı, bireysel gelişim özelliği, sosyal dışlanma), belirtilerin şiddeti ve kişinin çözüm arayışındaki farklılıkta görülür. Bu yüzden müdahale planı sorunun kaynağına göre ayrı ayrı kurulmalıdır.",
      },
    ],
    facts: [
      "Uyum düzeni kurmaya çalışan öğrencinin sorunu, kişinin kendi başına düzenleyebileceği bir alanla ilgilidir.",
      "Devamsızlık yalnızca ilgi eksikliği olarak görüldüğünde, sorunun ortam kaynaklı olma olasılığı gözden kaçar.",
    ],
    counter:
      "Bazı uyum sorunları geçici ve kendiliğinden düzelenen durumlardır; her zorluğun uzun süreli bir sorun olduğu ya da profesyonel destek gerektirdiği genellemesi bu örneklerle sınırlanır.",
    alternative:
      "Uyum güçlüğünün görünümü, uyku yoksunluğu ve yorgunluk gibi bedensel etkenlerden de kaynaklanabilir; davranış sorunu görünümü etkenin kendisi olmayabilir.",
    check:
      "Uyku günlüğü, devamsızlık kayıtları, öz değerlendirme ölçekleri ve sınıf gözlem notları aynı dönem için toplanıp karşılaştırılır; belirti şiddeti ile işlev bozulması ayrı ayrı işaretlenir.",
    causal:
      "Bireyin ihtiyaçları ile çevrenin beklentileri arasındaki uyumsuzluk devam eden stres ve zorlanma üretir; beklentinin ve desteğin yeniden düzenlenmesi ise uyumu kolaylaştırabilir.",
    institution: "okul ve aile",
    solution:
      "Sorun tanımlaması gözlenebilir belirtiler ve işlev bozulması üzerinden yapılmalı; etiket yerine davranış ve koşul birlikte yazılmalı, destek gerektiren durumlarda okul rehberliğine yönlendirme yapılmalıdır.",
    tymm: ["SDB1.2. Kendini Düzenleme (Öz Düzenleme)", "D13. Sağlıklı Yaşam", "OB1. Bilgi Okuryazarlığı"],
  },
  "PSK.4.2": {
    context:
      "Sınav öncesi kaygısı artan bir öğrenci, ders çalışma saatlerini ikiye katlayınca uykusunun bozulduğunu fark eder. Öğretmen, öğrencinin kendi düzenlemesini kurması için hangi becerilerin birlikte çalışması gerektiğini göstermek istiyor.",
    answer:
      "Uyum sağlama, bireyin zorluğa uyum sağlayan davranış, düşünce ve becerilerini amaca uygun biçimde kullanmasıdır. Yaklaşım, beceri ve koşullar arasındaki nedensel ilişkilerin birlikte kurulmasıyla anlam kazanır; tek başına uygulanan bir tekniğin başarısı garantili değildir.",
    concepts: [
      "uyum sağlama",
      "nedensel ilişki",
      "beceri bütünlüğü",
    ],
    components: [
      {
        step: "a",
        answer:
          "Yaklaşım, beceri ve koşul arasındaki nedensel ilişkiler ortaya konur: daha düzenli bir uyku düzeni, dinlenmeyi artırarak çalışma verimliliğini yükseltir. Her öneri için hangi becerinin hangi sonucu nasıl ürettiği ve bu ilişkinin hangi kanıtla desteklendiği açıkça yazılır.",
      },
      {
        step: "b",
        answer:
          "Belirlenen ilişkiler ile kullanılan yöntemler arasında uyumlu bir bütün oluşturulur: planlama, planı izleme, kısa molalar, destek arama ve küçük hedefler birbirini destekleyecek biçimde sıralanır. Böylece öğrenci birbiriyle çelişen öneriler yerine sürdürülebilir bir rutin kurar.",
      },
    ],
    facts: [
      "Çalışma saatlerini ikiye katlamanın uyku süresini kısaltması, iki davranış arasındaki etkiyi gözlemlenebilir kılar.",
      "Uyku süresi, çalışma saati, mola sayısı ve kaygı puanı haftalık kaydedildiğinde hangi önerinin işe yaradığı ayırt edilebilir.",
    ],
    counter:
      "Bazı öğrenciler sınav kaygısını çalışma planını değiştirmeden yalnızca destek görüşmeleriyle sürdürebilir; uyum sağlamanın tek yolu rutin kurmak değildir.",
    alternative:
      "Kaygının artışı, planlama becerisinden çok sınavın değerlendirilme biçimi veya okul ortamıyla da ilişkili olabilir; bireysel rutin tek değişken olmayabilir.",
    check:
      "Öğrencinin uyku süresi, çalışma saati, mola sayısı ve kaygı puanı haftalık olarak kaydedilir; müdahale öncesi ve sonrası karşılaştırma yapılarak etki değerlendirilir.",
    causal:
      "Önceliklendirilmiş ve sürdürülebilir bir plan, uykusuzluk ile kaygı arasındaki döngüyü kırabilir; sürekli değişen yöntemler ise düzen kurmaktan çok ek yük getirir.",
    institution: "aile ve okul",
    solution:
      "Öğrenciyle birlikte üç maddelik ve haftalık izlenebilir bir rutin belirlenebilir; kaygı belirtileri sürerse aile desteği ve okul rehberliği devreye alınmalıdır.",
    tymm: ["SDB1.3. Kendine Uyarlama (Öz Yansıtma)", "D12. Sabır", "OB2. Dijital Okuryazarlık"],
  },
  "PSK.4.3": {
    context:
      "Psikoloji laboratuvarında, kaygıyla baş etme tekniklerini deneyen öğrenciler gerçek uçak korkusunu masa başındaki sanal bir uçuşla yaşayarak çalışıyor. Program koordinatörü bu yöntemin hangi durumlarda gerçekten gerekli olduğunu ve nerede sınıra ulaştığını soruyor.",
    answer:
      "Maruz bırakma yöntemi, korku ve kaçınma tepkilerini kontrollü biçimde yüzeye çıkararak uyum sağlamayı hedefler; sanal gerçeklik ve artırılmış gerçeklik bu yöntemin güvenle uygulanabileceği ortamlar yaratır. Ancak bu ortamların gerçek yaşamı birebir temsil ettiği varsayılamaz; sınırlıluklar açıkça belirtilmelidir.",
    concepts: [
      "maruz bırakma yöntemi",
      "sanal gerçeklik ve artırılmış gerçeklik",
      "yöntemin sınırları",
    ],
    components: [
      {
        step: "a",
        answer:
          "Sanal gerçeklik ve artırılmış gerçekliğin maruz bırakma içindeki yeri sorgulanır: gerçek ortamda güvenlik riski taşıyan ya da nadir görülen durumlar kontrollü ortamda tekrar tekrar yaşanabilir. Bu yöntemi uygulanabilir kılan bir katkıdır; ancak tek başına etkinliğini kanıtlayan bir ölçüt değildir.",
      },
      {
        step: "b",
        answer:
          "Afet, savaş gibi yaşantısal olarak maruz bırakmanın mümkün olmadığı durumlarda sanal ortamlar deneyimi hazırlamak ve kaygı tepkilerini çalışmak için bir araç olabilir. Bu kullanımın sınırlı kaldığı, gerçek travmanın yerini tutmadığı açıkça belirtilmelidir.",
      },
      {
        step: "c",
        answer:
          "Sınırlılıklara ilişkin çıkarım; ortamın gerçekliği, kullanıcının algı düzeyi, yaş, sağlık durumu ve teknolojik erişim gibi etkenlerle sınırlıdır. Sanal ortamda başarının gerçek ortamdaki başarıyı garantilemediği kabul edilerek sonuçlar bu çerçevede değerlendirilmelidir.",
      },
    ],
    facts: [
      "Laboratuvarda uçuş kaygısının sanal ortamda tekrar tekrar denenebilmesi, yöntemin uygulama sıklığını artırdığını gösterir.",
      "Sanal ortamın gerçek kabin, gürültü ve dönüş hızını tam olarak yansıtmadığı, gözlem notuyla belgelenebilir.",
    ],
    counter:
      "Sanal ortamda kaygısı azalan bir kişinin gerçek uçuşta da rahatlayacağı varsayımı, ortamlar arası aktarım sorunudur; sanal ortamdaki başarı tek başına yeterli kanıt değildir.",
    alternative:
      "Kaygıyla baş etmedeki gelişmenin bir bölümü yöntemden değil, grup içinde tekrarlanan güvenli anlatılar ve artan destekten kaynaklanmış olabilir.",
    check:
      "Uygulama öncesi ve sonrası kaygı puanları, maruz kalınan gerçek durumdaki davranış (kaçınma, süre) ve seans sayısı birlikte kaydedilir; benzer katılımcılarla karşılaştırma yapılır.",
    causal:
      "Kontrollü ve tekrarlanabilir maruz bırakma kaçınma davranışını azaltabilir; ancak ortamın gerçeklikten uzaklığı arttıkça bu etkinin gerçek yaşama aktarılma olasılığı azalır.",
    institution: "psikoloji laboratuvarı ve okul rehberlik servisi",
    solution:
      "Sanal ortam uygulamaları gerçek ortamda risk taşımayan örneklerle sınırlanmalı; uygulama öncesi bilgilendirme, gönüllülük ve istendiği anda durdurabilme koşulları sağlanmalıdır.",
    tymm: ["SDB2.3. Sosyal Farkındalık", "D5. Duyarlılık", "OB4. Görsel Okuryazarlık"],
  },
  "PSK.4.4": {
    context:
      "Sınıftaki grup çalışmasında iki öğrenci görev dağıtımı sırasında birbirinin sözünü keserek tartışmaya girer. Aynı sınıfta bir öğrenci de arkadaşının paylaşımına alay yapan bir yorum yazar. Öğretmen bu olayları kişileri yargılamadan, davranışı gözlemleyebilmek için nasıl bir yol izlenmesi gerektiğini soruyor.",
    answer:
      "Tutum, bir nesne, kişi ya da konu hakkında olumlu veya olumsuz yönde bir eğilimdir; sosyal davranış ise bu tutumun gözlenebilir hâle gelmiş biçimidir. Gözlem, amacı ve ölçütü önceden belirlenmiş, davranışı kişiyi etiketlemeden kaydeden bir süreç olmalıdır.",
    concepts: [
      "tutum",
      "sosyal davranış",
      "gözlem ve ölçüt",
    ],
    components: [
      {
        step: "a",
        answer:
          "Gözlemin amacı ve ölçütü belirlenir: hangi davranışın hangi boyutta (söz kesme, alay, ayırma, yardım) kaydedileceği ve hangi durumlarda gözlem yapılacağı önceden yazılır. Ölçüt netleşmeden tutulan kayıt, gözlemle yorumun birbirine karışmasına yol açar.",
      },
      {
        step: "b",
        answer:
          "Veri toplama yöntemi uygun seçilir: yapılandırılmış gözlem formu, olay kaydı ve isteğe bağlı anonyim anket birlikte kullanılabilir. Gözlenen kişilerin kimliği korunur, veri paylaşımı onayla yapılır ve gözlemci etkisini azaltmak için kayıt biçimi sabit tutulur.",
      },
      {
        step: "c",
        answer:
          "Verilerden hareketle davranışlar çatışma, kalıp yargı, önyargı ve ayrımcılık açısından sınıflanır ve ulaşılan sonuçlar kaydedilir. Sınıflandırma gözleme dayalı betimlemedir; tek bir olaydan bireye ilişkin hüküm çıkarılmaz.",
      },
    ],
    facts: [
      "Gözlem formunda söz kesme sayısının kaydedilmesi, tartışmayı etiketten çıkarıp sayılabilir bir davranışa dönüştürür.",
      "Bir öğrencinin farklı günlerde farklı tepkiler verdiğinin görülmesi, davranışın duruma bağlı olduğunu gösteren gözlemdir.",
    ],
    counter:
      "Kısa süreli ve sınırlı sayıdaki gözlem, tek bir öğrencinin tüm davranışını tanımlayamaz; bu davranışın kişilik özelliği olduğu sonucuna varılamaz.",
    alternative:
      "Sınıftaki gerginliğin kaynağı, bireylerin özelliklerinden çok görev dağıtımının belirsizliği ve sınıf yönetimi gibi yapısal bir etken olabilir.",
    check:
      "Gözlem formundaki davranış sayıları, sınıf içi etkinlik kayıtları ve isteğe bağlı anonyim anket sonuçları karşılaştırılır; her kayıtta tarih, bağlam ve gözlemci belirtilir.",
    causal:
      "Gözlenen davranış, bireyin tutumu ile karşılaştığı durumun ve bulunduğu grubun normları arasındaki etkileşimden doğar; aynı davranış farklı bağlamlarda farklı sonuçlar doğurabilir.",
    institution: "okul ve akran grubu",
    solution:
      "Sınıfta kısa bir gözlem formu ve isteğe bağlı anonyim geri bildirim kullanılabilir; kayıtlarda kimlik yerine sınıf içi numara kullanılmalı, veri paylaşımı öğrencilerin bilgisiyle yapılmalıdır.",
    tymm: ["SDB3.3. Sorumlu Karar Verme", "D14. Saygı", "OB7. Veri Okuryazarlığı"],
  },
};
