import type { ProductionWeeklyTuple } from "./production-weekly-content-2026.ts";

// Mantık 2026 haftalık ders içeriği.
//
// Kaynak: app/modules/annual-plan/logic-annual-source-2026.json (dataset 2026.1).
// Hafta sayısı program kuralından türetilir: haftalık 2 ders saati.
//   MAN.1 → 10 saat / 5 hafta
//   MAN.2 → 16 saat / 8 hafta
//   MAN.3 → 16 saat / 8 hafta
//   MAN.4 → 26 saat / 13 hafta
// Toplam 34 hafta, 68 ders saati.
//
// Haftalık plan ünitenin çıktı sırasını izler:
//   MAN.1 → MAN.1.1 (1–2), MAN.1.2 (3–4), MAN.1.3 (5)
//   MAN.2 → MAN.2.1 (1–2), MAN.2.2 (3–5), MAN.2.3 (6–8)
//   MAN.3 → MAN.3.1 (1–2), MAN.3.2 (3), MAN.3.3 (4–5), MAN.3.4 (6–7), MAN.3.5 (8)
//   MAN.4 → MAN.4.1 (1–2), MAN.4.2 (3–4), MAN.4.3 (5–6), MAN.4.4 (7–8),
//           MAN.4.5 (9–11), MAN.4.6 (12–13)
//
// İçerik özgündür: resmî programdan tırnak içinde alıntı yapılmaz, kişilere söz
// atfedilmez, doğrulanmamış istatistik kullanılmaz. Biçimsel doğruluk önceliği:
// geçerli ve geçersiz çıkarım ayrımı, çıkarım kuralları ve doğruluk değeri
// tablosu adımları haftalık görevlerde açıkça adlandırılır.

export const logicWeeklyContentSource: Readonly<
  Record<string, readonly ProductionWeeklyTuple[]>
