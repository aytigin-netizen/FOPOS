import type { ProductionLessonFlow } from "./production-phase-catalog-2026.ts";

// Mantık 2026 ders içi akış tanımları.
//
// Biçim, sosyoloji akışının (app/modules/lesson-studio/phase-catalog-sociology-2026.ts)
// aynısıdır: her çıktı için yedi alanlık akış tanımı (opening, problems, concepts,
// discussion, application, caseFocus, evidence) dokuz aşamalı bir ders akışına
// dönüştürülür.
//
// İçerik sınıfsız (temel) çıktı kodlarıyla yazılır: Mantık programı sınıfa özgü
// çıktı kodu içermez (MAN.1.1 biçimi), paket aynı içeriği 10/11/12 için sınıf
// damgalı kopyalar olarak taşır.
//
// Kaynak: app/modules/annual-plan/logic-annual-source-2026.json (dataset 2026.1).
// Metinler özgündür; resmî programdan tırnak içinde alıntı yapılmaz, kişilere
// söz atfedilmez, doğrulanmamış istatistik kullanılmaz.
//
// Biçimsel doğruluk önceliği: her akışta geçerli çıkarım ile geçerli olmayan
// çıkarımın ayrımı, çıkarımın yapısı ve doğruluk değeri denetimi açıkça
// görünür tutulur.

