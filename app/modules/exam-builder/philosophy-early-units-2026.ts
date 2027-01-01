import type { Level } from './philosophy-exam-case.ts';
import { appendGrade11ScenarioTasks } from './philosophy-grade11-scenario-pool-2026.ts';
import { reviewedEarlyTasks, reviewedCriterionDescriptions } from './philosophy-reviewed-pairs-2026.ts';
import { grade11Units, grade11CriterionDescriptions, WRITING_CRITERION_LABELS, REVIEW_WRITING_FIRST_LABELS } from './philosophy-grade11-units-2026.ts';
import { grade11Unit1Pooled } from './philosophy-grade11-unit1-pool-2026.ts';
import { grade11Unit2 } from './philosophy-grade11-unit2-2026.ts';
import { grade11Unit2Pooled } from './philosophy-grade11-unit2-pool-2026.ts';
import { grade11Unit3InquiryPooled } from './philosophy-grade11-unit3-pool-2026.ts';
import { grade10Unit11Extras } from './philosophy-grade10-unit1-pool-2026.ts';
import { grade10Unit22Extras } from './philosophy-grade10-unit22-pool-2026.ts';
import { grade11Unit32Extras } from './philosophy-grade11-unit32-pool-2026.ts';
import { grade11Unit3 } from './philosophy-grade11-unit3-2026.ts';
import { grade11Unit4 } from './philosophy-grade11-unit4-2026.ts';
import { grade11Unit5 } from './philosophy-grade11-unit5-2026.ts';
import { grade11Unit6 } from './philosophy-grade11-unit6-2026.ts';
import { grade10Unit21Extras } from './philosophy-grade10-unit2-pool-2026.ts';

// Özgün öğretmen örnekleri. Bileşen sırası 2026 programının 14 ve 19. sayfalarıyla eşlenir.
// Her bileşenin kendi metni ve yanıt kanıtları vardır; ünite anahtar kelimelerinden anahtar üretilmez.
// `tasks` varsa görev bankası bileşene özel yazılmıştır (10 görev, her düzeyde 2); genel şablon kullanılmaz.
export type Focus = { context: string; focus: string; evidence: [string, string]; inference: string; limit: string; example: string; tasks?: Task[] };
// FEL.11.3.2: tarihsel okuma bankası + bileşen başına 30 özgün görevlik havuz.
// Erken ünite havuzları onay kapısına tabi değildir (10.2.1 ve 11.3.1 havuzlarıyla aynı durum).
const grade11Unit32Pooled: Record<string, Focus[]> = {
  'FEL.11.3.2': withExtraTasks(grade11Unit3['FEL.11.3.2'], grade11Unit32Extras),
};
export const earlyUnits: Record<string, Focus[]> = {
  ...grade11Units,
  ...grade11Unit1Pooled,
  ...grade11Unit2,
  ...grade11Unit2Pooled,
  ...grade11Unit3,
  ...grade11Unit3InquiryPooled,
  ...grade11Unit32Pooled,
  ...grade11Unit4,
  ...grade11Unit5,
  ...grade11Unit6,
  'FEL.10.1.1': withExtraTasks([
    { context: 'Bir öğrenci felsefeyi “bilgeliği arama”, arkadaşı ise “kabullerimizi gerekçeleriyle sorgulama” olarak tanımlar. İlk öğrenci, insanın nasıl yaşaması gerektiğini anlamaya çalışmanın önemini vurgular. İkinci öğrenci, doğru kabul edilen görüşlerin hangi gerekçelere dayandığını sorgulamanın önemini vurgular. İki öğrenci bu etkinliklerin birbiriyle ilişkili olabileceğini kabul eder; ancak felsefeyi tanımlarken farklı yönlere ağırlık verir.', focus: 'felsefenin anlamı ve ortak tanımın imkânı', evidence: ['Birinci tanım, nasıl yaşamak gerektiğini anlamaya yönelik bilgelik arayışına ağırlık verir.', 'İkinci tanım, kabullerin gerekçelerini sorgulamaya ağırlık verir. Bu yönler birbirini dışlamaz.'], inference: 'Farklı kişilerin felsefenin farklı yönlerini öncelikli görmesi, herkesin kabul edeceği ortak bir tanım üzerinde uzlaşmayı güçleştirebilir.', limit: 'Vurgu farklılığı ortak tanımın imkânsız olduğunu kanıtlamaz; iki yönü birleştiren bir öneri de tek başına herkesin uzlaşacağını göstermez.', example: 'Felsefe, insanın kendisi ve dünya hakkındaki kabullerini gerekçeleriyle sorguladığı bir bilgelik arayışıdır.' },
    { context: 'Bir çalışma kâğıdında Hint ve Çin geleneklerinde yaşam ve düzen, Antik Yunan geleneğinde doğa ve varlık, Türk-İslam geleneğinde akıl ve bilgi üzerine tartışmalar bulunduğu yazılıdır. Aynı kâğıtta bu tartışmaların ticaret yolları üzerindeki şehirlerde ve farklı görüşlerin bir arada dinlendiği ortamlarda sürdüğü, bazı dönemlerde ise aynı şehirlerde yeni bir düşünce üretilmediği belirtilir. Bir öğrenci “Felsefe ticaret yapılan yerlerde doğar” der.', focus: 'felsefi düşüncenin özellikleri ve tarihsel gelişimi', evidence: ['Farklı gelenekler farklı soruları öne çıkarır; felsefe tek bir kültüre indirgenemez.', 'Ticaret yollarındaki şehirler ve tartışma ortamları düşüncenin gelişmesini kolaylaştırmış olabilir; ancak aynı şehirlerde yeni düşüncenin üretilmediği dönemler de vardır.'], inference: 'Tarihsel gelişimi tek koşulla değil, birden fazla koşulun birlikte etkisiyle ele almak gerekir.', limit: 'Ticaret ve tartışma ortamının felsefenin tek nedeni olduğu iddiası, metindeki dönemsel istisnalarla desteklenmez.', example: 'Ticaret yoluyla farklı görüşlerle karşılaşan kişiler, kendi kabullerini yeniden sorgulayabilir; bu örnek coğrafya kadar kültürel etkileşimin de önemini gösterir.' },
    { context: 'Öğrenciler üç soruyu karşılaştırır: “Kütüphane kaçta kapanıyor?”, “Bilgi sahibi olmak insanı bilge yapar mı?” ve “Bu hafta en çok ödünç alınan kitap hangisi?” Bir öğrenci, üçüncü sorunun cevabını bulmak zor olduğu için onun felsefi olduğunu söyler. Kütüphaneci, üçüncü sorunun ödünç kayıtlarına bakılarak cevaplanabileceğini belirtir.', focus: 'felsefi sorunun özellikleri ve felsefi soru sorma', evidence: ['Kapanış saati ve ödünç alınan kitap soruları kayıtlara bakılarak, olgusal bilgiyle cevaplanır.', 'Bilgi-bilgelik sorusu kayıtlarla cevaplanmaz; bilgi ve bilgelik kavramlarının anlamını ve ilişkisini sorgulamayı gerektirir.'], inference: 'Felsefi sorular olgusal kayıtla değil, temel kavram ve kabullerin sorgulanmasıyla cevaplanır.', limit: 'Bir sorunun cevabının bulunmasının zor olması, onu tek başına felsefi yapmaz.', example: 'Bir bilgiyi doğru kabul etmemizi sağlayan nedir? Bu soru bilginin dayanağını sorgular; yalnız bir bilgi istemez.' },
    { context: 'Bir bilim insanı suyun hangi koşullarda kaynadığını deneyle araştırır. Bir sanatçı suyu bir resimde yalnızlığın simgesi olarak işler. Bir inanan suyu dinî bir arınma pratiğiyle ilişkilendirir. Bir öğrenci “Bilim ve sanat zaten her şeyi açıklıyor, felsefeye gerek yok” der.', focus: 'felsefenin bilim, din ve sanatla ilişkisi', evidence: ['Bilim deney ve gözlemle olguları, sanat yorum ve ifadeyle anlamı, din inanç ve pratikle bağlılığı öne çıkarır.', 'Bu etkinlikler kendi dayanaklarını sorgulamaz: kanıtın ne sayılacağı, anlamın nasıl oluştuğu ve inancın nasıl temellendirildiği felsefi sorulardır.'], inference: 'Felsefe bu alanların yerini almaz; onların dayanak, yöntem ve anlam iddialarını eleştirel olarak sorgular.', limit: 'Bu örneklerden bilim, sanat veya dinin değersiz olduğu ya da felsefenin onların yerini aldığı sonucu çıkarılamaz.', example: 'Bir eserin güzel sayılmasının dayanaklarını sormak sanatla ilişkili felsefi bir sorudur; resmi yapmakla aynı etkinlik değildir.' },
    { context: 'Bir öğrenci sosyal medyada yaygın bir iddiayı hemen paylaşmak yerine kaynağını ve gerekçelerini sorgular. Sınıfta farklı görüşleri dinleyen öğrenciler ortak karar almadan önce gerekçeleri karşılaştırır; tartışma bir ders saatini aşar ve sınıf yine de tek bir öneride birleşemez. Bir öğrenci bu tartışmanın zaman kaybı olduğunu söyler.', focus: 'felsefenin bireysel ve toplumsal işlevleri', evidence: ['Kaynağı ve gerekçeyi sorgulamak kişinin kendi yargısını gözden geçirmesini sağlar.', 'Gerekçeleri karşılaştırmak ortak kararın dayanaklarını görünür kılar, ancak uzlaşmayı garanti etmez.'], inference: 'Felsefi sorgulama bireysel yargıyı ve toplumsal diyaloğu geliştirebilir; yararı hızlı uzlaşmayla ölçülmemelidir.', limit: 'Sorgulama her zaman hızlı uzlaşma veya kesin doğru karar garantisi vermez.', example: 'Sınıf kurallarının adil olup olmadığını gerekçeleriyle tartışmak hem bireysel yargıyı hem ortak yaşam kararını geliştirebilir.' },
  ], grade10Unit11Extras),
  'FEL.10.2.1': withExtraTasks([
    { context: 'Bir öğrenci önceden yalnız “üzgünüm” derken hayal kırıklığı ve kaygı sözcüklerini öğrendikten sonra duygularını daha ayrıntılı ayırır. Buna karşılık bir bisikletçi, her hareketini sözcüklere dökmeden dengeyi ayarlar. Bir arkadaşları “Sözcüğü olmayan şeyi düşünemeyiz” der.', focus: 'düşünme ve dil arasındaki nedensel ilişkiler', evidence: ['Yeni sözcükler duyguların ayrılmasını ve ifade edilmesini kolaylaştırabilir.', 'Bisiklet örneği bazı işlemlerin sözel anlatım olmadan yürütülebildiğini gösterir.'], inference: 'Dil düşüncenin ayrıntılandırılmasına katkı sağlayabilir; her düşünme işleminin sözcüklere bağlı olduğu sonucu bu örneklerden çıkarılamaz.', limit: 'Bir öğrenci örneği ve bir bisiklet örneği, bütün düşünmenin sözcüklere bağlı olduğunu ya da olmadığını kanıtlamaz.', example: 'Adil ile eşit sözcüklerinin ayrımını öğrenen bir öğrenci, herkese aynı davranmanın her durumda adil olmayabileceğini daha açık ifade edebilir.' },
    { context: 'Bir grup “eşit” ve “adil” sözcüklerini ayırınca okul kaynaklarının dağıtımı hakkındaki görüşlerini daha açık yazar. Bir öğrenci şemasında düşündüğü ayrımı anlatabilmek için cümlelerini yeniden kurar. Cümleleri kurarken şemada eksik bir ayrıntıyı fark eder ve şemasını değiştirir. Bir arkadaşı “Düşünce önce gelir, dil yalnız onu taşır” der.', focus: 'düşünme ve dil ilişkisine yönelik uyumlu bir bütün oluşturma', evidence: ['Kavram ayrımı yargıların daha açık kurulmasına yardımcı olur.', 'Şemada düşünülen ayrım cümle seçimini yönlendirmiş, cümle kurma çabası da şemanın değiştirilmesine katkı sağlamıştır.'], inference: 'Bu örnekte düşüncede fark edilen ayrım ifade seçimini yönlendirir; dilsel ifade çabası da düşüncenin yeniden düzenlenmesine katkıda bulunabilir.', limit: 'Karşılıklı ilişkiyi göstermek, dilin ya da düşüncenin tek belirleyici olduğunu kanıtlamaz.', example: 'Bir öğrenci problemi önce çizimle tasarlar, sonra sözcüklerle açıklar ve arkadaşının sorusuyla çizimini düzeltir; ilişki tek yönlü değildir.' },
  ], grade10Unit21Extras),
  'FEL.10.2.2': withExtraTasks([
    { context: 'Bir gün “Bütün okul kitapları kayıtlıdır” ve “Bu atlas bir okul kitabıdır” denir; bunlardan “Bu atlas kayıtlıdır” sonucuna ulaşılır. Başka bir kişi aynı atlas için “Bu atlas hem kayıtlıdır hem kayıtlı değildir” der. Bir öğrenci ise “Bu atlas kayıtlıdır, çünkü sınıfta herkes öyle düşünüyor” der.', focus: 'mantık ve argümantasyonun temel kavramları', evidence: ['İlk iki ifade öncül, atlasın kayıtlı olduğu yargısı sonuçtur; çıkarım tümdengelimdir.', 'Aynı atlasın hem kayıtlı hem kayıtsız olduğunu söylemek çelişkidir; çok kişinin kabul etmesi bir yargıyı doğru kılmaz.'], inference: 'Argümanın değerlendirilmesinde öncül, sonuç, çıkarım ilişkisi ve tutarlılık ayrı ayrı incelenmelidir.', limit: 'Geçerli çıkarım öncüllerin gerçekte doğru olduğunu tek başına kanıtlamaz.', example: 'Bütün memeliler omurgalıdır; yunus memelidir; öyleyse yunus omurgalıdır. İlk iki yargı öncül, son yargı sonuçtur.' },
    { context: 'Sınıf temsilcisi şöyle der: “Bu hafta kütüphaneye yalnız kulüp üyeleri girebilir. Deniz kulüp üyesi değildir. Bu nedenle Deniz bu hafta kütüphaneye giremez.” Deniz’in bir arkadaşı bunu duyunca “Demek ki Deniz hiçbir zaman kütüphaneye giremez” der.', focus: 'ifadeleri bağlamını koruyarak öncül ve sonuca ayırma', evidence: ['Öncül 1: Bu hafta kütüphaneye girebilen herkes kulüp üyesidir.', 'Öncül 2: Deniz kulüp üyesi değildir. Sonuç: Deniz bu hafta kütüphaneye giremez.'], inference: 'Sonuç iki öncülden çıkar; zaman sınırlaması öncül ve sonuçta korunmalıdır.', limit: 'Deniz hiçbir zaman kütüphaneye giremez sonucu metni aşar; kulüp üyesi olmak tek başına giriş garantisi olarak da verilmemiştir.', example: 'P1: Bu hafta giriş için üyelik gereklidir. P2: Deniz üye değildir. C: Deniz bu hafta giremez.' },
    { context: 'Bir duyuruda “Yağış olursa cuma günkü açık hava etkinliği salona alınacak; yağış olmazsa bahçede yapılacak” yazılıdır. Bir öğrenci duyuruyu “Etkinlikler salonda yapılacak” diye özetler.', focus: 'ifadeleri anlamını değiştirmeden nesnel biçimde yeniden ifade etme', evidence: ['Yağış koşulunda cuma günkü etkinliğin yeri salondur.', 'Yağış olmaması koşulunda aynı etkinliğin yeri bahçedir.'], inference: 'Yeniden ifade, koşulu, zamanı ve kapsamı korumalı; yorum veya yeni iddia eklememelidir.', limit: 'Etkinlik iptal edilir veya bütün etkinlikler salondadır ifadeleri özgün anlamı değiştirir.', example: 'Cuma günkü etkinlik, yağışlı havada salonda, yağışsız havada bahçede gerçekleştirilecektir.' },
  ], grade10Unit22Extras),
};

