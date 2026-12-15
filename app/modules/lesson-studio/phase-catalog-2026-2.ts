import { philosophyPhaseCatalog2026 } from "./phase-catalog-2026.ts";

/**
 * 2026.2 sürümüne ait açık katalog bağı.
 * 22 çıktı kodu ve süreç bileşeni aynı kaldığı için 2026.1'de öğretmen incelemesinden
 * geçmiş alan-özgü 80 dakikalık akışlar yeniden kullanılır. 2026.2 kaynak metnindeki
 * tek süreç bileşeni yazım düzeltmesi runtime paketinden alınır; akış metni kodu
 * değiştirmez. Sürüm bağı ayrı tutulur ki yeni sürüm için katalog kapısı açıkça
 * denetlenebilsin.
 */
export const philosophyPhaseCatalog2026_2 = philosophyPhaseCatalog2026;
