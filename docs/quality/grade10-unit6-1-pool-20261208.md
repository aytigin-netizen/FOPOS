# FEL.10.6.1 görev havuzu — taslak (8 Aralık 2026)

FEL.10.6.1 (Estetik ve sanat felsefesi) çıktısının görev havuzu **taslak** olarak yazıldı. Bu kayıt,
içeriğin öğretmen onayına sunulduğu dosyanın kendisidir; onay kaydı `grade10PoolContentApproval`
içine yazılana kadar havuz üretime girmez.

## Ölçü

| Ölçüm | Değer |
| --- | --- |
| Bileşen | 4 (kavram · problem · değerlendirme · inceleme) |
| Görev | 4 × 30 = **120** |
| Düzey dağılımı | bileşen başına düzey başına 6 (anlama · uygulama · çözümleme · değerlendirme · oluşturma) |
| Şablon görev | 10 (dokunulmadı; vakanın kendi görev geçersiz kılması da korundu) |
| Onaylı havuzla A/B kapasitesi | 2 → **8** |

FEL.10.3.1 ve FEL.10.4.1 havuzlarıyla aynı düzen ve aynı ölçek.

## İçerik ilkeleri

1. **Aynı kalıbın çoğaltılmaması.** 120 görevin her biri kendi durumunu ve kendi anahtarını taşır.
2. **Vakaya bağlılık.** Görevler FEL.10.6.1 vakasının durumuna bağlıdır: sergideki manzara resmi üzerine
   "güzellik nesnede mi izleyende mi" tartışması, kuşkucu üçüncü ses (taklit yoksa sanat değildir) ve
   metindeki düşünce deneyi (hoş ile güzel ayrımı).
3. **Kapsam dışına çıkılmaması.** Vakanın dışında bırakılan konular (güzelliğin hakikat/iyilik/yüce
   ile ilişkisi, yaratım ve oyun kuramları) görevlerde işlenmez; düşünür adı ve alıntı yoktur.
4. **Kesin kanıt iddiası yok.** Değerlendirme anahtarları gerekçeli alternatif yanıtları kabul eder.
5. **Şablon görevle çakışma yok.** Havuz kökleri mevcut 10 şablon görevin köklerinden ayrıdır;
   sözleşme testi bunu ölçer.

## TYMM izi (F10_U6)

| Unsur | Kodlar |
| --- | --- |
| Alan becerisi | SBAB14. Felsefi Muhakeme |
| Eğilimler | E3.5 Açık Fikirlilik · E3.7 Sistematiklik · E3.8 Soru Sorma · E3.10 Eleştirel Bakma |
| Değerler | D3 Çalışkanlık · D7 Estetik · D11 Özgürlük · D14 Saygı · D16 Sorumluluk |
| Okuryazarlık | OB4 Görsel Okuryazarlığı · OB9 Sanat Okuryazarlığı |
| Süreç bileşeni | a (kavram) · b (problem) · c (değerlendirme) · ç (inceleme) |

İz, F10_U6 ünitesinin kanonik program verisiyle karşılaştırılır. Dağılım ölçülür: dört eğilim, beş
değer ve iki okuryazarlık becerisi görevlerde kullanılır; her bileşende en az iki farklı eğilim,
değer ve okuryazarlık becerisi yer alır.

## Sözleşme testleri

`tests/philosophy-grade10-unit6-pool.test.mjs` (9 test):

1. dört bileşen × 30 görev, düzey başına 6; havuz vakaya bağlı
2. üretilebilir havuzda 40 kök / 40 anahtar benzersizliği, yer tutucu sıkmaz
3. düşünür adı, program cümlesi ve bilimsel bulgu iddiası yok; kökler soru/emir cümlesi
4. değerlendirme anahtarları gerekçeli alternatif yanıtı kabul eder
5. her görev TYMM izi taşır ve iz kanonik F10_U6 verisiyle eşleşir
6. TYMM izi dengelidir
7. **kapı kapalıyken** kapasite 2 ve havuz görevleri üretilmez
8. onay kaydı eklendiğinde kapı açılır ve kapasite 8 olur
9. inceleme aracı onay bekleyen havuzu öğretmene gösterir

İlk yazımda sözleşme testi **altı gerçek alan hatası** yakaladı (eğilim/değer/okuryazarlık alanlarının
birbirine karışması); altısı da düzeltildi. Test, bu yüzden ölü bir güvence değil.

## Kapı

`grade10PoolContentApproval` içine `'FEL.10.6.1'` yazılmadan bu dosya üretime girmez; A/B
kapasitesi 2'de kalır. Onay kaydı eklendiğinde merge + deploy + canlı ölçüm yapılır.
Vaka onayı (8 Aralık 2026, PR #296) ayrı bir kayıttır: `grade10CaseContentApproval`.

## Sonraki üniteler

10.5 → 10.7 → 10.8 → 10.9, ardından jenerik yuvalar (FEL.10.1.1, FEL.10.2.1, FEL.10.2.2).

Yerel: 8 Aralık 2026 · gönderen: MCode
