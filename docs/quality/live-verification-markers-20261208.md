# Canlı dağıtım doğrulama işaretleri (8 Aralık 2026)

Canlı sürüm doğrulaması, deploy sonrası "gerçekten yeni içerik mi?" sorusunu yanıtlar.
İşaretler üç yerde aranır: derlenmiş JS parçaları, derlenmiş stil dosyası ve
sunucuda basılan ana sayfa HTML'i.

## Neden bu kapsam genişletildi

20 Ekim 2026 denetiminden bu yana 30'dan fazla PR birleşti; canlı doğrulama betiği
yalnız #246'ya kadar işaret arıyordu. Yani 26 Kasım'daki modern arayüz dalgası,
Ödev Takibi entegrasyonu ve düşünce deneyleri canlıda olmasa da betik yeşil verirdi.
"Yeşil görünen ama etkisiz dağıtım" koruması bu dönem için kördü.

## İşaret kaydı

`scripts/live-deployment-markers.mjs` → `MARKERS`. Her kayıt: `{ pr, text, target }`.

| PR | İşaret | Hedef |
| --- | --- | --- |
| #234 | Önceki sorularla sınav oluştur | js |
| #235/#238 | Sadelik · Taş, su ve hava madde midir? | js |
| #241 | TYMM ÇERÇEVE İZİ | js |
| #242 | Sınav aktarımındaki süreç bileşeni boş olamaz. | js |
| #246 | Beceriler arası ilişkiler · Okuryazarlık becerileri | js |
| #268–#271 | Ödev Takip Uygulaması | js |
| #272–#278 | Düşünce Deneyleri Laboratuvarı | js |
| #279 | --m-indigo-800:#25217a | css |
| #284 | today-tymm-title | js |
| #285 | html[data-theme=dark] .studio-hero | css |
| #288 | html[data-theme=dark] .meeting-results | css |
| #289 | html[data-theme=dark] .thought-lab · html[data-theme=dark] .resource-center | css |
| #290 | .studio-workflow li.complete · .thought-unverified-label | css |
| #291 | .today-header>.today-header-art+div | css |
| #238 | onay kaydı (Aytekin YILMAZ + 2026-10-17) | js |

### İşaret seçim kuralları

1. **Kaynakta gerçekten bulunan metin.** İşaret, uygulamanın kendi kaynak dosyasında
   bulunan bir metindir; temsilî değildir.
2. **Kaynakta tekil.** CSS işaretleri yalnız tema katmanında bulunan seçicilerdir
   (`globals.css`'de karşılığı olmayan koyu tema varyantları, `--m-indigo-800` gibi
   belirteçler). Böylece eski bir stille karışmaz.
3. **Hedef türü doğru.** CSS işareti stil dosyasında, JS işareti betikte aranır.
   `tests/live-deployment-markers.test.mjs` bunu denetler.
4. **Boşluk ve tırnak duyarsız.** Minify edilen stil dosyası tırnakları ve boşlukları
   kaldırır; karşılaştırma yalnız anlamlı karakterlere bakar.

## Kayma koruması (mutasyonla kanıtlandı)

`tests/live-deployment-markers.test.mjs`:

1. Her işaretin metni, hedef türüne uygun kaynak dosyalarında bulunur.
2. `css` işaretleri .css dosyasında, `js` işaretleri betik kaynağında bulunur.
3. Modern arayüz dalgasının her dilimi (#268–#291) temsil edilir.
4. İşaret metinleri boş değildir, tekrarlanmaz, PR etiketlidir.

**Mutasyon kanıtı:** bir işaret metni bozulduğunda (ör. `Ödev Takip Uygulaması` →
`Ödev Takip Uygulaması YANLIŞ`) iki test kırmızıya döndü; canlı doğrulama betiği
eksik işaret için **çıkış 1** verdi, gerçek işaretlerle **çıkış 0** verdi.

Not: `scripts/live-deployment-markers.mjs` ve `scripts/verify-live-deployment.mjs`
kaynak taramasına dahil edilmez; aksi hâlde her işaret "kaynakta bulundu" sayılır ve
koruma anlamsızlaşırdı.

## Ölçülen sonuç (8 Aralık 2026, canlı `foposophos.com`)

58 JS parçası + 1 stil dosyası indirildi, erişilemeyen aday 0. **18 işaretin tamamı VAR.**
