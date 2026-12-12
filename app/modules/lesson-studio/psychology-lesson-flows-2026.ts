import type { ProductionLessonFlow } from "./production-phase-catalog-2026.ts";

// Psikoloji 2026 ders içi akış tanımları.
//
// Biçim, sosyoloji akışının (app/modules/lesson-studio/phase-catalog-sociology-2026.ts)
// aynısıdır: her çıktı için yedi alanlık akış tanımı (opening, problems, concepts,
// discussion, application, caseFocus, evidence) dokuz aşamalı bir ders akışına
// dönüştürülür.
//
// İçerik sınıfsız (temel) çıktı kodlarıyla yazılır: Psikoloji programı sınıfa özgü
// çıktı kodu içermez (PSK.1.1 biçimi), paket aynı içeriği 10/11/12 için sınıf
// damgalı kopyalar olarak taşır.
//
// Kaynak: app/modules/annual-plan/psychology-annual-source-2026.json (dataset 2026.1).
// Metinler özgündür; resmî programdan tırnak içinde alıntı yapılmaz, kişilere söz
// atfedilmez, doğrulanmamış istatistik kullanılmaz.
//
// Etik sınırlar akışın içinde görünür tutulur: tanı koymama, gizlilik, etiketlemeden
// kaçınma ve gözlem kaydının sınırları ilgili çıktılarda açıkça adlandırılır.
//
// Kapsam: 13 çıktı (PSK.1.1 … PSK.4.4) — PSK.1: 1, PSK.2: 4, PSK.3: 4, PSK.4: 4.

