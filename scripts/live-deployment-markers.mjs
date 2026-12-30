// Canlı dağıtım doğrulama işaretleri.
//
// Her işaret, canlıda o işin KENDİSININ bulunduğunu gösteren metindir.
// İşaret üç ayrı yerde aranır:
//   js  → derlenmiş JS parçalarında (içerik metni)
//   css → derlenmiş stil dosyasında (minify edilmiş seçici)
//   html→ sunucuda basılan ana sayfa HTML'inde
//
// KURAL: İşaret metni, kaynakta gerçekten bulunan bir metin olmalıdır; ilgisiz
// bir metin "canlıda var" sonucu üretir ama eksikliği gizler. Kayma koruması:
// tests/live-deployment-markers.test.mjs her işaretin kaynakta bulunduğunu ve
// hedef türünün doğru olduğunu (css işareti yalnız .css dosyasında) denetler.
//
// Not: chunk hash'i sürüm kimliği değildir; kimlik, içerik işaretleridir.

export const MARKERS = [
  // --- Önceki dönem (sınav havuzu, TYMM izi) ---
  { pr: "#234", text: "Önceki sorularla sınav oluştur", target: "js" },
  { pr: "#235/#238", text: "Sadelik", target: "js" },
  // 12 Aralık: özgün işaret "Taş, su ve hava madde midir?" idi; tırnak düzeltmesi (#332) bu
  // uydurma konuşmayı dolaylı anlatıma çevirdi. İşaret, yenilenen görev köküyle güncellendi.
  { pr: "#235/#238", text: "taşın, suyun ve havanın madde olup olmadığını soruyor", target: "js" },
  { pr: "#241", text: "TYMM ÇERÇEVE İZİ", target: "js" },
  { pr: "#242", text: "Sınav aktarımındaki süreç bileşeni boş olamaz.", target: "js" },
  { pr: "#246", text: "Beceriler arası ilişkiler", target: "js" },
  { pr: "#246", text: "Okuryazarlık becerileri", target: "js" },

  // --- 21 Kasım: Ödev Takibi entegrasyonu ---
  { pr: "#268–#271", text: "Ödev Takip Uygulaması", target: "js" },

  // --- 23–24 Kasım: Düşünce Deneyleri Laboratuvarı ---
  { pr: "#272–#278", text: "Düşünce Deneyleri Laboratuvarı", target: "js" },

  // --- 26 Kasım: modern tema belirteçleri ve ana sayfa TYMM çerçevesi ---
  { pr: "#279", text: "--m-indigo-800:#25217a", target: "css" },
  { pr: "#284", text: "today-tymm-title", target: "js" },
  { pr: "#285", text: "html[data-theme=dark] .studio-hero", target: "css" },
  { pr: "#288", text: "html[data-theme=dark] .meeting-results", target: "css" },
  { pr: "#289", text: "html[data-theme=dark] .thought-lab", target: "css" },
  { pr: "#289", text: "html[data-theme=dark] .resource-center", target: "css" },

  // --- 29 Kasım: başlık illüstrasyonu ve kalan modül katmanı ---
  { pr: "#290", text: ".studio-workflow li.complete", target: "css" },
  { pr: "#290", text: ".thought-unverified-label", target: "css" },
  { pr: "#291", text: ".today-header>.today-header-art+div", target: "css" },

  // --- 12 Aralık: PR #318 onay öncesi alıntı-kapsam düzeltmeleri ---
  // Her işaret, onay öncesi öğretmen kararıyla değiştirilen metnin canlı pakette
  // YENİ biçimde bulunduğunu gösterir; eski biçim canlıda kalmamalıdır.
  { pr: "#318", text: "bilmek için bir gerekçe göremiyorum", target: "js" },
  { pr: "#318", text: "gözlem sınama işi göremez demek aynı şey değildir", target: "js" },
  { pr: "#318", text: "bilimi bilim topluluğunun kabul ettiği bilgi sayan bir tanım da sonucu önceden kurar", target: "js" },
  { pr: "#318", text: "bilim, bilimsel yöntem, gözlem, hipotez, kuram ve paradigmadır", target: "js" },

  // --- 12 Aralık: Psikoloji/Mantık aktivasyonunun 4. adımı (bayrak açma) ---
  // Aktivasyon tablosu canlı pakette bu iki satırla bulunur: paketler kayıtlıdır ve kapı
  // AÇIKTIR. Satırların canlıda "enabled" olması, ürün yüzeyinin açıldığının doğrudan
  // kanıtıdır. (2. adımda bu satırlar "disabled" idi; o durumun kanıtı artık geçersiz.)
  { pr: "#331", text: "psychology@2026.1=enabled", target: "js" },
  { pr: "#331", text: "logic@2026.1=enabled", target: "js" },

  // 15 Aralık: Felsefe 2026.2 varsayılan çalışma zamanı aktivasyonu.
  { pr: "#353", text: "philosophy@2026.2=enabled", target: "js" },

  // --- 13 Aralık: Psikoloji/Mantık aktivasyonunun 3. adımı (üretim içeriği adaptörü) ---
  // Bu işaretler yeni metnin canlı pakette bulunduğunu gösterir. Ürün yüzeyinin açık
  // olmadığını göstermez: aktivasyon kapısının kapalı olduğu yukarıdaki #325 satırlarıyla
  // ölçülür (iki kanıt ayrıdır).
  { pr: "#327", text: "Psikolojik Muhakeme", target: "js" },
  { pr: "#327", text: "Mantıksal Çözümleme", target: "js" },
  { pr: "#327", text: "Program kazanım izi:", target: "js" },
  { pr: "#327", text: "Okul rehberlik servisine gelen bir öğrenci", target: "js" },
  { pr: "#327", text: "Geçerli bir çıkarım her zaman doğru bir sonuca ulaştırır mı?", target: "js" },

  // --- 30 Aralık: PR #359 — dar soru havuzlarının genişletilmesi ve sessiz kâğıt tekrarının kapatılması ---
  // İşaretler üç şeyi kanıtlar: (1) arayüz artık havuzu tükenen çıktının adını söylüyor,
  // (2) yeniden kullanımda kâğıdın birebir aynı çıktığı açıkça bildiriliyor,
  // (3) üç dar havuzun YENİ görev metinleri canlı pakette bulunuyor.
  { pr: "#359", text: "Kapsamı sınırlayan çıktı", target: "js" },
  { pr: "#359", text: "belirtkede tek bir A/B çifti bulunduğu için önceki kâğıtla BİREBİR aynı sorularla oluşturuldu", target: "js" },
  { pr: "#359", text: "Metinde felsefe, “bilgeliği arama” biçiminde tanımlanmıştır", target: "js" },
  { pr: "#359", text: "Metinde atlasın kayıtlı olduğu sonucuna ulaşılırken", target: "js" },
  { pr: "#359", text: "Metnin sonundaki inceleme sorusu hangi iki kavramı içerir", target: "js" },
];

