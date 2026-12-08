# Müfredat kaynağı ve sürüm kararı

- Kullanıcının 4 Ekim 2026 kararı: Felsefe, Sosyoloji, Psikoloji ve Mantık için tek resmî kaynak 2026 öğretim programlarıdır.
- Kaynak dosyaları, orijinal adları, sayfa sayıları ve SHA-256 özetleri `sources/curriculum-2026/manifest.json` içindedir. İlgili dersin PDF'sini okumadan resmî içerik değiştirme.
- Yalnız 2026 müfredat verisi, paketi, kayıt girdisi ve ders aşama kataloğu kullanılabilir. Başka sürüm veya arşiv müfredat ekleme; kaynak/üretim fallback'i oluşturma.
- README, eski geçiş raporları, eski belge kayıtları, test fikstürleri ve MEB'in eski baskı sayfaları güncel müfredatın kanıtı değildir. Tarihsel belgeler yalnız geçmişin kaydıdır.
- Kodun resmî içerikle uyuşmaması tek başına içeriğin uydurma olduğunu kanıtlamaz. Baskı farkını ve kaynağı doğrula; somut farkı raporla.
- Ünite, süre, öğrenme çıktısı, süreç bileşeni ve TYMM bileşenlerini ilgili 2026 PDF'siyle karşılaştır. Başka ünitede geçen bir kod, bu ünite için kaynak kanıtı değildir.
- Resmî içerik ile öğretmen/pedagojik zenginleştirmeyi ayır. PDF'de bulunmayan öneriyi resmî içerik olarak etiketleme.
- Kaynak kaydı, çalışma zamanı paketi ve tamamlanmış üretim modülü farklı durumlardır. Psikoloji ve Mantık PDF'leri kayıtlıdır; modüller doğrulanmadan etkinleştirme.
- Eski belge ve denetim kayıtlarının sürüm kimliğini topluca 2026 olarak değiştirme. Bu kimlikler geçmiş üretimi tanımlar; yeni üretim için müfredat yetkisi vermez.
- Başka bir yapay zekânın açık dalındaki çalışmayı değiştirme. Main'den ayrı düzeltme dalında çalış; commit, push, PR, merge ve dağıtım kapılarını kullanıcının yetkisine göre yürüt.

## Çalışma kuralları (ekip koordinasyonu)

- Her çalışma turundan sonra `durum.md` (anlık durum) ve `devir.md` (devir teslimi) dosyalarını güncelle; gönderenin adını ve tarihi yaz.
- Çalışmaya başlamadan önce bu iki dosyayı ve son commit'leri oku; önceki turun bıraktığı yeri esas al.
- Değişiklikleri PR üzerinden geçir; main dalına doğrudan push edilmez.
- Sözleşme testleri, typecheck, lint ve build yerelde çalıştırılmadan PR açma.
- Yeni bir test dosyası eklediğinde `package.json` → `test:contracts` satırına da ekle; aksi hâlde CI onu çalıştırmaz.
- Öğrenci kişisel verisi harici yapay zekâya gönderilmez; gerçek öğrenci verisi test fixture'ı yapılmaz; geçmiş kayıtlar ve denetim izleri asla yeniden yazılmaz.
