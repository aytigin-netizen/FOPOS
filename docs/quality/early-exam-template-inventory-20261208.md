# Görev yuvası envanteri — jenerik kök ile bileşene özgü kök ayrımı

Tarih: 20261208
Kaynak commit: 8516331cbbd13d91ffd00d5c69640bca053f9ff4
Kaynak: `app/modules/exam-builder/philosophy-early-units-2026.ts`
Kaynak SHA-256: `19aa49476c340d5a350d03dcaa30d2c28dc4768e536a2f6df78bc47214eea3ab`

## Sonuç

Toplam **1270 görev yuvasının 100'i jenerik şablon kökünü aynen kullanıyor; 300'i bileşene özgü köke sahip.**

Havuz (onaylı görev bankası) yuvası: **870**.

- Genel kök ve bileşen ifadesi taşıyan: 1.
- Bileşen ifadesi yerine hazır değerlendirme yargısı taşıyan genel kök: 10.
- Genel uygulama kökünde hazır örnek verilen: 10.
- Başlangıç anahtarını aynen kullanan yuva: 100.
- Başlangıç ölçüt etiketlerini aynen kullanan yuva: 100.

Anahtar/ölçüt sayıları genel kök sayısına eklenmez. Ortak etiket ya da anahtar kullanımı tek başına
içerik hatası kanıtı değildir; bu ölçüm şablon kökenini saptar.

## Hâlâ jenerik yuva bulunan çıktılar

FEL.10.1.1, FEL.10.2.1, FEL.10.2.2

## Bileşen ve düzey dağılımı

| Öğrenme çıktısı / bileşen | Odak | Anlama | Uygulama | Çözümleme | Değerlendirme | Oluşturma | Kalan |
|---|---|---:|---:|---:|---:|---:|---:|
| FEL.11.1.1 / a | çevre ile ilgili felsefi soru ve problemlerin açıklanması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.1.1 / b | çevre ile ilgili felsefi soru ve problemlerin hayatla ilişkilendirilerek değerlendirilmesi | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.1.2 / a | çevre sorunlarıyla ilgili felsefi argümanların çözümlenmesi | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.1.2 / b | çevre sorunlarıyla ilgili görüş ve argüman oluşturulması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.1.2 / c | çevre sorunlarıyla ilgili felsefi metin yazılması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.2.1 / a | teknoloji ile ilgili felsefi soru ve problemlerin açıklanması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.2.1 / b | teknoloji ile ilgili felsefi soru ve problemlerin hayatla ilişkilendirilerek değerlendirilmesi | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.2.2 / a | teknoloji ve hayat ilişkisiyle ilgili felsefi argümanların çözümlenmesi | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.2.2 / b | teknoloji ve hayat ilişkisiyle ilgili görüş ve argüman oluşturulması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.2.2 / c | teknoloji ve hayat ilişkisiyle ilgili felsefi metin yazılması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.3.1 / a | akıl-inanç ilişkisiyle ilgili felsefi soru ve problemlerin açıklanması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.3.1 / b | akıl-inanç ilişkisiyle ilgili felsefi soru ve problemlerin hayatla ilişkilendirilerek değerlendirilmesi | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.3.2 / a | akıl-inanç ilişkisiyle ilgili felsefi argümanların çözümlenmesi | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.3.2 / b | akıl-inanç ilişkisiyle ilgili görüş ve argüman oluşturulması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.3.2 / c | akıl-inanç ilişkisiyle ilgili felsefi metin yazılması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.4.1 / a | edebiyat felsefe ilişkisiyle ilgili felsefi soru ve problemlerin açıklanması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.4.1 / b | edebiyat felsefe ilişkisiyle ilgili felsefi soru ve problemlerin hayatla ilişkilendirilerek değerlendirilmesi | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.4.2 / a | edebiyat felsefe ilişkisiyle ilgili felsefi argümanların çözümlenmesi | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.4.2 / b | edebiyat felsefe ilişkisiyle ilgili görüş ve argüman oluşturulması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.4.2 / c | edebiyat felsefe ilişkisiyle ilgili felsefi metin yazılması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.5.1 / a | hayatın anlamıyla ilgili felsefi soru ve problemlerin açıklanması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.5.1 / b | hayatın anlamıyla ilgili felsefi soru ve problemlerin hayatla ilişkilendirilerek değerlendirilmesi | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.5.2 / a | hayatın anlamıyla ilgili felsefi argümanların çözümlenmesi | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.5.2 / b | hayatın anlamıyla ilgili görüş ve argüman oluşturulması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.5.2 / c | hayatın anlamıyla ilgili felsefi metin yazılması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.6.1 / a | hukukun doğasına yönelik felsefi soru ve problemlerin açıklanması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.6.1 / b | hukukun doğasına yönelik felsefi soru ve problemlerin toplumsal hayatla ilişkilendirilerek değerlendirilmesi | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.6.2 / a | hak ve özgürlüklerin hukuksal temellerinin çözümlenmesi | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.6.2 / b | temel hukuk sorunlarına yönelik görüş ve argüman oluşturulması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.11.6.2 / c | hukuk sorunlarına ilişkin felsefi metin yazılması | 0 | 0 | 0 | 0 | 0 | 0 |
| FEL.10.1.1 / a | felsefenin anlamı ve ortak tanımın imkânı | 2 | 2 | 2 | 2 | 2 | 10 |
| FEL.10.1.1 / b | felsefi düşüncenin özellikleri ve tarihsel gelişimi | 2 | 2 | 2 | 2 | 2 | 10 |
| FEL.10.1.1 / c | felsefi sorunun özellikleri ve felsefi soru sorma | 2 | 2 | 2 | 2 | 2 | 10 |
| FEL.10.1.1 / ç | felsefenin bilim, din ve sanatla ilişkisi | 2 | 2 | 2 | 2 | 2 | 10 |
| FEL.10.1.1 / d | felsefenin bireysel ve toplumsal işlevleri | 2 | 2 | 2 | 2 | 2 | 10 |
| FEL.10.2.1 / a | düşünme ve dil arasındaki nedensel ilişkiler | 2 | 2 | 2 | 2 | 2 | 10 |
| FEL.10.2.1 / b | düşünme ve dil ilişkisine yönelik uyumlu bir bütün oluşturma | 2 | 2 | 2 | 2 | 2 | 10 |
| FEL.10.2.2 / a | mantık ve argümantasyonun temel kavramları | 2 | 2 | 2 | 2 | 2 | 10 |
| FEL.10.2.2 / b | ifadeleri bağlamını koruyarak öncül ve sonuca ayırma | 2 | 2 | 2 | 2 | 2 | 10 |
| FEL.10.2.2 / c | ifadeleri anlamını değiştirmeden nesnel biçimde yeniden ifade etme | 2 | 2 | 2 | 2 | 2 | 10 |
| **Toplam** | | 20 | 20 | 20 | 20 | 20 | **100** |