export type Task = { level: Level; stem: string; key: string; criteria: [string, string, string]; responseFormat?: 'extended'; context?: string };
// Aytekin YILMAZ, 13 Ekim 2026: aşağıdaki üç yeni içeriğe açık öğretmen onayı verdi.
export const grade11ContentApproval = {
  approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-10-13',
  outcomes: ['FEL.11.3.2', 'FEL.11.4.1', 'FEL.11.4.2'],
} as const;
// Aytekin YILMAZ, 15 Ekim 2026: 5–6. ünite görev bankalarını açıkça onayladı.
// Onay, #210–#211 ile doğrulanan içerikleri (FEL.11.6.2 a hak güvencesi bankası dâhil) kapsar.
export const grade11FinalUnitsContentApproval = {
  approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-10-15',
  outcomes: ['FEL.11.5.1', 'FEL.11.5.2', 'FEL.11.6.1', 'FEL.11.6.2'],
} as const;
// İnceleme üreticisi aynı onaylı görev bankasını kullanır.
export const reviewUnits: Record<string, Focus[]> = { ...earlyUnits, ...grade11Unit3, ...grade11Unit3InquiryPooled, ...grade11Unit32Pooled, ...grade11Unit4, ...grade11Unit5, ...grade11Unit6 };
// Mevcut görev bankalarının tamamı için öğretmen içerik onayı kaydedilmiştir.
export const pendingPhilosophyOutcomes: readonly string[] = [];
// 10. sınıf görev havuzu genişletmeleri (case `pool`) çıktı düzeyinden ayrı onay ister.
// Kapı çıktı düzeyinde değil havuz düzeyindedir: onaylanmamış havuz üretime hiç girmez, onaylı
// mevcut 10 şablon görev korunur. Kayıt, öğretmen havuzu inceleyip onayladığında doldurulur.
// Boş bırakılmış bir çıktının havuzu taslaktır ve öğrenciye sunulamaz.
// #235 (philosophy-grade10-unit3-pool-2026.ts) bu kayıt olmadan üretime bağlandı; kapı #236'da eklendi.
// Aytekin YILMAZ, 17 Ekim 2026: FEL.10.3.1 havuzunu (4 bileşen × 30 görev, #235) #237 düzeltmelerinin ardından açıkça onayladı.
// 12 Aralık 2026: FEL.10.3.1 havuzunun tırnak düzeltmesi (63 görevde uzun uydurma alıntının dolaylı
// anlatıma çevrilmesi; inceleme kaydı: docs/quality/grade10-unit3-1-pool-quote-fix-20261212.md)
// öğretmen tarafından incelendi ve onay yenilendi. Aynı gün kuralı gereği canlı işaret defterine
// ikinci tarih yazılmaz; kanıt doğrudan ölçümle (canlı pakette kaydın bulunması) verilir.
export const grade10PoolContentApproval: Readonly<Record<string, { approvedBy: string; approvedAt: string }>> = {
  'FEL.10.3.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  // 9 Aralık 2026: FEL.10.4.1 ve FEL.10.6.1 havuzları (her biri 4 bileşen × 30 özgün görev) öğretmen
  // tarafından incelendi ve onaylandı. Kayıt açılınca bu çıktılarda A/B kapasitesi 2'den 8'e çıkar.
  'FEL.10.4.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-09' },
  'FEL.10.6.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-09' },
  // 10 Aralık 2026: FEL.10.5.1 (ahlak felsefesi) havuzu (4 bileşen × 30 özgün görev) öğretmen
  // tarafından incelendi ve onaylandı. Kayıt açılınca bu çıktıda A/B kapasitesi 2'den 8'e çıkar.
  'FEL.10.5.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-10' },
  // 10 Aralık 2026: FEL.10.7.1 (siyaset felsefesi) havuzu (4 bileşen × 30 özgün görev; taslak PR #313)
  // öğretmen tarafından incelendi ve onaylandı. Kayıt açılınca bu çıktıda A/B kapasitesi 2'den 8'e çıkar.
  'FEL.10.7.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-10' },
  // 12 Aralık 2026: FEL.10.8.1 (din felsefesi) havuzu (4 bileşen × 30 özgün görev; inceleme kaydı:
  // docs/quality/grade10-unit8-1-pool-20261212.md) öğretmen tarafından incelendi ve onaylandı.
  // Kayıt açılınca bu çıktıda A/B kapasitesi 2'den 8'e çıkar.
  'FEL.10.8.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  // 12 Aralık 2026: FEL.10.9.1 (bilim felsefesi) havuzu (4 bileşen × 30 özgün görev; inceleme kaydı:
  // docs/quality/grade10-unit9-1-pool-20261212.md) öğretmen tarafından incelendi ve onaylandı.
  // Kayıt açılınca bu çıktıda A/B kapasitesi 2'den 8'e çıkar.
  'FEL.10.9.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
};
// Vaka (çıktı metni) onayı, görev havuzu onayından AYRI bir kayıttır: vaka üretime bağlıdır, havuz
// görevleri ise yukarıdaki kapıya tabidir. İkisi birbirinin yerine geçmez; ikisi de açıkça onaylanır.
// 8 Aralık 2026: FEL.10.4.1 (bilgi felsefesi) ve FEL.10.6.1 (estetik ve sanat felsefesi) vakaları,
// dosya başındaki "ÖĞRETMEN İNCELEMESİ BEKLİYOR" notuyla birlikte incelendi ve onaylandı.
// 9 Aralık 2026: FEL.10.5.1 (ahlak felsefesi) vakası, inceleme paketi (docs/quality/
// grade10-case-review-10-5-20261209.md) üzerinden incelendi ve onaylandı.
export const grade10CaseContentApproval: Readonly<Record<string, { approvedBy: string; approvedAt: string }>> = {
  'FEL.10.4.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-08' },
  'FEL.10.5.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-09' },
  'FEL.10.6.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-08' },
  // 10 Aralık 2026: FEL.10.7.1 (siyaset felsefesi) vakası, inceleme paketi (docs/quality/
  // grade10-case-review-10-7-20261210.md) üzerinden incelendi ve onaylandı. Kayıt açılınca
  // bu çıktının A/B kapasitesi değişmez: havuz onayı ayrı bir kayıttır.
  'FEL.10.7.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-10' },
  // 11 Aralık 2026: FEL.10.8.1 (din felsefesi) ve FEL.10.9.1 (bilim felsefesi) vakaları, inceleme
  // paketleri (docs/quality/grade10-case-review-10-8-20261210.md ve grade10-case-review-10-9-20261210.md)
  // üzerinden incelendi ve onaylandı. Kayıt açılınca bu çıktıların A/B kapasitesi değişmez:
  // havuz onayı ayrı bir kayıttır.
  'FEL.10.8.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-11' },
  'FEL.10.9.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-11' },
};
// Mevcut görevlerin düzeyleri ve konumları korunur; ortak metinde iki etki yönü açıklaştırılır; havuz görevleri sona eklenir.
function withExtraTasks(focuses: Focus[], extras: Task[][]): Focus[] {
  return focuses.map((focus, i) => ({ ...focus, tasks: [...earlyUnitTasks(focus), ...(extras[i] ?? [])] }));
}
// Saf jenerik şablon bankası: hiçbir özel geçersiz kılma uygulanmamış 10 şablon görev.
// Envanter betiğinin karşılaştırma tabanı budur (scripts/inventory-early-exam-templates.mjs):
// odak başına özgün görevler ve incelenmiş çiftler bu tabanın DIŞINDA tutulur. Aksi hâlde
// envanter, özgün görevleri "jenerik" diye sayar ve olmayan bir bekleyen iş sürer.
export function genericEarlyUnitTasks(f: Focus): Task[] {
  const [a, b] = f.evidence;
  return [
    { level: 'understand', stem: `Metinde ${f.focus} hakkında verilen iki temel bilgiyi kendi cümlelerinizle açıklayınız.`, key: `${a} ${b}`, criteria: ['Birinci bilginin doğru açıklanması', 'İkinci bilginin doğru açıklanması', 'Anlamın ve bağlamın korunması'] },
    { level: 'understand', stem: `Metindeki ${f.focus} konusunu bir cümlede özetleyiniz; özeti destekleyen bir ifadeyi belirtiniz.`, key: `${f.inference} Dayanak örneği: ${a}`, criteria: ['Konunun doğru özetlenmesi', 'Uygun metin dayanağının belirtilmesi', 'Özet ve dayanağın ilişkilendirilmesi'] },
    { level: 'apply', stem: `${f.focus} konusunu şu örneğe uygulayarak metinle bağlantısını açıklayınız: ${f.example}`, key: `Örnek bağlantısı: ${f.example} Metindeki ilişki: ${f.inference}`, criteria: ['Örnekte ilgili ilişkinin belirlenmesi', 'Metindeki bilgiyle doğru bağlantı kurulması', 'Bağlantının açıklanması'] },
    { level: 'apply', stem: `Metindeki ${f.focus} konusunu açıklayan farklı bir günlük yaşam örneği veriniz ve bağlantıyı belirtiniz.`, key: `Örnek: ${f.example} Kabul: aynı ilişkiyi doğru gösteren farklı örnekler de kabul edilir. ${f.inference}`, criteria: ['Konuya uygun örnek', 'Örnekte ilişkinin doğru gösterilmesi', 'Metinle bağlantının açıklanması'] },
    { level: 'analyze', stem: `Metinde ${f.focus} için verilen iki bilgiyi ayırınız ve aralarındaki ilişkiyi çözümleyiniz.`, key: `Bilgi 1: ${a} Bilgi 2: ${b} İlişki: ${f.inference}`, criteria: ['Birinci bilginin doğru ayrılması', 'İkinci bilginin doğru ayrılması', 'İlişkinin gerekçeli çözümlenmesi'] },
    { level: 'analyze', stem: `Metinde ${f.focus} bakımından hangi sonuca ulaşılabilir? Bu sonucun dayanaklarını ve metinden çıkarılamayacak bir yargıyı ayırınız.`, key: `Sonuç: ${f.inference} Dayanaklar: ${a} ${b} Sınır: ${f.limit}`, criteria: ['Metinle uyumlu sonuç', 'Sonucun dayanaklarının gösterilmesi', 'Çıkarım sınırının doğru ayrılması'] },
    { level: 'evaluate', stem: `“${f.inference}” yargısını metindeki dayanakları ve sınırları açısından değerlendiriniz.`, key: `Dayanaklar: ${a} ${b} Sınır: ${f.limit} Bu sınırı koruyan gerekçeli değerlendirmeler kabul edilir.`, criteria: ['Destekleyici kanıtın doğru kullanımı', 'Sınırın doğru değerlendirilmesi', 'Gerekçeli değerlendirme yargısı'] },
    { level: 'evaluate', stem: `${f.focus} hakkında metnin izin verdiği sonuçla aşırı genellemeyi ayırarak gerekçeli bir değerlendirme yapınız.`, key: `Desteklenen yargı: ${f.inference} Aşırı genellemenin sınırı: ${f.limit}`, criteria: ['Desteklenen yargının belirlenmesi', 'Aşırı genellemenin ayırt edilmesi', 'Ayrımın gerekçelendirilmesi'] },
    { level: 'create', stem: `${f.focus} konusunda yeni bir soru ve bu soruya gerekçeli bir yanıt oluşturunuz.`, key: `Örnek soru: ${f.focus} hangi dayanaklarla açıklanabilir? Örnek yanıt: ${f.inference} Çünkü ${a} ${b} Konuya uygun farklı sorular ve gerekçeli yanıtlar kabul edilir.`, criteria: ['Konuya uygun yeni soru', 'Soruya cevap veren tutarlı yanıt', 'Yanıtın gerekçelendirilmesi'] },
    { level: 'create', stem: `${f.focus} konusunu gösteren yeni bir kısa durum yazınız; durumun hangi ilişkiyi gösterdiğini açıklayınız.`, key: `Örnek durum: ${f.example} Gösterdiği ilişki: ${f.inference} Aynı ilişkiyi doğru kuran özgün durumlar kabul edilir.`, criteria: ['İlişkiye uygun özgün durum', 'Durumda ilişkiyi gösteren öğeler', 'İlişkinin doğru açıklanması'] },
  ];
}

