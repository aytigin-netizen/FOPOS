# Görev havuzu sadakat sözleşmesi (10 Aralık 2026)

Bu belge, onaylı 10. sınıf felsefe görev havuzlarının kalıcı kalite sözleşmesini
(`tests/pool-fidelity-contract.test.mjs`) tanımlar: hangi ölçümler yapılır, hangi eşikler
geçerlidir, ölçüm öncesi ve sonrası sayılar neydi ve kuralların boş güvence olmadığı nasıl
sınandı.

## 1. Sorunun ölçülmüş hâli

**Öğrenci kitapçığında yalnızca vaka metni (`passage = context`) ve görev kökü bulunur**
(`app/modules/exam-builder/philosophy-exam-content-2026.ts`, üretici yorumu: "Öğrenci
kitapçığında yalnızca metin ve görev bulunur"). Vakanın düşünce deneyi, gündelik örnek
istemi, karşılaştırması, tanım eleştirisi, "Not:" satırı, "gizli öncül" etiketi ve
değerlendirme ölçütleri (tutarlılık, açıklama gücü, açıklama borcu) **öğretmen tarafındadır**.

Ölçüm (5 havuz × 120 görev = 600 görev) şu sonucu verdi:

| Ölçüm | Sonuç |
| --- | --- |
| Metne yöneltilmiş ama metinde **bulunmayan** alıntı (K2) | 11 görev |
| Metinde **olmayan** öğretmen tarafı malzemeyi "metinde" gösteren kök/anahtar (K3) | 23 görev |
| Havuz görevinin şablon bankasını/override görevini yeniden üretmesi (K1) | 0 (eşik 0.45) |

Dağılım (K2 + K3): FEL.10.3.1 → 2, FEL.10.4.1 → 11, FEL.10.5.1 → 3, FEL.10.6.1 → 21,
FEL.10.7.1 → 0.

**Örnek (ölçülmüş, gerçek görev):** FEL.10.4.1 havuzundaki "Metindeki “gizli öncül” ifadesini
açıklayınız ve metinden bir örnek veriniz." görevi öğrenciye kitapçığında "gizli öncül"
ifadesini gösteremez; cevap anahtarındaki "Metindeki örnek" ifadesi de metinde bulunmayan bir
örneği metne bağlıyordu. Aynı sınıfta "Metindeki düşünce deneyinin hangi soruya ışık tuttuğunu
yazınız." görevi de metinde olmayan bir düşünce deneyine gönderme yapıyordu.

## 2. Üç kural

### K1 — Yakın-tekrar
Havuz görev kökü, onaylı şablon bankasının görevini veya vakanın kendi geçersiz kılma
(override) görevini **yeniden üretmemelidir**. Ölçüm: 4-gram Jaccard, eşik **0.45**.
Türkçe duyarlı küçük harfe çevirme ve noktalama ayrımı uygulanır; tırnak içeriği
silinmez (silinirse ölçüm sahte eşleşme üretir: unit3'te 1.00).

### K2 — Alıntı sadakati
Kökte metne yöneltilen (alıntıdan önce aynı maddede **"metindeki"** ya da **"vakadaki"**)
her tırnaklı ifade vaka metninde **birebir** bulunmalıdır. Belirsiz biçimler ("metinde",
"metne göre") kullanılmaz: FEL.10.3.1'deki "... bir metin yazınız ve metinde “oluş” ile “fenomen”
kavramlarını kullanınız" görevinde "metinde" yazılacak metni gösterir, vaka metnini değil.

### K3 — Metin atfı
Görev kökü (ve anahtar metin), metinde bulunmayan öğretmen tarafı malzemeyi metindeymiş gibi
göstermemelidir. Kural, terimin vaka metninde **bulunup bulunmadığına** göre kendiliğinden
gevşer: bir metin gerçekten düşünce deneyi içeriyorsa "metindeki düşünce deneyi" ifadesi
serbest kalır. Öğrenci terimi **kendisi kuruyorsa** ("metindeki tartışmayı sınayan bir düşünce
deneyi kurunuz") atıf yanlış sayılmaz.

**Öğretmenin değerlendirme ölçütü "mercek" olarak kullanılabilir** — bu, onaylı şablon bankasındaki
kalıptır: "Tutarlılık ölçütünü metindeki iki görüşe de uygulayınız: ...". Ölçüt adı, passage
işaretinden **sonra** gelmelidir; "Metindeki “tutarlılık” değerlendirmesi" yanlıştır.

## 3. Ölçüm sonrası

| Havuz | K1 | K2 (önce → sonra) | K3 (önce → sonra) |
| --- | --- | --- | --- |
| FEL.10.3.1 | geçti | 2 → 0 | 0 → 0 |
| FEL.10.4.1 | geçti | 4 → 0 | 7 → 0 |
| FEL.10.5.1 | geçti | 0 → 0 | 0 → 0 |
| FEL.10.6.1 | geçti | 5 → 0 | 16 → 0 |
| FEL.10.7.1 | geçti | 0 → 0 | 0 → 0 |

Düzeltilen görevler: düzey, sıra ve TYMM izi değiştirilmedi; yalnız kök ve anahtar metni
gerektiği kadar yeniden yazıldı. Öğretmen tarafı malzeme gereken görevlerde malzeme **kökün
içine** taşındı (vaka sözleşmesi 3. ilke: "Her görev kökü, cevap anahtarının dayandığı malzemeyi
kendi içinde taşır").

## 4. Boş güvence olmadığının kanıtı

- **K1**: sözleşmenin kendi ölçüm testi, en yakın havuz görevi ile şablon arasındaki benzerliğin
  ≥ 0.20 olduğunu doğrular; eşik 0.45'in altındaki gerçek görevler geçer.
- **K2**: sözleşme, denetlenen yöneltilmiş alıntı sayısının ≥ 10 olduğunu doğrular.
- **K3**: kural kümesi boş değildir; ihlal bulunduğunda sözleşme **kırmızı** düşer.
- **Mutasyon sınaması**: kurallara kasıtlı olarak aykırı görev eklendiğinde (metne yöneltilmiş
  olmayan alıntı; "metindeki düşünce deneyi"; şablonun kopyası) ilgili test kırıldı.

## 5. Kapsam ve sınırlar

- Sözleşme **onaylı 5 havuzu** (10.3.1 – 10.7.1) kapsar. 11. sınıf havuzları (taslak) ve erken
  ünite yuvaları (10.1.1 / 10.2.1 / 10.2.2) kapsam dışıdır; onlar farklı bir mekanizma
  kullanır (`Focus.tasks` / `earlyUnitTasks`).
- K1'in referans kümesi onaylı şablon bankası + vaka override görevleridir; 11. sınıf havuzları
  referans kümesine dahil değildir.
- Anahtar metinler de K3 ile denetlenir: anahtar öğretmen içindir, ancak metinde bulunmayan
  malzemeyi varmış gibi göstermemelidir.

## 6. İlgili kayıtlar

- Görev havuzu onayı ve kapasite: `docs/quality/grade10-unit7-1-pool-20261210.md`.
- Durum değerlendirmesi: `docs/quality/status-assessment-20261210.md`.
- Envanter tabanı düzeltmesi: aynı belgede "jenerik yuva" bölümü.

Yerel: 10 Aralık 2026 · gönderen: MCode