export const psychologyLessonFlows: Readonly<Record<string, ProductionLessonFlow>> = {
  "PSK.1.1": {
    opening: "Psikoloji, insan davranışını anlamak için neden bilimsel bir yönteme ihtiyaç duyar?",
    problems:
      "günlük sezgisel yargıların genelleşmesi, davranışa dair tanım eksikliği, gözlem ile yorumun karıştırılması, kanıtsız genelleme eğilimi",
    concepts: "psikoloji, davranış, bilinç, gözlem, açıklama, ölçüm",
    discussion:
      "Bir davranışı açıklamak için bilimsel kanıtın şahsi seziden ayırt edilmesi yeterli midir?",
    application:
      "bir günlük davranış örneğini seçip gözlem, açıklama ve ölçüm adımlarına ayırarak yazılı bir analiz notu hazırlar",
    caseFocus: "sınıf içinde gözlenen bir davranış örneği ve ona ilişkin günlük sezgisel yargı",
    evidence: "davranış analiz notu ve kavram tanım kartı",
  },
  "PSK.2.1": {
    opening: "İnsanın gelişimi yalnızca olgunlaşmayla mı açıklanabilir?",
    problems:
      "kalıtım ile çevre etkisini ayırma güçlüğü, gelişimi tek bir değişkenle açıklama eğilimi, ortalama beklentiyi bireye dayatma riski",
    concepts: "gelişim, olgunlaşma, öğrenme, hazır uyaran, etkileşim, gelişim ilkesi",
    discussion:
      "Gelişim bireyin çevresine uyum sağlaması mı, çevrenin bireye uyum sağlaması mıdır?",
    application:
      "kendi veya çevresindeki bir kişinin gelişim sürecini iki etmen üzerinden etkileşimli olarak yorumlayan kısa bir metin yazar",
    caseFocus: "çocukluk ve ergenlik döneminden iki kısa gelişim örneği",
    evidence: "gelişim etkenleri sınıflandırma tablosu ve yorum metni",
  },
  "PSK.2.2": {
    opening: "Gelişim dönemlerinde değişim ve süreklilik birlikte nasıl var olur?",
    problems:
      "dönemleri keskin sınırlarla ayırma eğilimi, gelişim görevlerini gözlemden ayırma güçlüğü, kaygı verici gelişim eğilimlerini yorumlama riski",
    concepts:
      "gelişim dönemi, gelişim görevi, değişim, süreklilik, dönemler arası geçiş, gözleme dayalı öngörü",
    discussion:
      "Gelişim dönemleri kesik çizgiler mi, yoksa birbirine karışan süreklilikler mi?",
    application:
      "bir gelişim örneğinde değişen ve süren kısımları işaretleyip veriye dayalı bir öngörü gerekçesi yazar",
    caseFocus: "öğrencilerin hazırladığı iki kısa gelişim örneği ve dönem karşılaştırma tablosu",
    evidence: "dönem karşılaştırma tablosu ve öngörü gerekçesi",
  },
  "PSK.2.3": {
    opening:
      "İnsan zekâsı ile yapay zekâyı aynı başarı ölçütüyle karşılaştırmak neyin riskini taşır?",
    problems:
      "farklı yapıdaki sistemleri ortak ölçütle yarıştırma eğilimi, zekâyı tek puana indirgeme, teknik yetenekle insani anlamayı karıştırma",
    concepts: "zekâ, yetenek, yaratıcılık, motivasyon, veri, örüntü",
    discussion:
      "Yapay zekânın başarısı, insanın yaptığı işin daha iyi yapılması anlamına mı gelir?",
    application:
      "insan zekâsı ve yapay zekâ için benzerlik ve farklılık listelerini üçer bir ölçütle karşılaştırarak bir tablo doldurur",
    caseFocus: "sınıf etkinliğinde kullanılan bir yapay zekâ destekli öğrenme aracının kullanım senaryosu",
    evidence: "karşılaştırma tablosu ve ölçüt gerekçesi",
  },
  "PSK.2.4": {
    opening: "Kişilik ile benlik-dijital benlik arasındaki fark gerçek bir fark mı?",
    problems:
      "çevrimiçi benlik sunumlarının tek yönlü olması, kişilik özellikleriyle ifade biçimlerini karıştırma, dijital benliğin sürekli sınanma yükünün gözden kaçırılması",
    concepts: "kişilik, benlik, benlik-dijital benlik, öz sunum, izlenim yönetimi, kariyer ilgisi",
    discussion: "Çevrimiçi benlik, gerçek kişiliğin bir yansıması mı yoksa yeni bir rol mü?",
    application:
      "kendi dijital benlik profilini gizlilik kurallarına uygun biçimde inceleyip kişilik özellikleriyle karşılaştıran bir öz-değerlendirme yazar",
    caseFocus: "sınıfa ait iki farklı dijital benlik örneği ve meslek ilgisi notu",
    evidence: "kişilik–dijital benlik karşılaştırma tablosu ve öz-değerlendirme metni",
  },
  "PSK.3.1": {
    opening: "Öğrenme gerçekleştiğinde nerede durmuş oluruz?",
    problems:
      "öğrenme ile performansı aynı sayma eğilimi, kalıcılık ile transfer arasındaki bağı atlamak, kavramı ölçülemez biçimde tanımlamak",
    concepts: "öğrenme, öğrenme ürünü, performans, kalıcılık, transfer, geri bildirim",
    discussion:
      "Sınavda doğru cevap vermek, konuyu öğrenmiş olmak için yeterli bir kanıt mı?",
    application:
      "bir öğrenme ürününü davranış, bilgi ve tutum göstergeleriyle tanımlayıp ölçülebilir bir gözlem tablosu hazırlar",
    caseFocus: "ders çalışma alışkanlıklarına ilişkin üç kısa gözlem notu",
    evidence: "öğrenme kavram kartı ve gözlem tablosu",
  },
  "PSK.3.2": {
    opening: "Öğrenmeyi etkileyen etmenleri bulmak kolay mı, yanıltıcı mı?",
    problems:
      "kolay etkenleri gerçek nedenler sanma, doğuştan ve öğrenilmiş davranışları karıştırma, tek ölçüme dayalı yorum yapma",
    concepts: "doğuştan davranış, geçici davranış, öğrenilmiş davranış, içsel güdü, dışsal güdü, ölçme",
    discussion:
      "Bir davranışın nedenini bilmek, o davranışı değiştirmek için yeterli bir gerekçe midir?",
    application:
      "sınıftaki iki öğrenme alışkanlığını gözlemleyip etmenleri sınıflandırır ve çıkarımını gözleme bağlar",
    caseFocus: "ders çalışma, sınav kaygısı ve arkadaş etkisi örnekleri",
    evidence: "etmen sınıflandırma tablosu ve çıkarım gerekçesi",
  },
  "PSK.3.3": {
    opening: "Farklı öğrenme yaklaşımları aynı sınıfta aynı işe yarar mı?",
    problems:
      "yaklaşımı yöntem sanma, her öğrenciye tek model uygulama eğilimi, deneyime dayanmayan genelleme",
    concepts:
      "davranışçı yaklaşım, bilişsel yaklaşım, sosyal-bilişsel yaklaşım, yapılandırmacı yaklaşım, sınıflandırma, yorumlama",
    discussion:
      "Dersin öğretim yöntemi ile öğrenme yaklaşımı arasındaki farkı nasıl açıklarsınız?",
    application:
      "bir konuyu iki farklı öğrenme yaklaşımıyla yeniden tasarlar ve iki tasarımı gerekçeleriyle karşılaştırır",
    caseFocus: "birebir öğretim, proje tabanlı öğrenme ve akran öğretimi örnekleri",
    evidence: "yaklaşım karşılaştırma tablosu ve tasarlanmış ders etkinliği",
  },
  "PSK.3.4": {
    opening: "Makine öğrenmesi gerçekten öğreniyor mu, yoksa biz mi öğretiyoruz?",
    problems:
      "teknik terimleri anlamadan karşılaştırma yapmak, algoritma ile modeli karıştırmak, veri kaynaklı önyargıyı fark etmemek",
    concepts: "makine öğrenmesi, veri, model, örüntü, genelleme, hata payı",
    discussion: "Bir modelin başarılı olması, onun doğru anladığı anlamına gelir mi?",
    application:
      "insan öğrenmesi ile makine öğrenmesini benzerlik ve farklılık başlıklarında karşılaştırıp kısa bir sınıf sunumu hazırlar",
    caseFocus: "sınıfta kullanılan öneri, çeviri ve içerik filtreleme araçları ile uzay istasyonu deneyi",
    evidence: "karşılaştırma tablosu ve sınıf sunumu",
  },
  "PSK.4.1": {
    opening: "Uyum sorunu, kişinin mi çevrenin mi sorunudur?",
    problems:
      "uyum sorununu bireysel başarısızlık sayma, tanı koyma isteği, belirti ile normal gelişim ayrımının yapılmaması",
    concepts: "uyum, uyum sorunu, stres, baş etme, kişisel uyum, sosyal uyum",
    discussion: "Uyum sağlamak her zaman çevreyi değiştirmek midir?",
    application:
      "bir uyum sorunu örneğini kişisel, sosyal ve mesleki alanlara ayırarak benzerlik ve farklılık tablosu doldurur",
    caseFocus: "yeni okul ortamına uyum, sınav kaygısı ve akran ilişkisi örnekleri",
    evidence: "uyum sorunu karşılaştırma tablosu ve tanı koymama sınır notu",
  },
  "PSK.4.2": {
    opening:
      "Uyum sağlamak için önce sorunu mu çözeceğim, önce duygumu mu düzenleyeceğim?",
    problems:
      "tek yaklaşımı her duruma uygulama, duygusal tepkiyi sorun sanma, kişisel uyumla mesleki uyumu birbirine bağlama",
    concepts:
      "uyum sağlamaya yönelik yaklaşım, duygusal düzenleme, problem çözme, sosyal destek, öz-yansıtma, kariyer planlaması",
    discussion: "Duygularını düzenlemek, sorunu çözmekten daha mı değerli bir beceridir?",
    application:
      "gerçek bir uyum durumu için iki farklı yaklaşım seçip aralarındaki nedensel ilişkiyi çizen bir plan tasarlar",
    caseFocus: "okul değişikliği, sınıf içi çatışma ve kariyer seçimi örnekleri",
    evidence: "yaklaşım planı ve nedensel ilişki şeması",
  },
  "PSK.4.3": {
    opening:
      "Yaşantısal olmayan bir durumu sanal gerçeklikle deneyimlemek ne kadar mümkün?",
    problems:
      "teknolojik çözümü gerçek çözüm sanmak, yaşantısal olmayan durumları ölçme isteği, sanal ortamda veri gizliliği riski",
    concepts: "maruz bırakma yöntemi, sanal gerçeklik, artırılmış gerçeklik, benlik, duygu, sınırlılık",
    discussion:
      "Bir ortamda gerçekten bulunmamak, orada yaşananları anlamayı ne kadar mümkün kılar?",
    application:
      "sanal ve artırılmış gerçeklik uygulamalarının uygunluk, sınırlılık ve risklerini üç sütunlu bir değerlendirme tablosunda karşılaştırır",
    caseFocus: "yaygın kullanılan sanal gerçeklik uygulamaları ve afet gibi yaşantısal olmayan senaryolar",
    evidence: "değerlendirme tablosu ve etik sınır notu",
  },
  "PSK.4.4": {
    opening: "Olumlu sosyal davranışı ölçmenin bir ölçütü var mı?",
    problems:
      "gözlemci yanlılığı, örneklem seçimindeki eğilim, davranışı niyet yerine sonuç üzerinden yorumlama",
    concepts: "tutum, tutum değişimi, örneklem, gözlem yöntemi, kalıp yargı, önyargı",
    discussion: "Bir davranışı olumlu saymak için hangi ölçüte ihtiyaç duyarız?",
    application:
      "sınıf içi bir etkileşimi gözlem yöntemiyle kaydedip davranışları çatışma, kalıp yargı, önyargı ve ayrımcılık açısından sınıflar",
    caseFocus: "okul otobüsü, sıra kuyruğu ve dijital paylaşım örnekleri ile değerler metni",
    evidence: "gözlem kayıt formu ve sosyal davranış sınıflama tablosu",
  },
};