export function earlyUnitTasks(f: Focus): Task[] {
  if (f.tasks) return f.tasks.map(task => ({ ...task, stem: task.stem.charAt(0).toLocaleUpperCase('tr') + task.stem.slice(1) }));
  const tasks: Task[] = genericEarlyUnitTasks(f);
  const [a, b] = f.evidence;

  const analysis: Record<string, [string, string]> = {
    'felsefenin anlamı ve ortak tanımın imkânı': ['İki tanımın farklı yönlere verdiği ağırlığı karşılaştırınız; bu vurgu farklılığını ortak tanım üzerinde uzlaşma güçlüğüyle ilişkilendirerek çözümleyiniz.', 'İki örnekten hareketle felsefe için ortak bir çerçeve önerilebilir mi? Önerinizin dayandığı yargıyı ve metinden çıkarılamayacak sonucu ayırınız.'],
    'felsefi düşüncenin özellikleri ve tarihsel gelişimi': ['Metindeki geleneklerin soru çeşitliliği ile şehir ve tartışma ortamı bilgisini felsefenin gelişimi bakımından ilişkilendirerek çözümleyiniz.', '“Felsefe ticaret yapılan yerlerde doğar” iddiasının metindeki hangi bilgilerle sınırlandığını ve neden tek neden iddiası olarak kabul edilemeyeceğini çözümleyiniz.'],
    'felsefi sorunun özellikleri ve felsefi soru sorma': ['Metindeki üç sorunun cevaplanma biçimlerini karşılaştırarak hangisinin felsefi olduğunu gerekçelendirerek çözümleyiniz.', 'Öğrencinin “cevabı zor olduğu için felsefidir” yargısını metindeki üç soru üzerinden değerlendirerek sınırını belirleyiniz.'],
    'felsefenin bilim, din ve sanatla ilişkisi': ['Bilim, sanat ve din örneklerinin dayandığı yöntemleri ayırarak felsefi sorgulamanın bu alanlara hangi bakımdan yöneldiğini çözümleyiniz.', '“Bilim ve sanat her şeyi açıklıyor, felsefeye gerek yok” yargısının metindeki örneklerle hangi bakımdan sınırlandığını çözümleyiniz.'],
    'felsefenin bireysel ve toplumsal işlevleri': ['Kaynak sorgulama ile ortak karar tartışmasını felsefenin bireysel ve toplumsal işlevleri bakımından ayırarak çözümleyiniz.', '“Tartışma uzlaşmayla bitmedi, bu yüzden sorgulama yararsızdır” yargısındaki çıkarımı metne dayanarak çözümleyiniz; sorgulamanın yine de sağladığı katkıyı belirtiniz.'],
    'düşünme ve dil arasındaki nedensel ilişkiler': ['Duygu sözcüklerini öğrenme ve bisiklet örneklerinin “Sözcüğü olmayan şeyi düşünemeyiz” iddiasını hangi bakımdan desteklediğini ya da sınırladığını çözümleyiniz.', 'Dilin düşünceyi ayrıntılandırdığı yargısıyla bütün düşünmenin dile bağlı olduğu yargısını metindeki örneklere dayanarak ayırınız.'],
    'düşünme ve dil ilişkisine yönelik uyumlu bir bütün oluşturma': ['Kavramları ayırma ve şemayı cümleye dönüştürme örneklerini birbiriyle ilişkilendirerek düşünme-dil ilişkisi hakkında uyumlu bir yargı oluşturunuz.', '“Düşünce önce gelir, dil yalnız onu taşır” yargısını metindeki örneklere dayanarak değerlendiriniz; tek yönlü ilişkinin neyi açıklayamadığını belirtiniz.'],
    'mantık ve argümantasyonun temel kavramları': ['Atlas örneğindeki öncülleri ve sonucu ayırınız; çıkarım türünü ve çelişkili ifadeyi belirleyiniz. Çıkarımın geçerliliği ile “sınıfta herkes öyle düşünüyor” gerekçesini karşılaştırarak aradaki farkı açıklayınız.', 'Atlas argümanının geçerliliği ile “sınıfta herkes öyle düşünüyor” gerekçesinin dayanağını karşılaştırarak aradaki farkı çözümleyiniz.'],
    'ifadeleri bağlamını koruyarak öncül ve sonuca ayırma': ['Temsilcinin sözünü iki öncül ve bir sonuç olarak yeniden düzenleyiniz.', 'Arkadaşın “hiçbir zaman giremez” sonucunun temsilcinin sözünü hangi bakımdan aştığını öncül-sonuç ilişkisi üzerinden açıklayınız.'],
    'ifadeleri anlamını değiştirmeden nesnel biçimde yeniden ifade etme': ['Duyurudaki iki koşullu ilişkiyi ayırınız ve kendi cümlelerinizle yeniden yazınız.', 'Öğrencinin “Etkinlikler salonda yapılacak” özetini özgün duyuruyla karşılaştırınız; kaybolan koşulu ve değişen kapsamı belirtiniz.'],
  };
  const analysisCriteria: Record<string, [string, string, string]> = {
    'felsefenin anlamı ve ortak tanımın imkânı': ['Birinci tanımın bilgelik yöneliminin belirlenmesi', 'İkinci tanımın gerekçeli sorgulama yöneliminin belirlenmesi', 'Vurgu farklılığının uzlaşma güçlüğüyle ilişkilendirilmesi'],
    'felsefi düşüncenin özellikleri ve tarihsel gelişimi': ['Gelenekler arası soru çeşitliliğinin açıklanması', 'Şehir ve tartışma ortamının etkisi ile dönemsel istisnanın ilişkilendirilmesi', 'Gelişimin tek nedene indirgenemeyeceğinin gösterilmesi'],
    'felsefi sorunun özellikleri ve felsefi soru sorma': ['Saat ve ödünç sorularının olgusal niteliğinin ayrılması', 'Bilgi-bilgelik sorusunun kavramsal niteliğinin gerekçelendirilmesi', 'Cevap güçlüğünün tek ölçüt olamayacağının gösterilmesi'],
    'felsefenin bilim, din ve sanatla ilişkisi': ['Üç alanın yöntem ve dayanaklarının ayrılması', 'Felsefi sorgulamanın bu dayanaklara yönelişinin açıklanması', 'Felsefenin yerine geçme değil eleştirel yaklaşma ilişkisinin kurulması'],
    'felsefenin bireysel ve toplumsal işlevleri': ['Kaynak sorgulamanın bireysel işlevinin açıklanması', 'Gerekçe karşılaştırmanın toplumsal işlevinin açıklanması', 'Uzlaşma ile yarar arasındaki ayrımın gerekçelendirilmesi'],
    'düşünme ve dil arasındaki nedensel ilişkiler': ['Sözcüklerin düşünceyi ayrıntılandırma etkisinin açıklanması', 'Bisiklet örneğinin sözel olmayan yönünün ayrılması', 'Bütün düşünmeyi dile indirgemeden ilişki kurulması'],
    'düşünme ve dil ilişkisine yönelik uyumlu bir bütün oluşturma': ['Kavram ayrımının düşünceyi düzenleme etkisinin açıklanması', 'Şemanın değişmesinin ifade etmenin düşünceyi etkilediğini gösterdiğinin belirtilmesi', 'Tek yönlü iddianın sınırının gösterilerek karşılıklı ilişkinin kurulması'],
    'mantık ve argümantasyonun temel kavramları': ['Atlas argümanındaki öncül ve sonucun ayrılması', 'Tümdengelim ve çelişki örneğinin doğru belirlenmesi', 'Geçerlilik ile çoğunluk kabulünün gerekçe olarak ayrılması'],
    'ifadeleri bağlamını koruyarak öncül ve sonuca ayırma': ['Giriş için üyelik gerektiren birinci öncülün doğru yazılması', 'Denizin üye olmadığı ikinci öncülün doğru yazılması', 'Bu hafta giremeyeceği sonucunun bağlamı korunarak yazılması'],
  };
  if (analysisCriteria[f.focus]) tasks[4].criteria = analysisCriteria[f.focus];
  const stems = analysis[f.focus];
  if (stems) {
    tasks[4].stem = stems[0]; tasks[5].stem = stems[1];
    if (f.focus === 'ifadeleri bağlamını koruyarak öncül ve sonuca ayırma') {
      tasks[4].key = `Örnek düzenleme: ${f.example} Ayrıntı: ${a} ${b}`;
    }
    if (f.focus === 'ifadeleri anlamını değiştirmeden nesnel biçimde yeniden ifade etme') {
      tasks[4].key = `Örnek yeniden ifade: ${f.example} Korunan koşullar: ${a} ${b}`;
      tasks[4].criteria = ['Yağış koşulunun ve salon bilgisinin korunması', 'Yağış olmaması koşulunun ve bahçe bilgisinin korunması', 'Cuma gününün ve tek etkinlik kapsamının korunması'];
    }
  }
  // Onaylanan dört soruluk paket: iki A/B görevi aynı düzeyde farklı yönergeler taşır.
  if (f.focus === 'felsefenin anlamı ve ortak tanımın imkânı') {
    tasks[0] = { level: 'understand', stem: 'Metindeki iki felsefe tanımının hangi yönlere ağırlık verdiğini kendi cümlelerinizle açıklayınız. Bu vurgu farklılığının herkesin kabul edeceği ortak bir tanıma ulaşmayı neden güçleştirebileceğini belirtiniz.', key: `${a} ${b} ${f.inference} ${f.limit}`, criteria: ['Birinci tanımın vurgusunun açıklanması', 'İkinci tanımın vurgusunun açıklanması', 'Ortak tanımın güçlüğünün açıklanması'] };
    tasks[1] = { ...tasks[0], stem: 'İki öğrencinin felsefeye ilişkin tanımlarını özetleyiniz; hangi yönleri öncelikli gördüklerini ve bu farklılığın ortak tanım üzerinde uzlaşmayı nasıl güçleştirebileceğini açıklayınız.', key: `Vurgu karşılaştırması: ${a} ${b} Ortak tanım: ${f.inference} ${f.limit}` };
  }
  if (f.focus === 'felsefi düşüncenin özellikleri ve tarihsel gelişimi') {
    const criteria: [string, string, string] = ['Metindeki ilgili bilginin belirlenmesi', 'Bilginin yeni duruma uygulanması', 'Tarihsel gelişimin çok koşullu ele alınması'];
    tasks[2] = { level: 'apply', stem: 'Metindeki bilgileri aşağıdaki yeni duruma uygulayınız: Yüzyıllar boyunca ticaretin yoğun yapıldığı bir liman kentinde yönetim, farklı görüşlerin açıkça dile getirilmesine izin vermemektedir. Bu kentte felsefi düşüncenin gelişmesini bekleyip beklemediğinizi, metindeki hangi bilgilere dayandığınızı göstererek açıklayınız.', key: 'Kentte ticaret vardır, fakat farklı görüşlerin açıkça dile getirilmesine izin verilmemektedir. Metindeki tartışma ortamları ve aynı ticaret şehirlerinde yeni düşünce üretilmeyen dönemler ticaretin tek başına yetmediğini gösterir. Gelişimin sınırlı kalması beklenebilir; kesin yargı verilemeyeceğini gerekçelendiren yanıtlar da kabul edilir.', criteria };
    tasks[3] = { level: 'apply', stem: 'Metindeki bilgileri aşağıdaki yeni duruma uygulayınız: Farklı bölgelerden gelen tüccarların her hafta buluştuğu bir kasabada insanlar yalnızca kendi görüşlerini söylemekte, başkalarının görüşlerini dinlememektedir. Bu kasabada felsefi düşüncenin gelişmesini bekleyip beklemediğinizi, metindeki hangi bilgilere dayandığınızı göstererek açıklayınız.', key: 'Kasabada ticaret ve buluşma vardır, fakat insanlar birbirini dinlememekte ve görüşler karşılaştırılmamaktadır. Metindeki tartışma ortamları ve aynı ticaret şehirlerinde yeni düşünce üretilmeyen dönemler ticaretin tek başına yetmediğini gösterir. Gelişimin sınırlı kalması beklenebilir; kesin yargı verilemeyeceğini gerekçelendiren yanıtlar da kabul edilir.', criteria };
  }
  if (f.focus === 'mantık ve argümantasyonun temel kavramları') {
    const key = 'İlk iki ifade öncül, atlasın kayıtlı olduğu yargısı sonuçtur; genel kayıt kuralı atlasın okul kitabı olmasıyla birlikte bu sonucu verir (tümdengelim). Aynı atlas hakkında aynı zamanda ve aynı bakımdan kayıtlı olma ile kayıtlı olmama birlikte doğru olamaz (çelişki). “Herkes öyle düşünüyor” çoğunluğa başvurmadır; kabul edenlerin sayısı atlasın gerçekten kayıtlı olduğuna kanıt oluşturmaz. Kavram adlandırması ve işlev açıklaması bağımsız puanlanır; eşdeğer adlar kabul edilir.';
    const criteria: [string, string, string] = ['Çıkarım yapısının tanınması ve açıklanması', 'Çelişkinin tanınması ve açıklanması', 'Çoğunluğa başvurmanın tanınması ve açıklanması'];
    tasks[0] = { level: 'understand', stem: 'Metindeki üç duruma (atlasın kayıtlı olduğu sonucuna ulaşılması; aynı atlas için “hem kayıtlıdır hem kayıtlı değildir” denmesi; “sınıfta herkes öyle düşünüyor” denmesi) karşılık gelen mantık ve argümantasyon kavramlarını belirtip her birini kendi cümlelerinizle açıklayınız.', key, criteria };
    tasks[1] = { level: 'understand', stem: 'Metinde atlasın kayıtlı olduğu sonucuna götüren ifadeleri ve sonucu mantık terimleriyle adlandırarak çıkarımı açıklayınız; ardından ikinci ve üçüncü kişinin söylediklerinde hangi mantık veya argümantasyon sorununun bulunduğunu, ilgili kavramları adlandırarak kendi cümlelerinizle açıklayınız.', key: `Üç durumun açıklaması: ${key}`, criteria };
  }
  if (f.focus === 'ifadeleri bağlamını koruyarak öncül ve sonuca ayırma') {
    const criteria: [string, string, string] = ['Kural öncülünün bağlamla yazılması', 'Durum öncülü ile sonucun ayrılması', 'Genişletilmiş sonucun değerlendirilmesi'];
    tasks[2] = { level: 'apply', stem: 'Sınıf temsilcisinin sözlerini bağlamı (zaman, kural, kişi) koruyarak öncül(ler) ve sonuç biçiminde ayırıp yazınız. Ardından Deniz’in arkadaşının “Deniz hiçbir zaman kütüphaneye giremez” sonucunun bu öncüllerden neden çıkmadığını belirtiniz.', key: `${f.example} Kural yalnız bu hafta için geçerlidir; “hiçbir zaman” zaman kapsamını genişlettiği için öncüllerden çıkmaz.`, criteria };
    tasks[3] = { level: 'apply', stem: 'Aşağıdaki durumu bağlamı koruyarak öncül(ler) ve sonuç biçiminde ayırınız: “Bu ay spor salonuna yalnız kayıtlı üyeler girebilir. Selin kayıtlı üye değildir. Bu yüzden Selin bu ay salona giremez.” Ardından “Selin hiçbir zaman salona giremez” denirse bu sonucun neden çıkmayacağını açıklayınız.', key: 'Kural öncülü: Bu ay spor salonuna yalnız kayıtlı üyeler girebilir. Durum öncülü: Selin kayıtlı üye değildir. Sonuç: Selin bu ay salona giremez. “Hiçbir zaman” kuralın bu ay ile sınırlı zaman kapsamını aşar.', criteria };
  }
  // Kalan şablon artıkları: bileşen cümlesi taşıyan ve yargıyı kökte veren sorular, aynı düzeyde ve aynı ölçütlerle paralel A/B çiftlerine çevrilir.
  if (f.focus === 'düşünme ve dil arasındaki nedensel ilişkiler') {
    const criteria: [string, string, string] = ['Duygu sözcükleri örneğinin yargıya katkısının belirlenmesi', 'Bisiklet örneğinin yargıyı sınırlamasının belirlenmesi', 'Gerekçeli değerlendirme yargısının kurulması'];
    const key = 'Duygu sözcüklerini öğrenen öğrenci duygularını daha ayrıntılı ayırır; bu örnek dilin düşünceyi ayrıntılandırmaya katkı sağlayabildiğini gösterir. Bisikletçi hareketlerini sözcüğe dökmeden dengeyi ayarlar; bu örnek bazı işlemlerin sözcüksüz yürütülebildiğini gösterir. “Sözcüğü olmayan şeyi düşünemeyiz” genellemesi bu iki örnekle desteklenmez; “dil düşünceye katkı sağlayabilir” biçiminde daraltılmış yargı metinle uyumludur. Bisiklet dengesinin “düşünme” sayılıp sayılmayacağına ilişkin gerekçeli itiraz kabul edilir.';
    tasks[6] = { level: 'evaluate', stem: 'Arkadaşın “Sözcüğü olmayan şeyi düşünemeyiz” yargısını metindeki iki örneğe dayanarak değerlendiriniz; yargıya katılıp katılmadığınızı gerekçelendiriniz.', key, criteria };
    tasks[7] = { level: 'evaluate', stem: '“Sözcüğü olmayan şeyi düşünemeyiz” yargısının metindeki örneklerle desteklenen ve desteklenmeyen kısmını ayırınız; yargıyı metne uygun biçimde yeniden yazınız.', key: `${key} Yeniden yazım örneği: Sözcükler düşünceyi ayrıntılandırmaya katkı sağlayabilir; ancak bu örneklerden her düşünmenin sözcüğe bağlı olduğu sonucu çıkmaz.`, criteria: [criteria[0], criteria[1], 'Yargının metne uygun biçimde yeniden yazılması'] };
  }
  if (f.focus === 'düşünme ve dil ilişkisine yönelik uyumlu bir bütün oluşturma') {
    const questionCriteria: [string, string, string] = ['Metindekilerden farklı, ilişkiye uygun yeni bir sorunun yazılması', 'Yanıtın soruyla tutarlı ve ilişkiyi gösterecek biçimde kurulması', 'Yanıtın metindeki örneğe dayandırılması'];
    const situationCriteria: [string, string, string] = ['Metindekilerden farklı, ilişkiye uygun yeni bir durumun yazılması', 'Durumun ilişkiyi tutarlı biçimde göstermesi', 'Durumun metindeki hangi örnekle eşleştiğinin açıklanması'];
    tasks[8] = { level: 'create', stem: 'Metindeki bilgileri dikkate alarak düşünme ile dil arasındaki ilişki hakkında yeni bir soru yazınız ve metne dayanan gerekçeli bir yanıt veriniz.', key: 'Örnek soru: İfade etme çabası düşünceyi de değiştirebilir mi? Örnek yanıt: Şemayı cümleye dönüştüren öğrenci eksik ayrıntıyı fark edip şemasını değiştirmiştir; “eşit” ve “adil” ayrımı da görüşlerin daha açık yazılmasını sağlamıştır. Bu örnekler dil ile düşüncenin birbirini etkileyebildiğini gösterir; dilin ya da düşüncenin tek belirleyici olduğu bu örneklerden çıkmaz. Metne dayanan farklı sorular ve gerekçeli yanıtlar (tek yönlü ilişkiyi savunanlar dahil) kabul edilir; metnin tek yönlü bir ilişkiyi kanıtladığı iddiası kabul edilmez.', criteria: questionCriteria };
    tasks[9] = { level: 'create', stem: 'Metindekilerden farklı, düşünme ile dil arasındaki ilişkiyi gösteren kısa bir durum yazınız; durumun metindeki hangi örnekle aynı ilişkiyi gösterdiğini açıklayınız.', key: `Örnek durum: ${f.example} Eşleşen örnek: şemayı cümleye dönüştürürken şemanın değişmesi (ifade etme çabasının düşünceyi etkilemesi); kavram ayrımı örneği (dilin düşünceyi düzenlemesi) ya da ikisi birlikte de kabul edilir. İlişki: ${f.inference} Özgün durumlar ve metindeki örnekle doğru eşleştirmeler kabul edilir.`, criteria: situationCriteria };
  }
  if (f.focus === 'felsefi sorunun özellikleri ve felsefi soru sorma') {
    const criteria: [string, string, string] = ['Saat ve ödünç sorularının olgusal niteliğinin ayrılması', 'Bilgi-bilgelik sorusunun kavramsal niteliğinin gerekçelendirilmesi', 'Cevap güçlüğünün tek ölçüt olamayacağının gösterilmesi'];
    const key = 'Kapanış saati ve ödünç alınan kitap soruları kayıtlara bakılarak, olgusal bilgiyle cevaplanır. Bilgi-bilgelik sorusu kayıtlarla cevaplanmaz; bilgi ve bilgelik kavramlarının anlamını ve ilişkisini sorgulamayı gerektirir, felsefi olan odur. Üçüncü sorunun cevabını bulmanın zor olması onu felsefi yapmaz; ölçüt cevabın güçlüğü değil, cevabın nasıl bulunduğudur.';
    tasks[4] = { level: 'analyze', stem: 'Üç sorunun cevaplanma biçimlerini karşılaştırarak hangisinin felsefi olduğunu belirleyiniz; öğrencinin “cevabı zor olduğu için felsefidir” yargısının bu belirlemeyi neden desteklemediğini gerekçelendiriniz.', key, criteria };
    tasks[5] = { level: 'analyze', stem: 'Öğrencinin “cevabı zor olduğu için felsefidir” yargısını üç sorunun cevaplanma biçimleri üzerinden çözümleyiniz; bu yargının sınırını ve metindeki hangi sorunun felsefi sayılması gerektiğini gösteriniz.', key, criteria };
  }
  if (f.focus === 'ifadeleri anlamını değiştirmeden nesnel biçimde yeniden ifade etme') {
    const criteria: [string, string, string] = ['Yağış koşulunun ve salon bilgisinin korunması', 'Yağış olmaması koşulunun ve bahçe bilgisinin korunması', 'Cuma gününün ve tek etkinlik kapsamının korunması; özetteki kaybın belirtilmesi'];
    const key = `Örnek yeniden ifade: ${f.example} Korunan koşullar: ${a} ${b} Özetteki kayıp: yağış olmaması durumunda etkinliğin bahçede yapılacağı koşulu düşmüş, “cuma günkü açık hava etkinliği” kapsamı “etkinlikler” diye genişlemiştir.`;
    tasks[4] = { level: 'analyze', stem: 'Duyurudaki iki koşullu ilişkiyi ayırarak anlamı değiştirmeden kendi cümlelerinizle yeniden yazınız; öğrencinin özetinin bu yazımdan hangi bakımdan ayrıldığını belirtiniz.', key, criteria };
    tasks[5] = { level: 'analyze', stem: 'Öğrencinin “Etkinlikler salonda yapılacak” özetini özgün duyuruyla karşılaştırınız; kaybolan koşulu ve değişen kapsamı belirtiniz. Ardından duyuruyu anlamı değiştirmeden kendi cümlelerinizle yeniden yazınız.', key, criteria };
  }
  if (f.focus === 'felsefenin anlamı ve ortak tanımın imkânı') {
    const applyCriteria: [string, string, string] = ['İki tanımın vurgusunun yeni durumda belirlenmesi', 'Vurgu farkının uzlaşma güçlüğüyle ilişkilendirilmesi', 'İmkânsızlık hükmü çıkarmadan sınırın açıklanması'];
    const applyTail = `Bu yönler birbirini dışlamaz. ${f.inference} ${f.limit} Birleştirici bir öneri sunulabilir; ancak bu öneri herkesin uzlaşacağını göstermez. Metindeki ilişkiyi doğru uygulayan farklı gerekçeli yanıtlar kabul edilir.`;
    tasks[2] = { level: 'apply', stem: 'Bir felsefe kulübünde Ece felsefeyi “insanın dünyadaki yerini anlamaya çalışmak”, Barış ise “bir görüşün gerekçelerini sınamak” diye tanımlıyor. Bu iki tanımın hangi yönlere ağırlık verdiğini belirtiniz; kulüp başkanının tek bir ortak tanım yazmasının önündeki güçlüğü ve bu güçlükten hangi sonucun çıkarılıp hangisinin çıkarılamayacağını metindeki bilgiye dayanarak açıklayınız.', key: `Ece’nin tanımı insanın dünyadaki yerini ve nasıl yaşaması gerektiğini anlamaya (bilgelik arayışı yönüne), Barış’ın tanımı görüşlerin gerekçelerini sınamaya (gerekçeli sorgulama yönüne) ağırlık verir. ${applyTail}`, criteria: applyCriteria };
    tasks[3] = { level: 'apply', stem: 'Okul gazetesinin “Felsefe nedir?” köşesi için Deniz felsefeyi “büyük düşünürlerin görüşlerini öğrenmek”, Selin ise “kendi sorularımızı gerekçeleriyle sormak” diye tanımlıyor. Bu iki tanımın hangi yönlere ağırlık verdiğini belirtiniz; editörün tek bir ortak tanım istemesinin önündeki güçlüğü ve bu güçlükten hangi sonucun çıkarılıp hangisinin çıkarılamayacağını metindeki bilgiye dayanarak açıklayınız.', key: `Deniz’in tanımı felsefenin birikimini oluşturan görüşleri öğrenmeye, Selin’in tanımı kişinin kendi sorularını gerekçeleriyle sormasına (felsefe yapma etkinliğine) ağırlık verir. ${applyTail}`, criteria: applyCriteria };
    const evalCriteria: [string, string] = ['Metindeki vurgu farkının doğru kullanılması', 'İmkânsızlık sonucunun metinle desteklenmediğinin gösterilmesi'];
    const evalKey = `Metnin desteklediği kısım: ${a} ${f.inference} Desteklenmeyen kısım: ${f.limit} Gerekçeli bir yeniden yazım örneği: Vurgu farkı ortak tanım üzerinde uzlaşmayı güçleştirebilir; ancak ortak tanımı imkânsız kıldığı sonucu metinden çıkmaz. Kabul: felsefenin özü gereği tartışmalı bir kavram olduğunu (ör. Gallie’nin “özü gereği tartışmalı kavramlar”ı ya da Wittgenstein’ın aile benzerliği düşüncesi) gerekçelendirerek ortak tanımın ilkesel imkânsızlığını savunan yanıt, bu görüşün metinden değil ayrı bir felsefi gerekçeden geldiği belirtildiğinde kabul edilir; metnin ortak tanımın imkânsızlığını kanıtladığı iddiası kabul edilmez.`;
    tasks[6] = { level: 'evaluate', stem: 'Bir öğrenci, iki tanımın farklı yönlere vurgu yapmasından “felsefenin ortak bir tanımı olamaz” sonucunu çıkarıyor. Bu çıkarımı metindeki bilgilere dayanarak değerlendiriniz.', key: evalKey, criteria: [evalCriteria[0], evalCriteria[1], 'Gerekçeli değerlendirme yargısının kurulması'] };
    tasks[7] = { level: 'evaluate', stem: 'Bir öğrencinin “iki tanım farklı yönlere vurgu yaptığına göre felsefenin ortak bir tanımı olamaz” çıkarımının metinle desteklenen ve desteklenmeyen kısmını ayırınız; çıkarımı metne uygun biçimde yeniden yazınız.', key: evalKey, criteria: [evalCriteria[0], evalCriteria[1], 'Yargının metne uygun biçimde yeniden yazılması'] };
    const questionCriteria: [string, string, string] = ['Metindekilerden farklı, felsefenin tanımına yönelik yeni bir sorunun yazılması', 'Yanıtın soruyla tutarlı kurulması', 'Yanıtın metindeki vurgu farkı bilgisine dayandırılması'];
    const situationCriteria: [string, string, string] = ['Farklı yönlere vurgu yapan iki kişilik yeni bir durumun yazılması', 'Durumun vurgu farkı ile uzlaşma güçlüğü ilişkisini göstermesi', 'İlişkinin metindeki bilgiyle açıklanması'];
    tasks[8] = { level: 'create', stem: 'Metindeki bilgileri dikkate alarak felsefenin nasıl tanımlanabileceği hakkında yeni bir soru yazınız ve metne dayanan gerekçeli bir yanıt veriniz.', key: `Örnek soru: Felsefenin tek bir tanımı olmak zorunda mı? Örnek yanıt: Metindeki iki tanım felsefenin farklı yönlerine (yaşam üzerine bilgelik arayışı, kabullerin gerekçelerini sorgulama) ağırlık verir; bu fark ortak tanım üzerinde uzlaşmayı güçleştirebilir. Ancak yönler birbirini dışlamadığı için bu farktan ortak tanımın imkânsız olduğu sonucu çıkmaz. Metne dayanan farklı sorular ve gerekçeli yanıtlar kabul edilir; metnin ortak tanımın imkânsızlığını ya da kesin olarak mümkün olduğunu kanıtladığı iddiası kabul edilmez.`, criteria: questionCriteria };
    tasks[9] = { level: 'create', stem: 'Metindekilerden farklı, felsefeyi tanımlarken farklı yönlere ağırlık veren iki kişinin yer aldığı kısa bir durum yazınız; durumun metindeki hangi ilişkiyi gösterdiğini açıklayınız.', key: `Örnek durum: Okul panosu için Mert felsefeyi “bilgelerin sorularını tanımak”, Zeynep “kendi inançlarımızı sınamak” diye tanımlar; panoya tek bir tanım yazmak isteyen öğretmen hangi vurguyu öne çıkaracağında kararsız kalır. Gösterdiği ilişki: ${f.inference} Metindeki eşleşme: iki kişinin vurguları, metindeki bilgelik arayışı ve gerekçeli sorgulama vurgularına benzer biçimde farklı yönlere ağırlık verir. Aynı ilişkiyi doğru kuran özgün durumlar kabul edilir; durumun ortak tanımın imkânsızlığını kanıtladığı biçiminde kurulması kabul edilmez.`, criteria: situationCriteria };
  }
  if (f.focus === 'felsefi düşüncenin özellikleri ve tarihsel gelişimi') {
    const claim = '“Ticaret yolları üzerinde olan ve farklı görüşlerin dinlendiği her şehirde felsefi düşünce gelişir”';
    const evalKey = `Metnin desteklediği kısım: ${b} Desteklenmeyen kısım: ${f.limit} Aynı ortamlara sahip şehirlerde yeni düşüncenin üretilmediği dönemler bulunduğundan ortam tek başına gelişimi garanti etmez; ${f.inference} Gerekçeli bir yeniden yazım örneği: Ticaret yolları ve farklı görüşlerin dinlendiği ortamlar felsefi düşüncenin gelişmesini kolaylaştırabilir; ancak tek başına gelişimi garanti etmez. Kabul: metinde geçmeyen ek koşulları (ör. yönetimin görüş açıklamaya izin vermesi) gerekçelendirerek ekleyen yanıt, bunların metinden değil ayrı bir gerekçeden geldiği belirtildiğinde kabul edilir; metnin ortamın yeterli koşul olduğunu kanıtladığı iddiası kabul edilmez.`;
    const evalFirst: [string, string] = ['Ortamın kolaylaştırıcı rolünün metne dayanarak gösterilmesi', 'Her şehirde gelişir genellemesinin dönemsel istisnayla sınırlandırılması'];
    tasks[6] = { level: 'evaluate', stem: `Bir öğrenci, ${claim} diyor. Bu çıkarımı metne dayanarak değerlendiriniz.`, key: evalKey, criteria: [evalFirst[0], evalFirst[1], 'Gerekçeli değerlendirme yargısının kurulması'] };
    tasks[7] = { level: 'evaluate', stem: `Öğrencinin ${claim} çıkarımının metinle desteklenen ve desteklenmeyen kısmını ayırınız; çıkarımı metne uygun biçimde yeniden yazınız.`, key: evalKey, criteria: [evalFirst[0], evalFirst[1], 'Yargının metne uygun biçimde yeniden yazılması'] };
    const questionCriteria: [string, string, string] = ['Metindekilerden farklı, felsefi düşüncenin gelişimine yönelik yeni bir sorunun yazılması', 'Yanıtın soruya doğrudan cevap vermesi ve tek nedene dayanmaması', 'Yanıtın metindeki gelenek veya ortam bilgisine dayandırılması'];
    const situationCriteria: [string, string, string] = ['Birden fazla koşulu içeren yeni bir gelişim durumunun yazılması', 'Durumun gelişimi tek koşula indirgememesi', 'Durumun metindeki ticaret, tartışma ortamı veya dönemsel istisna bilgisiyle eşleştirilmesi'];
    tasks[8] = { level: 'create', stem: 'Metindeki bilgileri dikkate alarak felsefi düşüncenin farklı geleneklerde neden farklı sorular etrafında gelişmiş olabileceği hakkında yeni bir soru yazınız ve metne dayanan gerekçeli bir yanıt veriniz.', key: `Örnek soru: Farklı geleneklerin farklı soruları öne çıkarması, felsefenin tek bir kültüre ait olmadığını mı gösterir? Örnek yanıt: ${a} Ticaret yolları ve tartışma ortamları gelişimi kolaylaştırmış olabilir; ancak aynı şehirlerde yeni düşüncenin üretilmediği dönemler bulunduğundan ${f.inference.charAt(0).toLocaleLowerCase('tr') + f.inference.slice(1)} Metne dayanan farklı sorular ve gerekçeli yanıtlar kabul edilir; gelişimi tek koşula bağlayan yanıt kabul edilmez.`, criteria: questionCriteria };
    tasks[9] = { level: 'create', stem: 'Metindekilerden farklı, felsefi düşüncenin gelişiminde birden fazla koşulun birlikte etkili olduğu kısa bir durum yazınız; durumun metindeki hangi bilgiyle eşleştiğini açıklayınız.', key: `Örnek durum: Bir liman kentinde farklı ülkelerden tüccarlar hem alışveriş yapar hem de farklı görüşleri dinler; ancak yönetimin baskı yaptığı bir dönemde kimse yeni bir şey söylemez. Eşleşen bilgi: ticaret yolu ve tartışma ortamı gelişimi kolaylaştırır, dönemsel istisna ortamın tek başına yeterli olmadığını gösterir. İlişki: ${f.inference} Aynı ilişkiyi doğru kuran özgün durumlar kabul edilir; durumun gelişimi tek koşula bağladığı biçimde kurulması kabul edilmez.`, criteria: situationCriteria };
  }
  if (f.focus === 'felsefi sorunun özellikleri ve felsefi soru sorma') {
    const applyCriteria: [string, string, string] = ['Olgusal soruların kayıtla cevaplanabildiğinin belirlenmesi', 'Kavramsal sorunun kavram ve kabulleri sorgulattığının gerekçelendirilmesi', 'Metindeki ölçütün yeni sorulara tutarlı uygulanması'];
    const applyTail = `${f.inference} ${f.limit} Metindeki ölçütü tutarlı uygulayan farklı gerekçeli yanıtlar kabul edilir.`;
    tasks[2] = { level: 'apply', stem: 'Okul panosuna şu üç soru asılmıştır: “Bu yıl hangi kulübe kaç öğrenci katıldı?”, “Herkesin eşit sayılmasını istemek ne anlama gelir?” ve “Okulun en eski kitabı hangi yılda basıldı?” Bu sorulardan hangilerinin felsefi olduğunu, metindeki bilgiye dayanarak gerekçelendirerek belirtiniz.', key: `Kulüp katılımı ve en eski kitabın basım yılı soruları kayıtlara bakılarak, olgusal bilgiyle cevaplanır. “Herkesin eşit sayılmasını istemek ne anlama gelir?” sorusu kayıtla cevaplanmaz; eşitlik kavramının anlamını ve kabullerini sorgulamayı gerektirdiği için felsefidir. ${applyTail}`, criteria: applyCriteria };
    tasks[3] = { level: 'apply', stem: 'Bir sınıf anketinde şu üç soru yer almaktadır: “Sınıfta kaç öğrenci gözlük kullanıyor?”, “Bir görüşün doğru olması için yeterli gerekçe nedir?” ve “Öğrenciler hafta sonları kaç saat kitap okuyor?” Bu sorulardan hangilerinin felsefi olduğunu, metindeki bilgiye dayanarak gerekçelendirerek belirtiniz.', key: `Gözlük kullanan öğrenci sayısı ve haftalık okuma saati soruları sayım ya da ankete bakılarak, olgusal bilgiyle cevaplanır. “Bir görüşün doğru olması için yeterli gerekçe nedir?” sorusu sayımla cevaplanmaz; gerekçe ve doğruluk kavramlarının anlamını ve kabullerini sorgulamayı gerektirdiği için felsefidir. ${applyTail}`, criteria: applyCriteria };
    const claim = '“Cevabı olgusal kayıtlara bakılarak bulunamayan her soru felsefidir”';
    const evalKey = `Metnin desteklediği kısım: ${a} ${b} ${f.inference} Desteklenmeyen kısım: kayıtla cevaplanamamak metinde felsefi sorunun bir özelliği olarak görünür; bunun tek başına her soruyu felsefi yaptığı metinden çıkmaz, çünkü ölçüt sorunun kavram ve kabullerin sorgulanmasıyla cevaplanmasıdır. Gerekçeli bir yeniden yazım örneği: Felsefi sorular kayıtlarla cevaplanmaz ve kavram ile kabullerin sorgulanmasını gerektirir; ancak kayıtla cevaplanamayan her soru bu nedenle felsefi sayılmaz. Kabul: kayıtla cevaplanamayan ama felsefi olmayan kendi karşı örneğini (ör. yarınki havanın nasıl olacağı) ya da bazı felsefi soruların ampirik bileşen taşıdığı ve felsefe ile bilimin kesin ayrılamayacağı itirazını (natüralist yaklaşım) gerekçelendirerek getiren yanıt, bunun metinden değil ayrı bir gerekçeden geldiği belirtildiğinde kabul edilir; metnin kayıtla cevaplanamamanın tek başına yeterli ölçüt olduğunu kanıtladığı iddiası kabul edilmez.`;
    const evalFirst: [string, string] = ['Metindeki felsefi soru özelliğinin doğru kullanılması', 'Kayıtla cevaplanamamanın tek başına yeterli ölçüt olmadığının gösterilmesi'];
    tasks[6] = { level: 'evaluate', stem: `Bir öğrenci, ${claim} diyor. Bu çıkarımı metindeki bilgilere dayanarak değerlendiriniz.`, key: evalKey, criteria: [evalFirst[0], evalFirst[1], 'Gerekçeli değerlendirme yargısının kurulması'] };
    tasks[7] = { level: 'evaluate', stem: `Öğrencinin ${claim} çıkarımının metinle desteklenen ve desteklenmeyen kısmını ayırınız; çıkarımı metne uygun biçimde yeniden yazınız.`, key: evalKey, criteria: [evalFirst[0], evalFirst[1], 'Yargının metne uygun biçimde yeniden yazılması'] };
    const questionCriteria: [string, string, string] = ['Kayıtla cevaplanamayan, kavram veya kabulü sorgulatan özgün bir sorunun yazılması', 'Sorunun neden felsefi sayılabileceğinin açıklanması', 'Açıklamanın metindeki ölçüte dayandırılması'];
    const situationCriteria: [string, string, string] = ['Biri olgusal biri felsefi iki soru içeren yeni bir durumun yazılması', 'İki sorunun cevaplanma biçimi farkının gösterilmesi', 'Farkın metindeki ölçütle açıklanması'];
    tasks[8] = { level: 'create', stem: 'Metindeki üç sorudan farklı, kendi tasarladığınız bir felsefi soru yazınız; sorunun neden kayıtlara bakılarak cevaplanamayacağını ve hangi kavramı ya da kabulü sorgulattığını metindeki bilgiye dayanarak açıklayınız.', key: `Örnek soru: Adil olmak herkese aynı şeyi vermek midir? Açıklama: Bu sorunun cevabı kayıtlarda yoktur; “adil” ve “aynı şey vermek” kavramlarının anlamını ve ilişkisini sorgulamayı gerektirir. Metindeki bilgi-bilgelik sorusu gibi kavramsal sorgulamayla cevaplanır. ${f.inference} Kavram ya da kabul sorgulatan farklı özgün sorular kabul edilir; cevabı zor olduğu için felsefi sayılan ya da yalnız sözlük anlamını soran sorular kabul edilmez.`, criteria: questionCriteria };
    tasks[9] = { level: 'create', stem: 'Metindekilerden farklı, iki öğrencinin biri olgusal biri felsefi soru sorduğu kısa bir durum yazınız; iki sorunun cevaplanma biçimindeki farkı metindeki bilgiye dayanarak açıklayınız.', key: `Örnek durum: Selin hafta sonu kütüphaneye kaç ziyaretçi geldiğini öğrenmek ister; Berk ise “Bir kitabı okumuş olmak onu anlamış olmak mıdır?” diye sorar. Fark: Selin’in sorusu ziyaretçi kayıtlarına bakılarak cevaplanır; Berk’in sorusu kayıtla cevaplanmaz, “okumak” ve “anlamak” kavramlarını sorgulamayı gerektirir. ${f.inference} Aynı farkı doğru kuran özgün durumlar kabul edilir; cevabı zor olan bir sorunun felsefi sayıldığı durum kabul edilmez.`, criteria: situationCriteria };
  }
  for (const [slot, task] of Object.entries(reviewedEarlyTasks(f.focus))) tasks[Number(slot)] = task;
  // Genel şablon kökleri bileşen ifadesiyle başlayabilir; soru kökü her zaman büyük harfle başlar.
  return tasks.map(task => ({ ...task, stem: task.stem.charAt(0).toLocaleUpperCase('tr') + task.stem.slice(1) }));
}

