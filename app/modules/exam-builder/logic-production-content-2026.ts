import type { ProductionOutcomeContent } from "./production-exam-content-2026.ts";

// MEB 2026 Mantık Dersi Öğretim Programı'na dayalı özgün "üretim içeriği".
//
// Biçim, sosyoloji motoruyla aynıdır: çıktı düzeyinde bağlam + beklenen yanıt,
// bileşen başına beklenen yanıt, karşı örnek, alternatif açıklama, sınama yolu,
// neden–sonuç kanıtı, kurum ve çözüm.
//
// İçerik resmî soru bankası değildir; örnekler özgün olarak bu dosya için yazılmıştır.
// Mantıkta öncelik biçimsel doğruluktur: geçerli çıkarım ile geçerli olmayan
// çıkarım ayrılır, öncelin doğruluğu ile çıkarımın geçerliliği karıştırılmaz.
//
// Kullanım: app/modules/exam-builder/production-exam-content-2026.ts (ortak motor).
// TYMM izleri, ilgili ünitenin resmî competencyFramework alanından seçilmiştir.

export const logicProductionContent: Readonly<Record<string, ProductionOutcomeContent>> = {
  "MAN.1.1": {
    context:
      "Okulun mantık kulübü tartışıyor: bir öğrenci mantığın yalnızca zor sembollerden oluşan bir ders olduğunu, diğeri mantığın bütün sorunları çözebildiğini savunuyor. Öğretmen gruba, mantığın bir bilim olarak hangi tür soruları yanıtladığını soruyor ve elinde birkaç kâğıt var.",
    answer:
      "Mantık, önermelerin ve çıkarımların biçimini inceleyen formel bir bilimdir: yargının içeriğini değil, önermelerden sonuç çıkarma ilişkisinin kurallarını açıkça belirtir. Mantıklı olmak bu kuralları doğru uygulamaktır; bir çıkarımın geçerli olması, onun dayandığı önermelerin doğru olması için yeterli değildir.",
    concepts: ["formel bilim", "mantıklı olmanın koşulları", "geçerlilik"],
    components: [
      {
        step: "a",
        answer:
          "Mantık, dildeki önermelerin ve çıkarımların yapısını inceleyen formel bir bilim dalıdır; nesnesi önermeler arasındaki ilişkidir. 'Formel' olması, incelediği malzemenin zor olması değil, kullandığı dilin ve çıkarım kurallarının açıkça tanımlanmış olması demektir.",
      },
      {
        step: "b",
        answer:
          "Öğrenci, 'Bu çıkarım geçerli mi?', 'Önermelerde belirsiz bir sözcük var mı?', 'Sonuç öncüllerden tek başına çıkıyor mu?' gibi sorularla mantıklı olmanın koşullarını belirginleştirir. Bu sorular, günlük tartışmada 'öyle sanıyorum' diye bırakılan adımları görünür kılar.",
      },
      {
        step: "c",
        answer:
          "Öğrenci ders kitabından tanımları, geçerlilik kurallarını ve geçersiz çıkarım örneklerini derler; ayrıca okulda kullanılan günlük dildeki 'hep', 'asla', 'bazı' gibi ifadeleri mantıksal karşılıklarıyla karşılaştırır. Topladığı bilgiyi bir tablo hâlinde düzenleyerek hangi kuralın hangi durumda işe yaradığını görünür kılar.",
      },
      {
        step: "ç",
        answer:
          "Her bilgi, 'Tanımı kesin mi?', 'Kural başka bir durumda da işe yarıyor mu?', 'Bu örnek kurala uyuyor mu?' sorularıyla sınanır. Bir kuralın çokça tekrarlanması onu doğru yapmaz; bir örneğin kurala uymaması da kuralın yanlış olduğunu tek başına göstermez.",
      },
      {
        step: "d",
        answer:
          "Öğrenci, 'Mantık kuralları açıkça yazılmış bir dildir' ve 'Kuralları açıkça yazılmış bir dilde geçerlilik denetlenebilir' bilgilerinden, 'mantıklı olma denetlenebilir bir işlemdir' sonucuna geçerli biçimde çıkarımda bulunur. Dayandığı bilgiler eksikse sonuç da eksik kalır; bu yüzden sonuç, hangi koşullarda geçerli olduğu belirtilerek sunulur.",
      },
    ],
    facts: [
      "Mantık, önermelerin ve çıkarımların biçimini inceleyen formel bir bilim dalı olarak tanımlanır.",
      "Bir çıkarımın geçerli olması, dayandığı önermelerin doğru olmasına bağlı değildir.",
    ],
    counter:
      "Mantığın formel olması, onun herhangi bir alanın sorularını çözdüğü anlamına gelmez; formel kurallar yalnızca 'sonuç öncüllerden çıkıyor mu' sorusuna yanıt verir, 'hangi sonuç doğrudur' sorusuna değil.",
    alternative:
      "Mantığın değerini, bağımsız bir bilim dalı olmasından çok, düşünmeyi ortak bir dille denetlenebilir hâle getirmesinde aramak da uygundur; bu görüş mantığın biçimsel gücünü yadsımaz, kullanım yerini vurgular.",
    check:
      "Aynı çıkarım şeması farklı içeriklerle (öğrenci–ders, mevsim–hava, sayı–toplam) yeniden yazılır; her seferinde aynı sonucun çıkarılıp çıkarılmadığına bakılır. Kuralla uyuşmayan bir örnek bulunursa kuralın sınırı not edilir.",
    causal:
      "Çıkarım kuralları açıkça yazıldığı ve öncel ile sonuç arasındaki bağı yalnızca bu kurallar belirlediği için, mantıklı olma ölçülebilir bir işlem hâline gelir; kural uygulandığında geçersiz bir sonuç çıkarsa hata kuralın kendisinde değil uygulamada aranır.",
    institution: "okulun mantık kulübü ve ders kitabı",
    solution:
      "Kulüp, mantıklı olmanın koşullarını dört başlıklı bir denetim listesine dönüştürür: (1) Önermeler anlam bakımından belirsiz değil, (2) Çıkarım şeması açık, (3) Sonuç yalnızca öncüllerden çıkıyor, (4) Genellemelerin sınırı belirtilmiş. Bu liste, tartışmalarda ve ödevlerde aynı ölçütün kullanılmasını sağlar.",
    tymm: ["SDB2.1. İletişim", "D3. Çalışkanlık", "OB1. Bilgi Okuryazarlığı"],
  },
  "MAN.1.2": {
    context:
      "Tarih kulübü, koridorda mantığın tarihsel gelişimini anlatan bir pano hazırlamaktadır. Taslakta 'Antik Çağ'dan 'Bugüne' başlıkları vardır; kulüp üyeleri, hangi olayın hangi gelişmeye yol açtığını ve bunun o dönemin kurumlarını nasıl etkilediğini araştırmak istiyor.",
    answer:
      "Mantığın tarihsel gelişimi, belirli toplumsal ve bilimsel sorunlara verilen yanıtların birikimidir; her dönemde başka bir alanın (tartışma, din, doğa bilimi, matematik, dil araştırması) mantıktan beklediği şey değişmiştir. Gelişim tek yönlü bir ilerleme değil, farklı kültürlerin katkısıyla süren bir birikim olarak sunulur.",
    concepts: ["tarihsel dönem", "sebep–sonuç ilişkisi", "kurumsal etki"],
    components: [
      {
        step: "a",
        answer:
          "Öğrenci, antik Yunan'da halk meclislerinde ve felsefe okullarında savunma sanatının güçlü olmasının, terim–önerme–çıkarım düzenini kuran bir mantığa duyulan ihtiyacı artırdığını açıklar. Ortaçağda dinî ve felsefî tartışmaların sürmesi, önermeleri çürütme ve savunma tekniklerinin keskinleşmesine yol açmış; 17. ve 18. yüzyıllarda deneysel bilim ve matematik, düşünmeyi hesaplanabilir hâle getirme arayışını güçlendirmiştir.",
      },
      {
        step: "b",
        answer:
          "Gelişim, dönemlerin ve onları belirleyen ölçütün adlandırılmasıyla sınıflandırılır: Antik Çağ (tartışma ve tanım mantığı), Ortaçağ (dinî-felsefî çerçeve, terim incelemesi ve kıyas mantığı), 17.–18. yüzyıl (deneysel bilim çağı, sayısal ve simgesel arayış), 19. yüzyıl (mantığın matematikleşmesi, cebirsel çalışmalar), 20. yüzyıl (biçimsel mantık, mantık felsefesi ve model kuramı).",
      },
      {
        step: "c",
        answer:
          "Kurumsal etkenler ve sonuçları birlikte yorumlanır: üniversite ve medreseler düzenli tartışma ve ders ortamı sağlayarak terim incelemesinin derinleşmesine; bilimsel topluluklar ve yayın kuruluşları ise denetlenebilir kanıt beklentisi doğurduğundan kavramların netleşmesine katkıda bulunmuştur. Her kurumun etkisi, hangi dönemde ve hangi coğrafyada etkili olduğu belirtilerek değerlendirilir.",
      },
    ],
    facts: [
      "Antik Yunan'da tartışma geleneği, terim–önerme–çıkarım düzenini kuran mantığın gelişimini hızlandırmıştır.",
      "19. yüzyılda mantığın matematikleşmesi, bugün kullandığımız simgesel dilin temelini oluşturmuştur.",
    ],
    counter:
      "Mantığın tarihi tek bir merkezden tek yönlü akan bir çizgi değildir; Ortaçağ İslam dünyasında geliştirilen kıyas ve tanım teknikleri kendi başına ciddi bir birikim oluşturmuş, bu çalışmalar başka bölgelerde yeniden keşfedilerek mantığın gelişimine katılmıştır.",
    alternative:
      "Mantıktaki gelişmeleri yalnızca dışarıdan gelen bir 'uygarlık ilerlemesi' ile açıklamak yerine, her dönemin kendi sorununu çözmek için işe koştuğu araçları incelemek de açıklanabilir.",
    check:
      "Her dönem için 'dönemin sorunu', 'o sorunun yol açtığı kavramsal araç' ve 'aracın sonraki dönemde nasıl kullanıldığı' başlıklarından oluşan bir tablo çizilir. Bir olayın etkisi, sonraki dönemde karşılığı bulunan bir kavram ya da kural varsa desteklenmiş sayılır.",
    causal:
      "Bir dönemin mantıktan beklediği soru ile o dönemin kurumsal yapısı arasındaki ilişki, gelişimin yönünü belirler: tartışma gerektiren bir toplumda savunma kuralları, hesaplanabilir sonuç gerektiren bir bilim çağında ise simgesel dil öncelik kazanmıştır.",
    institution: "üniversite kürsüleri, medreseler, bilimsel topluluklar ve yayın kuruluşları",
    solution:
      "Pano, dönemleri tek tek değil birbirine bağlayan bir zaman çizelgesi olarak hazırlanır ve her dönemin 'bugüne aktardığı kavram' sütunu eklenir. Böylece gelişim, kopuk bir olaylar sırası değil, kavramların aktarıldığı bir birikim olarak okunur.",
    tymm: ["SDB2.3. Sosyal Farkındalık", "D10. Mütevazılık", "OB7. Veri Okuryazarlığı"],
  },
  "MAN.1.3": {
    context:
      "Okul gazetesinin 'Mantık Köşesi' sütununda bir öğrenci şu üç cümleyi karşılaştırıyor: 'Kapıyı kapat.', 'Bu sınav çok zor!' ve 'Ders çalışan öğrenci sınavda başarılı olur.' Yazı, bu ifadelerin mantıksal olarak aynı türden olup olmadığını soruyor.",
    answer:
      "Tümce, dilde anlamı olan bir ifadedir; doğruluğu denetlenebilen tümceye önerme, onun iddia edilen hâline yargı denir. Önermelerden başka önerme çıkaran düşünme işlemi çıkarımdır; dört kavram birbirine dönüşerek mantığın kavramsal çerçevesini kurar.",
    concepts: ["tümce", "önerme", "yargı ve çıkarım"],
    components: [
      {
        step: "a",
        answer:
          "Öğrenci, 'Kapıyı kapat' ifadesinin bir buyurma olduğunu, 'Bu sınav çok zor' ifadesinin bir değerlendirme bildirdiğini ve 'Ders çalışan öğrenci sınavda başarılı olur' ifadesinin ise doğruluk değeri olan bir önerme olduğunu belirtir. Bu sonuncunun bir yargı olarak ortaya konduğunda artık iddia söz konusudur ve denetlenebilir hâle gelir.",
      },
      {
        step: "b",
        answer:
          "Çerçeve bir bütün olarak kurulur: her tümce bir önerme olmak zorunda değildir, her önerme bir yargı olarak söylenmiş olmak zorunda değildir, her yargı da çıkarım içermez. Çıkarım önermeler arasındaki ilişki olduğundan, kavramsal çerçeve 'ifade → iddia → ilişki' sırasıyla özetlenebilir.",
      },
    ],
    facts: [
      "Doğruluk değeri olan tümceye önerme, onun iddia edilen hâline yargı denir.",
      "Çıkarım, önermelerden başka bir önerme elde etme işlemidir.",
    ],
    counter:
      "Her dil ifadesi önerme değildir; buyurma, soru ve öznel değerlendirme ifadeleri doğruluk değeri taşımadığı için mantıksal denetime sokulamaz ve 'yanlış' oldukları söylenemez.",
    alternative:
      "Kavramları birbirinden ayırmak yerine, bir metnin hangi türden ifadelerden kurulduğunu denetlemek de yeterli olabilir; bu yaklaşım çerçeveyi daha basit tutar ama önerme ile yargı arasındaki sorumluluk farkını gizler.",
    check:
      "Metinden çıkarılan her ifade için 'bu bir önerme mi, değil mi?' sorusu sorulur ve cevabı gerekçesiyle yazılır. Sonra metinde gerçekten bir çıkarım bulunup bulunmadığı, önermeler arasında bir ilişki aranarak denetlenir.",
    causal:
      "Doğruluk değeri taşıyan ifadeler önerme sayıldığı için, mantıksal denetim yalnızca bu tür ifadeler üzerinde yürütülebilir. Kavramsal çerçeve doğru kurulmadığında denetim, buyurma ve öznel yargılar üzerinde de yürütülüyormuş gibi hata yapılır.",
    institution: "okul gazetesi ve sınıf içi tartışma",
    solution:
      "Gazete sütununda her ifade için 'tümce / önerme / yargı' etiketi kullanılacak bir çerçeve hazırlanır; yazı, 'hangi ifade denetlenebilir, hangisi denetlenemez' sorusuyla bitirilerek mantığın günlük dildeki işlevi örneklenmiş olur.",
    tymm: ["SDB2.2. İş Birliği", "D14. Saygı", "OB1. Bilgi Okuryazarlığı"],
  },
  "MAN.2.1": {
    context:
      "Okul kütüphanesinde iki öğrenci 'kitap' sözcüğü üzerinde tartışıyor: biri 'Bu kitap felsefe kitabı'dır' derken öteki, kitabın felsefe kitabı olması için içinde felsefe olması gerektiğini savunuyor. Öğretmen, tartışmayı terimlerin anlamına, çeşitlerine ve kapsamlarına göre çözmelerini istiyor.",
    answer:
      "Aristotelesçi mantıkta terim, tek ve kesin bir anlamı olan sözcüktür; anlamı tür ve ayırıcı özellikle açıklanır. Terimler içlem ve kaplam özellikleriyle yorumlanır: kaplam, terimin gösterdiği bireylerin toplamı; içlem ise o bireyleri terimin altında toplayan özelliklerin toplamıdır.",
    concepts: ["terim", "içlem ve kaplam", "tanım"],
    components: [
      {
        step: "a",
        answer:
          "Terimin anlamı çözümlenirken önce terimin cinsine, sonra onu diğerlerinden ayıran özelliğe başvurulur: 'kitap' cinsini 'yazılı eser' olarak alıp 'sayfaları ciltlenmiş' ayırıcı özelliğiyle tanımlanabilir. Tanım terimin yerine geçecek biçimde kurulur; 'içinde felsefe olan kitap' gibi bir açıklama ise tanım değil, belirli bir kitaba ilişkin yargıdır.",
      },
      {
        step: "b",
        answer:
          "Terimler tek anlamlı–çok anlamlı, tek kavramlı–çok kavramlı, nesnel–öznel, geniş kapsamlı–dar kapsamlı ve önerme ifadesi olmayan–önerme ifadesi olan biçimlerde sınıflandırılır. Sınıflandırma, terimin hangi ölçüte göre ele alındığını belirtmeyi gerektirir; aynı sözcük farklı sınıflarda farklı birer özellikle yer alabilir.",
      },
      {
        step: "c",
        answer:
          "İçlem ve kaplam bir daire şemasıyla gösterilir: 'canlı', 'hayvan' ve 'insan' terimleri için kaplam alanları iç içe geçmiş, içlemleri ise terimin altında topladığı özellikler olarak sıralanır. Bir terimin kaplamı genişlediğinde içlemi daralır; 'öğrenci' teriminde yeni öğrenciler eklendiği için kaplam artar, içlem ölçütü aynı kalır.",
      },
    ],
    facts: [
      "Terim, tek ve kesin bir anlamı olan sözcüktür; anlamı tür ve ayırıcı özellikle açıklanır.",
      "Bir terimin kaplamı genişlediğinde içlemi daralır; ikisi aynı anda genişleyemez.",
    ],
    counter:
      "Tek anlamlılık koşulu bağlama göre değişir: 'kitap' günlük dilde 'not defteri' anlamında da kullanılır, ama 'ders kitabı' gibi belirli bir bağlamda terim olarak kullanılabilir.",
    alternative:
      "Terimleri tanım yerine kullanım bağlamına göre sınıflandırmak da önerilebilir; bu yaklaşım daha esnek ama analizde belirsizliği artırır.",
    check:
      "Seçilen sözcük için üç deneme yapılır: (1) Aynı cümlede iki farklı anlamda mı geçiyor? (2) Tek bir özelliği mi gösteriyor? (3) Kaplamına giren bireylerin bir kısmı terimi hak etmiyor mu? Bulunan sapma, terimin sınıflandırmasında düzeltme gerektiğini gösterir.",
    causal:
      "İçlem ve kaplam arasındaki ters orantılı ilişki, bir terime yeni bir özellik eklendiğinde kapsamının neden daraldığını açıklar. Bu yüzden tanımlar kapsamı doğrudan etkiler ve terimin yanlış yere uygulanmasını önler.",
    institution: "okul kütüphanesi ve ders kitabı",
    solution:
      "Öğrenciler, kullandıkları sözcüklerden birkaçını seçip her biri için 'tür + ayırıcı özellik' biçiminde tek cümlelik tanım yazar; bu tanımlar çalışma kâğıdının başına konulur.",
    tymm: ["SDB1.2. Kendini Düzenleme (Öz Düzenleme)", "D6. Dürüstlük", "OB5. Kültür Okuryazarlığı"],
  },
  "MAN.2.2": {
    context:
      "Sınıf duyurusu panosuna öğretmen şu metni asıyor: 'Sınıfımızın %60'ı geçen ay atık kâğıdı topladı.' Bir öğrenci bu cümledeki 'bütünü', 'bazıyı' ve 'hiçbirini' ifadelerinin hangi önermeleri karşıladığını soruyor; bir başkası da 'Bütün öğrenciler topladı' ile 'Hiçbir öğrenci toplamadı' arasındaki ilişkiyi merak ediyor.",
    answer:
      "Önermeler nitelik ve nicelik bakımından incelenir: nitelik önermenin olumlu ya da olumsuz olmasını, nicelik ise tekil veya genel olmasını ve 'tüm, tam, bazı, hiçbir' dağılımını belirtir. Karşı olum ilişkisi, iki basit önermenin birbirine göre dört olası ilişkisini gösterir.",
    concepts: ["önermenin niteliği", "önermenin niceliği", "karşı olum ilişkisi"],
    components: [
      {
        step: "a",
        answer:
          "Önermenin niteliği ve niceliği belirlenir: 'Atık kâğıdı toplamak' eyleminin olumlu olduğu, 'Atık kâğıdı toplamamak' eyleminin ise olumsuz olduğu söylenir; 'Sınıfımızın %60'ı' ifadesi genel bir niceliktir ve 'bazı' dağılımına karşılık gelir. 'Herkes' gibi bir belirsizlikle 'bazı' ifadesinin karıştırılması, niceliğin yanlış tespitine yol açar.",
      },
      {
        step: "b",
        answer:
          "İki basit önerme arasındaki ilişkiler dört başlıkta denetlenir: karşıtlar (biri diğerinin değilini ifade eder), karşı-olumlu (biri diğerinin olumsuzudur, aralarında boşluk kalır), altıkılı (ikisi aynı anda ya da hiçbir zaman doğrudur) ve tür–alt tür (biri diğerinin türüdür, ikisi aynı anda doğru olamaz). 'Bütün öğrenciler topladı' ile 'Hiçbir öğrenci toplamadı' ifadeleri karşıt önermelerdir.",
      },
    ],
    facts: [
      "Önermenin niteliği olumlu ya da olumsuz, niceliği ise tekil ya da genel olmasıyla belirtilir.",
      "Karşıt önermeler aynı anda doğru olamaz ve aynı anda yanlış da olamaz.",
    ],
    counter:
      "İki önermenin karşıt olması, aralarında hiçbir doğru seçenek bulunmadığı anlamına gelmez; 'Bütün öğrenciler topladı' ile 'Hiçbir öğrenci toplamadı' karşıt olduğu hâlde, ikisinin de yanlış olduğu bir durum mümkündür.",
    alternative:
      "Önermeleri yalnızca nicelik ve nitelik açısından incelemek yerine doğruluk değerleriyle birlikte ele almak da önerilebilir; bu yaklaşım önermenin içeriğini de denetime sokar ama salt çözümleme çalışmasını gereksiz yere uzatır.",
    check:
      "Seçilen önermenin karşıtı yazılır; ardından ikisinin de 'doğru', 'yanlış' veya 'belirsiz' olabileceği durumlar tablo hâlinde sınanır. Karşıt önermeler için dört olasılığın yalnızca ikisinde birlikte bulunabildiği görülür.",
    causal:
      "Karşıt ilişkinin kurulması, iki önermenin birbirini dışladığını gösterir; bu dışlama olmadan 'bütün' ve 'hiçbir' ifadeleriyle kurulan tartışmalarda hangi durumun hangi önermeyi gerektirdiği ayırt edilemez.",
    institution: "sınıf duyurusu panosu ve okul çevre kampanyası",
    solution:
      "Duyuru metinleri, 'bütün / bazı / hiçbir' ifadeleri işaretlenerek okunacak bir alışkanlık hâline getirilir; ayrıca panoya 'hangi ifade hangi niceliği gösterir?' başlıklı küçük bir tablo eklenir.",
    tymm: ["SDB1.2. Kendini Düzenleme (Öz Düzenleme)", "D3. Çalışkanlık", "OB7. Veri Okuryazarlığı"],
  },
  "MAN.2.3": {
    context:
      "Öğrenci meclisi, gönüllülük kayıtları konusunda tartışıyor. Bir öğrenci 'Bütün gönüllüler önceden kaydolmuştur, Ayşe de önceden kaydolmuştur, o hâlde Ayşe gönüllüdür' diyor; başka bir öğrenci aynı verilerle 'Ayşe kaydolmuştur, o hâlde Ayşe gönüllüdür' diye farklı bir sonuca varıyor.",
    answer:
      "Çıkarım, öncüllere dayanarak sonuca ulaşma işlemidir; Aristotelesçi mantıkta çıkarımın terimleri, önermelerin sayısı ve bağlantı biçimi sınıflandırmanın temelidir. Geçerli çıkarım, öncüllerin doğru olduğu her durumda sonucun da doğru olduğu çıkarımdır; geçerli olmayan çıkarımda ise doğru öncellerden yanlış sonuca varılabilir.",
    concepts: ["çıkarımın yapısı", "çıkarım çeşitleri", "geçerlilik"],
    components: [
      {
        step: "a",
        answer:
          "Çıkarımın yapısı çözümlenir: bir çıkarımda sonuca ulaştıran önceller ve çıkarılan sonuç bulunur; kıyaslarda buna ek olarak orta terim, büyük terim ve küçük terim ayrımı yapılır. 'Bütün gönüllüler kaydolmuştur' ve 'Ayşe gönüllüdür' önceller, 'Ayşe kaydolmuştur' ise sonuçtur.",
      },
      {
        step: "b",
        answer:
          "Çıkarımlar tek, çift ve üç önermeli olarak; basit ya da zincirleme, tam, kısaltılmış, eksik ve birleşik çıkarım olarak sınıflandırılır. Ayrıca doğrudan ve dolaylı çıkarımlar ayrılır; kısaltılmış ve eksik çıkarımlarda gizli öncellerin yazılması, çıkarımın denetlenebilirliğini sağlar.",
      },
      {
        step: "c",
        answer:
          "Çıkarımlar geçerlilik açısından yorumlanır: 'Bütün gönüllüler kaydolmuştur; Ayşe gönüllüdür; o hâlde Ayşe kaydolmuştur' çıkarımı geçerlidir, çünkü sonuç öncüllerden zorunlu olarak çıkar. 'Ayşe kaydolmuştur; o hâlde Ayşe gönüllüdür' çıkarımı ise geçersizdir; kayıtlı olmak gönüllü olmayı gerektirir ama gönüllü olmak kayıtlı olmayı gerektirmez. Geçerlilik, öncüllerin doğru olup olmadığıyla ilgili değildir.",
      },
    ],
    facts: [
      "Geçerli çıkarım, öncüllerin doğru olduğu her durumda sonucun da doğru olduğu çıkarımdır.",
      "Kayıtlı olmak gönüllü olmayı gerektirmez; bu yüzden 'kaydoldu, öyleyse gönüllüdür' çıkarımı geçersizdir.",
    ],
    counter:
      "Geçerlilik, çıkarımın sonucunun doğruluğunu garanti etmez; geçerli bir çıkarım yanlış bir öncülle işletildiğinde yanlış bir sonuca ulaşabilir. Bu yüzden 'geçerli çıkarım' ile 'doğru sonuç' birbirine karıştırılmamalıdır.",
    alternative:
      "Geçerliliği denetlemek yerine çıkarımı 'mantıklı görünüyor mu' diye değerlendirmek daha kolaydır; ancak bu yol ortak bir ölçüt sağlamadığı için tartışmaları sonuçlandırmaz.",
    check:
      "Çıkarımın geçerliliği sınamak için önce çıkarım şeması soyut hâle getirilir: 'Bütün A'lar B'dir; x, A'dır; öyleyse x, B'dir'. Sonra öncüllerin doğru olduğu ama sonucun yanlış olduğu bir durum bulunmaya çalışılır; bu durum bulunamıyorsa çıkarım geçerlidir.",
    causal:
      "Geçerlilik, öncel–sonuç ilişkisinin biçimsel bir özelliğidir; içerik doğru olsa bile biçimsel olarak kırık bir çıkarım yanlış sonuca götürür, biçimsel olarak sağlam bir çıkarım ise yalnızca doğru öncellerin gücüyle sonucu taşır.",
    institution: "öğrenci meclisi ve okul gönüllülük birimi",
    solution:
      "Meclis kararları, alınan kararın dayandığı çıkarım şemasıyla birlikte yazılır; kararın gerekçesi sorulduğunda gizli önceller açığa çıkarılır. Bu uygulama, 'bana öyle geldi' ile 'şu öncellere dayanıyor' ayrımını kurumda yerleştirir.",
    tymm: ["SDB1.2. Kendini Düzenleme (Öz Düzenleme)", "D16. Sorumluluk", "OB2. Dijital Okuryazarlık"],
  },
  "MAN.3.1": {
    context:
      "Sınava hazırlık çalışmasında iki grup aynı soruyu farklı yollardan çözüyor. Birinci grup 'Bütün düzenli çalışan öğrenciler sınavda başarılı olur' diyerek sözel çerçeve kuruyor; ikinci grup aynı iddiayı harflerle gösterip doğruluk değeri tablosu çiziyor. Öğretmen, iki çalışmanın aynı soruyu farklı biçimlerde ele aldığını fark ediyor.",
    answer:
      "Aristotelesçi mantık doğal dildeki terim ve önermelerle çıkarımın biçimini sözel kalıplar hâlinde inceler; sembolik mantık ise yapay bir dil ve simgeler aracılığıyla aynı ilişkileri kesin kurallarla denetler. İkisi de geçerliliği denetler; biri içeriğe yakın dururken diğeri biçimi denetlemeyi öne çıkarır.",
    concepts: ["Aristotelesçi mantık", "sembolik mantık", "geçerlilik denetimi"],
    components: [
      {
        step: "a",
        answer:
          "İki yaklaşımın temel özellikleri belirlenir: Aristotelesçi mantık doğal dili, terimleri ve önermeleri kullanır ve çıkarım şemalarını sözel olarak çözümler; sembolik mantık harf, bağlaç ve işaretlerle kurulmuş yapay bir dil kullanır ve çıkarımı doğruluk değeri tablosuyla denetler. İkisi de geçerli çıkarımın ne olduğunu belirlemeye çalışır.",
      },
      {
        step: "b",
        answer:
          "Benzerlikler listelenir: her ikisi de biçimsel bir dil kurar, çıkarımın kurallarını açıkça yazar, geçerliliği içerikten bağımsız denetler ve dilin belirsizliğini azaltmayı amaçlar. Aynı örneğin iki yöntemle de ele alınması ve aynı sonuca varılması bu ortak işleyişi gösterir.",
      },
      {
        step: "c",
        answer:
          "Farklılıklar listelenir: kullanılan dil, denetim aracı, tanım biçimi ve tarihsel dönem farklıdır. Aristotelesçi mantıkta çıkarım kalıpları sayıca sınırlı ve çoğu kez terimler üzerinden kurulur; sembolik mantıkta aynı tür ilişki doğruluk değeri tablosuyla tek bir yöntemle denetlenebilir.",
      },
    ],
    facts: [
      "Aristotelesçi mantık doğal dili, sembolik mantık ise simgelerden oluşan yapay bir dili temel alır.",
      "Her iki yaklaşım da geçerliliği, önermelerin içeriğinden bağımsız olarak denetler.",
    ],
    counter:
      "Sembolik mantığın denetim gücü, kullandığı biçimsel dilin eksiksiz kurulmuş olmasına bağlıdır; simgelerin karşılığı olmayan cümle ya da durumlar bu çerçeveye alınamaz.",
    alternative:
      "İki yaklaşımı rakip yarışlar gibi sunmak yerine, biri diğerinin yerine geçen iki düzlem olarak tanımlamak da önerilebilir; bu yaklaşım iş birliğini güçlendirir.",
    check:
      "Aynı iddia önce sözel çerçeveye, sonra simgesel dile çevrilerek iki çözüm karşılaştırılır. İki yöntemin aynı yargıya vardığı görülürse yaklaşımların uyumu, ayrıldığı durumlar varsa aradaki fark somutlaştırılmış olur.",
    causal:
      "Simgesel dilin kesin kuralları, denetimin elle ve tablo hâlinde yapılmasını sağladığı için geçerlilik denetiminde hata azalır; böylece aynı çıkarımın farklı kişilerce farklı değerlendirilmesi engellenir.",
    institution: "sınıftaki sınav hazırlık çalışması ve ders kitabı",
    solution:
      "Sınıfta iki sütunlu bir karşılaştırma tablosu hazırlanır: solda Aristotelesçi çözüm, sağda sembolik çözüm. Her ayrıntı için iki yaklaşımın ne dediği ve hangi durumda ayrıştığı yazılır.",
    tymm: ["SDB2.1. İletişim", "D3. Çalışkanlık", "OB2. Dijital Okuryazarlık"],
  },
  "MAN.3.2": {
    context:
      "Okulun toplantı salonu duyurusu yeniden düzenleniyor. Öğrenci temsilcisi, 'Salon şu anda boştur' ve 'Toplantı başlayınca salon boş olmayacaktır' biçimindeki cümlelerin doğruluğunu denetlemek istiyor; öğretmen ona doğruluk değeri tablosunun kurallarını anlatıyor.",
    answer:
      "Doğruluk değeri tablosu, önermelere verilen doğruluk değerlerini ve bağlaçlarla birleşmiş önermelerin değerlerini adım adım gösteren bir denetim aracıdır. Tabloyu oluşturan temel unsurlar önermeler, doğruluk değerleri ve bağlaçlardır; değerler doğru, yanlış ve gerektiğinde belirsiz olarak alınır.",
    concepts: ["doğruluk değeri", "bağlaç", "doğruluk değeri tablosu"],
    components: [
      {
        step: "a",
        answer:
          "Tabloyu oluşturan temel unsurlar belirlenir: denetlenecek önermeler (p, q), her önermeye verilecek doğruluk değerleri (doğru, yanlış, gerektiğinde belirsiz) ve bunları birleştiren bağlaçlar (değil, ve, veya, ise, ki ve ancak ve ancak ise). Bağlacın ne tür bir önermeyi ürettiği önce belirlenirse tablo kurmak kolaylaşır.",
      },
      {
        step: "b",
        answer:
          "Önermelerin doğruluk değerleri tabloyla belirlenir: ilk olarak basit önermelere değer atanır, sonra bağlaçlara göre satırlar oluşturulur ve her satırda birleşik önermenin değeri kurala göre yazılır. 'Salon boştur' doğruysa 'Salon boş değildir' yanlıştır; iki durumun ikisinin birden doğru olamayacağı bu adımda görülür.",
      },
    ],
    facts: [
      "Doğruluk değeri tablosu, bağlaçlarla birleşmiş önermelerin değerlerini adım adım gösteren bir denetim aracıdır.",
      "Bir önermenin değeri ile onu oluşturan bağlacın değeri aynı şey değildir; önce önermelere değer verilir.",
    ],
    counter:
      "Doğruluk değeri, önermenin gerçekte doğru ya da yanlış olduğunu göstermekle kalmaz; 'belirsiz' değeri, önermenin doğru ya da yanlış kabul edilemediği durumları da kapsar ve değerlendirmeyi eksiksiz hâle getirir.",
    alternative:
      "Önermelerin doğruluğu doğrudan gözlemle belirlenip bağlaçların kuralları sonradan uygulanabilir; bu yol daha hızlıdır ama önermelerin belirsiz bırakıldığı durumlarda tablonun avantajı kaybolur.",
    check:
      "Tablo doldurulduktan sonra bağlaçların günlük dildeki kullanımıyla karşılaştırılır: 'A ve B' ifadesinde 've' bağlacının her iki durumda da doğru sonucu vermesi beklenmez. Değerlerin beklenenden sapması, önermelerden birinin belirsizliğine işaret eder.",
    causal:
      "Değerlerin önce önermelere verilip bağlaç kurallarının sonra uygulanması, birleşik önermenin değerinin tek ve belirli bir yoldan bulunmasını sağlar; bu da tablonun tekrarlanabilir bir denetim aracı olmasını sağlar.",
    institution: "okul toplantı salonu yönetimi ve sınıf duyuru panosu",
    solution:
      "Duyuru panosundaki her metin için önce 'doğru ya da yanlış olabilir mi?' sorusu sorulur; olabiliyorsa ifade önerme olarak ayrılır ve bağlaçlara göre tablo kurulur. Böylece duyuru dilindeki belirsizlikler raporlanabilir.",
    tymm: ["SDB1.3. Kendine Uyarlama (Öz Yansıtma)", "D3. Çalışkanlık", "OB4. Görsel Okuryazarlık"],
  },
  "MAN.3.3": {
    context:
      "Okul kültür çalışması için yönerge yazılıyor. Taslakta 'Kütürde yemek yiyen öğrenciler hiçbir kural ihlali yapmaz' ve 'Bazı öğrenciler yemek saatinde yemek yiyen' maddeleri yan yana duruyor; bir öğrenci bu iki maddenin birlikte doğru olup olamayacağını soruyor.",
    answer:
      "Tutarlılık, geçerlilik ve eşdeğerlik doğruluk değeri tablosuyla denetlenebilen üç ayrı biçimsel ilişkidir. Tutarlı bir önerme kümesi hiçbir satırda tümüyle yanlış olmaz; geçerli bir çıkarımda sonucun yanlış olduğu bir satır bulunmaz; eşdeğer iki önerme ise her satırda aynı değeri alır.",
    concepts: ["tutarlılık", "geçerlilik", "eşdeğerlik"],
    components: [
      {
        step: "a",
        answer:
          "Önermeler doğruluk değeri tablosuna dönüştürülür: her basit önerme için doğru ve yanlış değerli iki satır yazılır, bağlaçlı önermeler bu satırlara göre hesaplanır. Böylece 'Bütün öğrenciler uydu' gibi bir ifade ile 'Bazı öğrenciler uymadı' gibi bir ifade aynı tabloda karşılaştırılabilir hâle gelir.",
      },
      {
        step: "b",
        answer:
          "Kurallar uygulanır: tutarlılık denetimi, tabloda öncellerin tümünün yanlış olduğu bir satır olup olmadığına; geçerlilik denetimi, öncellerin doğru ve sonucun yanlış olduğu bir satır olup olmadığına; eşdeğerlik denetimi ise iki önermenin her satırda aynı değeri taşıyıp taşımadığına bakar. Taban satırları kurulduktan sonra bu üç denetim birbirine karıştırılmadan uygulanır.",
      },
      {
        step: "c",
        answer:
          "Önermeler hakkında yargıda bulunulur: öncüllerin birlikte doğru olabileceği bir satır varsa küme tutarlıdır. Buna karşılık 'Bütün öğrenciler uydu' ile 'Bazı öğrenciler uymadı' önermelerinin birlikte doğru olamayacağı bir satır bulunursa bu iki önerme tutarsız bir küme oluşturur ve yönerge bu hâliyle kabul edilemez.",
      },
    ],
    facts: [
      "Tutarlı bir önerme kümesi, doğruluk değeri tablosunda öncellerin tümünün yanlış olduğu hiçbir satır içermez.",
      "Eşdeğer iki önerme, doğruluk değeri tablosunun her satırında aynı değeri alır.",
    ],
    counter:
      "Tutarlı olmak, önermelerin doğru olduğu anlamına gelmez; birbirleriyle çelişmeyen ama gerçeği yansıtmayan bir önerme kümesi de tutarlı olabilir.",
    alternative:
      "Tutarlılığı ve geçerliliği yalnızca zihinsel denetlemeye bırakmak da önerilebilir; ancak büyük önerme sayılarında bu yöntem hataya açıktır ve tabloyla denetim gerekir.",
    check:
      "Tablo tamamlandığında şu üç soru tek tek yanıtlanır: 'Öncellerin tümü yanlış olduğu bir satır var mı?', 'Öncellerin doğru, sonucun yanlış olduğu bir satır var mı?', 'İki önerme her satırda aynı değerde mi?' Bulunan satırlar yargının dayanağı olarak yazılır.",
    causal:
      "Doğruluk değeri tablosu bütün olası değer atamalarını görünür kıldığı için, bir çelişki ya da geçerlilik ihlali ancak bu tabloda ortaya çıkar. Başka yöntemlerde fark edilmeyen bir tutarsızlık, tablo sayesinde belirli bir satıra bağlanarak gösterilebilir.",
    institution: "okul kültür kurulu ve kültür yönergesi",
    solution:
      "Yönerge taslağındaki maddeler önce önermelere dönüştürülür, sonra aynı tabloda tutarlılık denetimine sokulur. Çelişkili maddeler çıkarılır ya da 'bazı' gibi belirleyici ifadelerle daraltılarak yeniden yazılır.",
    tymm: ["SDB1.3. Kendine Uyarlama (Öz Yansıtma)", "D1. Adalet", "OB1. Bilgi Okuryazarlığı"],
  },
  "MAN.3.4": {
    context:
      "Sınıf öğretmeni sınava giren öğrencilerin listesini panoya asıyor ve tartışma çıkıyor: 'Sınava giren bütün öğrenciler çalışkandır' diyen bir öğrenci, listede adı olmayan bir arkadaşı için 'o çalışkan değildir' diyor.",
    answer:
      "Çıkarımın geçerliliği, doğruluk değeri tablosunda öncellerin doğru olduğu hiçbir satırda sonucun yanlış olmadığı anlamına gelir. Öncüllerin gerçekte doğru olup olmaması ise ayrı bir sorudur; geçerlilik denetimi yalnızca çıkarımın biçimiyle ilgilidir.",
    concepts: ["çıkarım şeması", "geçerlilik koşulu", "geçersiz çıkarım"],
    components: [
      {
        step: "a",
        answer:
          "Çıkarım doğruluk değeri tablosuna dönüştürülür: önermeler 'Sınava giren bütün öğrenciler çalışkandır', 'Defne sınava girmedi' ve sonuç olarak 'Defne çalışkan değildir' biçiminde belirlenir. Bu önermeler p, q ve r ile gösterilir; p için iki, diğerleri için dört olmak üzere satırlar açılır.",
      },
      {
        step: "b",
        answer:
          "Çıkarım kuralları uygulanır: geçerlilik koşulu, öncellerin doğru olduğu satırda sonucun yanlış olmamasıdır. 'Sınava giren bütün öğrenciler çalışkandır' ve 'Defne sınava girmedi' öncelleri doğruyken, Defne'nin çalışkan olduğu ama sınava giremediği bir durumda sonuç yanlış çıkar; böyle bir satır bulunması çıkarımın geçersiz olduğunu gösterir.",
      },
      {
        step: "c",
        answer:
          "Yargı şu biçimde verilir: çıkarım geçersizdir, çünkü 'sınava giren her öğrenci çalışkandır' öncelinden 'sınava girmeyen hiçbir öğrenci çalışkan değildir' sonucu çıkmaz. Çıkarımın geçersiz olması, sonucun bu örnekte yanlış olduğu anlamına gelmez; belirli bir durumda doğru olabilir, ancak geçerli değildir.",
      },
    ],
    facts: [
      "Geçerlilik koşulu, öncellerin doğru olduğu hiçbir satırda sonucun yanlış olmamasıdır.",
      "Geçerlilik denetimi çıkarımın biçimiyle ilgilidir; öncüllerin gerçekte doğru olup olmasıyla değil.",
    ],
    counter:
      "Geçersizlik bulgusu, o çıkarımın hiçbir durumda doğru sonuca ulaşamayacağı anlamına gelmez; yalnızca sonucun öncüllerden zorunlu olarak çıkmadığını gösterir.",
    alternative:
      "Geçerliliği günlük dildeki 'mantıklı görünüyor mu' ölçütüyle belirlemek daha kolaydır; ancak bu ölçüt özneldir ve aynı çıkarımın farklı kişilerce farklı değerlendirilmesine yol açabilir.",
    check:
      "Çıkarım şeması soyut hâle getirildikten sonra, öncüllerin doğru olduğu ama sonucun yanlış olduğu bir durum aranır. Böyle bir durum bulunursa çıkarım geçersizdir; bulunamazsa geçerli olduğu söylenir.",
    causal:
      "Öncülün sonucu gerektirmemesi, sonucun öncülü doğrulamak için gerekçe olarak kullanılmasını sağlar; bu yüzden doğru bir öncül, geçersiz bir çıkarımda yanlış sonucu gerekçelendirebilir.",
    institution: "sınıf öğretmenliği ve sınav komisyonu",
    solution:
      "Sınıf içi tartışmalarda, iddianın hangi öncellere dayandığı yazılı bir forma getirilir ve forma 'sonuç bu öncellerden çıkıyor mu?' sorusu eklenir. Form doldurulduğunda tartışma, kişisel yargıdan geçerli ya da geçersiz çıkarım belirlemeye döner.",
    tymm: ["SDB3.3. Sorumlu Karar Verme", "D10. Mütevazılık", "OB1. Bilgi Okuryazarlığı"],
  },
  "MAN.3.5": {
    context:
      "Kulüp ön kayıt formunda bir soru yer alıyor: 'Bütün öğrenciler en az bir kulübe katılır.' Formu okuyan bir öğrenci arkadaşına 'yanlış, bazı öğrenciler hiçbir kulübe katılmıyor' diye itiraz ediyor. Öğretmen, cümlelerin niceleme mantığındaki karşılıklarının karşılaştırılmasını istiyor.",
    answer:
      "Niceleme mantığı, önermeleri yüklem ve niceleyicilerden oluşan biçimsel bir dile çevirerek nicelik ilişkilerini denetlemeyi sağlar. 'Bütün A'lar B'dir' ifadesinin karşılığı 'Hiçbir A, B değildir' biçiminde yazılabilir; günlük dil ile formel dil arasındaki bu çeviri anlamı korumalıdır.",
    concepts: ["yüklem", "niceleyici", "formel dile çeviri"],
    components: [
      {
        step: "a",
        answer:
          "Niceleme mantığının sembolik ögeleri incelenir: değişken (x), yüklem (öğrenci olma, kulübe katılma), niceleyici (tüm, bazı, hiçbir) ve bunları birleştiren bağlaçlar. Önermelerin bu ögelerle yeniden yazılması, cümlenin içeriğinin yanı sıra yapısını da görünür kılar.",
      },
      {
        step: "b",
        answer:
          "Günlük dildeki ifade formel dile dönüştürülür: 'Bütün öğrenciler en az bir kulübe katılır' ifadesi, 'bütün öğrenciler için en az bir kulüp bulunur' biçiminde yazılır. 'Bazı öğrenciler hiçbir kulübe katılmaz' ifadesi ise 'bazı öğrenci için hiçbir kulüp bulunmaz' biçimine çevrilir; her iki ifadede de 'en az bir' ve 'hiçbir' gibi niceleyiciler korunur.",
      },
      {
        step: "c",
        answer:
          "Formel dilden günlük dile geçişte niceleyiciler ve yüklemler korunarak ifade yeniden söylenir: 'Bazı öğrenci için hiçbir kulüp yoktur' ifadesi 'Bazı öğrenciler hiçbir kulübe katılmıyor' biçiminde açıklanır. Bu ifadenin olumsuzu ise 'Bütün öğrenciler en az bir kulübe katılıyor' olur; niceleyiciyi değiştirmek ifadeyi başka bir önermeye dönüştürür.",
      },
    ],
    facts: [
      "Niceleme mantığında bir önerme, yüklem ve niceleyicilerden oluşan biçimsel bir dile çevrilerek ifade edilir.",
      "'Bütün A'lar B'dir' ifadesi 'Hiçbir A, B değildir' biçiminde de yazılabilir.",
    ],
    counter:
      "Niceleme mantığının formel dili, günlük dildeki her önermeyi birebir karşılamaz; 'muhtemelen', 'çoğu zaman' gibi ifadeler bu çerçevenin dışında kalır ve bu durumda çeviri yapılamaz.",
    alternative:
      "Niceleme mantığı yerine günlük dildeki 'bütün', 'bazı', 'hiçbir' ifadeleri üzerinden çalışan bir anlatım da kullanılabilir; bu yaklaşım okunması kolaydır ama sonuçları denetlemek zordur.",
    check:
      "Formel dile çevrilen ifadeler geri günlük dile çevrilerek iki metin karşılaştırılır; anlam kayması varsa çeviri yeniden gözden geçirilir. Ayrıca 'bazı' ile 'hiçbir' gibi farklı niceleyicilerin karıştırılmadığı denetlenir.",
    causal:
      "Yüklem ve niceleyicilerin ayrı ayrı gösterilmesi, cümlenin içeriğinden bağımsız olarak hangi önermenin ne dediğini denetlenebilir hâle getirir; bu ayrım olmadan 'bazı' ile 'hiçbir' arasındaki fark gözden kaçar.",
    institution: "kulüp ön kayıt formu ve okul etkinlik birimi",
    solution:
      "Kulüp ön kayıt formundaki genel ifadeler ölçülebilir biçimde yeniden yazılır: 'her öğrenci en az bir kulübe kaydolur' gibi, kimin için geçerli olduğu belli olan ifadeler kullanılır ve formun başına 'bu ifadeyi nasıl ölçeceğim?' sorusu eklenir.",
    tymm: ["SDB2.1. İletişim", "D9. Merhamet", "OB1. Bilgi Okuryazarlığı"],
  },
  "MAN.4.1": {
    context:
      "Okulda 'meslek günü' panelinde dört kişi davetli: bir matematikçi, bir fizikçi, bir filozof ve bir yazılım geliştirici. Her biri 'Mantık benim işime ne yarar?' sorusunu soruyor; panelin düzenlenmesinden sorumlu öğrenci, soruların ortak bir çerçeveyle yanıtlanmasını istiyor.",
    answer:
      "Mantık, felsefe, matematik, bilim ve teknolojiyle alanlarına özgü kavramları ortak bir denetim diline bağlar. Felsefeye düşünmeyi denetleme, matematiğe ise çıkarımı adım adım gösterme becerisi sağlar; bilim kuramları ve teknoloji, bu denetimden elde edilen sonuçların güvenilirliğine ve uygulanabilirliğine dayanır.",
    concepts: ["mantık ve felsefe", "mantık ve matematik", "mantık ve bilim-teknoloji"],
    components: [
      {
        step: "a",
        answer:
          "Felsefenin konusu düşünme, bilgi ve doğruluk sorularıdır; mantık, düşünmenin geçerlilik ölçütünü ortaya koyarak felsefeye yöntemsel bir temel sağlar. Matematik, önermelerden adım adım sonuçlar türetmeyi örnekler; bilim kuramları hipotezleri tutarlılık ve denetlenebilirlik açısından sınar; teknoloji ise biçimsel kuralları makinece uygulanabilir hâle getirir.",
      },
      {
        step: "b",
        answer:
          "İlişki bir bütün olarak ortaya konur: mantık, bu alanların kullandığı dilin ve akıl yürütmenin ortak denetim çerçevesidir; felsefe çerçevenin ne olduğunu sorgular, matematik ve bilim onu uygular, teknoloji onu araçlaştırır. Bu yüzden mantık, alanlardan biri değil, alanlar arasında kullanılan bir bağdır.",
      },
    ],
    facts: [
      "Mantık, felsefeye düşünmeyi denetleyen yöntemsel bir temel sağlar.",
      "Matematik, önermelerden adım adım sonuç türetmeyi örnekleyen bir alandır.",
    ],
    counter:
      "Mantığın alanlar arası bir bağ olması, her alanın sorularının mantıkla çözülebileceği anlamına gelmez; ölçülebilir bir olguyu gerektiren sorular mantıkla değil, gözlem ve deneyle yanıtlanır.",
    alternative:
      "Mantığı bir 'bağ' yerine, alanların kendi yöntemlerinin ortak paydası olarak görmek de önerilebilir; bu görüş, mantığın diğer alanlardan bağımsız bir konu olarak ele alınmasını kolaylaştırır.",
    check:
      "Her alan için 'hangi kavramı mantığa verir?' ve 'hangi mantık kuralını kullanır?' sorusu ayrı bir kutuya yazılır; kutular karşılaştırıldığında hangi alanın hangi kurala dayandığı görünür.",
    causal:
      "Alanlar kendi nesnelerini kendi doğrulama yollarıyla üretir; mantığın bu alanlara sağladığı ortak dil, farklı doğrulama yollarının aynı ölçütle karşılaştırılmasını sağlar ve bir alandaki sonucun başka bir alanda keyfî biçimde kullanılmasını önler.",
    institution: "okulun meslek günü paneli ve bilim kulüpleri",
    solution:
      "Panelde her konuşmacıya aynı iki soru sorulur: 'Alanınızda hangi önermeyi kanıtlamaya çalışıyorsunuz?' ve 'Bu önermenin doğruluğunu nasıl denetliyorsunuz?'. Yanıtlar aynı tabloya yazılarak ortak çerçeve görünür hâle getirilir.",
    tymm: ["SDB2.2. İş Birliği", "D11. Bağımsızlık", "OB1. Bilgi Okuryazarlığı"],
  },
  "MAN.4.2": {
    context:
      "Okul gazetesi 'Kanıt dosyası' sütununda üç ayrı metin yayımlamayı planlıyor: bir haberin 'bu olmuştur' diyen cümlesi, bir sınav komisyonunun 'bu kural böyle uygulanır' diyen gerekçesi ve bir fizik dersinde 'bu hipotez deneye uyguntur' diyen önerme. Gazeteci, üç metnin farklı mantık türlerine dayandığını fark ediyor.",
    answer:
      "Mantık çeşitleri, çıkarımın geçerlilik güvencesi açısından farklılaşır. Tümdengelim mantıkta geçerlilik kesindir; tümevarımda olasılık, tümden varmada ise en iyi açıklama ilkesi esastır; benzerlikleri yöntemin belirliliği, farklılıkları sonucun kesinlik derecesidir.",
    concepts: ["tümdengelim mantığı", "tümevarım", "tümden varma"],
    components: [
      {
        step: "a",
        answer:
          "Mantık çeşitlerinin özellikleri belirlenir: tümdengelim mantıkta sonuç öncüllerden kesin olarak çıkar; tümevarımda örnekten genelleme yapılır ve genelleme olasılıklıdır; tümden varmada ise sonuç, eldeki bilgileri en iyi açıklayan hipotez olarak seçilir. Ayrıca bu mantık türleri felsefe, hukuk, bilim ve programlama gibi alanlarda uygulamalı mantık olarak kullanılır.",
      },
      {
        step: "b",
        answer:
          "Benzerlikler listelenir: her üçü de önermeler arasındaki ilişkiyi denetler, veri toplama biçimini ve sonucun dayanağını gerekçelendirme gereği doğurur ve hepsi bir genellemenin sınırlarını belirtmek zorundadır. Hiçbiri, dayanağı olmayan bir iddiayı desteklemez.",
      },
      {
        step: "c",
        answer:
          "Farklılıklar listelenir: tümdengelimde geçerlilik kesin olduğu için sonucun doğruluğu öncüllere bağlıdır; tümevarımda sonuç olasılıklıdır ve karşı örnek onu zayıflatabilir; tümden varmada ise başka bir açıklama bulunduğunda sonuç değişebilir. Bu nedenle günlük hayatta en çok tümevarım kullanılır ve genellemelerin sınırı en sık gözden geçirilmesi gereken konudur.",
      },
    ],
    facts: [
      "Tümdengelimde sonuç öncüllerden kesin olarak çıkar; tümevarımda genelleme olasılıklıdır.",
      "Tümden varmada sonuç, eldeki bilgileri en iyi açıklayan hipotez olarak seçilir.",
    ],
    counter:
      "Tümevarımsal genellemeler, karşı örnekle bulunduğunda tamamen geçersizleşmez; 'bu kuş uçmaz' genellemesi, karşı örnekten sonra 'bu kuş türü uçmaz' biçiminde daraltılabilir.",
    alternative:
      "Mantık çeşitlerini tek bir türün uygulamaları olarak görmek yerine, kesinlik dereceleri farklı araçlar olarak tanımlamak da önerilebilir.",
    check:
      "Her metin için 'sonuç kesin mi, olasılıklı mı?' sorusu sorulur; sonra 'sonucu destekleyen önceller nelerdir?' ve 'bu öncellerin doğru olduğu nasıl anlaşılır?' soruları cevaplanır. Metinde bu üçü bulunmayan bir argümanın türü doğru tanımlanmış sayılmaz.",
    causal:
      "Mantık türleri arasındaki fark, sonucun kesinlik derecesini belirler: tümdengelimde hata ancak öncülde ya da kuralda varsa ortaya çıkar, tümevarımda ise hata örneklem yetersizliğinden doğar. Bu yüzden her türde farklı bir sınama yolu gerekir.",
    institution: "okul gazetesi, sınav komisyonu ve bilimsel çalışma grupları",
    solution:
      "Gazete sütunünde her metnin altına 'kanıt türü' başlığı eklenir: tümdengelim, tümevarım ya da tümden varma. Metnin yanına ayrıca bir 'sınama yolu' notu konur; okur, iddianın dayanağını tek hamlede görebilir.",
    tymm: ["SDB2.1. İletişim", "D3. Çalışkanlık", "OB2. Dijital Okuryazarlık"],
  },
  "MAN.4.3": {
    context:
      "Okul gazetesinin 'Okur mektubu' sütununda bir öğrenci görüşünü şöyle yazıyor: 'Sınıf çalışma saatlerinin azaltılması hiçbir öğrencinin başarısını düşürmez; çünkü kısa süreli çalışma, uzun süreli çalışmadan daha verimlidir.' Editör, mektubun mantıksal açıdan denetlenip denetlenemeyeceğini soruyor.",
    answer:
      "Bir görüşün mantıksal tartışılması, önce iddianın gerekçelendirilmesi, sonra çıkarımın ve önermelerin denetlenmesi, en sonra da kabul ya da reddedilmesiyle yürür. Denetimde, sonucun öncellerden zorunlu olarak çıkıp çıkmadığı ile öncellerin gerçekte doğru olup olmadığı birbirinden ayrılır.",
    concepts: ["mantıksal temellendirme", "tutarsızlık", "çürütme"],
    components: [
      {
        step: "a",
        answer:
          "Görüş mantıksal olarak temellendirilir: 'Çalışma süresi azaltılırsa başarı düşmez' iddiası, 'kısa süreli çalışma daha verimlidir' ve 'daha verimli çalışma başarıyı düşürmez' öncellerine dayandırılır. Temellendirme, iddianın hangi öncellere bağlandığını açık hâle getirir; gerekçesiz iddia ile gerekçeli iddia böylece ayrılır.",
      },
      {
        step: "b",
        answer:
          "Çelişki ve geçersizlikler tespit edilir: 'hiçbir öğrencinin başarısını düşürmez' ifadesi herkes için geçerli bir genelemedir ve 'bazı öğrencilerin başarısı düşer' durumuna kapalıdır; bu yüzden öncellerin doğruluğu ayrıca denetlenmelidir. Ayrıca 'kısa süreli çalışma daha verimlidir' öncelinden 'başarı düşmez' sonucu doğrudan çıkmaz; verimlilik ile başarı arasındaki ilişki ayrıca gösterilmelidir.",
      },
      {
        step: "c",
        answer:
          "Görüş reddedilir ya da kabul edilir: metindeki çıkarım geçersiz olduğu için görüş, bu gerekçeyle kabul edilemez. Bununla birlikte görüşün kendisi de kesin olarak yanlış sayılmaz; mektup, 'başarı düşmez' iddiasını gösteren bir örnek ya da deney sunmadığı ve genellemesini sınırlandırmadığı gerekçesiyle yanıtlanır.",
      },
    ],
    facts: [
      "'Kısa süreli çalışma daha verimlidir' öncelinden 'başarı hiçbir öğrencide düşmez' sonucu doğrudan çıkmaz.",
      "Bir iddianın reddedilmesi, o iddianın her koşulda yanlış olduğunu göstermez; gerekçenin yetersizliği de red için yeterlidir.",
    ],
    counter:
      "Yapılan denetim görüşün doğruluğunu değil, gerekçesinin yeterliliğini ölçer; görüş, başka bir güçlü gerekçeyle desteklenebilir.",
    alternative:
      "Mektuba doğrudan 'yanlış' demek yerine, iddiayı sınanabilir bir biçime dönüştürmek de önerilebilir: 'çalışma saati azaltılan sınıflarda ortalama not değişmedi' gibi ölçülebilir bir önerme.",
    check:
      "Mektubun her cümlesi bir önermeye dönüştürülür ve önermeler arasındaki ilişki çıkarım şeması olarak yazılır. Sonuç öncüllerden zorunlu olarak çıkmıyorsa çıkarım geçersizdir; ayrıca genellemelerin kapsamı karşı örnek aranarak sınanır.",
    causal:
      "Çıkarımın geçerliliği ile öncellerin doğruluğu farklı denetimlerdir; öncellerin doğru olduğu bilinse bile geçersiz bir çıkarım sonucu taşıyamaz. Bu ayrım, metnin yanlış görünen bir iddiayı 'doğru' ya da 'yanlış' diye etiketlemekten daha özenli bir değerlendirme sağlar.",
    institution: "okul gazetesi editörlüğü ve sınıf öğretmenliği",
    solution:
      "Editör, mektubu reddetmek yerine 'gerekçe eksik' başlığıyla yayımlar ve okurlara üç soruluk bir denetim listesi sunar: 'Hangi öncelere dayanıyor?', 'Sonuç bu öncellerden çıkıyor mu?', 'Genellemenin sınırı nerede?' Bu yöntem mektubu tartışmaya açık hâle getirir.",
    tymm: ["SDB3.3. Sorumlu Karar Verme", "D1. Adalet", "OB4. Görsel Okuryazarlık"],
  },
  "MAN.4.4": {
    context:
      "Sınıf öğretmeni, sınıfın kullanabileceği sınırlı bütçeyi üç seçenek arasında değerlendirmek istiyor: okulun etkinlik panosuna alınacak bir yazıcı, sınıfın bahçesine dikilecek ağaçlar ya da sınıf gezisi için katılım payı. Öğrenciler kararın nasıl verileceğini birlikte planlıyor.",
    answer:
      "Mantıksal karar verme, amacın belirlenmesiyle başlar; ardından bilgi toplanır, alternatif önermeler oluşturulur, bu önermeler denetlenir ve denetim sonucuna dayalı bir seçim yapılır. Seçimden sonra kararın olası sonuçları üzerine düşünülür; karar, 'en çok hoşuma gittiği' için değil, gerekçesi denetlenebildiği için verilmiştir.",
    concepts: ["karar verme", "alternatif önermeler", "sonuçların yansıtılması"],
    components: [
      {
        step: "a",
        answer:
          "Amaç belirlenir: karar, 'sınıf için en yararlı olan nedir?' sorusunu çözecek bir yargı olarak tanımlanır ve 'yararlı' ölçütü somutlaştırılır (ders çalışmasına katkı, ortak kullanım süresi, sınıf içi eşitlik). Belirsiz bir amaçla başlayan karar sürecinde, sonunda hangi seçeneğin kazandığı belirlenemez.",
      },
      {
        step: "b",
        answer:
          "Bilgi toplanır: her seçenek için maliyet, kullanım süresi, kimlerin yararlanacağı ve sınıfta hangi sorunu çözeceği gibi ölçülebilir bilgiler derlenir. Bilgi, kararı 'hissetmekten' ayırmak için yazılı hâle getirilir; eksik bilgi noktaları özellikle işaretlenir.",
      },
      {
        step: "c",
        answer:
          "Alternatif önermeler oluşturulur: her seçenek, denetlenebilir biçimde ifade edilir ('Yazıcı alınırsa sınıfın etkinlik panosu aylık ortalama on beş saat kullanılabilir hâle gelir'). Her önerme, kendi öncülleri ve beklenen sonucuyla birlikte yazılır; böylece karar seçeneklerden birinin adını söylemekten ibaret kalmaz.",
      },
      {
        step: "ç",
        answer:
          "Oluşturulan önermeler mantıksal açıdan denetlenir: her seçeneğin dayandığı bilginin doğruluğu, çıkarımın geçerliliği ve sonucun hangi koşullarda gerçekleşeceği denetlenir. Denetimde bir seçeneğin çıkarımı geçersizse ya da öncülü doğrulanamıyorsa o seçenek 'şimdilik uygulanamaz' olarak işaretlenir.",
      },
      {
        step: "d",
        answer:
          "Denetim sonucuna dayalı seçim yapılır: seçenekler, hangisinin amaca en çok hizmet ettiği ve hangi koşullarda uygulanabileceği açıklanarak karşılaştırılır; seçim gerekçesi yazılır. Gerekçe 'bence daha güzel görünüyor' gibi bir tercih değil, denetimden geçmiş ölçütlere dayanır.",
      },
      {
        step: "e",
        answer:
          "Kararın sonuçları yansıtılır: kararın beklenen kazancı, beklenen olumsuzlukları ve kimlerin etkileneceği yazılır; ayrıca kararın hangi koşulda gözden geçirileceği de belirlenir. Yansıtma, kararı bitmiş bir iş değil, test edilebilir bir önerme hâline getirir.",
      },
    ],
    facts: [
      "Mantıksal karar verme, amacın belirlenmesi, bilgi toplanması, alternatif önermelerin oluşturulması ve denetimiyle yürür.",
      "Denetimde geçersiz çıkarıma dayanan bir seçenek, amaca uygun görünse de uygulanamaz olarak işaretlenir.",
    ],
    counter:
      "Mantıksal karar verme, beklenmeyen sonuçları ortadan kaldırmaz; en iyi denetimli karar bile öngörülmemiş bir sonuçla karşılaşabilir. Bu yüzden karar, sonuçları yansıtan ve gözden geçirilebilen bir süreç olarak kurulur.",
    alternative:
      "Kararın yalnızca oylanarak alınması da önerilebilir; oylama kararı hızlı ve adil görünür, ancak seçeneklerin gerekçesi karşılaştırılmadığı için sonraki tartışmalarda karar savunulabilir hâle gelir.",
    check:
      "Seçeneklerin her biri için 'hangi ölçüte göre değerlendiriliyor?' ve 'bu ölçüt nasıl ölçülüyor?' soruları sorulur. Ölçütü sayısallaştırılamayan bir seçenek, karşılaştırmada ağırlığı düşük seçenek olarak işaretlenir.",
    causal:
      "Amaç, bilgi, alternatif ve denetim sırasına göre kurulduğunda, kararın gerekçesi zincir hâlinde denetlenebilir olur; böylece karar kişisel tercihin sonucu olmaktan çıkıp ölçülebilir bir gerekçeye dayanır.",
    institution: "sınıf öğretmenliği, okul müdürlüğü ve veli birliği",
    solution:
      "Karar, 'amaç – ölçüt – seçenek – denetim sonucu – gerekçe' başlıklı beş satırlık bir karar tutanağına yazılır. Karar uygulandıktan sonra aynı tutanak gözden geçirilerek beklenen ve gerçekleşen sonuçlar karşılaştırılır.",
    tymm: ["SDB3.3. Sorumlu Karar Verme", "D16. Sorumluluk", "OB3. Finansal Okuryazarlık"],
  },
  "MAN.4.5": {
    context:
      "Mantık kulübü, koridor panosuna dört iddia yazmak istiyor: 'Bu sınıftaki bütün öğrenciler sınava girdi', 'Bu yılki bütün öğrenciler sınava girdi', 'Ali sınava girdi' ve 'Ali sınava girdiğine göre sınıftaki bütün öğrenciler sınava girdi'. Grup, dördüncü iddianın özelden özele kurulduğunu fark ediyor.",
    answer:
      "Günlük hayatta dört akıl yürütme biçimi kullanılır: parçadan bütüne, genelden genele, genelden özele ve özelden özele. Bu biçimler birbirine dönüştürülemez; özellikle özelden özele geçiş, kendisi bir özelden genele kurulumu gerektirdiği için koşulsuz olarak geçerli değildir.",
    concepts: ["parçadan bütüne", "genelden özele", "özelden özele"],
    components: [
      {
        step: "a",
        answer:
          "Parçadan bütüne ilişki kurulur: 'Sınıftaki kırk öğrencinin her biri sınava girdi' bilgisinden 'Sınıftaki bütün öğrenciler sınava girdi' sonucuna geçilir. Burada tek tek doğrulanan her parça bütünü oluşturur ve çıkarım geçerlidir.",
      },
      {
        step: "b",
        answer:
          "Genelden genele ilişki kurulur: 'Bu yılki bütün öğrenciler sınava girdi' bilgisinden 'Bu sınıftaki bütün öğrenciler sınava girdi' sonucu çıkarılır. Genel önerme, kendine uyan daha dar bir genel önermeyi kapsar ve bu geçiş geçerlidir.",
      },
      {
        step: "c",
        answer:
          "Genelden özele ilişki kurulur: 'Bu yılki bütün öğrenciler sınava girdi' bilgisinden 'Ali sınava girdi' sonucuna ulaşılır. Genel önerme, kapsamı içindeki tek bir durumu da içerdiği için bu geçiş geçerlidir.",
      },
      {
        step: "ç",
        answer:
          "Özelden özele ilişki kurulur ve sınırı gösterilir: 'Ali sınava girdi' bilgisinden 'Sınıftaki bütün öğrenciler sınava girdi' sonucu çıkarılamaz; tek bir özelden bütün özel bir sonuç kurulmuş olur. Özelden özel sonuçlar, aralarında bağ kurulduğunda geçerli olur; aksi hâlde çıkarım geçersizdir.",
      },
    ],
    facts: [
      "Parçadan bütüne ve genelden özele geçişler geçerlidir.",
      "Tek bir özelden bütün özele geçiş geçersizdir; aralarında bağ kurulmalıdır.",
    ],
    counter:
      "Genelden özele geçişte 'bütün' sözcüğünün kapsamı belirsizse geçiş geçerli olmaktan çıkar: 'bütün öğrenciler' ifadesi yalnızca bu okuldaki öğrencileri kastediyorsa, başka bir okulun öğrencisi bu kapsama girmez.",
    alternative:
      "Dört biçimi bir tablo hâlinde öğretmek yerine, her biçimin karşılığı gelen basit bir örnek kümesiyle çalışmak da önerilebilir; bu yaklaşım kuralları daha az soyut kılar.",
    check:
      "Her iddia için 'önceki bilgiden bu sonuç zorunlu olarak çıkıyor mu?' sorusu sorulur; çıkmıyorsa karşı bir durum kurulur. 'Ali girdi ama sınıftaki başka biri girmedi' gibi bir durum, dördüncü iddianın geçersizliğini gösterir.",
    causal:
      "Genel önermenin içermesi, genelden özele geçişi mümkün kılar; buna karşılık tek bir özel, genelin içeriğini belirlemediği için özelden özele kurulum koşullu olarak geçerlidir. Akıl yürütme biçiminin seçimi, eldeki bilginin kapsamıyla sonucun kapsamı arasındaki ilişkiye göre yapılır.",
    institution: "okul mantık kulübü ve sınıf duyuru panosu",
    solution:
      "Kulüp, panoya eklediği dört iddianın altına ayrı birer renkli etiket koyar ve etiketler şu soruyu taşır: 'Bu sonuç, yazının dayandığı bilgiden zorunlu olarak çıkıyor mu?' Böylece pano, bir ders aracına dönüşür.",
    tymm: ["SDB1.2. Kendini Düzenleme (Öz Düzenleme)", "D12. Sabır", "OB1. Bilgi Okuryazarlığı"],
  },
  "MAN.4.6": {
    context:
      "Okul dergisinin 'Sınava Hazırlık' yazısında şu ifadeler geçiyor: 'Ders çalışan öğrenci sınavda başarılı olur', 'Deren ders çalışmıyor' ve 'Deren sınavda başarılı oldu'. Yazı, bu cümlelerden hareketle 'çalışmanın başarıyla ilgisi yoktur' sonucuna varıyor. Editör, yazının mantıksal denetimini öğrencilere devrediyor.",
    answer:
      "Bir metin mantıksal açıdan denetlendiğinde önce metindeki yargılar önermelere dönüştürülür, sonra bu önermelere tutarlılık ve geçerlilik kuralları uygulanır. Denetim, metnin varmak istediği sonucun ona gerçekten bağlı olup olmadığını gösterir.",
    concepts: ["önermeye dönüştürme", "tutarlılık", "geçerlilik"],
    components: [
      {
        step: "a",
        answer:
          "Metindeki yargılar önermelere dönüştürülür: 'Ders çalışan öğrenci sınavda başarılı olur' ifadesi 'Bütün ders çalışan öğrenciler sınavda başarılı olur' biçiminde, 'Deren ders çalışmıyor' ve 'Deren sınavda başarılı oldu' ifadeleri de tek tek önerme olarak yazılır. Dönüştürme sırasında metinde geçen 'bazı', 'çoğu' gibi belirsizlikler açığa çıkar.",
      },
      {
        step: "b",
        answer:
          "Kurallar uygulanır: metindeki önermelerin bir arada tutarlı olup olmadığı ve bunlardan varılan sonucun geçerli olup olmadığı denetlenir. 'Ders çalışan öğrenci başarılı olur' öncelinden 'başarılı olmak için ders çalışmış olmak gerekir' sonucu çıkarılamaz; ders çalışmamış bir öğrencinin de başarılı olması mümkündür ve bu durum sonucun karşı örneğidir.",
      },
      {
        step: "c",
        answer:
          "Metin hakkında yargıda bulunulur: yazının varılan sonucu, metinde verilen bilgilerden geçerli biçimde çıkmadığı için reddedilir. Bu, metindeki önermelerin hepsinin yanlış olduğu anlamına gelmez; yalnızca sonuç ile dayanak arasındaki bağ kurulamaz, dolayısıyla yazının kanıt iddiası ayakta kalmaz.",
      },
    ],
    facts: [
      "'Ders çalışan öğrenci sınavda başarılı olur' öncelinden 'başarılı olan her öğrenci ders çalışmıştır' sonucu çıkmaz.",
      "Metinde verilen bilgilerden geçerli biçimde çıkmayan sonuç, metnin kanıt iddiasını ayakta tutmaz.",
    ],
    counter:
      "Bir metinde bulunan tek bir geçersiz çıkarım, metindeki bütün yargıları geçersiz kılmaz; denetim, metnin her önermesi ve her çıkarımı için ayrı ayrı yapılır.",
    alternative:
      "Metinleri denetlemek yerine yalnızca yazım ve dil düzeltmesiyle ilgilenmek de önerilebilir; ancak bu yaklaşım metnin kanıt gücü hakkında hiçbir bilgi vermez.",
    check:
      "Metin, önermelerine ayrılarak bir tablo hâline getirilir; her önermenin doğruluk değeri ve aralarındaki ilişkiler işaretlenir. Sonucun karşı örneği metinde ya da okul yaşamından bulunmaya çalışılır; karşı örnek bulunursa çıkarım geçersizdir.",
    causal:
      "Önermeye dönüştürme, metindeki genel ifadelerin gücünü görünür kılar; 'çalışan başarılı olur' ile 'başarılı olan çalışmıştır' ifadelerinin aynı olmadığı bu adımda ortaya çıkar. Bu görünürlük olmadan metinde bir hata bulunduğu ileri sürülemez.",
    institution: "okul dergisi editörlüğü ve dergi yayın kurulu",
    solution:
      "Editör, yazıyı yayımlamadan önce üç sütunlu bir denetim tablosu ister: 'Önerme', 'Bu önermeden hangi sonuç çıkıyor?', 'Çıkarım geçerli mi?'. Bu tablo derginin her sayısında standart hâle getirilir.",
    tymm: ["SDB3.2. Esneklik", "D6. Dürüstlük", "OB4. Görsel Okuryazarlık"],
  },
};
