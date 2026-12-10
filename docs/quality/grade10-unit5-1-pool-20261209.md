# FEL.10.5.1 görev havuzu — taslak (9 Aralık 2026)

FEL.10.5.1 (Ahlak felsefesi) çıktısının görev havuzu **taslak** olarak yazıldı. Bu kayıt,
içeriğin öğretmen onayına sunulduğu dosyanın kendisidir; onay kaydı `grade10PoolContentApproval`
içine yazılana kadar havuz üretime girmez ve A/B kapasitesi 2'de kalır.

## Ölçü

| Ölçüm | Değer |
| --- | --- |
| Bileşen | 4 (kavram · problem · değerlendirme · inceleme) |
| Görev | 4 × 30 = **120** |
| Düzey dağılımı | bileşen başına düzey başına 6 (anlama · uygulama · çözümleme · değerlendirme · oluşturma) |
| Şablon görev | 10 (dokunulmadı; vakanın kendi görev geçersiz kılmaları da korundu) |
| Onaylı havuzla A/B kapasitesi | 2 → **8** |

FEL.10.3.1, FEL.10.4.1 ve FEL.10.6.1 havuzlarıyla aynı düzen ve aynı ölçek.

## İçerik ilkeleri

1. **Aynı kalıbın çoğaltılmaması.** 120 görevin her biri kendi durumunu ve kendi anahtarını taşır.
2. **Vakaya bağlılık.** Görevler FEL.10.5.1 vakasının durumuna bağlıdır: sınıftaki yalan tartışması
   üzerine "evrensel ahlak yasasının imkânı" sorusu, ortak yargı ile ortak ihtiyacın yarışı, kuşkucu
   üçüncü ses (koşullar belirliyorsa sorumluluk yoktur) ve metindeki düşünce deneyi (iki habersiz
   toplumun masum zarar yasağı).
3. **Kapsam dışına çıkılmaması.** Vakanın dışında bırakılan konular (erdem, ahlak kuramlarının
   ayrıntısı; vicdan ve kötü yalnız vakadaki tek görevde) görevlerde bağımsız olarak işlenmez;
   düşünür adı ve alıntı yoktur.
4. **Kesin kanıt iddiası yok.** Değerlendirme anahtarları gerekçeli alternatif yanıtları kabul eder.
5. **Alıntı sadakati.** Metinden alıntı vaka metninden birebir alınır; analist cümlesi tırnaksız
   yazılır (PR #301 kuralı).
6. **Şablon görevle çakışma yok.** Havuz kökleri mevcut 10 şablon görevin köklerinden ayrıdır;
   sözleşme testi bunu ölçer.

## TYMM izi (F10_U5)

| Unsur | Kodlar |
| --- | --- |
| Alan becerisi | SBAB14. Felsefi Muhakeme |
| Eğilimler | E1.1 Merak · E1.2 Bağımsızlık · E3.3 Yaratıcılık · E3.5 Açık Fikirlilik · E3.7 Sistematiklik · E3.8 Soru Sorma · E3.10 Eleştirel Bakma |
| Değerler | D3 Çalışkanlık · D11 Özgürlük · D14 Saygı · D15 Sevgi · D16 Sorumluluk |
| Okuryazarlık | OB1 Bilgi Okuryazarlığı · OB5 Kültür Okuryazarlığı |
| Süreç bileşeni | a (kavram) · b (problem) · c (değerlendirme) · ç (inceleme) |

## Sözleşme ve ölçüm

- Sözleşme: `tests/philosophy-grade10-unit5-pool.test.mjs` (10 test) — `package.json` →
  `test:contracts` satırına eklendi.
- Yerel ölçüm: **1021/1021** sözleşme (önceki 1011 + 10 yeni), typecheck temiz, lint 0 hata
  (9 mevcut uyarı), build başarılı.
- Yuva envanteri değişmedi: `npm run measure:task-templates` → 1270 yuva, 870 havuz yuvası,
  100 jenerik yuva (FEL.10.5.1 vaka dosyasından geldiği için envanter kapsamı dışıdır;
  eksikliği derinliktir, jenerik yuva değildir).

## Sıradaki adım

Öğretmen havuz onayı: onay gelirse `grade10PoolContentApproval` içine `FEL.10.5.1` kaydı yazılır,
kapasite 2 → 8 çıkar, merge + deploy + canlı ölçüm yapılır. Sıra (P2 planı): ~~10.4~~ → ~~10.6~~ →
**10.5 (havuz taslağı hazır)** → 10.7 → 10.8 → 10.9 → (10.1.1 / 10.2.1 / 10.2.2 jenerik yuvalar).
Açık içerik maddesi: FEL.10.3.1 havuzundaki 74 benzer tırnak deseni (onaylı içerik, ayrı inceleme).

Yerel: 9 Aralık 2026 · gönderen: MCode