export function earlyUnitCriterion(points: number, labels: [string, string, string]) {
  const writing = labels[0] === WRITING_CRITERION_LABELS[0]
    || ((REVIEW_WRITING_FIRST_LABELS as readonly string[]).includes(labels[0])
      && labels[1] === WRITING_CRITERION_LABELS[1] && labels[2] === WRITING_CRITERION_LABELS[2]);
  const definition = labels[0] === 'Birinci tanımın vurgusunun açıklanması';
  const logic = labels[0] === 'Çıkarım yapısının tanınması ve açıklanması';
  const shares = writing ? [Math.floor(points * .32), Math.floor(points * .32), 0] : definition || logic ? [Math.floor(points / 3), Math.floor(points / 3), 0] : [Math.floor(points * .4), Math.floor(points * .4), 0];
  shares[2] = points - shares[0] - shares[1];
  const descriptions: Record<string, string> = {
    'Birinci tanımın vurgusunun açıklanması': 'bilgelik arayışını nasıl yaşamak gerektiğini anlamaya çalışmayla ilişkilendirir',
    'İkinci tanımın vurgusunun açıklanması': 'kabulleri sorgulamayı görüşlerin gerekçelerini araştırmayla ilişkilendirir',
    'Ortak tanımın güçlüğünün açıklanması': 'farklı önceliklerin uzlaşmayı güçleştirebileceğini açıklar; tanımların birbirini dışladığını veya ortak tanımın imkânsızlığını varsaymaz',
    'Metindeki ilgili bilginin belirlenmesi': 'tartışma ortamını ve ticaret şehirlerinde düşünce üretilmeyen dönemleri dayanak gösterir',
    'Bilginin yeni duruma uygulanması': 'yeni durumda bulunan ticaret koşulu ile eksik tartışma veya dinleme koşulunu ayırıp sonuca bağlar',
    'Tarihsel gelişimin çok koşullu ele alınması': 'gelişimi tek koşula indirgemez; kesin gelişmeme hükmü çıkarmaz',
    'Kural öncülünün bağlamla yazılması': 'üyeliğin gerekli koşul olduğunu ve belirtilen zaman sınırını korur',
    'Durum öncülü ile sonucun ayrılması': 'kişinin üye olmadığını öncül, yalnız belirtilen dönemde giremeyeceğini sonuç olarak ayırır',
    'Genişletilmiş sonucun değerlendirilmesi': 'hiçbir zaman sonucunun kuralın zaman kapsamını aştığını açıklar',
    'Duygu sözcükleri örneğinin yargıya katkısının belirlenmesi': 'yeni sözcüklerin duyguları daha ayrıntılı ayırmayı kolaylaştırdığını dilin düşünceye katkısı olarak yorumlar',
    'Bisiklet örneğinin yargıyı sınırlamasının belirlenmesi': 'sözcüğe dökülmeden yürütülen işlemin “her düşünme sözcüğe bağlıdır” genellemesini sınırladığını belirtir; bisikletin düşünme sayılıp sayılmayacağına gerekçeli itirazı da kabul edilir',
    'Gerekçeli değerlendirme yargısının kurulması': 'yargıya katılma, katılmama ya da daraltılmış yeni yargıyı metindeki dayanaklarla gerekçelendirir',
    'Metindekilerden farklı, ilişkiye uygun yeni bir sorunun yazılması': 'düşünme ile dil ilişkisine yönelik, metindekilerden farklı bir soru yazar; yalnız durum yazmak bu ölçütü karşılamaz',
    'Yanıtın soruyla tutarlı ve ilişkiyi gösterecek biçimde kurulması': 'yazdığı soruya doğrudan cevap verir ve yanıtta düşünme-dil ilişkisini gösterir; dilin ya da düşüncenin tek belirleyici olduğunu metinden kanıtlanmış saymaz',
    'Yanıtın metindeki örneğe dayandırılması': 'yanıtını metindeki kavram ayrımı ya da şemanın değişmesi örneğine dayandırır',
    'Metindekilerden farklı, ilişkiye uygun yeni bir durumun yazılması': 'düşünme ile dil ilişkisini gösteren, metindekilerden farklı kısa bir durum yazar; yalnız soru ve yanıt yazmak bu ölçütü karşılamaz',
    'Durumun ilişkiyi tutarlı biçimde göstermesi': 'durumda dil ile düşüncenin ilişkisini tutarlı biçimde gösterir; dilin ya da düşüncenin tek belirleyici olduğunu metinden kanıtlanmış saymaz',
    'Durumun metindeki hangi örnekle eşleştiğinin açıklanması': 'durumun metindeki kavram ayrımı ya da şemanın değişmesi örneklerinden hangisiyle aynı ilişkiyi gösterdiğini açıklar',
    'Yargının metne uygun biçimde yeniden yazılması': 'yargıyı desteklenen kısmı koruyup aşırı genellemeyi çıkararak metne uygun biçimde yeniden yazar; yalnız katılma ya da katılmama bu ölçütü karşılamaz',
    'İki tanımın vurgusunun yeni durumda belirlenmesi': 'durumdaki iki tanımın hangi yönlere (yaşam anlayışı, gerekçeli sorgulama, birikim, kişisel soru sorma gibi) ağırlık verdiğini doğru belirtir',
    'Vurgu farkının uzlaşma güçlüğüyle ilişkilendirilmesi': 'farklı yönlere ağırlık verilmesinin tek bir ortak tanım yazmayı güçleştirebileceğini metindeki ilişkiye dayanarak açıklar',
    'İmkânsızlık hükmü çıkarmadan sınırın açıklanması': 'vurgu farkından ortak tanımın imkânsız olduğu sonucunun çıkmadığını, yönlerin birbirini dışlamadığını belirtir; birleştirici bir öneri sunsa bile herkesin uzlaşacağını varsaymaz',
    'Metindeki vurgu farkının doğru kullanılması': 'iki tanımın farklı yönlere (bilgelik arayışı, gerekçeli sorgulama) ağırlık vermesini çıkarımın dayanağı olarak doğru gösterir',
    'İmkânsızlık sonucunun metinle desteklenmediğinin gösterilmesi': 'vurgu farkının uzlaşmayı güçleştirebileceğini ama ortak tanımın imkânsızlığını kanıtlamadığını belirtir; özü gereği tartışmalı kavram gibi ayrı bir felsefi gerekçeyle ilkesel imkânsızlığı savunan itirazı, metinden değil o gerekçeden geldiğini belirterek kabul eder',
    'Metindekilerden farklı, felsefenin tanımına yönelik yeni bir sorunun yazılması': 'felsefenin nasıl tanımlanabileceğine yönelik, metindekilerden farklı bir soru yazar; yalnız durum yazmak bu ölçütü karşılamaz',
    'Yanıtın soruyla tutarlı kurulması': 'yazdığı soruya doğrudan cevap verir ve yanıtı tek bir tanımın zorunlu ya da imkânsız olduğunu metinden kanıtlanmış saymadan kurar',
    'Yanıtın metindeki vurgu farkı bilgisine dayandırılması': 'yanıtını metindeki iki tanımın farklı yönlere ağırlık verdiği bilgisine dayandırır',
    'Farklı yönlere vurgu yapan iki kişilik yeni bir durumun yazılması': 'felsefeyi farklı yönlere ağırlık vererek tanımlayan iki kişiyi içeren, metindekilerden farklı kısa bir durum yazar; yalnız soru ve yanıt yazmak bu ölçütü karşılamaz',
    'Durumun vurgu farkı ile uzlaşma güçlüğü ilişkisini göstermesi': 'durumda vurgu farkının ortak tanım üzerinde uzlaşmayı güçleştirdiğini tutarlı biçimde gösterir; ortak tanımın imkânsızlığını kanıtlanmış saymaz',
    'İlişkinin metindeki bilgiyle açıklanması': 'durumun metindeki bilgelik arayışı ve gerekçeli sorgulama vurgularıyla nasıl eşleştiğini açıklar',
    'Ortamın kolaylaştırıcı rolünün metne dayanarak gösterilmesi': 'ticaret yolu ve tartışma ortamının felsefi düşüncenin gelişmesini kolaylaştırmış olabileceğini metindeki bilgiye dayanarak belirtir',
    'Her şehirde gelişir genellemesinin dönemsel istisnayla sınırlandırılması': 'aynı ortamlara sahip şehirlerde yeni düşüncenin üretilmediği dönemler bulunduğunu göstererek ortamın tek başına gelişimi garanti etmediğini belirtir; metinde geçmeyen ek koşulu metinden değil ayrı bir gerekçeden geldiğini belirterek ekleyebilir',
    'Metindekilerden farklı, felsefi düşüncenin gelişimine yönelik yeni bir sorunun yazılması': 'felsefi düşüncenin gelişimine veya geleneklerin farklı sorularına yönelik, metindekilerden farklı bir soru yazar; yalnız durum yazmak bu ölçütü karşılamaz',
    'Yanıtın soruya doğrudan cevap vermesi ve tek nedene dayanmaması': 'yazdığı soruya doğrudan cevap verir ve gelişimi tek koşula bağlamaz',
    'Yanıtın metindeki gelenek veya ortam bilgisine dayandırılması': 'yanıtını metindeki gelenek çeşitliliği, ticaret yolu veya tartışma ortamı bilgisine dayandırır',
    'Birden fazla koşulu içeren yeni bir gelişim durumunun yazılması': 'felsefi düşüncenin gelişiminde birden fazla koşulun birlikte etkili olduğu, metindekilerden farklı kısa bir durum yazar; yalnız soru ve yanıt yazmak bu ölçütü karşılamaz',
    'Durumun gelişimi tek koşula indirgememesi': 'durumda gelişimi tek bir koşula (yalnız ticaret ya da yalnız tartışma ortamı) bağlamaz',
    'Durumun metindeki ticaret, tartışma ortamı veya dönemsel istisna bilgisiyle eşleştirilmesi': 'durumun metindeki ticaret yolu, tartışma ortamı ya da dönemsel istisna bilgilerinden hangisiyle eşleştiğini açıklar',
    'Olgusal soruların kayıtla cevaplanabildiğinin belirlenmesi': 'yeni durumdaki olgusal soruların kayıt, sayım ya da ankete bakılarak cevaplandığını belirtir',
    'Kavramsal sorunun kavram ve kabulleri sorgulattığının gerekçelendirilmesi': 'felsefi sayılan sorunun hangi kavramın anlamını ya da hangi kabulü sorgulattığını göstererek gerekçelendirir; cevabı zor bulunduğu için felsefi saymaz',
    'Metindeki ölçütün yeni sorulara tutarlı uygulanması': 'metindeki ölçütü (kayıtla cevaplanma, kavram ve kabullerin sorgulanması) üç soruya da aynı biçimde uygular',
    'Metindeki felsefi soru özelliğinin doğru kullanılması': 'felsefi sorunun kayıtla değil kavram ve kabullerin sorgulanmasıyla cevaplandığını metindeki bilgi-bilgelik sorusuna dayanarak belirtir',
    'Kayıtla cevaplanamamanın tek başına yeterli ölçüt olmadığının gösterilmesi': 'kayıtla cevaplanamamanın felsefi olmak için yeterli olduğunun metinden çıkmadığını belirtir; kendi karşı örneğini ya da natüralist itirazı metinden değil ayrı bir gerekçeden geldiğini belirterek getirebilir',
    'Kayıtla cevaplanamayan, kavram veya kabulü sorgulatan özgün bir sorunun yazılması': 'kayıtla cevaplanamayan, bir kavramı ya da kabulü sorgulatan, metindekilerden farklı bir felsefi soru yazar; yalnız durum yazmak bu ölçütü karşılamaz',
    'Sorunun neden felsefi sayılabileceğinin açıklanması': 'sorunun neden kayıtlara bakılarak cevaplanamayacağını ve hangi kavram ya da kabulü sorgulattığını açıklar; cevabı zor olduğu için felsefi saymaz',
    'Açıklamanın metindeki ölçüte dayandırılması': 'açıklamasını metindeki olgusal sorular ile bilgi-bilgelik sorusu arasındaki ayrıma dayandırır',
    'Biri olgusal biri felsefi iki soru içeren yeni bir durumun yazılması': 'iki öğrencinin biri olgusal biri felsefi soru sorduğu, metindekilerden farklı kısa bir durum yazar; yalnız soru ve yanıt yazmak bu ölçütü karşılamaz',
    'İki sorunun cevaplanma biçimi farkının gösterilmesi': 'olgusal sorunun kayıtla, felsefi sorunun kavram ve kabullerin sorgulanmasıyla cevaplandığını durumda tutarlı biçimde gösterir',
    'Farkın metindeki ölçütle açıklanması': 'iki sorunun cevaplanma biçimindeki farkı metindeki saat ve ödünç soruları ile bilgi-bilgelik sorusu karşılaştırmasıyla açıklar',
    'Saat ve ödünç sorularının olgusal niteliğinin ayrılması': 'kapanış saati ve ödünç sorularının kayıtlarla cevaplanan olgusal sorular olduğunu belirtir',
    'Bilgi-bilgelik sorusunun kavramsal niteliğinin gerekçelendirilmesi': 'bilgi-bilgelik sorusunun kayıtla değil kavramların anlamı ve ilişkisi üzerine sorgulamayla cevaplanacağını gerekçelendirir',
    'Cevap güçlüğünün tek ölçüt olamayacağının gösterilmesi': 'cevabı bulmanın zor olmasının bir soruyu tek başına felsefi yapmadığını, ölçütün cevabın nasıl bulunduğu olduğunu gösterir',
    'Cuma gününün ve tek etkinlik kapsamının korunması; özetteki kaybın belirtilmesi': 'cuma gününü ve tek etkinlik kapsamını korur; özetin yağışsız durumu ve kapsamı nasıl kaybettiğini belirtir',
  };
  const names = ['öncül ve sonuç', 'çelişki veya çelişmezlik ilkesinin ihlali', 'çoğunluğa başvurma veya eşdeğer ad'];
  const explanations = ['genel kayıt kuralı ve atlasın okul kitabı olması arasındaki bağı açıklayarak atlasın kayıtlı olduğu sonucuna ulaşır; tümdengelim terimi ayrıca şart değildir', 'aynı atlas hakkında aynı zamanda ve aynı bakımdan kayıtlı olma ile olmamanın birlikte doğru olamayacağını açıklar', 'kabul edenlerin sayısının atlasın gerçekten kayıtlı olduğuna kanıt oluşturmadığını açıklar'];
  return labels.map((label, i) => {
    if (logic) {
      const naming = shares[i] > 0 ? Math.max(1, Math.floor(shares[i] / 4)) : 0, explanation = shares[i] - naming;
      return `${label}: ${shares[i]} puan. Tam: adlandırma ve açıklama doğru ve eksiksizdir. Adlandırma: ${names[i]} (${naming} puan); yok/yanlış: 0 puan. Açıklama: ${explanations[i]} (${explanation} puan); kısmi: doğru fakat eksik açıklama (${Math.floor(explanation / 2)} puan); yok/yanlış: 0 puan. İki bileşen bağımsız puanlanır.`;
    }
    return `${label}: ${shares[i]} puan. Tam: ${descriptions[label] ?? reviewedCriterionDescriptions[label] ?? grade11CriterionDescriptions[label] ?? 'doğru ve eksiksiz'}; kısmi: doğru fakat eksik (${Math.floor(shares[i] / 2)} puan); yok/yanlış: 0 puan.`;
  }).join('\n') + '\nEşdeğer gerekçeli yanıtlar kabul edilir. Sunum biçimi ayrıca puan kaybettirmez.';
}
// 11. sınıf yazılı senaryolarından türetilen özgün görevler, aynı çıktı ve bileşen izini koruyarak üretim ve inceleme havuzlarına eklenir.
appendGrade11ScenarioTasks(earlyUnits);
appendGrade11ScenarioTasks(reviewUnits);