## Kalan her yuvanın soru kökü

T0–T9 yuva kimliğidir; kitapçık soru numarası değildir. T numarasıyla gerçek ordinal eşleşmez:
gerçek ordinal, istenen düzeye göre yeniden sıralandığı için hesaplanır.

| Kimlik | Düzey | Görev / risk odağı | Soru kökü |
|---|---|---|---|
| FEL.10.1.1/a/T0 | Anlama | Genel bilgi/özet yönergesi | Metindeki iki felsefe tanımının hangi yönlere ağırlık verdiğini kendi cümlelerinizle açıklayınız. Bu vurgu farklılığının herkesin kabul edeceği ortak bir tanıma ulaşmayı neden güçleştirebileceğini belirtiniz. |
| FEL.10.1.1/a/T1 | Anlama | Genel bilgi/özet yönergesi | İki öğrencinin felsefeye ilişkin tanımlarını özetleyiniz; hangi yönleri öncelikli gördüklerini ve bu farklılığın ortak tanım üzerinde uzlaşmayı nasıl güçleştirebileceğini açıklayınız. |
| FEL.10.1.1/a/T2 | Uygulama | Hazır örneği uygulama | Bir felsefe kulübünde Ece felsefeyi “insanın dünyadaki yerini anlamaya çalışmak”, Barış ise “bir görüşün gerekçelerini sınamak” diye tanımlıyor. Bu iki tanımın hangi yönlere ağırlık verdiğini belirtiniz; kulüp başkanının tek bir ortak tanım yazmasının önündeki güçlüğü ve bu güçlükten hangi sonucun çıkarılıp hangisinin çıkarılamayacağını metindeki bilgiye dayanarak açıklayınız. |
| FEL.10.1.1/a/T3 | Uygulama | Genel örnek yönergesi | Okul gazetesinin “Felsefe nedir?” köşesi için Deniz felsefeyi “büyük düşünürlerin görüşlerini öğrenmek”, Selin ise “kendi sorularımızı gerekçeleriyle sormak” diye tanımlıyor. Bu iki tanımın hangi yönlere ağırlık verdiğini belirtiniz; editörün tek bir ortak tanım istemesinin önündeki güçlüğü ve bu güçlükten hangi sonucun çıkarılıp hangisinin çıkarılamayacağını metindeki bilgiye dayanarak açıklayınız. |
| FEL.10.1.1/a/T4 | Çözümleme | Genel örnek yönergesi | İki tanımın farklı yönlere verdiği ağırlığı karşılaştırınız; bu vurgu farklılığını ortak tanım üzerinde uzlaşma güçlüğüyle ilişkilendirerek çözümleyiniz. |
| FEL.10.1.1/a/T5 | Çözümleme | Genel örnek yönergesi | İki örnekten hareketle felsefe için ortak bir çerçeve önerilebilir mi? Önerinizin dayandığı yargıyı ve metinden çıkarılamayacak sonucu ayırınız. |
| FEL.10.1.1/a/T6 | Değerlendirme | Hazır değerlendirme yargısı | Bir öğrenci, iki tanımın farklı yönlere vurgu yapmasından “felsefenin ortak bir tanımı olamaz” sonucunu çıkarıyor. Bu çıkarımı metindeki bilgilere dayanarak değerlendiriniz. |
| FEL.10.1.1/a/T7 | Değerlendirme | Genel sonuç/genelleme yönergesi | Bir öğrencinin “iki tanım farklı yönlere vurgu yaptığına göre felsefenin ortak bir tanımı olamaz” çıkarımının metinle desteklenen ve desteklenmeyen kısmını ayırınız; çıkarımı metne uygun biçimde yeniden yazınız. |
| FEL.10.1.1/a/T8 | Oluşturma | Genel yeni ürün yönergesi | Metindeki bilgileri dikkate alarak felsefenin nasıl tanımlanabileceği hakkında yeni bir soru yazınız ve metne dayanan gerekçeli bir yanıt veriniz. |
| FEL.10.1.1/a/T9 | Oluşturma | Genel yeni ürün yönergesi | Metindekilerden farklı, felsefeyi tanımlarken farklı yönlere ağırlık veren iki kişinin yer aldığı kısa bir durum yazınız; durumun metindeki hangi ilişkiyi gösterdiğini açıklayınız. |
| FEL.10.1.1/b/T0 | Anlama | Genel bilgi/özet yönergesi | Metinde farklı geleneklerin hangi sorulara ağırlık verdiğini kendi cümlelerinizle açıklayınız. Ticaret ve tartışma ortamlarının rolünü, aynı şehirlerde yeni düşünce üretilmeyen dönemleri de dikkate alarak belirtiniz. |
| FEL.10.1.1/b/T1 | Anlama | Genel bilgi/özet yönergesi | Çalışma kâğıdındaki gelenek çeşitliliğini ve şehirlerdeki düşünce üretiminin zamanla değişmesini kendi cümlelerinizle özetleyiniz. Ticaret ve tartışma ortamının bu üretimle ilişkisini açıklayınız. |
| FEL.10.1.1/b/T2 | Uygulama | Hazır örneği uygulama | Metindeki bilgileri aşağıdaki yeni duruma uygulayınız: Yüzyıllar boyunca ticaretin yoğun yapıldığı bir liman kentinde yönetim, farklı görüşlerin açıkça dile getirilmesine izin vermemektedir. Bu kentte felsefi düşüncenin gelişmesini bekleyip beklemediğinizi, metindeki hangi bilgilere dayandığınızı göstererek açıklayınız. |
| FEL.10.1.1/b/T3 | Uygulama | Genel örnek yönergesi | Metindeki bilgileri aşağıdaki yeni duruma uygulayınız: Farklı bölgelerden gelen tüccarların her hafta buluştuğu bir kasabada insanlar yalnızca kendi görüşlerini söylemekte, başkalarının görüşlerini dinlememektedir. Bu kasabada felsefi düşüncenin gelişmesini bekleyip beklemediğinizi, metindeki hangi bilgilere dayandığınızı göstererek açıklayınız. |
| FEL.10.1.1/b/T4 | Çözümleme | Genel örnek yönergesi | Metindeki geleneklerin soru çeşitliliği ile şehir ve tartışma ortamı bilgisini felsefenin gelişimi bakımından ilişkilendirerek çözümleyiniz. |
| FEL.10.1.1/b/T5 | Çözümleme | Genel örnek yönergesi | “Felsefe ticaret yapılan yerlerde doğar” iddiasının metindeki hangi bilgilerle sınırlandığını ve neden tek neden iddiası olarak kabul edilemeyeceğini çözümleyiniz. |
| FEL.10.1.1/b/T6 | Değerlendirme | Hazır değerlendirme yargısı | Bir öğrenci, “Ticaret yolları üzerinde olan ve farklı görüşlerin dinlendiği her şehirde felsefi düşünce gelişir” diyor. Bu çıkarımı metne dayanarak değerlendiriniz. |
| FEL.10.1.1/b/T7 | Değerlendirme | Genel sonuç/genelleme yönergesi | Öğrencinin “Ticaret yolları üzerinde olan ve farklı görüşlerin dinlendiği her şehirde felsefi düşünce gelişir” çıkarımının metinle desteklenen ve desteklenmeyen kısmını ayırınız; çıkarımı metne uygun biçimde yeniden yazınız. |
| FEL.10.1.1/b/T8 | Oluşturma | Genel yeni ürün yönergesi | Metindeki bilgileri dikkate alarak felsefi düşüncenin farklı geleneklerde neden farklı sorular etrafında gelişmiş olabileceği hakkında yeni bir soru yazınız ve metne dayanan gerekçeli bir yanıt veriniz. |
| FEL.10.1.1/b/T9 | Oluşturma | Genel yeni ürün yönergesi | Metindekilerden farklı, felsefi düşüncenin gelişiminde birden fazla koşulun birlikte etkili olduğu kısa bir durum yazınız; durumun metindeki hangi bilgiyle eşleştiğini açıklayınız. |
| FEL.10.1.1/c/T0 | Anlama | Genel bilgi/özet yönergesi | Kapanış saati ve ödünç alınan kitap soruları ile bilgi-bilgelik sorusunun cevaplanma biçimini kendi cümlelerinizle açıklayınız. Cevabın zor bulunmasının neden tek başına felsefi olma ölçütü sayılamayacağını belirtiniz. |
| FEL.10.1.1/c/T1 | Anlama | Genel bilgi/özet yönergesi | Metindeki olgusal soruları ve kavram sorgulayan soruyu cevaplanma biçimleri bakımından özetleyiniz. Öğrencinin üçüncü soruyu felsefi sayma gerekçesindeki eksikliği açıklayınız. |
| FEL.10.1.1/c/T2 | Uygulama | Hazır örneği uygulama | Okul panosuna şu üç soru asılmıştır: “Bu yıl hangi kulübe kaç öğrenci katıldı?”, “Herkesin eşit sayılmasını istemek ne anlama gelir?” ve “Okulun en eski kitabı hangi yılda basıldı?” Bu sorulardan hangilerinin felsefi olduğunu, metindeki bilgiye dayanarak gerekçelendirerek belirtiniz. |
| FEL.10.1.1/c/T3 | Uygulama | Genel örnek yönergesi | Bir sınıf anketinde şu üç soru yer almaktadır: “Sınıfta kaç öğrenci gözlük kullanıyor?”, “Bir görüşün doğru olması için yeterli gerekçe nedir?” ve “Öğrenciler hafta sonları kaç saat kitap okuyor?” Bu sorulardan hangilerinin felsefi olduğunu, metindeki bilgiye dayanarak gerekçelendirerek belirtiniz. |
| FEL.10.1.1/c/T4 | Çözümleme | Genel örnek yönergesi | Üç sorunun cevaplanma biçimlerini karşılaştırarak hangisinin felsefi olduğunu belirleyiniz; öğrencinin “cevabı zor olduğu için felsefidir” yargısının bu belirlemeyi neden desteklemediğini gerekçelendiriniz. |
| FEL.10.1.1/c/T5 | Çözümleme | Genel örnek yönergesi | Öğrencinin “cevabı zor olduğu için felsefidir” yargısını üç sorunun cevaplanma biçimleri üzerinden çözümleyiniz; bu yargının sınırını ve metindeki hangi sorunun felsefi sayılması gerektiğini gösteriniz. |
| FEL.10.1.1/c/T6 | Değerlendirme | Hazır değerlendirme yargısı | Bir öğrenci, “Cevabı olgusal kayıtlara bakılarak bulunamayan her soru felsefidir” diyor. Bu çıkarımı metindeki bilgilere dayanarak değerlendiriniz. |
| FEL.10.1.1/c/T7 | Değerlendirme | Genel sonuç/genelleme yönergesi | Öğrencinin “Cevabı olgusal kayıtlara bakılarak bulunamayan her soru felsefidir” çıkarımının metinle desteklenen ve desteklenmeyen kısmını ayırınız; çıkarımı metne uygun biçimde yeniden yazınız. |
| FEL.10.1.1/c/T8 | Oluşturma | Genel yeni ürün yönergesi | Metindeki üç sorudan farklı, kendi tasarladığınız bir felsefi soru yazınız; sorunun neden kayıtlara bakılarak cevaplanamayacağını ve hangi kavramı ya da kabulü sorgulattığını metindeki bilgiye dayanarak açıklayınız. |
| FEL.10.1.1/c/T9 | Oluşturma | Genel yeni ürün yönergesi | Metindekilerden farklı, iki öğrencinin biri olgusal biri felsefi soru sorduğu kısa bir durum yazınız; iki sorunun cevaplanma biçimindeki farkı metindeki bilgiye dayanarak açıklayınız. |
| FEL.10.1.1/ç/T0 | Anlama | Genel bilgi/özet yönergesi | Metindeki bilim insanı, sanatçı ve inananın suya yaklaşımını kendi cümlelerinizle açıklayınız. Bu yaklaşımların dayanaklarını sorgulamanın nasıl bir felsefi etkinlik olduğunu ve alanların yerini alıp almadığını belirtiniz. |
| FEL.10.1.1/ç/T1 | Anlama | Genel bilgi/özet yönergesi | Suyun kaynamasını araştırma, suyu resimde simge olarak kullanma ve arınma pratiği örneklerini amaç ve yöntemleriyle özetleyiniz. Felsefenin bu örneklerle nasıl ilişki kurabileceğini açıklayınız. |
| FEL.10.1.1/ç/T2 | Uygulama | Hazır örneği uygulama | Bir biyolog ağacın büyümesini ölçüyor, bir ressam aynı ağacı özlem simgesi olarak çiziyor, bir kişi ağacı dinî bir anlatıyla ilişkilendiriyor. “Bir iddiayı kanıt saymamızı sağlayan nedir?” sorusunun bu çalışmalardan hangisinin dayanağına yöneldiğini, nedenini ve çalışmanın yerine geçip geçmediğini metindeki ayrımı kullanarak açıklayınız. |
| FEL.10.1.1/ç/T3 | Uygulama | Genel örnek yönergesi | Bir araştırmacı sesin yayılmasını ölçüyor, bir müzisyen seslerle duygusunu ifade ediyor, bir kişi sesi ibadet pratiğiyle ilişkilendiriyor. “Bir eseri güzel saymamızın dayanağı nedir?” sorusunun bu çalışmalardan hangisinin dayanağına yöneldiğini, nedenini ve çalışmanın yerine geçip geçmediğini metindeki ayrımı kullanarak açıklayınız. |
| FEL.10.1.1/ç/T4 | Çözümleme | Genel örnek yönergesi | Bilim, sanat ve din örneklerinin dayandığı yöntemleri ayırarak felsefi sorgulamanın bu alanlara hangi bakımdan yöneldiğini çözümleyiniz. |
| FEL.10.1.1/ç/T5 | Çözümleme | Genel örnek yönergesi | “Bilim ve sanat her şeyi açıklıyor, felsefeye gerek yok” yargısının metindeki örneklerle hangi bakımdan sınırlandığını çözümleyiniz. |
| FEL.10.1.1/ç/T6 | Değerlendirme | Hazır değerlendirme yargısı | Bir öğrenci “Suyun kaynama koşullarını deneyle bulduğumuza göre kanıtın ne sayılacağını ayrıca sorgulamak gereksizdir” diyor. Bu çıkarımı metindeki bilim örneği ve felsefi sorgulama ilişkisine dayanarak değerlendiriniz; gerekçeli kararınızı yazınız. |
| FEL.10.1.1/ç/T7 | Değerlendirme | Genel sonuç/genelleme yönergesi | Bir öğrenci “Sanatçı suya anlam verdiğine göre bir yorumun hangi dayanakla benimsendiğini ayrıca sorgulamak gereksizdir” diyor. Bu çıkarımı metindeki sanat örneği ve felsefi sorgulama ilişkisine dayanarak değerlendiriniz; gerekçeli kararınızı yazınız. |
| FEL.10.1.1/ç/T8 | Oluşturma | Genel yeni ürün yönergesi | Metindeki su örneğinden farklı bir bilim, din veya sanat etkinliği seçiniz. Bu etkinliğin dayanağına yönelik yeni bir felsefi soru yazınız ve etkinlik ile felsefi sorgulama arasındaki farkı gösteren gerekçeli bir yanıt veriniz. |
| FEL.10.1.1/ç/T9 | Oluşturma | Genel yeni ürün yönergesi | Metindeki su örneğinden farklı bir bilim, din veya sanat etkinliğinin dayanağının sorgulandığı kısa bir durum yazınız. Durumda etkinliğin yapılması ile dayanağının sorgulanmasını ayırınız ve farkı açıklayınız. |
| FEL.10.1.1/d/T0 | Anlama | Genel bilgi/özet yönergesi | İddiayı paylaşmadan önce kaynak sorgulayan öğrenci ile ortak karardan önce gerekçe karşılaştıran sınıfın ne yaptığını kendi cümlelerinizle açıklayınız. Uzlaşma sağlanmamasının bu etkinliklerin katkısıyla ilişkisini belirtiniz. |
| FEL.10.1.1/d/T1 | Anlama | Genel bilgi/özet yönergesi | Metindeki kişisel yargıyı gözden geçirme ve ortak kararın dayanaklarını görünür kılma etkinliklerini özetleyiniz. Tartışmanın tek öneride birleşmemesi bu katkılar hakkında ne gösterir, neyi göstermez? |
| FEL.10.1.1/d/T2 | Uygulama | Hazır örneği uygulama | Ece bir sağlık iddiasını paylaşmadan kaynağını inceliyor. Sınıf ise gezi yeri için farklı gerekçeleri karşılaştırıyor fakat anlaşamıyor. Metindeki işlevleri bu iki duruma uygulayınız; her bir katkıyı ve anlaşmazlıktan çıkarılamayacak sonucu açıklayınız. |
| FEL.10.1.1/d/T3 | Uygulama | Genel örnek yönergesi | Mert bir haberin gerekçelerini araştırarak ilk görüşünü gözden geçiriyor. Okul kulübü bütçe kullanımını tartışıyor fakat tek kararda birleşemiyor. Metindeki işlevleri bu iki duruma uygulayınız; her bir katkıyı ve anlaşmazlıktan çıkarılamayacak sonucu açıklayınız. |
| FEL.10.1.1/d/T4 | Çözümleme | Genel örnek yönergesi | Kaynak sorgulama ile ortak karar tartışmasını felsefenin bireysel ve toplumsal işlevleri bakımından ayırarak çözümleyiniz. |
| FEL.10.1.1/d/T5 | Çözümleme | Genel örnek yönergesi | “Tartışma uzlaşmayla bitmedi, bu yüzden sorgulama yararsızdır” yargısındaki çıkarımı metne dayanarak çözümleyiniz; sorgulamanın yine de sağladığı katkıyı belirtiniz. |
| FEL.10.1.1/d/T6 | Değerlendirme | Hazır değerlendirme yargısı | Bir öğrenci “Sınıf tek öneride birleşemediğine göre gerekçeleri karşılaştırmak hiçbir işe yaramamıştır” diyor. Bu çıkarımı metindeki kişisel ve toplumsal katkıları kullanarak değerlendiriniz; gerekçeli kararınızı yazınız. |
| FEL.10.1.1/d/T7 | Değerlendirme | Genel sonuç/genelleme yönergesi | Bir öğrenci “Kaynak sorgulayan kişi ve gerekçeleri tartışan sınıf mutlaka doğru karar verir” diyor. Bu çıkarımı metindeki kişisel ve toplumsal katkıları kullanarak değerlendiriniz; gerekçeli kararınızı yazınız. |
| FEL.10.1.1/d/T8 | Oluşturma | Genel yeni ürün yönergesi | Kaynak sorgulama ve sınıf tartışması örneklerinden farklı, felsefi sorgulamanın bireysel veya toplumsal katkısı hakkında yeni bir soru yazınız. Katkıyı ve sonuç garantisinin sınırını açıklayan gerekçeli bir yanıt veriniz. |
| FEL.10.1.1/d/T9 | Oluşturma | Genel yeni ürün yönergesi | Kaynak sorgulama ve sınıf tartışması örneklerinden farklı, bireysel veya toplumsal sorgulama içeren kısa bir durum yazınız. Durumun katkısını ve kesin başarı veya uzlaşma garantisi vermediğini açıklayınız. |
| FEL.10.2.1/a/T0 | Anlama | Genel bilgi/özet yönergesi | Duygu sözcüklerini öğrenen öğrenci ile hareketlerini sözcüklere dökmeyen bisikletçinin örneklerini kendi cümlelerinizle açıklayınız. Bu iki örnek düşünme ve dil hakkında hangi sınırlı bilgiyi verir? |
| FEL.10.2.1/a/T1 | Anlama | Genel bilgi/özet yönergesi | Yeni sözcüklerin duyguları ayırmadaki rolünü ve bisikletçinin sözel anlatım olmadan yaptığı işlemi özetleyiniz. Bu örneklerden bütün düşünme hakkında kesin bir yargı kurulup kurulamayacağını belirtiniz. |
| FEL.10.2.1/a/T2 | Uygulama | Hazır örneği uygulama | Selin “kızgınım” derken kırgınlık ve hayal kırıklığı sözcüklerini öğrenince duygusunu daha ayrıntılı anlatıyor. Bir kaleci ise her hareketini söylemeden topa uzanıyor. Metindeki ilişkiyi bu iki duruma uygulayınız; dilin katkısını, sözel anlatım gerektirmeyen işlemi ve çıkarım sınırını açıklayınız. |
| FEL.10.2.1/a/T3 | Uygulama | Genel örnek yönergesi | Berk “korkuyorum” derken kaygı ve endişe sözcükleriyle duygusunu daha ayrıntılı anlatıyor. Bir dansçı ise her adımı söylemeden hareketini ayarlıyor. Metindeki ilişkiyi bu iki duruma uygulayınız; dilin katkısını, sözel anlatım gerektirmeyen işlemi ve çıkarım sınırını açıklayınız. |
| FEL.10.2.1/a/T4 | Çözümleme | Genel örnek yönergesi | Duygu sözcüklerini öğrenme ve bisiklet örneklerinin “Sözcüğü olmayan şeyi düşünemeyiz” iddiasını hangi bakımdan desteklediğini ya da sınırladığını çözümleyiniz. |
| FEL.10.2.1/a/T5 | Çözümleme | Genel örnek yönergesi | Dilin düşünceyi ayrıntılandırdığı yargısıyla bütün düşünmenin dile bağlı olduğu yargısını metindeki örneklere dayanarak ayırınız. |
| FEL.10.2.1/a/T6 | Değerlendirme | Hazır değerlendirme yargısı | Arkadaşın “Sözcüğü olmayan şeyi düşünemeyiz” yargısını metindeki iki örneğe dayanarak değerlendiriniz; yargıya katılıp katılmadığınızı gerekçelendiriniz. |
| FEL.10.2.1/a/T7 | Değerlendirme | Genel sonuç/genelleme yönergesi | “Sözcüğü olmayan şeyi düşünemeyiz” yargısının metindeki örneklerle desteklenen ve desteklenmeyen kısmını ayırınız; yargıyı metne uygun biçimde yeniden yazınız. |
| FEL.10.2.1/a/T8 | Oluşturma | Genel yeni ürün yönergesi | Duygu sözcükleri ve bisiklet örneklerinden farklı, dilin düşünmeye katkısı hakkında yeni bir soru yazınız. Sorunuza metindeki bilgilerle ilişkili gerekçeli bir yanıt veriniz; bütün düşünme hakkında kesin genelleme yapmayınız. |
| FEL.10.2.1/a/T9 | Oluşturma | Genel yeni ürün yönergesi | Duygu sözcükleri ve bisiklet örneklerinden farklı, dilin düşünmeye katkısını gösteren kısa bir durum yazınız. Durumun metindeki hangi ilişkiyle eşleştiğini ve tüm düşünme için neyi kanıtlamadığını açıklayınız. |
| FEL.10.2.1/b/T0 | Anlama | Genel bilgi/özet yönergesi | Eşit ve adil sözcüklerini ayıran grup ile şemasını cümleye dönüştürünce değiştiren öğrencinin yaşadığı değişimi açıklayınız. Metindeki düşünme-dil ilişkisini kendi cümlelerinizle özetleyiniz. |
| FEL.10.2.1/b/T1 | Anlama | Genel bilgi/özet yönergesi | Metindeki kavram ayrımı ve şemayı söze dönüştürme örneklerini özetleyiniz. Bu örneklerde dilin düşünceyle ilişkisinin hangi yönleri görünür oluyor? Kendi cümlelerinizle açıklayınız. |
| FEL.10.2.1/b/T2 | Uygulama | Hazır örneği uygulama | Bir grup “başarılı” ve “hızlı” sözcüklerini ayırınca önerisini açıklaştırıyor. Ada çözüm çizimini cümlelerle anlatırken eksik bir adımı fark edip çizimi değiştiriyor. İki olayı metindeki örneklerle eşleştiriniz ve düşünme-dil ilişkisi hakkında bunları birlikte açıklayan bir yargı kurunuz. |
| FEL.10.2.1/b/T3 | Uygulama | Genel örnek yönergesi | Bir grup “istek” ve “ihtiyaç” sözcüklerini ayırınca bütçe önerisini açıklaştırıyor. Bora tasarımını yazarken eksik bir bağlantı fark edip tasarımı değiştiriyor. İki olayı metindeki örneklerle eşleştiriniz ve düşünme-dil ilişkisi hakkında bunları birlikte açıklayan bir yargı kurunuz. |
| FEL.10.2.1/b/T4 | Çözümleme | Genel örnek yönergesi | Kavramları ayırma ve şemayı cümleye dönüştürme örneklerini birbiriyle ilişkilendirerek düşünme-dil ilişkisi hakkında uyumlu bir yargı oluşturunuz. |
| FEL.10.2.1/b/T5 | Çözümleme | Genel örnek yönergesi | “Düşünce önce gelir, dil yalnız onu taşır” yargısını metindeki örneklere dayanarak değerlendiriniz; tek yönlü ilişkinin neyi açıklayamadığını belirtiniz. |
| FEL.10.2.1/b/T6 | Değerlendirme | Hazır değerlendirme yargısı | Bir öğrenci “Düşünce tamamlanır; dil onu olduğu gibi taşır, düşünceyi değiştirmez” diyor. Bu yargıyı metindeki iki örneği kullanarak değerlendiriniz ve gerekçeli kararınızı yazınız. |
| FEL.10.2.1/b/T7 | Değerlendirme | Genel sonuç/genelleme yönergesi | Bir öğrenci “Şemayı cümleye dönüştürme şemayı değiştirdiğine göre bütün düşünceyi yalnız dil belirler” diyor. Bu yargıyı metindeki iki örneği kullanarak değerlendiriniz ve gerekçeli kararınızı yazınız. |
| FEL.10.2.1/b/T8 | Oluşturma | Genel yeni ürün yönergesi | Metindeki bilgileri dikkate alarak düşünme ile dil arasındaki ilişki hakkında yeni bir soru yazınız ve metne dayanan gerekçeli bir yanıt veriniz. |
| FEL.10.2.1/b/T9 | Oluşturma | Genel yeni ürün yönergesi | Metindekilerden farklı, düşünme ile dil arasındaki ilişkiyi gösteren kısa bir durum yazınız; durumun metindeki hangi örnekle aynı ilişkiyi gösterdiğini açıklayınız. |
| FEL.10.2.2/a/T0 | Anlama | Genel bilgi/özet yönergesi | Metindeki üç duruma (atlasın kayıtlı olduğu sonucuna ulaşılması; aynı atlas için “hem kayıtlıdır hem kayıtlı değildir” denmesi; “sınıfta herkes öyle düşünüyor” denmesi) karşılık gelen mantık ve argümantasyon kavramlarını belirtip her birini kendi cümlelerinizle açıklayınız. |
| FEL.10.2.2/a/T1 | Anlama | Genel bilgi/özet yönergesi | Metinde atlasın kayıtlı olduğu sonucuna götüren ifadeleri ve sonucu mantık terimleriyle adlandırarak çıkarımı açıklayınız; ardından ikinci ve üçüncü kişinin söylediklerinde hangi mantık veya argümantasyon sorununun bulunduğunu, ilgili kavramları adlandırarak kendi cümlelerinizle açıklayınız. |
| FEL.10.2.2/a/T2 | Uygulama | Hazır örneği uygulama | “Bütün kulüp üyeleri kayıtlıdır. Ece kulüp üyesidir. Öyleyse Ece kayıtlıdır.” Bir kişi aynı zamanda ve aynı bakımdan “Ece hem kayıtlıdır hem kayıtlı değildir” diyor; bir başkası “Ece kayıtlıdır çünkü herkes öyle düşünüyor” diyor. Metindeki ayrımları uygulayarak öncülleri ve sonucu, çelişkiyi ve çoğunluk gerekçesinin değerini açıklayınız. |
| FEL.10.2.2/a/T3 | Uygulama | Genel örnek yönergesi | “Bütün okul araçları numaralıdır. Bu mikroskop okul aracıdır. Öyleyse bu mikroskop numaralıdır.” Bir kişi aynı zamanda ve aynı bakımdan “Mikroskop hem numaralıdır hem numaralı değildir” diyor; bir başkası “Numaralıdır çünkü herkes öyle düşünüyor” diyor. Metindeki ayrımları uygulayarak öncülleri ve sonucu, çelişkiyi ve çoğunluk gerekçesinin değerini açıklayınız. |
| FEL.10.2.2/a/T4 | Çözümleme | Genel örnek yönergesi | Atlas örneğindeki öncülleri ve sonucu ayırınız; çıkarım türünü ve çelişkili ifadeyi belirleyiniz. Çıkarımın geçerliliği ile “sınıfta herkes öyle düşünüyor” gerekçesini karşılaştırarak aradaki farkı açıklayınız. |
| FEL.10.2.2/a/T5 | Çözümleme | Genel örnek yönergesi | Atlas argümanının geçerliliği ile “sınıfta herkes öyle düşünüyor” gerekçesinin dayanağını karşılaştırarak aradaki farkı çözümleyiniz. |
| FEL.10.2.2/a/T6 | Değerlendirme | Hazır değerlendirme yargısı | Bir öğrenci “Atlas hakkında kurulan çıkarım geçerlidir; öyleyse öncüllerin gerçekte doğru olup olmadığını araştırmaya gerek yoktur” diyor. Bu yargıyı atlas argümanının yapısını ve doğruluk iddiasının dayanağını kullanarak değerlendiriniz. |
| FEL.10.2.2/a/T7 | Değerlendirme | Genel sonuç/genelleme yönergesi | Bir öğrenci “Sınıftaki herkes atlasın kayıtlı olduğuna inandığı için bu gerekçe, kayıt kuralı ve atlasın okul kitabı olduğu bilgisiyle kurulan çıkarım kadar güçlüdür” diyor. Bu yargıyı atlas argümanının yapısını ve doğruluk iddiasının dayanağını kullanarak değerlendiriniz. |
| FEL.10.2.2/a/T8 | Oluşturma | Genel yeni ürün yönergesi | Atlas örneğinden farklı, bir çıkarımın geçerliliği ile bir yargıya çok kişinin inanması arasındaki fark hakkında yeni bir soru yazınız. Sorunuza öncül-sonuç ilişkisini ve çoğunluk gerekçesinin sınırını gösteren bir yanıt veriniz. |
| FEL.10.2.2/a/T9 | Oluşturma | Genel yeni ürün yönergesi | Atlas örneğinden farklı, iki öncülden sonuç çıkaran bir kişi ile aynı sonucu yalnız çoğunluğun kabulüne dayandıran başka bir kişinin yer aldığı kısa bir durum yazınız. İki gerekçenin farkını ve geçerliliğin doğruluk garantisi olmadığını açıklayınız. |
| FEL.10.2.2/b/T0 | Anlama | Genel bilgi/özet yönergesi | Temsilcinin sözündeki giriş kuralını, Deniz hakkındaki bilgiyi ve ulaşılan sonucu kendi cümlelerinizle açıklayınız. “Bu hafta” ifadesi ve üyelik koşulu nasıl korunmalıdır? |
| FEL.10.2.2/b/T1 | Anlama | Genel bilgi/özet yönergesi | Metindeki iki öncülü ve sonucu özetleyiniz. Üyeliğin gerekli koşul olması ile üyeliğin giriş için tek başına yeterli olması arasındaki farkı bu metin bakımından açıklayınız. |
| FEL.10.2.2/b/T2 | Uygulama | Hazır örneği uygulama | Sınıf temsilcisinin sözlerini bağlamı (zaman, kural, kişi) koruyarak öncül(ler) ve sonuç biçiminde ayırıp yazınız. Ardından Deniz’in arkadaşının “Deniz hiçbir zaman kütüphaneye giremez” sonucunun bu öncüllerden neden çıkmadığını belirtiniz. |
| FEL.10.2.2/b/T3 | Uygulama | Genel örnek yönergesi | Aşağıdaki durumu bağlamı koruyarak öncül(ler) ve sonuç biçiminde ayırınız: “Bu ay spor salonuna yalnız kayıtlı üyeler girebilir. Selin kayıtlı üye değildir. Bu yüzden Selin bu ay salona giremez.” Ardından “Selin hiçbir zaman salona giremez” denirse bu sonucun neden çıkmayacağını açıklayınız. |
| FEL.10.2.2/b/T4 | Çözümleme | Genel örnek yönergesi | Temsilcinin sözünü iki öncül ve bir sonuç olarak yeniden düzenleyiniz. |
| FEL.10.2.2/b/T5 | Çözümleme | Genel örnek yönergesi | Arkadaşın “hiçbir zaman giremez” sonucunun temsilcinin sözünü hangi bakımdan aştığını öncül-sonuç ilişkisi üzerinden açıklayınız. |
| FEL.10.2.2/b/T6 | Değerlendirme | Hazır değerlendirme yargısı | Bir öğrenci “Deniz bu hafta giremiyorsa hiçbir zaman kütüphaneye giremez” diyor. Bu çıkarımı temsilcinin kuralı ve Deniz hakkındaki bilgiye dayanarak değerlendiriniz; zaman sınırını ve üyeliğin gerekli koşul olup tek başına yeterlilik garantisi vermediğini açıklayarak kararınızı gerekçelendiriniz. |
| FEL.10.2.2/b/T7 | Değerlendirme | Genel sonuç/genelleme yönergesi | Bir öğrenci “Deniz daha sonra kulübe üye olursa aynı kurala göre kütüphaneye mutlaka girer” diyor. Bu çıkarımı temsilcinin kuralı ve Deniz hakkındaki bilgiye dayanarak değerlendiriniz; zaman sınırını ve üyeliğin gerekli koşul olup tek başına yeterlilik garantisi vermediğini açıklayarak kararınızı gerekçelendiriniz. |
| FEL.10.2.2/b/T8 | Oluşturma | Genel yeni ürün yönergesi | Deniz ve kütüphane örneğinden farklı, belirli bir zamanla sınırlı gerekli koşul içeren bir kural ve bu koşulu taşımayan kişi hakkında yeni bir soru yazınız. Yanıtınızda kural ve kişi bilgisini iki öncül olarak ayırıp yalnız belirtilen dönemi kapsayan sonucu veriniz. |
| FEL.10.2.2/b/T9 | Oluşturma | Genel yeni ürün yönergesi | Deniz ve kütüphane örneğinden farklı, belirli bir zamanla sınırlı gerekli koşul içeren bir kural ve bu koşulu taşımayan kişinin yer aldığı kısa bir durum yazınız. Durumu iki öncül ve bir sonuç olarak gösterip zaman ve gerekli koşul sınırını açıklayınız. |
| FEL.10.2.2/c/T0 | Anlama | Genel bilgi/özet yönergesi | Duyuruda yağış olması ve olmaması durumunda etkinliğin nerede yapılacağını kendi cümlelerinizle açıklayınız. Hangi gün ve kaç etkinlik hakkında bilgi verildiğini belirtiniz. |
| FEL.10.2.2/c/T1 | Anlama | Genel bilgi/özet yönergesi | Cuma günkü etkinliğe ilişkin iki hava koşulunu ve her koşulun yer bilgisini özetleyiniz. Duyurunun zaman ve kapsamını değiştirmeden açıklayınız. |
| FEL.10.2.2/c/T2 | Uygulama | Hazır örneği uygulama | “Çarşamba günkü gözlem çalışması, hava açık olursa bahçede; kapalı olursa sınıfta yapılacak.” Bu duyuruyu anlamını değiştirmeden kendi cümlelerinizle yeniden yazınız; koruduğunuz iki koşulu, günü ve tek çalışma kapsamını belirtiniz. |
| FEL.10.2.2/c/T3 | Uygulama | Genel örnek yönergesi | “Pazartesi günkü okuma etkinliği, kütüphane açık olursa kütüphanede; kapalı olursa derslikte yapılacak.” Bu duyuruyu anlamını değiştirmeden kendi cümlelerinizle yeniden yazınız; koruduğunuz iki koşulu, günü ve tek etkinlik kapsamını belirtiniz. |
| FEL.10.2.2/c/T4 | Çözümleme | Genel örnek yönergesi | Duyurudaki iki koşullu ilişkiyi ayırarak anlamı değiştirmeden kendi cümlelerinizle yeniden yazınız; öğrencinin özetinin bu yazımdan hangi bakımdan ayrıldığını belirtiniz. |
| FEL.10.2.2/c/T5 | Çözümleme | Genel örnek yönergesi | Öğrencinin “Etkinlikler salonda yapılacak” özetini özgün duyuruyla karşılaştırınız; kaybolan koşulu ve değişen kapsamı belirtiniz. Ardından duyuruyu anlamı değiştirmeden kendi cümlelerinizle yeniden yazınız. |
| FEL.10.2.2/c/T6 | Değerlendirme | Hazır değerlendirme yargısı | Bir öğrenci duyuruyu “Cuma günü bütün etkinlikler salonda yapılır” diye yazıyor. Bu ifadenin özgün duyurunun anlamını koruyup korumadığını iki koşul, zaman ve kapsam bakımından değerlendiriniz; gerekçeli kararınızı yazınız. |
| FEL.10.2.2/c/T7 | Değerlendirme | Genel sonuç/genelleme yönergesi | Bir öğrenci duyuruyu “Cuma günkü etkinlik yağış yoksa bahçededir; yağış varsa iptal edilir” diye yazıyor. Bu ifadenin özgün duyurunun anlamını koruyup korumadığını iki koşul, zaman ve kapsam bakımından değerlendiriniz; gerekçeli kararınızı yazınız. |
| FEL.10.2.2/c/T8 | Oluşturma | Genel yeni ürün yönergesi | Yağış ve cuma etkinliği örneğinden farklı, iki koşula göre yeri değişen tek bir etkinlik duyurusu yazınız. Duyuruyu anlamını değiştirmeden farklı cümlelerle yeniden ifade ediniz; hangi koşul, zaman ve kapsamı koruduğunuzu açıklayınız. |
| FEL.10.2.2/c/T9 | Oluşturma | Genel yeni ürün yönergesi | Yağış ve cuma etkinliği örneğinden farklı, iki koşula göre yeri değişen tek bir etkinlik içeren kısa bir durum yazınız. Durumdaki duyuruyu nesnel biçimde yeniden yazınız; iki koşulu, zamanı ve tek etkinlik kapsamını nasıl koruduğunuzu açıklayınız. |

## Sonraki paketin kapsamı

Jenerik yuva sayısı yüksek çıktılar, bileşene özgü görev yazımının hedefidir. Yönerge–bilişsel
işlem–anahtar–ölçüt birlikte incelenmelidir; uygulamada verilen örneğin ilişkiyi önceden açıklayıp
açıklamadığı ve değerlendirmede sonuç yargısının öğrenciye hazır verilip verilmediği öncelikli kontrol
noktalarıdır. Bu envanter tek başına içerik geliştirmesi ya da canlı dağıtım gerektirmez.