> = {
  "MAN.1": [
    [
      "Mantık nedir: formel bir bilim olarak mantığın sorgulanması",
      "mantık, formel mantık, önerme, çıkarım, biçimsel doğruluk, doğruluk",
      "Günlük dilde “mantıklı” demek, neyi doğru kabul etmektir?",
      "Geçerli bir çıkarımın sonucu yanlış olabilir mi, olabiliyorsa bunu nasıl anlarız?",
      "üç günlük argümanı önerme–çıkarım biçimine dönüştürür ve her birinin geçerliliğini gerekçelendirir",
      "argüman yeniden yazım tablosu ve geçerlilik gerekçesi",
    ],
    [
      "Doğruluk, geçerlilik ve mantıksal düşünme alışkanlığı",
      "doğruluk, geçerlilik, geçersizlik, argüman, önerme, yeter",
      "Mantıkçı olmak, karşı çıkabilmek anlamına mı gelir?",
      "Bir argümanın güçlü görünmesi, onun geçerli olduğunu gösterir mi?",
      "tartışmada karşısına çıkan bir iddiayı yeniden ifade eder, dayanağını çıkarım biçimine getirir ve geçerliliğine ilişkin yargısını yazılı olarak savunur",
      "iddia–gerekçe kaydı ve doğruluk–geçerlilik ayrımı özeti",
    ],
    [
      "Mantığın doğuşu: temel evreler ve onları etkileyen unsurlar",
      "mantık tarihi, temel evre, doğal dil mantığı, dedüksiyon, sembolik mantık, düşünsel değişim",
      "Mantık neden dil üzerine kurulmuş bir araştırma alanı olarak gelişti?",
      "Mantığın tarihsel gelişimi birikimsel bir ilerleme mi, yoksa dönüm noktalarıyla mı ilerledi?",
      "mantığın gelişim dönemlerini kronolojik şemaya yerleştirir ve her dönemin çözdüğü temel problemi bir cümleyle yazar",
      "kronoloji şeması ve dönem–problem eşleştirme tablosu",
    ],
    [
      "Mantık tarihinin izleri: Türkçedeki çalışmalar ve düşünce aktarımı",
      "mantık çalışmaları, çeviri ve aktarım, kurumsallaşma, dil, düşünce tarihi",
      "Bir düşünce başka bir dile aktarılırken mantıksal yapısı ne kadar korunur?",
      "Mantığın gelişimini anlamak, bugünkü ders programını anlamak için neden gereklidir?",
      "Türkçede mantık alanında yapılmış çalışmalardan üç örnek seçer ve her birinin mantığın gelişimine katkısını kısa bir metinle açıklar",
      "sunum slaytları ve kaynak künyesi",
    ],
    [
      "Mantığın kavramsal çerçevesi: tümce, önerme, yargı, çıkarım",
      "tümce, önerme, yargı, çıkarım, önerme bileşeni, mantıksal ilişki",
      "Bir cümle ne zaman bir önerme, bir önerme ne zaman bir yargı olur?",
      "Yargılamak ile önermek arasındaki fark günlük dilde ne işe yarar?",
      "kısa bir metindeki tümceleri önerme, yargı ve çıkarım olarak sınıflandırır ve sınıflandırmasını gerekçesiyle birlikte tabloya yazar",
      "sınıflandırma tablosu ve kavram ilişki şeması",
    ],
  ],
  "MAN.2": [
    [
      "Terim, anlam ve içlem–kaplam ilişkisi",
      "terim, anlam, içlem, kaplam, kapsama, anlam belirsizliği",
      "Aynı terim iki kişide farklı anlam taşıdığında nasıl anlaşılır?",
      "Bir terimin kaplamı genişlediğinde, terimin anlamı da genişler mi?",
      "verilen dört terimi içlem ve kaplam bakımından açıklar, kaplamlarına göre sıralar ve sıralamayı gerekçelendirir",
      "terim çözümleme tablosu ve kaplam sıralaması",
    ],
    [
      "Terim çeşitleri: tek anlamlı, çok anlamlı, eş anlamlı ve ayrık terimler",
      "tek anlamlı terim, çok anlamlı terim, eş anlamlı terim, ayrık terim, terim çeşidi, içleme",
      "Günlük dilde aynı terimi farklı anlamlarda kullanmak bir belirsizlik mi yaratır?",
      "Eş anlamlı terimlerle çalışmak, önermelerin karşılaştırılmasını kolaylaştırır mı?",
      "on terimi terim çeşitlerine göre sınıflandırır ve her terim için bir bağlam örneğiyle birlikte sınıflandırmayı gerekçelendirir",
      "terim sınıflandırma listesi ve bağlam örnekleri",
    ],
    [
      "Önerme: basit, bileşik, nitelik ve nicelik",
      "basit önerme, bileşik önerme, nitelik, nicelik, önerme çevirisi, doğruluk",
      "Bir önermenin niteliği ile niceliği arasındaki farkı nasıl gösteririz?",
      "Nitelik ve nicelik yanlış anlaşıldığında önermenin anlamı ne kadar değişir?",
      "sekiz önermenin nitelik ve niceliklerini belirler, basit ve bileşik önermeleri ayırır ve bir önermeyi başka bir dile çevirip çevirinin anlamı koruduğunu gösterir",
      "önerme çözümleme tablosu ve önerme çevirisi örneği",
    ],
    [
      "Karşı olum ilişkileri ve Aristoteles karesi",
      "karşıtlık, zıt önerme, Aristoteles karesi, birlikte doğru, birlikte yanlış, dışlama",
      "İki önermenin birlikte yanlış olması, onların birbirini dışlaması anlamına gelir mi?",
      "Karşıt önermelerden birinin yanlış olduğu bilindiğinde diğeri kesinlikle doğru mudur?",
      "on iki basit önermeyi karşıtlık karesindeki yerlerine göre yerleştirir ve her hücrede iki önermenin birlikte doğru ya da birlikte yanlış olup olamayacağını gerekçesiyle belirtir",
      "doldurulmuş Aristoteles karesi ve hücre gerekçeleri",
    ],
    [
      "Önermeler arası ilişkiler: birlikte doğru, birlikte yanlış ve olasılık",
      "ortak doğru, ortak yanlış, olası önerme, zorunlu önerme, önerme ilişkisi, olasılık",
      "Olası bir önerme, zorunlu bir önermeden hangi yönde farklıdır?",
      "Bir önermenin olası olması, onun doğru olma ihtimalinin yarısı olduğu anlamına gelir mi?",
      "verilen önermelerin zorunlu mu olası mı olduklarını belirler, iki önermenin birlikte doğru veya birlikte yanlış olup olamayacağını gerekçesiyle gösterir",
      "önerme ilişkileri tablosu ve ilişki gerekçeleri",
    ],
    [
      "Çıkarımın yapısı: akıl yürütme, öncül ve sonuç",
      "çıkarım, akıl yürütme, öncül, sonuç, çıkarım biçimi, argüman",
      "Çıkarımda öncülden sonuca geçiş hangi türden bir ilişkidir?",
      "Bir argümanı oluşturan öncül ile sonucun arasındaki bağ açıkça yazılmalı mıdır?",
      "üç metin çıkarımına dönüştürür, her birinde öncülleri ve sonucu ayırır ve eksik öncül varsa onu belirtip çıkarımın biçimini tartışır",
      "çıkarım şeması ve öncül–sonuç ayrımı çalışması",
    ],
    [
      "Dedüksiyon ve endüksiyon: kesin ve olasılıklı çıkarım",
      "dedüksiyon, endüksiyon, kesin çıkarım, olasılıklı çıkarım, genelleme, olasılık",
      "Kesin çıkarımda hata nerede yapılabilir?",
      "Endüksiyonla kurulan bir genellemenin geçerliliği nasıl sınanır?",
      "verilen beş çıkarımı kesin ve olasılıklı olarak sınıflandırır, endüksiyon örneklerinde gözlem kümesini ve genellemeyi ayırır",
      "çıkarım türü sınıflandırma tablosu ve gözlem–genelleme ayrımı",
    ],
    [
      "Çıkarımların geçerliliği ve geçersiz çıkarımı bulma",
      "geçerlilik, geçersizlik, karşı örnek, çıkarım, gerekçe, biçimsel doğruluk",
      "Bir çıkarımın geçerli olup olmadığını ilk bakışta değil, nasıl anlarız?",
      "Geçersiz bir çıkarımı bulmak, geçerli bir çıkarımı kurmak kadar mı değerlidir?",
      "verilen dört çıkarımı geçerli ve geçersiz olarak sınıflandırır; her biri için bir karşı örnek kurar ve geçerlilik yargısını gerekçesiyle yazar",
      "geçerlilik sınıflandırma tablosu ve karşı örnek kaydı",
    ],
  ],
  "MAN.3": [
    [
      "Sembolik mantığın ayırt edici özellikleri ve ihtiyaç",
      "sembolik mantık, formel dil, doğal dil, işaret, mantık tarihi, gereklilik",
      "Doğal dilin belirsizliği karşısında neden biçimsel bir dile ihtiyaç duyulur?",
      "Sembolik dil düşünmeyi mi güçlendiriyor, anlaşmayı mı zorlaştırıyor?",
      "verilen dört cümleyi doğal dil ve sembolik dil olarak ayırır, sembolik gösterimin hangi belirsizliği giderdiğini yazılı olarak açıklar",
      "dil karşılaştırma tablosu ve kısa açıklama metni",
    ],
    [
      "Aristotelesçi mantık ile sembolik mantığın karşılaştırılması",
      "Aristotelesçi mantık, sembolik mantık, eklemler mantığı, niceleme mantığı, benzerlik, farklılık",
      "Aynı önerme kümesi iki mantık geleneğinde farklı sonuçlar mı verir?",
      "İki geleneği bir arada kullanmak, mantık öğrenimini derinleştirir mi, dağınıtır mı?",
      "aynı dört önermeyi iki gelenekte çözümleyip benzerlik ve farklılık tablosunu doldurur ve hangi durumda hangi yaklaşımın daha uygun olduğunu gerekçelendirir",
      "karşılaştırma tablosu ve iki çözümleme örneği",
    ],
    [
      "Doğruluk değeri tablosunun yapısı ve okunması",
      "doğruluk değeri tablosu, doğru, yanlış, önerme, önerme bileşeni, önerme çevirisi",
      "Doğruluk değeri tablosu bir önermeyi doğrulamadan önce neyi gösterir?",
      "Tabloyu doğru okumak, bir çıkarımın geçerliğini kanıtlamak için yeterli midir?",
      "üç önermeyi doğruluk değeri tablosuna dönüştürür, her hücre için doğruluk değerini ve bu değeri belirleyen gerekçeyi yazar",
      "doldurulmuş doğruluk değeri tablosu ve hücre gerekçeleri",
    ],
    [
      "Tutarlılık denetimi: birlikte doğru olamayan önermeler",
      "tutarlılık, tutarsızlık, önerme kümesi, çelişki, denetim, doğruluk değeri tablosu",
      "İki önermenin aynı anda doğru olamayacağını nasıl kanıtlarız?",
      "Bir kümede tutarsızlık bulmak, kümenin tamamının yanlış olduğunu gösterir mi?",
      "verilen dört önermelik kümenin tutarlılığını tabloyla denetler, tutarsızlık varsa hangi önerme çiftinin birlikte doğru olamadığını gösterir",
      "tutarlılık denetim kaydı ve tablo karşı örneği",
    ],
    [
      "Geçerlilik ve eşdeğerlik kuralları",
      "geçerlilik, eşdeğerlik, önerme çevirisi, tablo denetimi, karşı örnek, modus ponens",
      "İki önerme ne zaman eşdeğerdir?",
      "Eşdeğerlik, iki önermenin aynı sözcükleri kullanmasından mı yoksa aynı işi yapmasından mı doğar?",
      "üç önerme çiftinin eşdeğer olup olmadığını tabloyla denetler, eşdeğer olmayan çiftlerde hangi değer satırının ayrıldığını gösterir ve geçerli bir çıkarım örneğini çürütür",
      "eşdeğerlik tablosu ve geçerlilik gerekçesi",
    ],
    [
      "Çıkarımları doğruluk değeri tablosuna dönüştürme",
      "çıkarım, önerme bileşeni, tabloya dönüştürme, öncül, sonuç, çıkarım tablosu",
      "Bir çıkarımı tabloya dönüştürürken hangi adımları izlemek gerekir?",
      "Çıkarımı tabloya çevirirken yapılan bir hata, geçerlilik yargısını nasıl etkiler?",
      "verilen iki çıkarımı adım adım tabloya dönüştürür; her adımda hangi önermenin hangi satıra yerleştirildiğini kaydeder",
      "adım adım çeviri kaydı ve doldurulmuş çıkarım tablosu",
    ],
    [
      "Çıkarım kuralları ve geçersiz çıkarımı bulma",
      "modus ponens, modus tollens, modus tollendo ponens, geçerli çıkarım, geçersiz çıkarım, karşı örnek",
      "Hangi çıkarım kuralları geçerli, hangileri geçersizdir?",
      "Geçerli bir kuralı bilmek, geçersiz bir çıkarımı fark etmek için yeterli mi?",
      "üç çıkarımı tabloyla denetler, geçerli olanları işaretler ve her geçersiz çıkarım için tabloyu hiç bozmayan bir karşı örnek satırı yazar",
      "geçerlilik denetim tablosu ve karşı örnek satırları",
    ],
    [
      "Niceleme mantığının ögeleri ve günlük dilden formel dile çeviri",
      "niceleme mantığı, değişken, yüklem, niceleme, formel dil, gündelik dil",
      "Günlük bir cümleyi niceleme mantığının formel diline çevirmek ne kazandırır?",
      "Formel çeviri, cümlenin gerçek hayattaki inceliklerini koruyabilir mi?",
      "dört cümleyi formel dile çevirir ve formel ifadeleri yeniden gündelik dile okur; çeviri ile geri çeviri arasındaki farkı yorumlar",
      "gündelik dil–formel dil çeviri tablosu ve geri çeviri örnekleri",
    ],
  ],
  "MAN.4": [
    [
      "Mantığın bilgi alanlarıyla ilişkisi: felsefe ve matematik",
      "felsefe, matematik, mantık, formelleştirme, kanıt, tanım",
      "Mantık, felsefe ile matematik arasındaki köprüyü nasıl kurar?",
      "Matematiksel bir ispat mantık ilkesine dayanır mı, yoksa mantık ilkesini mi varsayar?",
      "felsefe ve matematikten birer örnek seçer, her birinin mantıksal yapısını açıklar ve ikisinin ortak noktasını bir cümleyle belirtir",
      "alan örneği inceleme sayfası ve karşılaştırma notu",
    ],
    [
      "Bilim, teknoloji ve mantığın uygulama alanları",
      "bilim, teknoloji, ölçüm, modelleme, yapay zekâ, karar verme",
      "Teknoloji, mantıksal çıkarımı hangi alanlarda otomatikleştiriyor?",
      "Bir yapay zekâ sisteminin ürettiği sonuç, mantıksal olarak ne kadar denetlenebilir?",
      "seçtiği bir bilimsel ya da teknolojik uygulamayı inceler, uygulamada hangi mantık adımının kullanıldığını gösterir ve denetlenemeyen bir noktayı belirtir",
      "uygulama inceleme notu ve denetim noktaları listesi",
    ],
    [
      "Mantık çeşitleri ve sınıflandırma ölçütleri",
      "mantık çeşitleri, biçimsel mantık, uygulamalı mantık, mantık tarihi, mantık felsefesi, ölçüt",
      "Mantık çeşitlerini ayıran temel ölçüt nedir?",
      "Mantık tarihi ve mantık felsefesi mantığın birer kolu mudur, yoksa mantığı inceleyen alanlar mıdır?",
      "verilen altı mantık türünü tablo hâlinde sınıflandırır, her biri için çalışma konusu, temel yöntem ve örnek uygulama alanını belirtir",
      "mantık türleri sınıflandırma tablosu",
    ],
    [
      "Mantık çeşitlerinin karşılaştırılması",
      "benzerlik, farklılık, uygulama alanı, yöntem, karşılaştırma matrisi, mantık türü",
      "Hangi mantık türü hangi problemde daha uygundur?",
      "İki farklı mantık türünü birlikte kullanmak gerektiğinde nasıl bir çalışma planı izlenir?",
      "iki mantık türünü belirlenen ölçütler üzerinden karşılaştırır, benzerlik ve farklılıkları ayrı listeler ve bir problem için uygun tür seçimini gerekçelendirir",
      "mantık çeşitleri karşılaştırma matrisi",
    ],
    [
      "Mantıksal temellendirme: bir görüşü çözümlemek",
      "mantıksal temellendirme, iddia, gerekçe, önerme, argüman, temel",
      "Bir görüşü destekleyen gerekçeler gerçekten görüşü destekliyor mu?",
      "Bir görüşü savunmak için başka bir görüşü çürütmek yeterli midir?",
      "verilen görüşü önermelere dönüştürür, her önermenin dayanağını belirler ve dayanağı olmayan önermeyi işaretler",
      "görüş çözümleme formu ve dayanak listesi",
    ],
    [
      "Çelişki, tutarsızlık ve geçersiz çıkarımı bulma",
      "çelişki, tutarsızlık, geçersiz çıkarım, karşı örnek, çürütme, kabul etme",
      "Bir görüşü çürütmek için en güçlü yol hangisidir?",
      "Mantıksal tutarsızlık, görüşün doğruluğu hakkında ne söyler?",
      "verilen argümandaki geçersiz çıkarımı veya tutarsızlığı bulur, bulgusunu bir karşı örnekle destekler ve görüşü çürütme ya da kabul etme kararını gerekçesiyle yazar",
      "eleştiri yazısı ve karşı örnek kaydı",
    ],
    [
      "Karar verme: amaç belirleme ve bilgi toplama",
      "karar verme, amaç, ihtiyaç, bilgi toplama, ölçüt, karar",
      "Bir kararı vermeden önce neyi netleştirmek gerekir?",
      "Kararı yönlendiren ölçütler açıkça yazılmazsa ne olur?",
      "gerçek bir okul sorununu seçer, karar amacını ve değerlendirme ölçütlerini yazılı olarak belirler, ihtiyaç duyduğu bilgileri listeler",
      "karar verme dosyasının amaç, ölçüt ve bilgi listesi bölümleri",
    ],
    [
      "Alternatif önerme üretme, denetim ve karara varma",
      "alternatif, önerme, denetim, geçerlilik, sonuç, yansıtma",
      "En az üç alternatif üretmek, kararın kalitesini nasıl artırır?",
      "Mantıksal olarak geçerli görünen bir seçenek, gerçekte en uygun seçenek olabilir mi?",
      "üç alternatif önerme üretir, her birini denetim tablosuyla sınar ve denetim sonuçlarına dayanarak bir seçim yapar; seçimin olası sonuçlarını yansıtır",
      "alternatifler tablosu, denetim kaydı ve gerekçeli karar",
    ],
    [
      "Parçadan bütüne akıl yürütme",
      "parçadan bütüne, bütünden parçaya, akıl yürütme, örnek, genelleme, gerekçe",
      "Bir parçanın özelliklerini bütüne yüklemek ne zaman doğru olur?",
      "Parçadan bütüne akıl yürütmede hangi koşul yanlışa yol açar?",
      "verilen günlük hayat durumunun parçadan bütüne akıl yürütme mi içerdiğini belirler ve bu durumda hangi koşulun sağlanması gerektiğini yazar",
      "akıl yürütme biçimi eşleştirme tablosu ve gerekçe",
    ],
    [
      "Genelden genele ve genelden özele akıl yürütme",
      "genelden genele, genelden özele, akıl yürütme, örnek, istisna, gerekçe",
      "Genel bir yasadan tek bir örneğe geçerken hangi sınırlama gözetilmelidir?",
      "Genelden özele akıl yürütürken özel durumun genel yasayı çürütmesi ne anlama gelir?",
      "verilen iki durumu genelden genele ve genelden özele akıl yürütme olarak sınıflandırır ve her sınıflandırma için gerekçe yazar",
      "akıl yürütme biçimi eşleştirme tablosu ve gerekçeli yorum",
    ],
    [
      "Özelden özele akıl yürütme ve biçimlerin karşılaştırılması",
      "özelden özele, akıl yürütme biçimi, karşılaştırma, güvenilirlik, gerekçe, durum",
      "Dört akıl yürütme biçiminden hangisi günlük hayatta daha sık kullanılır?",
      "Bu dört biçimden hangisi sonuca en güvenilir biçimde ulaştırır, neden?",
      "verilen dört günlük hayat durumunun akıl yürütme biçimini belirler, her biri için bir gerekçe yazar ve biçimlerin güvenilirlik açısından karşılaştırmasını yapar",
      "dörtlü eşleştirme tablosu ve karşılaştırma yorumu",
    ],
    [
      "Metindeki yargıları önermeye dönüştürme",
      "önerme, yargı, metin, önerme çevirisi, yüklemli cümle, tutarsızlık",
      "Bir metindeki yargıyı önermeye dönüştürürken neyi korumak gerekir?",
      "Metinde yargı olmayan cümleler mantıksal denetimde ne işe yarar?",
      "seçtiği bir metindeki tüm yargıları önermeye dönüştürür, dönüştürürken anlam kaybı olup olmadığını not eder ve yargı olmayan cümleleri ayırır",
      "önerme dönüştürme tablosu ve anlam kaybı notları",
    ],
    [
      "Metin denetimi: tutarlılık, geçerlilik ve yargıda bulunma",
      "tutarlılık, geçerlilik, doğruluk değeri tablosu, çıkarım, denetim bulgusu, yargı",
      "Bir metinde bulunan tek bir tutarsızlık, metnin bütünü hakkında ne söyler?",
      "Metin tutarlı ve geçerli çıkarımlar içeriyorsa, metinde ileri sürülen her şey doğru mudur?",
      "metindeki yargıları tabloya dönüştürür, tutarlılık ve geçerlilik denetimini yapar, bulduğu sorunu gerekçesiyle bildirir ve metin hakkında sonuç yargısı verir",
      "denetim bulguları raporu ve önerme dönüştürme tablosu",
    ],
  ],
};
