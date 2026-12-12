// Psikoloji ve Mantık üretim içeriği için öğretmen onay kaydı.
//
// Bu kayıt, aktivasyon kapısından AYRI bir kapıdır:
//   • Aktivasyon kapısı (src/core/curriculum/runtime-activation.ts) paketin ve motorların
//     ürün yüzeyinde görünmesini açıp kapatır.
//   • Onay kaydı (bu dosya) öğretmenin bu dersin YENİ üretim metnini inceleyip onayladığını
//     gösterir. Kayıt dolmadan bu metinler üretime girmez.
//
// Kayıt, çıktının TEMEL (sınıfsız) koduna yazılır: PSK.1.1, MAN.2.3 …
// İçerik 10/11/12 sınıflarında aynı olduğu için onay da bir kez verilir.
//
// Öğretmen onayı: Aytekin YILMAZ, 12 Aralık 2026 — 30 çıktının tamamı (Psikoloji 13,
// Mantık 17). İnceleme formu: docs/quality/psychology-logic-production-content-approval-form-20261212.md
//
// AYNİ GÜN KURALI: 12 Aralık 2026'da FEL.10.9.1 havuz onayı da verildi (#320). Canlı işaret
// defterine aynı tarih ikinci kez yazılmaz; bu onayın kanıtı doğrudan ölçümle (canlı pakette
// bu kaydın bulunması) verilir.

export const productionContentApproval: Readonly<
  Record<string, { approvedBy: string; approvedAt: string }>
> = {
  'PSK.1.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'PSK.2.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'PSK.2.2': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'PSK.2.3': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'PSK.2.4': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'PSK.3.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'PSK.3.2': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'PSK.3.3': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'PSK.3.4': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'PSK.4.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'PSK.4.2': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'PSK.4.3': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'PSK.4.4': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.1.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.1.2': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.1.3': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.2.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.2.2': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.2.3': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.3.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.3.2': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.3.3': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.3.4': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.3.5': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.4.1': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.4.2': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.4.3': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.4.4': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.4.5': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
  'MAN.4.6': { approvedBy: 'Aytekin YILMAZ', approvedAt: '2026-12-12' },
};

export function isProductionContentApproved(baseOutcomeCode: string): boolean {
  return Object.hasOwn(productionContentApproval, baseOutcomeCode.trim());
}

// Bu çıktının üretim metni öğretmen onayı bekliyor mu?
export function awaitsProductionContentApproval(baseOutcomeCode: string): boolean {
  return !isProductionContentApproved(baseOutcomeCode);
}
