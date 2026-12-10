# FEL.10.7.1 vaka inceleme paketi (10 Aralık 2026)

P2 yürütme planının (`docs/quality/grade10-pool-review-20261208.md`) sırasındaki dördüncü çıktı
**FEL.10.7.1 — Siyaset felsefesi** için vaka incelemesi. Bu belge vaka metnini öğretmen onayına
sunar; onay, havuz onayından **ayrı** bir kayıttır (`grade10CaseContentApproval`). Vaka onaylanmadan
havuz taslağına geçilmez; havuz onayı olmadan da kapasite 2'de kalır.

## Ölçülmüş durum

- Vaka dosyası: `app/modules/exam-builder/philosophy-cases-10-7.ts` (110 satır, tek vaka,
  A/B kapasitesi 2). Vaka #161'de yazıldı; #193'te kapsam dışı kavramlar cevap anahtarından
  çıkarıldı.
- `grade10CaseContentApproval` içinde **FEL.10.7.1 kaydı yok** (yalnız FEL.10.4.1 ve FEL.10.6.1,
  8 Aralık 2026; FEL.10.5.1, 9 Aralık 2026).
- Dosya başındaki not: *"ÖĞRETMEN ONAYI: vaka metni Aytekin tarafından onaylandı (kamp yerine
  kar fırtınası sahnesi, üçüncü ses ütopya savunucusu)."* — 10.5'ten farklı olarak dosyada
  **bekleyen inceleme notu yok**; #307'nin harf duyarsız taraması
  (`tests/philosophy-grade10-case-approval.test.mjs`) bu yüzden haklı olarak yeşildir. Ancak bu
  not resmî kaydın **yerine geçmez**: notun bildirdiği onay, kayıt haritasına hiç yazılmamış ve
  sözleşme testi onaylı vaka listesini tam eşleşmeyle (`deepEqual`) denetlediği için 10.7 bu
  listede yok. Onay kararı bu inceleme paketi üzerinden yeniden teyit edilmeli; kayıt onay
  kararıyla birlikte yazılmalıdır.
- Vaka üretimde kapsanıyor: `resolveExamContentEngine('philosophy').covers('FEL.10.7.1', '2026.1')`.

## Müfredat bağı (2026 programıyla karşılaştırma)

Kaynak: `app/data/felsefe_curriculum_2026.json` → `F10_U7` "SİYASET FELSEFESİ" (8 saat).

| Alan | 2026 programı | Vakanın kapsamı |
| --- | --- | --- |
| Çıktı | FEL.10.7.1 — siyaset felsefesinin konusunu, kavramlarını ve problemlerini muhakeme edebilme | Vaka, konu (iktidar), kavramlar ve iki temel problemi birlikte işler |
| İçerik çerçevesi | Siyaset felsefesinin konusu ve temel kavramları · Temel problemleri (**devletin kökeni**, **iktidarın kaynağı ve meşruiyeti**, **ideal düzen ve ütopyalar**) | Vakanın iki problemi çerçeveden ikisiyle birebir örtüşür: uyma borcunun kaynağı ve meşruiyeti; ideal düzen ve ütopya. **Devletin kökeni** kuramsal olarak işlenmez; yalnız küçük ölçekli örnek olarak (ilk gece kuralı → beşinci gün gerekçesiz tekrar) kapsam notunda değinilir |
| Anahtar kavramlar | adalet, birey, devlet, eşitlik, iktidar, özgürlük, toplum, ütopya | Vaka iktidar, meşruiyet, ütopya, birey, toplum kavramlarını tanımlar; adalet ve eşitlik ölçüt tartışmalarında, özgürlük onay–zorlama ayrımında geçer; devlet kavramı küçük ölçekli örneğin adlandırılmasının ötesine geçmez |
| Alan becerisi | SBAB14. Felsefi Muhakeme | Örtük öncül çıkarma, karşıt görüş değerlendirme, tutarlılık ölçütü |
| Değerler / okuryazarlık | D1. Adalet, D3. Çalışkanlık, D16. Sorumluluk, D19. Vatanseverlik · OB1. Bilgi, OB6. Vatandaşlık Okuryazarlığı | Kayırmacı yönetim örneği adalet sorusunu, uyma borcu sorumluluk sorununu açar; vatandaşlık okuryazarlığı onay ve meşruiyet bağlamına karşılık gelir. **Not:** 10.4/10.5/10.6'dan farklı olarak bu ünitede D1 Adalet, D19 Vatanseverlik ve OB6 Vatandaşlık Okuryazarlığı devrededir; havuzun TYMM izi bu kodlarla yazılacaktır |

