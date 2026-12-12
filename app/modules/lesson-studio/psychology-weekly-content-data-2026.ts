import type { ProductionWeeklyTuple } from "./production-weekly-content-2026.ts";

// Psikoloji 2026 haftalık ders içeriği.
//
// Kaynak: app/modules/annual-plan/psychology-annual-source-2026.json (dataset 2026.1).
// Hafta sayısı program kuralından türetilir: haftalık 2 ders saati.
//   PSK.1 → 10 saat / 5 hafta
//   PSK.2 → 18 saat / 9 hafta
//   PSK.3 → 20 saat / 10 hafta
//   PSK.4 → 20 saat / 10 hafta
// Toplam 34 hafta, 68 ders saati.
//
// Haftalık plan ünitenin çıktı sırasını izler:
//   PSK.1 → PSK.1.1 (1–5)
//   PSK.2 → PSK.2.1 (1–2), PSK.2.2 (3–5), PSK.2.3 (6–7), PSK.2.4 (8–9)
//   PSK.3 → PSK.3.1 (1–2), PSK.3.2 (3–5), PSK.3.3 (6–7), PSK.3.4 (8–10)
//   PSK.4 → PSK.4.1 (1–2), PSK.4.2 (3–5), PSK.4.3 (6–7), PSK.4.4 (8–10)
//
// İçerik özgündür: resmî programdan tırnak içinde alıntı yapılmaz, kişilere söz
// atfedilmez, doğrulanmamış istatistik kullanılmaz. Etik sınırlar haftalık
// görevlerde korunur: tanı koymama, gizlilik, etiketlemeden kaçınma ve
// gözlem kaydının sınırları ilgili haftalarda açıkça adlandırılır.
//
// Önerilen zenginleştirme çalışmaları haftalık görevlere kendi ifadeleriyle
// dönüştürülür: Holland tipolojisi (PSK.2.4), Türkiye Uzay Ajansı çerçevesindeki
// oksijen saturasyonu deneyi (PSK.3.4) ve toplum anlayışlarının karşılaştırması
// (PSK.4.4). Deney sonuçları için doğrulanmamış veri uydurulmaz; öğrenci
// değişkenleri ve yorum sınırlarını kendisi tartışır.

export const psychologyWeeklyContentSource: Readonly<
  Record<string, readonly ProductionWeeklyTuple[]>