// Öğretmen onay kaydı: tek parçada hem ad hem tarih aranır (kapasite 2→8 onayı).
// Her onay dönemi kendi tarihiyle ayrılır; tarih kaynakta yalnız o onay kaydında geçtiği için
// canlıdaki varlığı doğrudan kanıttır.
// 12 Aralık: #238 (2026-10-17) işareti kaldırıldı — FEL.10.3.1 havuz onayı tırnak düzeltmesiyle
// yenilendi ve kayıt tarihi 2026-12-12 oldu; eski tarih kaynaktan kalktı. Yeni onay için aynı gün
// kuralı gereği ikinci işaret yazılmaz (#320 aynı tarihi taşır); kanıt doğrudan ölçümle
// (canlı pakette FEL.10.3.1 kaydının bulunması) verilir.
export const APPROVAL_MARKERS = [
  { pr: "#301", who: "Aytekin YILMAZ", date: "2026-12-09" },
  { pr: "#309", who: "Aytekin YILMAZ", date: "2026-12-10" },
  // 12 Aralık: FEL.10.8.1 havuz onayı (kapasite 2 → 8). Tarih kaynakta yalnız bu onay kaydında
  // geçtiği için canlıdaki varlığı doğrudan kanıttır (yerel derlemede doğrulandı).
  { pr: "#320", who: "Aytekin YILMAZ", date: "2026-12-12" },
];


// İçerik onayı kaydı: aynı öğretmen onayı birden fazla havuz çıktısını kapsayabilir.
// Tarih tekil olmak zorunda olan genel APPROVAL_MARKERS listesinden ayrı tutulur;
// burada öğrenme çıktısı kodu + öğretmen + tarih aynı derlenmiş JS parçasında aranır.
export const CONTENT_APPROVAL_MARKERS = [
  { pr: "#333", outcomeCode: "FEL.10.3.1", who: "Aytekin YILMAZ", date: "2026-12-12" },
];
