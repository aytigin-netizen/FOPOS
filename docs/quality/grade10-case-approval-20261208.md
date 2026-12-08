# FEL.10.4.1 ve FEL.10.6.1 vaka onayı (8 Aralık 2026)

İnceleme paketi (`docs/quality/grade10-pool-review-20261208.md`) iki vakayı öğretmen onayına sundu.
8 Aralık 2026'da **her ikisi de onaylandı**. Kayıt, havuz onayından ayrı bir haritaya yazıldı:
`grade10CaseContentApproval` (`app/modules/exam-builder/philosophy-early-units-2026.ts`).

| Çıktı | Vaka | Onay kaydı |
| --- | --- | --- |
| FEL.10.4.1 | Bilgi felsefesi — doğruluk ölçütü tartışması (tümel uzlaşım ↔ uygunluk) ve kuşkucu üçüncü ses | Aytekin YILMAZ, 8 Aralık 2026 |
| FEL.10.6.1 | Estetik ve sanat felsefesi — güzelliğin nesnel mi öznel mi olduğu ve "sanat nedir?" sorusu | Aytekin YILMAZ, 8 Aralık 2026 |

## İncelemede ölçülen üç nokta

1. **Kapsam ayrımı korunuyor.** Her iki dosyada da "Not:" satırı vakanın dışında bırakılan problemleri
   açıkça sayar (10.4: bilginin kaynağı; 10.6: güzelliğin hakikat/iyilik/yüce ile ilişkisi, yaratım ve
   oyun kuramları). 2026 programı dışına çıkılmıyor.
2. **Üçüncü sesin örtük öncülü sınanan önsel olarak sunuluyor.** 10.4'te kuşkucu görüşün "kesinlik
   gerekir" önseli klasik bilgi tanımıyla çelişir ve sonuç yalnızca bu önsel kabul edilirse çıkar.
   10.6'da sanatı taklide bağlayan önsel müzik ve ebru örnekleriyle sınanır. Bu, 10.1.1'deki "iki yön
   birbirini dışlıyor" sorununun tersi: çelişki hata değil, sınanan önseldir.
3. **A/B çeşitliliği korunuyor.** `slots`, `twoExplanations`, `everyday`, `createArgument`,
   `otherContext`, `newReasonExample` alanları dolu → üretilen sorular tek kalıba düşmez.

## Onayın niteliği: iki ayrı kapı

| Kapı | Neyi açar | Kayıt |
| --- | --- | --- |
| **Vaka onayı** | Dosya başındaki "ÖĞRETMEN İNCELEMESİ BEKLİYOR" notunun kaldırılması; vaka metni onaylı sayılır | `grade10CaseContentApproval` |
| **Havuz onayı** | Görev havuzunun üretime girmesi; A/B kapasitesinin 2'den 8'e çıkması | `grade10PoolContentApproval` |

İkisi birbirinin yerine geçmez. Vaka onaylanmış olsa bile havuz onayı yoksa havuz üretime girmez.
Sözleşme: `tests/philosophy-grade10-case-approval.test.mjs`.

## Sıradaki adım

FEL.10.4.1 havuz taslağı (4 bileşen × 30 özgün görev) yazıldı ve **taslak PR** olarak açıldı; havuz
onayı bekliyor. Onay kaydı eklendiğinde kapasite 2 → 8 olur, merge + deploy + canlı ölçüm yapılır.
Ardından 10.6 → 10.5 → 10.7 → 10.8 → 10.9 sırası.

Yerel: 8 Aralık 2026 · gönderen: MCode