> = {
  "PSK.1": [
    [
      "Psikoloji nedir: davranışı ve zihni bilimsel olarak incelemek",
      "psikoloji, davranış, bilinç, gözlem, açıklama",
      "Bir davranışı açıklamak için “mantıklı görünüyor” demek ne kadar yeterli?",
      "Psikoloji, insan davranışını anlamak için başka disiplinlerden ne bakımla farklılaşır?",
      "bir günlük davranış örneğini seçip gözlem, açıklama ve ölçüm adımlarına ayırarak yazılı bir analiz notu hazırlar",
      "davranış analiz notu ve kavram tanım kartı",
    ],
    [
      "Psikolojinin konusu, amaçları ve alt dalları",
      "alt dal, bilişsel psikoloji, gelişim psikolojisi, sosyal psikoloji, klinik psikoloji, eğitim psikolojisi",
      "Aynı gözlemi hangi alt dalın hangi sorusuyla okuyacağımı nasıl anlarım?",
      "Her alt dalın kendi sorusu varken “psikoloji bir bilimdir” demek ne anlama gelir?",
      "verilen dört günlük olayı en uygun alt dal ve soruyla eşleştirip eşleştirme tablosunu doldurur",
      "alt dal ve soru eşleştirme tablosu",
    ],
    [
      "Psikolojinin yöntem ve teknikleri: betimleme, açıklama, tahmin, müdahale",
      "betimleme, açıklama, tahmin, müdahale, gözlem, ölçek",
      "Bir yöntem, hangi tür soruya cevap verebileceğini nasıl belli eder?",
      "Gözlem yaparak “bir şeyler olduğunu” söylemek, açıklama yapmakla aynı iş midir?",
      "sınıf içi bir sorunu dört yöntem basamağına ayırarak yöntem seçim gerekçesi yazar",
      "yöntem seçim gerekçesi ve ölçek tasarım örneği",
    ],
    [
      "Psikolojiye bakış açıları: davranışçıdan transpersonel kuramlara",
      "davranışçı kuram, psikanalitik kuram, gestalt kuramı, varoluşçu kuram, hümanist kuram, transpersonel kuram",
      "Farklı kuramlar aynı davranışı açıklarken hangi noktada ayrışır?",
      "İnsan davranışını açıklamak için “öğrenilmiş alışkanlık” ile “ihtiyaç” arasında nasıl seçim yapılır?",
      "altı kuramı davranış, duygu ve öğrenme odağında karşılaştıran bir tablo hazırlar ve iki kuramı savunur",
      "kuram karşılaştırma tablosu",
    ],
    [
      "Psikolojinin sınırları, etik ilkeler ve meslek kültürü",
      "etik ilke, gizlilik, tanı koymama, etiketlemeden kaçınma, yetkinlik sınırı, meslek kültürü",
      "Bir davranışı açıklamak, o davranışı yorumlama hakkı vermek midir?",
      "Gözlenen davranış hangi durumda ve kime anlatılabilir?",
      "verilen üç sınıf senaryosunda gizlilik, yetki ve etiketleme risklerini belirleyip etik karar gerekçesi yazar",
      "etik karar gerekçesi ve sınıf içi sözleşme taslağı",
    ],
  ],
  "PSK.2": [
    [
      "Gelişim nedir: olgunlaşma, öğrenme ve gelişim süreci",
      "gelişim, olgunlaşma, öğrenme, gelişim süreci, süreklilik, değişim",
      "Bir davranışı “gelişim” saymak için hangi kanıta ihtiyaç duyuyorum?",
      "Gelişim ile öğrenme arasındaki sınır her durumda net midir?",
      "kendi sınıfındaki iki davranışı gelişim ve öğrenme açısından ayrı ayrı açıklayan kısa bir metin yazar",
      "gelişim–öğrenme ayrımı notu",
    ],
    [
      "Gelişimi etkileyen etmenler ve gelişim ilkeleri",
      "kalıtım, çevre, etkileşim, hazır uyaran, gelişim ilkesi, tüm etkenler ilkesi",
      "İyi bir açıklama, hangi etmenleri bir arada düşünmek zorundadır?",
      "Gelişimde kalıtımın ve çevrenin payını tek bir oranla ifade etmek mümkün mü?",
      "bir gelişim örneğini etmen etkileşimiyle açıklayan bir diyagram çizer ve açıklamasını gelişim ilkelerine dayandırır",
      "etmen etkileşim diyagramı",
    ],
    [
      "Gelişim dönemleri ve gelişim görevleri",
      "gelişim dönemi, gelişim görevi, prenatal dönem, bebeklik, ergenlik, dönemler arası geçiş",
      "Dönem sınırları gerçek var mı, yoksa bizim mi koyduğumuz sınırlar?",
      "Gelişim dönemlerini ayırmak, bireyi anlamayı kolaylaştırır mı yoksa karmaşıklaştırır mı?",
      "verilen dört gelişim örneğini dönem ve gelişim görevlerine göre sınıflandıran bir tablo doldurur",
      "dönem ve gelişim görevi sınıflandırma tablosu",
    ],
    [
      "Değişim ve sürekliliğin birlikte var olması",
      "değişim, süreklilik, yeniden yapılanma, dönem geçişi, kalıcı değişim, gelişim fırsatı",
      "Bir davranışın neden hem değişmiş hem de aynı kaldığı görülebilir?",
      "Değişim ve sürekliliği tek bir cümlede anlatmak mümkün mü?",
      "bir gelişim örneğinde değişen ve süren kısımları işaretleyen bir metin analizi yapar",
      "değişim–süreklilik metin analizi",
    ],
    [
      "Gözleme dayalı öngörü ve gelişim yorumunda etik sınırlar",
      "gözlem kaydı, öngörü, gelişim yorumu, etik sınır, tanı koymama, etiketlemeden kaçınma",
      "Geleceğe dair söylenen bir cümle, hangi ölçüde bir öngörü sayılır?",
      "Bir gelişim gözlemi üzerinden “bu öğrenci şöyle olacak” demek neden risklidir?",
      "kendi sınıfındaki bir gelişim örneğini gözlem kaydına dönüştürüp gözleme dayalı bir öngörü gerekçesi yazar",
      "gözlem kaydı ve etik sınırlı öngörü gerekçesi",
    ],
    [
      "Zekâ kavramı: ölçülen ve ölçülemeyen yönleri",
      "zekâ, yetenek, zekâ testi, yaratıcılık, motivasyon, ölçme sınırı",
      "Bir zekâ puanı, bir insanın düşünme biçimini ne kadar tanımlar?",
      "Zekâ tek bir sayıyla ölçülebilir bir şey midir?",
      "zekâ testlerinin neyi ölçüp neyi ölçemediğini gösteren bir ölçek yorumlama çalışması yapar",
      "ölçek yorumlama çalışması",
    ],
    [
      "İnsan zekâsı ve yapay zekâ: benzerlikler ve farklılıklar",
      "yapay zekâ, insan zekâsı, veri, model, örüntü, genelleme",
      "Bir sistemin “öğrendiğini” söylemek, öğrenmenin hangi anlamına dayanır?",
      "İnsan zekâsı ile yapay zekânın benzerliği, ikisini de “öğrenen sistem” olarak görmekten mi doğuyor?",
      "benzerlik ve farklılık başlıklarında iki sütunlu bir tablo doldurur ve en güçlü farkı gerekçesiyle savunur",
      "insan–yapay zekâ karşılaştırma tablosu",
    ],
    [
      "Kişilik: özellikler, örgü ve davranış",
      "kişilik, kişilik özelliği, kişilik örgüsü, tutum, davranış, durumsallık",
      "Bir davranışı “kişilikten” mi, “o andaki durumdan” mı açıklamak gerekir?",
      "İnsan davranışını etkileyen durum koşullarını göz ardı etmek ne tür yanlışlara yol açar?",
      "verilen üç davranış örneğini kişilik özelliği ve durum koşulu olarak iki kez açıklayan bir karşılaştırma yapar",
      "kişilik–durum karşılaştırma notu",
    ],
    [
      "Benlik-dijital benlik ve meslek ilgi alanları",
      "benlik, dijital benlik, öz sunum, izlenim yönetimi, Holland tipolojisi, altı tip",
      "Çevrimiçi paylaştığım her şey, gerçekte kim olduğumu nasıl etkiler?",
      "Dijital benlik, kişiliğin sadık bir aynası mı yoksa dikkat çekmek için kurulmuş bir sahne mi?",
      "kendi dijital benlik profilini gizlilik kurallarına uygun biçimde inceleyip meslek ilgi tipleriyle eşleştirme tablosu doldurur",
      "dijital benlik envanteri ve meslek ilgisi eşleştirme tablosu",
    ],
  ],
  "PSK.3": [
    [
      "Öğrenme nedir: tanım, öğrenme ürünü ve kalıcılık",
      "öğrenme, öğrenme ürünü, kalıcılık, transfer, performans, izlenim",
      "Öğrenmenin gerçekleştiğini hangi kanıtlarla gösteririm?",
      "Bir konuyu kavradığımı düşünmek, onu öğrendiğimi göstermek için yeterli mi?",
      "bir öğrenme ürününü gözlenebilir göstergelerle tanımlayan ve ölçüm önerisi içeren bir kavram kartı hazırlar",
      "öğrenme kavram kartı ve ölçüm önerisi",
    ],
    [
      "Performans, geri bildirim ve öğrenmenin izleri",
      "performans, geri bildirim, pekiştirme, hata, tekrar, motivasyon",
      "Hata, öğrenmenin düşmanı mı yoksa izi mi?",
      "Başarısız bir sınav sonucunu hangi kanıtla öğrenme kanıtı sayabiliriz?",
      "kendi bir hata kaydı tutarak geri bildirimin öğrenmeye etkisini üç cümlelik bir notla değerlendirir",
      "hata ve geri bildirim kayıt defteri",
    ],
    [
      "Davranış türleri: doğuştan, geçici ve öğrenilmiş",
      "doğuştan davranış, refleks, geçici davranış, öğrenilmiş davranış, alışkanlık, güdülenme",
      "Bir davranışın nedenini nasıl ayırt ederim: doğuştan mı, durumsal mı, öğrenilmiş mi?",
      "“Alışkanlıktır” demek, davranışı açıklamak mı yoksa açıklamayı ertelemek mi?",
      "sınıftaki üç davranışı doğuştan, geçici ve öğrenilmiş olarak sınıflandırır ve her biri için gerekçe yazar",
      "davranış sınıflandırma tablosu",
    ],
    [
      "Öğrenmeyi etkileyen etmenler: kişi, ortam ve durum",
      "içsel güdü, dışsal güdü, öğrenme ortamı, öğrenci özellikleri, zaman yönetimi, kaygı",
      "Aynı konuyu öğrenen iki kişi neden farklı sonuçlar alıyor?",
      "Ödül ve ceza, öğrenme güdüsünü güçlendirir mi zayıflatır mı?",
      "kendi bir konu çalışmasını etmen başlıklarıyla gözden geçirip hangi etmeni değiştirebileceğini yazar",
      "etmen gözden geçirme listesi",
    ],
    [
      "Etmenleri ölçmek: sınıf içi küçük araştırma",
      "değişken, ölçüm, gözlem kaydı, karşılaştırma, yorum, sınırlama",
      "Bir etmenin etkili olduğunu iddia etmek için hangi ölçüme ihtiyaç var?",
      "Sınıf içi küçük bir gözlem, sonuçlar hakkında ne kadar bilgi verebilir?",
      "küçük bir sınıf içi gözlem tasarlayıp veri tablosunu doldurur ve yorumu tek bir örnekle sınırlar",
      "mini araştırma veri tablosu ve sınırlı yorum",
    ],
    [
      "Öğrenme yaklaşımları: davranışçı, bilişsel, sosyal-bilişsel",
      "davranışçı yaklaşım, bilişsel yaklaşım, sosyal-bilişsel yaklaşım, pekiştirme, model alma, bellek",
      "Aynı dersi iki yaklaşımla tasarlamak neyi değiştirir?",
      "Pekiştirme ile model alma hangi öğrenme sorularına daha iyi uyar?",
      "verilen iki öğretim etkinliğini hangi yaklaşımın öngördüğünü gerekçesiyle eşleştirir",
      "yaklaşım eşleştirme tablosu",
    ],
    [
      "Yapılandırmacı yaklaşım ve yaklaşımları yorumlamak",
      "yapılandırmacı yaklaşım, deneyim, öğrenme stili, sınıflandırma, yorumlama, eğitim materyali",
      "Yapılandırmacı yaklaşımda deneyim mi, öğretmen mi belirleyicidir?",
      "Her öğrenciye “kendi öğrenme stili”ni uygulamak ne tür bir risk taşır?",
      "bir konu için farklı yaklaşımlara göre üç etkinlik tasarlar ve hangisinin hangi öğrenciye uygun olabileceğini gerekçelendirir",
      "çoklu yaklaşım etkinlik tasarımı",
    ],
    [
      "Makine öğrenmesi: veri, model ve örüntü",
      "makine öğrenmesi, veri, eğitim verisi, model, örüntü, tahmin",
      "Bir model, veriden ne kadar fazla şey öğrenmiş olabilir?",
      "Modelin doğru tahmin etmesi, doğru anladığı anlamına gelir mi?",
      "günlük hayattan bir tahmin örneği seçip veri, model ve örüntü kavramlarıyla açıklar",
      "makine öğrenmesi kavram haritası",
    ],
    [
      "İnsan öğrenmesi ve makine öğrenmesi: benzerlik ve farklılık",
      "insan öğrenmesi, makine öğrenmesi, genelleme, hata payı, açıklama, geri bildirim",
      "Hangi öğrenme biçimi kendi hatasından ders çıkarabilir?",
      "İnsan öğrenmesi ile makine öğrenmesini ayıran en belirgin ölçüt nedir?",
      "iki sistemi benzerlik ve farklılık başlıklarında karşılaştırıp bir tablo hazırlar ve en güçlü farkı gerekçelendirir",
      "insan–makine öğrenmesi karşılaştırma tablosu",
    ],
    [
      "Uzay istasyonunda genel uyarılmışlık: bir deneyi yorumlama",
      "genel uyarılmışlık, uyarılmışlık, oksijen saturasyonu, algı, ölçüm, yorum",
      "Farklı algılara sahip iki kişinin aynı ortamı nasıl farklı deneyimleyebilir?",
      "Bir deneyin sonucunu yorumlarken hangi değişkenleri gözden kaçırma riski vardır?",
      "uzay istasyonunda yürütülen oksijen saturasyonu deneyinin hangi değişkenleri ölçtüğünü ve genel uyarılmışlık kavramıyla nasıl ilişkili olabileceğini kendi ifadeleriyle bir sunumla değerlendirir",
      "deney değerlendirme sunumu ve değişken listesi",
    ],
  ],
  "PSK.4": [
    [
      "Uyum nedir ve uyum sorunu nasıl tanımlanır?",
      "uyum, uyum sorunu, stres, stresor, baş etme, uyum kapasitesi",
      "Sorun çevrede mi, bende mi, yoksa ikisinin arasında mı?",
      "Uyum sağlamak, sorunu “benim kusurum” olmaktan çıkarmak mıdır?",
      "bir sınıf olayını uyum sorunu olarak tanımlayan gerekçeli bir tanım yazar",
      "uyum sorunu tanım metni",
    ],
    [
      "Uyum sorunlarını karşılaştırmak: benzerlik ve farklılık",
      "kişisel uyum, sosyal uyum, mesleki uyum, benzerlik, farklılık, tanı koymama",
      "Farklı uyum alanlarında ortak olan nedir?",
      "Bir uyum sorununu tanı koymadan nasıl tanımlar ve değerlendiririz?",
      "üç uyum alanını benzerlik ve farklılık tablosuyla karşılaştırır ve tanı koymama sınırına saygı gösteren bir uyarı notu ekler",
      "uyum alanları karşılaştırma tablosu ve sınır notu",
    ],
    [
      "Uyum sağlamaya yönelik yaklaşımlar",
      "problem çözme yaklaşımı, destek verme yaklaşımı, gelişimsel yaklaşım, mesleki rehberlik, kaynak, danışmanlık",
      "Hangi yaklaşım, hangi uyum sorununda daha işe yarar?",
      "Uyum sağlamayı bireyin sorumluluğuna bırakmak her zaman doğru mu?",
      "bir uyum senaryosu için üç yaklaşımı uygulama biçimiyle karşılaştıran bir tablo hazırlar",
      "yaklaşım karşılaştırma tablosu",
    ],
    [
      "Uyum becerileri: duygusal düzenleme ve öz-yansıtma",
      "duygusal düzenleme, öz-yansıtma, bilişsel yeniden çerçeveleme, kişilerarası beceri, öz denetim, stres yönetimi",
      "Duygularımı bastırmak mı, yeniden yorumlamak mı daha işe yarar?",
      "Duygusal düzenleme, sorunun kaynağını görmezden gelmek anlamına gelir mi?",
      "stresli bir okul senaryosunda duygusal düzenleme adımlarını uygulayan kısa bir senaryo yazar",
      "duygusal düzenleme senaryosu",
    ],
    [
      "Nedensel ilişkiler kurmak ve kariyer planlaması",
      "nedensel ilişki, değişken, model kurma, kariyer planlaması, mesleki rehberlik, uyum",
      "İki olay arasındaki ilişkiyi “neden” diye kurmak ne zaman doğru olur?",
      "Kariyer seçimini yalnızca ilgi alanına dayandırmak yeterli mi?",
      "gerçek bir meslek hedefi için uyum sağlama planı yapar ve iki değişken arasındaki ilişkiyi gerekçelendirir",
      "kariyer uyum planı ve nedensel ilişki gerekçesi",
    ],
    [
      "Maruz bırakma yöntemi ve sanal gerçeklik",
      "maruz bırakma, sanal gerçeklik, artırılmış gerçeklik, duygu, benlik, baş etme",
      "Gerçek yaşantıyı taklit etmek, onu yaşamaya denk midir?",
      "Sanal ortamda “yeniden yaşadığım” bir olayın gerçek duygusal etkisi olabilir mi?",
      "bir sanal gerçeklik uygulamasının hangi uyum amacıyla kullanılabileceğini ve hangi sınırlara takılacağını yazılı bir değerlendirmeye dönüştürür",
      "sanal gerçeklik uygulama değerlendirmesi",
    ],
    [
      "Yaşantısal olmayan durumlar ve eleştirel düşünme",
      "sınırlılık, yaşantısal olmayan durum, risk, etik sınırlar, gerçeklik algısı, eleştirel düşünme",
      "Yaşanmadığı bir olayı “yaşamış gibi” görmek neyi değiştirir?",
      "Sanal gerçekliğin yararı, gerçek yaşantının yerini alabilir mi?",
      "afet veya savaş gibi yaşantısal olmayan senaryolarda sanal gerçekliğin kullanım sınırlarını iki sütunlu bir tabloyla tartışır",
      "sınırlılık ve kullanım sınırları tablosu",
    ],
    [
      "Tutum kavramı ve tutum değişimi",
      "tutum, tutum değişimi, inanç, değer, yeterlilik, çatışma",
      "Tutuşumuz ne zaman, nasıl ve hangi kanıtla değişir?",
      "Tutum değişimi, davranış değişimini her zaman beraberinde getirir mi?",
      "bir tutum değişimi örneğini inanç, değer ve yeterlilik bileşenleriyle açıklayan kısa bir analiz yazar",
      "tutum bileşenleri analizi",
    ],
    [
      "Sosyal davranışları gözlemleme: yöntem ve ölçüt",
      "gözlem yöntemi, ölçüt, örneklem, güvenilirlik, davranış kaydı, gözlemci yanlılığı",
      "Gözlenen davranışı yorumlamadan nasıl yazabilirim?",
      "Gözlemcinin beklentisi, gördüğü davranışı nasıl etkiler?",
      "sınıfta bir etkileşimi gözlem yöntemiyle kaydeder, davranışları betimleme biçiminde yazar ve gözlemci yanlılığını denetler",
      "gözlem kayıt formu ve davranış betimleme örneği",
    ],
    [
      "Sosyal davranışları sınıflama ve olumlu davranışın değeri",
      "çatışma, kalıp yargı, önyargı, ayrımcılık, olumlu sosyal davranış, millî ve manevi değerler",
      "Olumlu sosyal davranışı hangi ölçütle tanımlarız?",
      "Türkiye toplumunda olumlu sosyal davranışlar hangi değerlerle ilişkilidir?",
      "toplanan gözlem kayıtlarını çatışma, kalıp yargı, önyargı ve ayrımcılık başlıklarında sınıflar ve olumlu sosyal davranışları millî ve manevi değerler açısından değerlendiren kısa bir yazılı metin hazırlar",
      "sosyal davranış sınıflama tablosu ve değerler metni",
    ],
  ],
};
