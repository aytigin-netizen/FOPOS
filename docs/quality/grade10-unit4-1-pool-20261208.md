# FEL.10.4.1 görev havuzu — taslak (8 Aralık 2026)

FEL.10.4.1 (Bilgi felsefesi) çıktısının görev havuzu **taslak** olarak yazıldı. Bu kayıt, içeriğin
öğretmen onayına sunulduğu dosyanın kendisidir; onay kaydı `grade10PoolContentApproval` içine
yazılana kadar havuz üretime girmez.

## Ölçü

| Ölçüm | Değer |
| --- | --- |
| Bileşen | 4 (kavram · problem · değerlendirme · inceleme) |
| Görev | 4 × 30 = **120** |
| Düzey dağılımı | bileşen başına düzey başına 6 (anlama · uygulama · çözümleme · değerlendirme · oluşturma) |
| Şablon görev | 10 (dokunulmadı) |
| Onaylı havuzla A/B kapasitesi | 2 → **8** |
| Toplam görev yuvası | 1270 → 1270 + 120 (onaydan sonra) |

FEL.10.3.1 havuzuyla aynı düzen: dört bileşen × 30 görev, düzey başına 6. Bileşen sırası vakadaki
rollerle eşlenir (`roles: ['concept', 'problem', 'evaluate', 'inspect']`).

## İçerik ilkeleri

1. **Aynı kalıbın çoğaltılmaması.** 120 görevin her biri kendi durumunu ve kendi anahtarını taşır;
   20 Ekim'de çözülen çeşitlilik sorunu geri gelmez.
2. **Vakaya bağlılık.** Görevler FEL.10.4.1 vakasının durumuna bağlıdır: haberin doğruluğu
   tartışması (tümel uzlaşım ↔ uygunluk), kuşkucu üçüncü ses ("her şey sanıdır") ve metindeki düşünce
   deneyi (köyde herkesin kabul ettiği suyun içilemez olması).
3. **Kapsam dışına çıkılmaması.** Vakanın dışında bırakılan problemler (bilginin kaynağı) görevlerde
   işlenmez; düşünür adı, alıntı ve bilimsel bulgu iddiası yoktur.
4. **Kesin kanıt iddiası yok.** Değerlendirme anahtarları gerekçeli alternatif yanıtları kabul eder.
5. **Şablon görevle çakışma yok.** Havuz kökleri, mevcut 10 şablon görevin köklerinden ayrıdır
   (sözleşme testi bunu ölçer; ilk yazımda bir çakışma yakalandı ve düzeltildi).

## TYMM izi

Her görev `trace` alanında iz taşır; iz, F10_U4 ünitesinin kanonik program verisiyle karşılaştırılır.

| Unsur | Kodlar |
| --- | --- |
| Alan becerisi | SBAB14. Felsefi Muhakeme |
| Eğilimler | E3.6 Analitiklik · E3.7 Sistematiklik · E3.8 Soru Sorma · E3.10 Eleştirel Bakma |
| Değerler | D3 Çalışkanlık · D12 Sabır · D14 Saygı · D16 Sorumluluk |
| Okuryazarlık | OB1 Bilgi · OB2 Dijital · OB4 Görsel |
| Süreç bileşeni | a (kavram) · b (problem) · c (değerlendirme) · ç (inceleme) |

Dağılım ölçülür: dört eğilim, dört değer ve üç okuryazarlık becerisi görevlerde kullanılır; her
bileşende en az iki farklı eğilim, değer ve okuryazarlık becerisi yer alır.

## Sözleşme testleri

`tests/philosophy-grade10-unit4-pool.test.mjs` (9 test):

1. dört bileşen × 30 görev, düzey başına 6; havuz vakaya bağlı
2. üretilebilir havuzda 40 kök / 40 anahtar benzersizliği, yer tutucu sızmaz
3. düşünür adı, program cümlesi ve bilimsel bulgu iddiası yok; kökler soru/emir cümlesi
4. değerlendirme anahtarları gerekçeli alternatif yanıtı kabul eder
5. her görev TYMM izi taşır ve iz kanonik F10_U4 verisiyle eşleşir
6. TYMM izi dengelidir
7. **kapı kapalıyken** kapasite 2 ve havuz görevleri üretilmez
8. onay kaydı eklendiğinde kapı açılır ve kapasite 8 olur
9. inceleme aracı onay bekleyen havuzu öğretmene gösterir

## Kapı

`grade10PoolContentApproval` içine `'FEL.10.4.1'` yazılmadan bu dosya üretime girmez; A/B
kapasitesi 2'de kalır. Onay kaydı eklendiğinde merge + deploy + canlı ölçüm yapılır.
Vaka onayı (8 Aralık 2026) ayrı bir kayıttır: `grade10CaseContentApproval`.

## Sonraki üniteler

10.6 → 10.5 → 10.7 → 10.8 → 10.9, ardından jenerik yuvalar (FEL.10.1.1, FEL.10.2.1, FEL.10.2.2).

Yerel: 8 Aralık 2026 · gönderen: MCode