export const logicLessonFlows: Readonly<Record<string, ProductionLessonFlow>> = {
  "MAN.1.1": {
    opening: "Mantık, bir düşüncenin doğruluğunu hangi ölçütlere göre belirler?",
    problems:
      "mantıklı düşünme ile gündelik düşünme arasındaki fark, doğruluk ile geçerlilik ayrımı, biçimsel yöntemin sınırları, mantığın diğer alanlarla ilişkisi",
    concepts:
      "formel mantık, biçimsel doğruluk, önerme, çıkarım, geçerlilik, doğruluk",
    discussion:
      "Geçerli bir çıkarım her zaman doğru bir sonuca ulaştırır mı?",
    application:
      "günlük tartışmalardan seçtiği üç argümanı önerme–çıkarım biçimine dönüştürür ve her birinin geçerliliğini gerekçelendirir",
    caseFocus:
      "öğrencilerin kendi cümlesiyle yazdığı üç kısa argüman",
    evidence:
      "argüman yeniden yazım tablosu ve geçerlilik gerekçesi",
  },
  "MAN.1.2": {
    opening:
      "Mantığın tarihsel gelişimi hangi sorulara yanıt arayışından doğdu?",
    problems:
      "mantığın doğuşunda etkili olan düşünsel ve toplumsal etkenler, dönemsel değişimlerin sonuçları, dil ile düşünce ilişkisi",
    concepts:
      "mantık tarihi, temel evre, doğal dil mantığı, dedüksiyon, sembolik mantık, düşünsel değişim",
    discussion:
      "Mantıktaki gelişim birikimsel bir ilerleme mi, yoksa dönüm noktalarıyla mı ilerledi?",
    application:
      "mantığın gelişim dönemlerini kronolojik bir şemaya yerleştirir ve her dönemin çözdüğü temel problemi bir cümleyle yazar",
    caseFocus:
      "dil, kavram tarihi, müfredat ve ansiklopedi çalışmalarından derlenen dönem notları",
    evidence:
      "kronoloji şeması ve dönem–problem eşleştirme tablosu",
  },
  "MAN.1.3": {
    opening: "Tümce, önerme, yargı ve çıkarım arasındaki ilişki nasıl kurulur?",
    problems:
      "tümce ile önerme arasındaki fark, yargının önermeye dönüşmesi, çıkarımın önermeler arasındaki yapısı, dil ile düşünce ilişkisi",
    concepts:
      "tümce, önerme, yargı, çıkarım, önerme bileşeni, mantıksal ilişki",
    discussion: "Her yargı bir önermeye dönüştürülebilir mi?",
    application:
      "kısa bir metindeki tümceleri önerme, yargı ve çıkarım olarak sınıflandırarak bir çeviri tablosu doldurur",
    caseFocus: "kısa bir haber metnindeki tümce ve yargı örnekleri",
    evidence: "sınıflandırma tablosu ve kavram ilişki şeması",
  },
  "MAN.2.1": {
    opening:
      "Aynı terim farklı kişiler için farklı şeyleri kapsayabilir mi?",
    problems:
      "terimin anlamının belirlenmesi, terim çeşitlerinin sınıflandırılması, içlem–kaplam ilişkisi, tek ve çok anlamlı terimler",
    concepts:
      "terim, anlam, içlem, kaplam, tek anlamlı terim, çok anlamlı terim",
    discussion:
      "Bir terimin kaplamı genişlediğinde, terimin anlamı da genişler mi?",
    application:
      "verilen beş terimi anlam, içlem ve kaplam bakımından çözümleyerek tabloyu doldurur ve kaplamlarına göre sıralar",
    caseFocus:
      "günlük hayattan seçilmiş on terimin sözlük ve bağlam karşılaştırması",
    evidence: "terim çözümleme tablosu ve kaplam sıralaması",
  },
  "MAN.2.2": {
    opening:
      "İki önerme neden zorunlu olarak birbirini dışlıyor ya da birlikte doğru olamıyor?",
    problems:
      "basit ve bileşik önerme ayrımı, nitelik ve nicelikler, karşı olum ilişkileri, zorunlu ve olası önermeler",
    concepts:
      "basit önerme, bileşik önerme, nitelik, nicelik, karşıtlık, olasılık",
    discussion:
      "Karşıt önermelerin ikisinin de doğru olabilmesi, onları zıt görüşten ayırmak için yeterli midir?",
    application:
      "basit önermeleri nitelik ve niceliklerine göre sınıflandırır ve karşıtlık karesindeki yerlerini işaretleyerek ilişkilerin sonuçlarını çıkarır",
    caseFocus: "sınıf içi önerme kartları ve Aristoteles karesi çizimi",
    evidence:
      "önerme sınıflandırma tablosu ve karşıtlık karesinde gerekçeli doldurma",
  },
  "MAN.2.3": {
    opening:
      "Geçerli bir çıkarımı, geçerli olmayan bir çıkarımdan nasıl ayırt ederiz?",
    problems:
      "çıkarımın yapısı, kesin ve olasılıklı çıkarım ayrımı, akıl yürütme biçimleri, geçerlilik ölçütü",
    concepts:
      "çıkarım, akıl yürütme, dedüksiyon, endüksiyon, geçerli çıkarım, geçersiz çıkarım",
    discussion:
      "Olasılıklı bir çıkarımda olasılık yükseldiğinde çıkarım geçerli hâle gelir mi?",
    application:
      "verilen dört çıkarımı geçerli ve geçersiz olarak sınıflandırır, her biri için geçerlilik ölçütünü satır satır gerekçelendirir",
    caseFocus:
      "tartışma kayıtlarından derlenen geçerli ve geçersiz çıkarım örnekleri",
    evidence: "çıkarım sınıflandırma tablosu ve geçerlilik gerekçesi",
  },
  "MAN.3.1": {
    opening:
      "Aynı önerme, Aristotelesçi mantıkta ve sembolik mantıkta neden farklı biçimlerde ele alınır?",
    problems:
      "iki geleneğin dil ve yöntem farkı, benzer ve farklı yönler, sembolik mantığa duyulan ihtiyaç",
    concepts:
      "Aristotelesçi mantık, sembolik mantık, doğal dil, formel dil, eklemler mantığı, niceleme mantığı",
    discussion:
      "Sembolik dil, düşünmeyi mi güçlendiriyor, anlamayı mı zorlaştırıyor?",
    application:
      "aynı önerme kümesini iki gelenekte çözümleyip benzerlik ve farklılık tablosunu doldurur",
    caseFocus:
      "sembolik ve Aristotelesçi çözümlemelerin aynı örnek üzerinde karşılaştırıldığı çalışma sayfası",
    evidence: "karşılaştırma tablosu ve iki çözümleme örneği",
  },
  "MAN.3.2": {
    opening:
      "Doğruluk değeri tablosu, bir önermenin doğruluğunu nasıl gösterir?",
    problems:
      "tablonun temel unsurları, önermenin yeniden ifade edilmesi, doğruluk değerlerinin belirlenmesi, tabloyu okuma alışkanlığı",
    concepts:
      "doğruluk değeri tablosu, doğru, yanlış, önerme, önerme bileşeni, önerme çevirisi",
    discussion:
      "Bir tabloyu doğru okumak, bir çıkarımı geçerli kılmak için yeterli midir?",
    application:
      "üç önermeyi doğruluk değeri tablosuna dönüştürür ve her hücredeki doğruluk değerini gerekçesiyle birlikte yazar",
    caseFocus: "iç içe geçmiş iki bağlaçlı önerme örneği ve boş satırlı tablo",
    evidence: "doldurulmuş doğruluk değeri tablosu ve hücre gerekçeleri",
  },
  "MAN.3.3": {
    opening:
      "Aynı anda doğru olamayan iki önerme neden birlikte tutarsız bir küme oluşturur?",
    problems:
      "tutarlılık, geçerlilik ve eşdeğerlik kuralları, çıkarım biçimine dönüştürme, geçersiz çıkarımı bulma",
    concepts: "tutarlılık, geçerlilik, eşdeğerlik, çıkarım, karşıtlık, denetim",
    discussion:
      "Geçersiz bir çıkarımı bulmak, geçerli bir çıkarımı kurmak kadar mı değerlidir?",
    application:
      "verilen önerme kümesinin tutarlılığını denetler, iki önermeyi eşdeğerlik için tabloya dönüştürür ve geçersiz çıkarım örneğini gerekçesiyle işaretler",
    caseFocus:
      "küme tutarlılığı için hazırlanmış dört önerme ve bir çıkarım dizisi",
    evidence:
      "denetim kaydı ve doğruluk değeri tablosuyla gösterilmiş eşdeğerlik kanıtı",
  },
  "MAN.3.4": {
    opening:
      "Bir çıkarımın geçerli olup olmadığını tabloyla nasıl kanıtlarız?",
    problems:
      "çıkarımı tabloya dönüştürme, geçerli çıkarım kuralları, geçersiz örnek bulma, olasılıksal çıkarımlar",
    concepts:
      "çıkarım, geçerlilik, modus ponens, modus tollens, tablo denetimi, geçersiz çıkarım",
    discussion:
      "Geçerli çıkarım kuralları mantıklı düşünmeyi öğretir mi, yalnızca hatırlatır mı?",
    application:
      "üç çıkarımı doğruluk değeri tablosuna dönüştürür, geçerli olanları işaretler ve her biri için tabloyla gösterilmiş bir karşı örnek satırı yazar",
    caseFocus: "geçerli ve geçersiz örneklerden oluşan çıkarım kümesi",
    evidence:
      "karşı örnek satırlarıyla desteklenmiş geçerlilik denetim tablosu",
  },
  "MAN.3.5": {
    opening:
      "Niceleme mantığının formel dili günlük cümleleri nasıl yeniden ifade eder?",
    problems:
      "niceleme mantığının ögeleri, günlük dilin formel dile çevrilmesi, formel ifadenin yeniden gündelik dile çevrilmesi, değişken ve yüklem",
    concepts:
      "niceleme mantığı, değişken, yüklem, niceleme, formel dil, gündelik dil",
    discussion:
      "Formel dile çevirmek, cümlenin anlamını korumak için yeterli mi?",
    application:
      "dört cümleyi niceleme mantığının formel diline çevirir ve formel ifadeleri yeniden gündelik dile okur",
    caseFocus: "üniteler arası ilişkileri içeren kısa bir betimleme metni",
    evidence: "gündelik dil–formel dil çeviri tablosu ve geri çeviri örnekleri",
  },
  "MAN.4.1": {
    opening: "Mantık hangi bilgi alanlarının ortak aracı hâline geldi?",
    problems:
      "felsefe ve matematik ile mantık ilişkisi, bilim ve teknolojide mantığın kullanımı, formelleştirme ihtiyacı, mantığın sınırları",
    concepts:
      "felsefe, matematik, bilim, teknoloji, formelleştirme, kanıt",
    discussion:
      "Yapay zekâ uygulamaları, insanın günlük akıl yürütmesinin mantıksal yapısını ne kadar yansıtır?",
    application:
      "felsefe, matematik, bilim ve teknoloji alanlarından birer örnek seçer ve her birinin mantıksal özelliğini açıklayan karşılaştırma tablosunu doldurur",
    caseFocus: "mantığın kullanıldığı alanlardan seçilmiş dört kısa uygulama metni",
    evidence: "alan–mantık ilişki tablosu ve metin karşılaştırması",
  },
  "MAN.4.2": {
    opening: "Mantık çeşitlerini ayıran ölçüt nedir?",
    problems:
      "mantık çeşitlerinin özellikleri, benzerlik ve farklılıklar, uygulama alanları, sınıflandırma ölçütü",
    concepts:
      "uygulamalı mantık, biçimsel mantık, mantık tarihi, mantık felsefesi, dil felsefesi, karşılaştırma ölçütü",
    discussion:
      "Bir problemi çözmek için hangi mantık türü seçilmelidir?",
    application:
      "verilen beş mantık türünü belirlenen ölçütlerle tablo hâlinde karşılaştırır ve hangi türün hangi problemde kullanılacağını gerekçelendirir",
    caseFocus: "mantık türlerine ait kısa tanıtım kartları",
    evidence: "mantık türleri karşılaştırma matrisi",
  },
  "MAN.4.3": {
    opening: "Bir görüşü mantıksal açıdan değerlendirmek ne demektir?",
    problems:
      "mantıksal temellendirme, çelişki ve tutarsızlık, geçersiz çıkarım, görüşü çürütme veya kabul etme",
    concepts:
      "mantıksal temellendirme, çelişki, tutarsızlık, geçersiz çıkarım, karşı örnek, yeter",
    discussion:
      "Bir görüşün mantıksal olarak tutarsız olması, o görüşün yanlış olduğunu kanıtlar mı?",
    application:
      "verilen görüşü önermelere dönüştürür, dayandığı çıkarımın geçerliliğini inceler ve çürütme ya da kabul etme gerekçesini yazılı olarak savunur",
    caseFocus: "eğitim, teknoloji ve çevre üzerine kısa argüman metinleri",
    evidence: "argüman analiz formu ve savunma metni",
  },
  "MAN.4.4": {
    opening:
      "Günlük bir sorunu çözerken hangi mantıksal adımları izlemeliyiz?",
    problems:
      "karar amacının belirlenmesi ve bilgi toplama, alternatif önerme üretimi, önermeleri denetleme, kararın sonuçlarını yansıtma",
    concepts: "karar verme, alternatif, önerme, denetim, geçerlilik, sonuç",
    discussion:
      "Mantıksal olarak geçerli bir karar, gerçekte en iyi karar mıdır?",
    application:
      "gerçek bir okul sorununu seçer, amaç belirler, en az üç alternatif önerme üretir, her birini denetim tablosuyla sınar ve gerekçeli bir karara varır",
    caseFocus:
      "sınıf içi bir karar durumu: ders çalışma planı veya etkinlik düzenlemesi",
    evidence:
      "karar verme dosyası: amaç, alternatifler, denetim tablosu ve karar gerekçesi",
  },
  "MAN.4.5": {
    opening:
      "Parçadan bütüne, genelden genele, genelden özele ve özelden özele akıl yürütme nasıl ayrışır?",
    problems:
      "dört akıl yürütme biçiminin uygulama farkı, örnek seçimi, gerekçe kurma, her biçimin sınırları",
    concepts:
      "parçadan bütüne, genelden genele, genelden özele, özelden özele, akıl yürütme, örnek",
    discussion:
      "Günlük hayatta en sık hangi akıl yürütme biçimi kullanılır ve bu biçim çıkarımları ne kadar güvenilirdir?",
    application:
      "verilen dört günlük hayat durumunun hangi akıl yürütme biçimine dayandığını belirler ve her biri için bir gerekçe yazar",
    caseFocus: "sınıf içi etkinlik, alışveriş ve ders çalışması durumları",
    evidence: "akıl yürütme biçimi eşleştirme tablosu ve gerekçeli yorum",
  },
  "MAN.4.6": {
    opening:
      "Bir metindeki yargıları denetlemek için hangi adımlar izlenmelidir?",
    problems:
      "metindeki yargıları önermeye dönüştürme, tutarlılık denetimi, geçerlilik denetimi, metin üzerinde yargıda bulunma",
    concepts: "önerme, tutarlılık, geçerlilik, çıkarım, denetim, yargı",
    discussion:
      "Bir metinde bir tutarsızlık bulmak, metnin tamamını yanlış kılar mı?",
    application:
      "bir metindeki yargıları önermeye dönüştürür, doğruluk değeri tablosuyla tutarlılık ve geçerlilik denetimi yapar ve bulduğu sorunu gerekçesiyle yazılı olarak bildirir",
    caseFocus: "öğrenci yazarların hazırladığı kısa bilgilendirme metinleri",
    evidence: "önerme dönüştürme tablosu ve denetim bulguları raporu",
  },
};