Program dışına çıkılmıyor: devlet biçimleri ve meşruiyet kuramlarının tarihsel ayrıntısı dosyanın
başlık notunda ve `components[1]` kapsam notunda açıkça dışarıda bırakılmıştır.

## Vakanın yapısı

| Alan | İçerik |
| --- | --- |
| Vaka | Kar fırtınasında mahsur yüz kişilik grup; yetkili yok. İlk gece kuralı koyan ve uymayanı listenin sonuna yazan yolcu; beşinci gün "burada böyle yapılır"; gönüllü nöbet listesi kimse zorlamadan sürer |
| İki görüş | Ayşe: "Düzen için kuralı koyan ve uymayanı zorlayabilen biri olmalı" ↔ Bora: "Zorlayabilmek uymayı gerektirmez; ancak onay verilirse uymak zorundadır" |
| İki problem | (a) bir iktidara uyma borcunun kaynağı ve iktidarın meşruiyeti · (b) şimdiki düzenin ideal bir düzene göre ölçülmesi (ütopya) |
| Üçüncü ses | Ceren: "Şimdilik günü kurtarıyoruz, ama ideal bir düzen hedefimiz olmazsa şimdikinin iyi mi kötü mü olduğunu neye göre ölçeceğiz?" |
| Örtük öncül | "Uymayanı zorlayabilen ve düzeni sağlayan yönetime uymak gerekir; yani gücün varlığı uyma borcu doğurur" — aksi hâlde "uymak zorunda olmak" ile "uymak zorunda bırakılmak" aynı sayılır |
| İdeal düzen öncülü | Ceren'in akıl yürütmesi, ölçütün yalnız ideal düzen tasarımı olabileceğini varsayar; `implicitNote` ölçütün somut zarar, temel gereksinim ya da adalet duygusundan da gelebileceğini yazar |

## İnceleme için önerilen noktalar

1. **Kapsam ayrımı korunuyor.** Devletin kökeni problemi kuramsal olarak işlenmiyor; vaka bunu
   yalnız ilk gece kuralının beşinci gün gerekçesiz tekrar edilmesi örneğiyle gösteriyor ve
   `components[1]` bu sınırı açıkça yazıyor. Üç içerik çerçevesi.probleminden ikisi vakanın
   iki problemiyle birebir örtüşüyor.
2. **Üçüncü sesin örtük öncülü sınanan önsel olarak sunuluyor.** 10.4'teki kuşkucu öğrenci,
   10.5'teki determinist üçüncü ses ve 10.6'daki taklit önsel gibi, Ceren'in ölçüt arayışı da
   `implicitNote` ile sınanan bir varsayıma bağlanıyor; çelişki hata olarak değil, önsel olarak
   sunuluyor — dört vakada tutarlı kalıp.
3. **A/B çeşitliliği korunuyor.** `slots`, `twoExplanations`, `everyday`, `createArgument`,
   `otherContext`, `newReasonExample` alanları dolu; 2 `overrides` görevi var (onayın
   gerekliliği ile gücün yeterliliği ayrımı; "uymak zorunda olmak ≠ uymak zorunda bırakılmak").
   Öğretmen incelemesinde özellikle `otherContext` örneğinin (suyu yalnız yakınlarına dağıtan
   yönetim; kayırmacılık) öğrenciye yeni bir yol açıp açmadığına bakılmalı.
