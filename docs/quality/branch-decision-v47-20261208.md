# `feature/v47-secure-teacher-workspace` kararı — roadmap (8 Aralık 2026)

**Karar: roadmap.** Dal şimdilik birleştirilmez, yeniden tabanlanmaz; gelecekteki bir "v47 güvenli
öğretmen çalışma alanı" sürümüne referans uygulama olarak saklanır. Uç SHA kayıt altındadır.

## Ölçülen durum

| Ölçüm | Değer |
| --- | --- |
| Uç commit | `09d81b4dc1b2da4f5b5ce7c3b62a5e0883396e61` (24 Temmuz 2026) |
| Taban | `8affbeb` — "FOPOS v46 sürüm tabanını belgele (#21)" |
| Kapsam | 23 dosya, +2090 satır, 7 yeni test dosyası, 1 migration SQL |
| Uzak durum | Açık, korunuyor |

İçerik: kişi başına çalışma alanı (personal workspace) onboarding'i, oturum güvenliği, doğrulanmış
kimlik, çalışma alanı kapsamlı depolama, belge/oturum/hesap depoları, `migrations/0001_v47_secure_workspace.sql`,
dashboard ve gezinmenin öğretmen bağlamından beslenmesi.

## Neden şimdi birleştirilmiyor

1. **Veri modeli değişmiş.** Migration SQL'i v46 şemasına göre yazılmış. O günden bu yana D1 tarafında
   sınıf/şube izolasyonu, ödev takibi entegrasyonu ve sınav izi tabloları değişti; mevcut kayıtların
   kişi bazlı çalışma alanına taşınması için ayrı bir migration planı gerekir.
2. **Kimlik ve oturum katmanı birlikte gözden geçirilmeli.** Dal kendi oturum deposunu getiriyor; bu,
   canlıdaki oturum akışıyla birlikte değerlendirilmelidir.
3. **Test tabanı uyumsuz.** Yedi test dosyası v46 tabanına göre yazılmış; main'deki güncel sözleşme
   testleriyle (şu an 990) birlikte çalıştırılmalı, gerekiyorsa uyarlanmalıdır. Aksi halde merge
   "yeşil görünen ama etkisiz" bir durum yaratabilir.
4. **Öğrenci verisi sınırı.** Çalışma alanı izolasyonu öğrenci verisine dokunuyor; AGENTS.md kuralı
   gereği bu tür değişiklikler izolasyon sözleşmesiyle birlikte ele alınmalıdır.

## Yol haritası (kararın açılması için koşullar)

1. v47'nin kapsamının ve sürüm planının yapılması (hangi modüller, hangi sıra).
2. Migration planı: mevcut D1 verisinin kişi bazlı çalışma alanına taşınması, geri alınabilirlik.
3. Dalın güncel main üzerine yeniden tabanlanması ve testlerin güncel sözleşmeye uyarlanması.
4. Kimlik/gizlilik incelemesi: öğrenci verisi ve öğretmen hesabı sınırları.
5. Merge kapısı: CI yeşil + canlı ölçüm + `durum.md`/`devir.md` güncellemesi.

## Kapsam dışı bırakılan

Dalın main'e alınması, migration'ların çalıştırılması, kodun yeniden yazılması. Bu karar bir kod
değişikliği değil, bir yol haritası kaydıdır.

## Diğer açık dal kararı

`codespace-potential-capybara-xrwwgg9g6v6vh9979` (24 Eylül 2026) hâlâ karar bekliyor: içindeki 7 geçiş
belgesinin port edilip edilmemesi ölçülerek ayrı bir kayıt açılacak.

Yerel: 8 Aralık 2026 · gönderen: MCode
