# Psikoloji / Mantık üretim içeriği — öğretmen inceleme paketi (13 Aralık 2026)

Bu belge, aktivasyonun **3. adımında** yazılan Psikoloji ve Mantık üretim metnini öğretmen
incelemesine sunar. Metinler **öğrenciye gösterilecek** içeriktir; onay kaydı
(`app/modules/exam-builder/production-content-approval.ts`) dolmadan üretime girmez.

## 1. Ne yazıldı

| | Psikoloji | Mantık | Toplam |
| --- | --- | --- | --- |
| Ünite | 4 | 4 | 8 |
| Öğrenme çıktısı | 13 | 17 | **30** |
| Süreç bileşeni (bileşen başına özgün yanıt) | 38 | 53 | **91** |
| Ders içi akış tanımı (çıktı başına) | 13 | 17 | **30** |
| Haftalık ders içeriği (hafta başına 6 alan) | 34 | 34 | **68** |
| Sınav varyant kapasitesi (bileşen × 20 varyant) | 760 | 1060 | **1820** |

Ölçüm (yerel, 13 Aralık 2026): tip denetimi 0 hata · sözleşme **1096/1096** · lint 0 hata
(9 uyarı) · derleme başarılı · ilk uygulama JS gzip **214.457 → 232.741** bayt (bütçe
307.823) · **9 mutasyonun 9'u** sözleşmeleri kırdı (ölü assertion yok).

## 2. İki kapı birbirinin yerine geçmez

| Kapı | Nerede | Şu an | Ne zaman açılır |
| --- | --- | --- | --- |
| Aktivasyon kapısı | `src/core/curriculum/runtime-activation.ts` | `psychology@2026.1=disabled`, `logic@2026.1=disabled` | 4. adım: bayrak açma |
| İçerik kapısı (onay) | `app/modules/exam-builder/production-content-approval.ts` | kayıt **boş** | bu belgedeki onayınızdan sonra |

Aktivasyon kapısı açılsa bile onay kaydı boşken sınav üretimi bu metinleri kullanmaz;
akış şablon tabanlı kalır. Onay verildiğinde kayıt **temel çıktı koduyla** (PSK.1.1,
MAN.2.3 …) yazılır; içerik 10/11/12 sınıflarında aynı olduğu için onay bir kez verilir.

## 3. Sınav motorunun anatomisi (sosyoloji motoru biçimi)

Her çıktı için dokuz alan: `context` (öğrenciye gösterilen 2–3 cümlelik durum), `answer`
(çıktının beklenen anlamı), `concepts` (3 anahtar kavram), `components` (her süreç
bileşeni için özgün beklenen yanıt), `facts` (iki dayanak), `counter` (karşı örnek),
`alternative` (alternatif açıklama), `check` (sınama/kanıt toplama yolu), `causal`
(neden–sonuç), `institution` (kurum/bağlam), `solution` (çözüm) ve `tymm` (program kazanım
izi). Motor beş bilişsel düzey için görev şablonu ve 20 varyant üretir; A/B kitapçığı aynı
bileşende farklı görev alır.

TYMM izi resmî ünite çerçevesinden gelir: her çıktı bir sosyal-duygusal öğrenme, bir değer
ve bir okuryazarlık kodu taşır; sözleşme testi bu kodların resmî çerçevede birebir bulunduğunu
denetler.

## 4. Ders içi motorunun anatomisi

Her çıktı için yedi alanlık akış (opening, problems, concepts, discussion, application,
caseFocus, evidence) dokuz aşamalı, 80 dakikalık bir ders akışına dönüşür (sosyoloji
akışıyla aynı süre ve aşama sırası). Ünite başına haftalık içerik (title, concepts,
inquiry, discussion, application, evidence) haftalık 2 ders saati program kuralından türetilen
hafta sayısı kadar yazıldı (Psikoloji 5+9+10+10, Mantık 5+8+8+13 = 34 hafta).

## 5. Öğretmen inceleme tablosu

Her satırda: çıktı kodu, resmî çıktı açıklaması, öğrenciye gösterilen ilk cümle, bağlamın
kurumu ve TYMM izi. Tam metinler:
`app/modules/exam-builder/psychology-production-content-2026.ts` ve
`logic-production-content-2026.ts`; ders içi akışlar
`app/modules/lesson-studio/{psychology,logic}-lesson-flows-2026.ts`; haftalık içerikler
`{psychology,logic}-weekly-content-data-2026.ts`.