4. **Alıntı sadakati** (10.4/10.6'da yakalanan hata sınıfı). Ölçüm: öğrenci sesini taşıyan
   dört alan — `claim`, `objection`, `thirdVoice.claim` ve `conclusionQuote` — vaka metninde
   (`context`) **birebir** geçiyor (programatik doğrulama). Dosyadaki altı tırnaklı ifadenin
   (≥25 karakter) dördü öğrenci sesidir (üç ses + Bora cümlesinin birebir kesiti); kalan ikisi
   analist ifadedir ("bir iktidara uyma borcunun kaynağı" problem adlandırması; "düzen yine de
   düzensizlikten iyidir" örnek öğrenci yargısı) ve onaylı 10.4/10.5/10.6 dosyalarında olduğu
   gibi anahtar/ölçüt tarafında kalması kalıptan sapma değildir. Havuz yazımı aşamasında kural
   aynen uygulanacaktır: metinden alıntı → vaka metninden birebir, analist cümlesi → tırnaksız.
5. **Onayın niteliği.** Bu vakanın onayı **havuz onayından ayrıdır**: vaka üretime bağlıdır,
   havuz görevleri `grade10PoolContentApproval` kapısına tabidir. Öğretmen onayı ikisini
   ayırmalıdır. Ayrıca dosya başındaki mevcut "ÖĞRETMEN ONAYI" notuyla resmî kayıt arasında
   uyum sağlanmalıdır: kayıt yazılırken notun tarihsel ifadesi onay tarihini açıkça belirten
   biçime getirilebilir.

## Karar gereken

- FEL.10.7.1 vaka içeriği **onaylanıyor mu**? (Dosya başındaki not onayı bildiriyor; bu inceleme
  paketi kararı yeniden teyit eder.)
- Onaylanırsa: `grade10CaseContentApproval` içine `FEL.10.7.1` kaydı yazılır, sözleşme testi
  (`tests/philosophy-grade10-case-approval.test.mjs`) kayıt listesi bu çıktıyla güncellenir.
  Ardından sıradaki adım havuz taslağıdır (4 bileşen × 30 özgün görev, TYMM izli — bu ünitenin
  izi SBAB14 + D1/D3/D16/D19 + OB1/OB6 kodlarıyla — ve PR #301'de sabitlenen üç kuralla: birebir
  alıntı disiplini, havuz-bağlam sözleşmesi ayrımı, ordinal kapasite güncellemesi).

Sıra (P2 planı): ~~10.4~~ → ~~10.6~~ → ~~10.5~~ → **10.7** → 10.8 → 10.9 → (10.1.1 / 10.2.1 /
10.2.2 jenerik yuvalar). Açık içerik maddesi: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni
(onaylı içerik, ayrı inceleme).

Yerel: 10 Aralık 2026 · gönderen: MCode

## Karar (10 Aralık 2026)

Öğretmen (Aytekin YILMAZ) FEL.10.7.1 vaka içeriğini **onayladı**. Kayıt `grade10CaseContentApproval`
haritasına yazıldı (`FEL.10.7.1`, 2026-12-10) ve `tests/philosophy-grade10-case-approval.test.mjs`
kayıt listesi bu çıktıyla güncellendi: artık dört onaylı vaka var (10.4.1, 10.5.1, 10.6.1, 10.7.1).

Dosya başındaki "#161 dönemi" notu **silinmedi**; onay kaydının üstüne açıklayıcı bir satır eklendi.
Geçmiş kayıt ve denetim izi yeniden yazılmaz (AGENTS.md çalışma kuralları).

**Bu onay vaka onayıdır; havuz onayı değildir.** `grade10PoolContentApproval` içine kayıt yazılmadığı
için FEL.10.7.1 havuzu üretime girmez ve A/B kapasitesi **2'de (40 ordinal)** kalır.

Sıradaki adım: FEL.10.7.1 havuz taslağı — 4 bileşen × 30 = 120 özgün görev; TYMM izi SBAB14 ile
F10_U7'nin kanonik kodlarından (D1/D3/D16/D19 değerleri, OB1/OB6 okuryazarlık, E3.3/E3.5/E3.7/E3.10
eğilimleri); PR #301'de sabitlenen üç kural uygulanacak: birebir alıntı disiplini, havuz-bağlam
sözleşmesi ayrımı, ordinal kapasite güncellemesi.
