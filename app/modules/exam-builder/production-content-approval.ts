// Psikoloji ve Mantık üretim içeriği için öğretmen onay kaydı.
//
// Bu kayıt, aktivasyon kapısından AYRI bir kapıdır:
//   • Aktivasyon kapısı (src/core/curriculum/runtime-activation.ts) paketin ürün
//     yüzeyinde görünmesini açıp kapatır.
//   • Onay kaydı (bu dosya) öğretmenin bu dersin YENİ üretim metnini inceleyip
//     onayladığını gösterir. Kayıt dolmadan bu metinler üretime girmez.
//
// Kayıt, çıktının TEMEL (sınıfsız) koduna yazılır: PSK.1.1, MAN.2.3 …
// İçerik 10/11/12 sınıflarında aynıdır; onay da bir kez verilir.
//
// 3. adımda (13 Aralık 2026) kayıt BOŞTUR: yazılan metinler öğretmen incelemesine
// sunulur. Onay verildiğinde kayıt buraya eklenir (aynı gün iki ayrı kayıt verilirse
// tarih ikinci kez yazılmaz; kanıt doğrudan ölçümle verilir).

export const productionContentApproval: Readonly<
  Record<string, { approvedBy: string; approvedAt: string }>
> = {};

export function isProductionContentApproved(baseOutcomeCode: string): boolean {
  return Object.hasOwn(productionContentApproval, baseOutcomeCode.trim());
}

// Bu çıktının üretim metni henüz öğretmen onayı bekliyor mu?
export function awaitsProductionContentApproval(baseOutcomeCode: string): boolean {
  return !isProductionContentApproved(baseOutcomeCode);
}