| Ders | Çıktı | Resmî açıklama | Öğrenciye gösterilen durum (ilk cümle) | Kurum/bağlam | TYMM izi |
| --- | --- | --- | --- | --- | --- |
| Psikoloji | PSK.1.1 | Psikolojinin tanımı, konusu ve temel bileşenlerini çözümleyebilme | Okul rehberlik servisine gelen bir öğrenci, sınav öncesi ellerinin titrediğini anlatır. Aynı sınıftaki arkadaşı bunun kader olduğunu söyler. Öğretmen, bu iki yorumun hangi tür bilgi ürettiğini ayırt etmek ister. | okul rehberlik servisi | SDB1.1. Kendini Tanıma (Öz Farkındalık), D3. Çalışkanlık, OB1. Bilgi Okuryazarlığı |
| Psikoloji | PSK.2.1 | Gelişim psikolojisinin temel kavramlarını, gelişimi etkileyen etmenleri ve gelişimin ilkelerini özetleyebilme | On iki yaşındaki bir öğrenci, geçen yıl sınıf başkanlığı seçimini kaybeden kuzeniyle konuşur. Aynı ailede büyükannesi, torununun bu yıl çok değiştiğini söyler. Öğrenci bu iki gözlemi gelişim açısından karşılaştırmak istiyor. | aile ve okul | SDB1.3. Kendine Uyarlama (Öz Yansıtma), D16. Sorumluluk, OB1. Bilgi Okuryazarlığı |
| Psikoloji | PSK.2.2 | Gelişim dönemlerinde değişim ve sürekliliği algılayabilme | Aynı evde büyüyen iki kardeşten büyüğü üniversite sınavına hazırlanırken küçüğü sınıf arkadaşlarıyla oyun oynuyor. Aile toplantısında büyük anne, ikisi de aynı aileden olmasına rağmen çok farklı olduklarını söyler. Öğrenci bu farkın dönemler arası değişimle mi, süreklilikle mi açıklanabileceğini sorgulamak ister. | aile ve okul | SDB1.2. Kendini Düzenleme (Öz Düzenleme), D4. Dostluk, OB4. Görsel Okuryazarlık |
| Psikoloji | PSK.2.3 | İnsan zekâsı ile yapay zekâyı karşılaştırabilme | Sınıfta yapılan bir grup projesinde öğrenciler, bir yapay zekâ aracının hazırladığı metni kendi yazdıklarıyla birlikte sunmuştur. Öğretmen, sunumun hangi bölümlerinin araçtan geldiğini ve hangi bölümlerin öğrenciye ait olduğunu nasıl belgeleyeceğini sorar. | ders programı ve sınıf projesi | SDB2.3. Sosyal Farkındalık, D6. Dürüstlük, OB2. Dijital Okuryazarlık |
| Psikoloji | PSK.2.4 | Kişilik ve benlik-dijital benliği karşılaştırabilme | Bir öğrenci, sınıf arkadaşlarının çevrim içi profillerinde sergiledikleri kişiliğin sınıfta sergilediklerinden farklı olduğunu fark eder. Aynı gün, arkadaşının paylaşımını beğenmeyen başka bir öğrenci yorum yazmak yerine sessizce paylaşımı beğenmeden çıkar. Öğrenci bu iki tutumu karşılaştırmak ister. | sosyal medya platformu ve akran grubu | SDB2.1. İletişim, D8. Mahremiyet, OB2. Dijital Okuryazarlık |
| Psikoloji | PSK.3.1 | Öğrenmenin temel kavramlarını çözümleyebilme | Okul atölyesinde öğrenciler ilk kez tutkalı bir kumaşa desen yapıyor. Öğretmen, öğrencilerin sadece tekrarladığını söyleyerek öğrenme ile tekrar arasındaki farkı somut bir örnekle açıklamak istiyor. | okul atölyesi | SDB2.1. İletişim, D3. Çalışkanlık, OB1. Bilgi Okuryazarlığı |
| Psikoloji | PSK.3.2 | Öğrenmeyi etkileyen etmenleri özetleyebilme | Sınıfa yeni geçen bir öğrenci ilk haftalarda konuşmaktan kaçınıyor; kendi çalışma düzenini kurduğunda ise sorulara katılmaya başlıyor. Öğretmen, bu iki davranışın kaynaklarını birbirinden ayırt etmek istiyor. | okul ve sınıf ortamı | SDB2.2. İş Birliği, D16. Sorumluluk, OB1. Bilgi Okuryazarlığı |
| Psikoloji | PSK.3.3 | Öğrenme yaklaşımlarını özetleyebilme | Okulda öğrenme stilleri üzerine bir pano hazırlayan sınıf, görsel materyalle çalışanları görsel öğrenci, dinleyerek çalışanları işitsel öğrenci olarak etiketlemiştir. Öğretmen bu sınıflandırmayı öğrenme yaklaşımları açısından düzeltmek istiyor. | okul ve sınıf öğretimi | SDB2.1. İletişim, D9. Merhamet, OB4. Görsel Okuryazarlık |
| Psikoloji | PSK.3.4 | İnsan öğrenmesi ile makine öğrenmesini karşılaştırabilme | Okul kütüphanesindeki uygulama, bir öğrencinin okuduğu kitaplara göre benzer kitaplar öneriyor. Öğrenci önerilerin neden bu kadar isabetli olduğunu soruyor ve aynı işlemi, bir kütüphanecinin yaptığı gibi karşılaştırmak istiyor. | okul kütüphanesi ve dijital platform | SDB2.2. İş Birliği, D19. Vatanseverlik, OB4. Görsel Okuryazarlık |
| Psikoloji | PSK.4.1 | Uyum sorunlarını karşılaştırabilme | Evde gece uyku düzeni kurmaya çalışan bir öğrenci sınav kaygısı nedeniyle uyuyamıyor. Aynı okulda bir başka öğrenci ise arkadaş çevresiyle yaşadığı uyum sorunu nedeniyle devamsızlık yapıyor. Öğretmen iki durumu tek bir sorun etiketiyle birleştirmeden karşılaştırmak istiyor. | okul ve aile | SDB1.2. Kendini Düzenleme (Öz Düzenleme), D13. Sağlıklı Yaşam, OB1. Bilgi Okuryazarlığı |
| Psikoloji | PSK.4.2 | Uyum sağlamaya yönelik yaklaşım ve becerileri yapılandırabilme | Sınav öncesi kaygısı artan bir öğrenci, ders çalışma saatlerini ikiye katlayınca uykusunun bozulduğunu fark eder. Öğretmen, öğrencinin kendi düzenlemesini kurması için hangi becerilerin birlikte çalışması gerektiğini göstermek istiyor. | aile ve okul | SDB1.3. Kendine Uyarlama (Öz Yansıtma), D12. Sabır, OB2. Dijital Okuryazarlık |
| Psikoloji | PSK.4.3 | Uyum sağlama sürecinde kullanılan maruz bırakma yönteminde sanal gerçeklik ve artırılmış gerçeklik uygulamalarının yeri ve önemine ilişkin eleştirel düşünebilme | Psikoloji laboratuvarında, kaygıyla baş etme tekniklerini deneyen öğrenciler gerçek uçak korkusunu masa başındaki sanal bir uçuşla yaşayarak çalışıyor. Program koordinatörü bu yöntemin hangi durumlarda gerçekten gerekli olduğunu ve nerede sınıra ulaştığını soruyor. | psikoloji laboratuvarı ve okul rehberlik servisi | SDB2.3. Sosyal Farkındalık, D5. Duyarlılık, OB4. Görsel Okuryazarlık |
| Psikoloji | PSK.4.4 | Tutum ve olumlu-olumsuz sosyal davranışları gözlemleyebilme | Sınıftaki grup çalışmasında iki öğrenci görev dağıtımı sırasında birbirinin sözünü keserek tartışmaya girer. Aynı sınıfta bir öğrenci de arkadaşının paylaşımına alay yapan bir yorum yazar. Öğretmen bu olayları kişileri yargılamadan, davranışı gözlemleyebilmek için nasıl bir yol izlenmesi gerektiğini soruyor. | okul ve akran grubu | SDB3.3. Sorumlu Karar Verme, D14. Saygı, OB7. Veri Okuryazarlığı |
| Mantık | MAN.1.1 | Mantığı formel bir bilim olarak sorgulayabilme | Okulun mantık kulübü tartışıyor: bir öğrenci mantığın yalnızca zor sembollerden oluşan bir ders olduğunu, diğeri mantığın bütün sorunları çözebildiğini savunuyor. Öğretmen gruba, mantığın bir bilim olarak hangi tür soruları yanıtladığını soruyor ve elinde birkaç kâğıt var. | okulun mantık kulübü ve ders kitabı | SDB2.1. İletişim, D3. Çalışkanlık, OB1. Bilgi Okuryazarlığı |
| Mantık | MAN.1.2 | Mantığın tarihsel gelişim sürecini özetleyebilme | Tarih kulübü, koridorda mantığın tarihsel gelişimini anlatan bir pano hazırlamaktadır. Taslakta 'Antik Çağ'dan 'Bugüne' başlıkları vardır; kulüp üyeleri, hangi olayın hangi gelişmeye yol açtığını ve bunun o dönemin kurumlarını nasıl etkilediğini araştırmak istiyor. | üniversite kürsüleri, medreseler, bilimsel topluluklar ve yayın kuruluşları | SDB2.3. Sosyal Farkındalık, D10. Mütevazılık, OB7. Veri Okuryazarlığı |
| Mantık | MAN.1.3 | Mantığın temel kavramsal çerçevesini yapılandırabilme | Okul gazetesinin 'Mantık Köşesi' sütununda bir öğrenci şu üç cümleyi karşılaştırıyor: 'Kapıyı kapat.', 'Bu sınav çok zor!' ve 'Ders çalışan öğrenci sınavda başarılı olur.' Yazı, bu ifadelerin mantıksal olarak aynı türden olup olmadığını soruyor. | okul gazetesi ve sınıf içi tartışma | SDB2.2. İş Birliği, D14. Saygı, OB1. Bilgi Okuryazarlığı |
| Mantık | MAN.2.1 | Aristotelesçi mantıkta terimlere ilişkin özellikleri özetleyebilme | Okul kütüphanesinde iki öğrenci 'kitap' sözcüğü üzerinde tartışıyor: biri 'Bu kitap felsefe kitabı'dır' derken öteki, kitabın felsefe kitabı olması için içinde felsefe olması gerektiğini savunuyor. Öğretmen, tartışmayı terimlerin anlamına, çeşitlerine ve kapsamlarına göre çözmelerini istiyor. | okul kütüphanesi ve ders kitabı | SDB1.2. Kendini Düzenleme (Öz Düzenleme), D6. Dürüstlük, OB5. Kültür Okuryazarlığı |
| Mantık | MAN.2.2 | Önermeleri çözümleyebilme | Sınıf duyurusu panosuna öğretmen şu metni asıyor: 'Sınıfımızın %60'ı geçen ay atık kâğıdı topladı.' Bir öğrenci bu cümledeki 'bütünü', 'bazıyı' ve 'hiçbirini' ifadelerinin hangi önermeleri karşıladığını soruyor; bir başkası da 'Bütün öğrenciler topladı' ile 'Hiçbir öğrenci toplamadı' arasındaki ilişkiyi merak ediyor. | sınıf duyurusu panosu ve okul çevre kampanyası | SDB1.2. Kendini Düzenleme (Öz Düzenleme), D3. Çalışkanlık, OB7. Veri Okuryazarlığı |
| Mantık | MAN.2.3 | Çıkarım çeşitlerini özetleyebilme | Öğrenci meclisi, gönüllülük kayıtları konusunda tartışıyor. Bir öğrenci 'Bütün gönüllüler önceden kaydolmuştur, Ayşe de önceden kaydolmuştur, o hâlde Ayşe gönüllüdür' diyor; başka bir öğrenci aynı verilerle 'Ayşe kaydolmuştur, o hâlde Ayşe gönüllüdür' diye farklı bir sonuca varıyor. | öğrenci meclisi ve okul gönüllülük birimi | SDB1.2. Kendini Düzenleme (Öz Düzenleme), D16. Sorumluluk, OB2. Dijital Okuryazarlık |
| Mantık | MAN.3.1 | Aristotelesçi mantık ile sembolik mantığı temel özellikleri açısından karşılaştırabilme | Sınava hazırlık çalışmasında iki grup aynı soruyu farklı yollardan çözüyor. Birinci grup 'Bütün düzenli çalışan öğrenciler sınavda başarılı olur' diyerek sözel çerçeve kuruyor; ikinci grup aynı iddiayı harflerle gösterip doğruluk değeri tablosu çiziyor. Öğretmen, iki çalışmanın aynı soruyu farklı biçimlerde ele aldığını fark ediyor. | sınıftaki sınav hazırlık çalışması ve ders kitabı | SDB2.1. İletişim, D3. Çalışkanlık, OB2. Dijital Okuryazarlık |
| Mantık | MAN.3.2 | Doğruluk değeri tablosunu çözümleyebilme | Okulun toplantı salonu duyurusu yeniden düzenleniyor. Öğrenci temsilcisi, 'Salon şu anda boştur' ve 'Toplantı başlayınca salon boş olmayacaktır' biçimindeki cümlelerin doğruluğunu denetlemek istiyor; öğretmen ona doğruluk değeri tablosunun kurallarını anlatıyor. | okul toplantı salonu yönetimi ve sınıf duyuru panosu | SDB1.3. Kendine Uyarlama (Öz Yansıtma), D3. Çalışkanlık, OB4. Görsel Okuryazarlık |
| Mantık | MAN.3.3 | Önermelerin tutarlılığını, geçerliliğini ve eşdeğerliğini doğruluk değeri tablosu ile denetleyebilme | Okul kültür çalışması için yönerge yazılıyor. Taslakta 'Kütürde yemek yiyen öğrenciler hiçbir kural ihlali yapmaz' ve 'Bazı öğrenciler yemek saatinde yemek yiyen' maddeleri yan yana duruyor; bir öğrenci bu iki maddenin birlikte doğru olup olamayacağını soruyor. | okul kültür kurulu ve kültür yönergesi | SDB1.3. Kendine Uyarlama (Öz Yansıtma), D1. Adalet, OB1. Bilgi Okuryazarlığı |
| Mantık | MAN.3.4 | Çıkarımların geçerliliğini doğruluk değeri tablosu ile denetleyebilme | Sınıf öğretmeni sınava giren öğrencilerin listesini panoya asıyor ve tartışma çıkıyor: 'Sınava giren bütün öğrenciler çalışkandır' diyen bir öğrenci, listede adı olmayan bir arkadaşı için 'o çalışkan değildir' diyor. | sınıf öğretmenliği ve sınav komisyonu | SDB3.3. Sorumlu Karar Verme, D10. Mütevazılık, OB1. Bilgi Okuryazarlığı |
| Mantık | MAN.3.5 | Niceleme mantığını yorumlayabilme | Kulüp ön kayıt formunda bir soru yer alıyor: 'Bütün öğrenciler en az bir kulübe katılır.' Formu okuyan bir öğrenci arkadaşına 'yanlış, bazı öğrenciler hiçbir kulübe katılmıyor' diye itiraz ediyor. Öğretmen, cümlelerin niceleme mantığındaki karşılıklarının karşılaştırılmasını istiyor. | kulüp ön kayıt formu ve okul etkinlik birimi | SDB2.1. İletişim, D9. Merhamet, OB1. Bilgi Okuryazarlığı |
| Mantık | MAN.4.1 | Mantık ve bilgi alanları arasındaki ilişkiyi yapılandırabilme | Okulda 'meslek günü' panelinde dört kişi davetli: bir matematikçi, bir fizikçi, bir filozof ve bir yazılım geliştirici. Her biri 'Mantık benim işime ne yarar?' sorusunu soruyor; panelin düzenlenmesinden sorumlu öğrenci, soruların ortak bir çerçeveyle yanıtlanmasını istiyor. | okulun meslek günü paneli ve bilim kulüpleri | SDB2.2. İş Birliği, D11. Bağımsızlık, OB1. Bilgi Okuryazarlığı |
| Mantık | MAN.4.2 | Mantık çeşitlerini karşılaştırabilme | Okul gazetesi 'Kanıt dosyası' sütununda üç ayrı metin yayımlamayı planlıyor: bir haberin 'bu olmuştur' diyen cümlesi, bir sınav komisyonunun 'bu kural böyle uygulanır' diyen gerekçesi ve bir fizik dersinde 'bu hipotez deneye uyguntur' diyen önerme. Gazeteci, üç metnin farklı mantık türlerine dayandığını fark ediyor. | okul gazetesi, sınav komisyonu ve bilimsel çalışma grupları | SDB2.1. İletişim, D3. Çalışkanlık, OB2. Dijital Okuryazarlık |
| Mantık | MAN.4.3 | Verilen bir görüşü mantıksal açıdan tartışabilme | Okul gazetesinin 'Okur mektubu' sütununda bir öğrenci görüşünü şöyle yazıyor: 'Sınıf çalışma saatlerinin azaltılması hiçbir öğrencinin başarısını düşürmez; çünkü kısa süreli çalışma, uzun süreli çalışmadan daha verimlidir.' Editör, mektubun mantıksal açıdan denetlenip denetlenemeyeceğini soruyor. | okul gazetesi editörlüğü ve sınıf öğretmenliği | SDB3.3. Sorumlu Karar Verme, D1. Adalet, OB4. Görsel Okuryazarlık |
| Mantık | MAN.4.4 | İhtiyaçların karşılanmasında ve sorunların çözümünde mantıksal açıdan karar verebilme | Sınıf öğretmeni, sınıfın kullanabileceği sınırlı bütçeyi üç seçenek arasında değerlendirmek istiyor: okulun etkinlik panosuna alınacak bir yazıcı, sınıfın bahçesine dikilecek ağaçlar ya da sınıf gezisi için katılım payı. Öğrenciler kararın nasıl verileceğini birlikte planlıyor. | sınıf öğretmenliği, okul müdürlüğü ve veli birliği | SDB3.3. Sorumlu Karar Verme, D16. Sorumluluk, OB3. Finansal Okuryazarlık |
| Mantık | MAN.4.5 | Akıl yürütme biçimlerini verilen günlük hayat durumlarında uygulayabilme | Mantık kulübü, koridor panosuna dört iddia yazmak istiyor: 'Bu sınıftaki bütün öğrenciler sınava girdi', 'Bu yılki bütün öğrenciler sınava girdi', 'Ali sınava girdi' ve 'Ali sınava girdiğine göre sınıftaki bütün öğrenciler sınava girdi'. Grup, dördüncü iddianın özelden özele kurulduğunu fark ediyor. | okul mantık kulübü ve sınıf duyuru panosu | SDB1.2. Kendini Düzenleme (Öz Düzenleme), D12. Sabır, OB1. Bilgi Okuryazarlığı |
| Mantık | MAN.4.6 | Örnek metinleri mantıksal açıdan denetleyebilme | Okul dergisinin 'Sınava Hazırlık' yazısında şu ifadeler geçiyor: 'Ders çalışan öğrenci sınavda başarılı olur', 'Deren ders çalışmıyor' ve 'Deren sınavda başarılı oldu'. Yazı, bu cümlelerden hareketle 'çalışmanın başarıyla ilgisi yoktur' sonucuna varıyor. Editör, yazının mantıksal denetimini öğrencilere devrediyor. | okul dergisi editörlüğü ve dergi yayın kurulu | SDB3.2. Esneklik, D6. Dürüstlük, OB4. Görsel Okuryazarlık |

## 6. Onay nasıl verilir

Onay kararı size aittir ve iki biçimden biriyle verilebilir:

- **Tümü onaylı**: `production-content-approval.ts` içine 30 çıktı için kayıt eklenir.
- **Seçici onay**: yalnız onayladığınız çıktılar için kayıt eklenir; onaylanmayanlar
  şablon akışında kalır.

Kayıt biçimi: `'PSK.1.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-13' }`.
Aynı gün iki ayrı kayıt verilirse tarih ikinci kez yazılmaz; kanıt doğrudan ölçümle verilir.

## 7. Bilinen sınırlar

- Metinler resmî soru bankası değildir; öğretmen incelemesine sunulmuş özgün örneklerdir.
- Psikoloji metinlerinde tanı/tetikleme yapılmaz; gizlilik ve etiketlemeden kaçınma sınırı
  korunur. Mantık metinlerinde geçerlilik ile doğruluk ayrımı korunur.
- Ders içi akışlar ve haftalık içerikler ders tasarım stüdyosunun **psikoloji/mantık
  sınıfı** için hazırlıktır; 4. adımda sınıf görünürlüğü açılmadan bu yüzeye ulaşılamaz.
