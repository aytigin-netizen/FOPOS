// Çalışma zamanı paketi aktivasyon anahtarı.
//
// Psikoloji ve Mantık paketleri 11 Aralık 2026'da yazıldı (Seçenek B, 1. adım) ama ürün
// yüzeyi açılmadı: paketler loader'a kaydedilmediği için loadPackage fırlatıyordu.
// Bu modül tek bir aktivasyon tablosu tutar:
//
//   enabled  → paket loader üzerinden yüklenebilir, branş kayıtları listelenir.
//   disabled → paket kayıtlıdır ama kapı kapalıdır: loadPackage fırlatır, branş ürün
//              yüzeyinde görünmez, capability "disabled" döner.
//
// Tablo tek kaynaktan (aşağıdaki dizi) üretilir; kaynak kayıt defterindeki
// runtimePackageAvailable bayraklarıyla eşitliği sözleşmeyle denetlenir.
//
// NOT: Bu tablo bir aktivasyon KAPISIDIR. Kayıt satırı eklemek paketi üretime açmaz;
// ürün yüzeyini açmak için ayrıca adım 3 (üretim içerik adaptörü) ve adım 4 (bayrak
// açma) gerekir. Kapı açıldığında sözleşmeler (tests/curriculum-2026-only-sources.test.mjs,
// tests/psychology-logic-runtime-packages.test.mjs) aynı PR'da güncellenir.

export const RUNTIME_PACKAGE_ACTIVATION_SUMMARY: readonly string[] = Object.freeze([
  "philosophy@2026.1=enabled",
  "sociology@2026.1=enabled",
  "psychology@2026.1=disabled",
  "logic@2026.1=disabled",
]);

type ActivationEntry = {
  key: string;
  disciplineCode: string;
  datasetVersion: string;
  enabled: boolean;
};

const activationEntries: readonly ActivationEntry[] = Object.freeze(
  RUNTIME_PACKAGE_ACTIVATION_SUMMARY.map((entry) => {
    const [key, state] = entry.split("=");
    const [disciplineCode, datasetVersion] = key.split("@");
    return { key, disciplineCode, datasetVersion, enabled: state === "enabled" };
  }),
);

function normalize(code: string): string {
  return code.trim().toLocaleLowerCase("en-US");
}

// Bu branşın çalışma zamanı paketi yüklenebilir mi? Kapı kapalıysa false.
export function runtimePackageActivated(
  disciplineCode: string,
  datasetVersion = "2026.1",
): boolean {
  const normalized = normalize(disciplineCode);
  const version = datasetVersion.trim();
  return (
    activationEntries.find(
      (entry) => entry.disciplineCode === normalized && entry.datasetVersion === version,
    )?.enabled === true
  );
}

// Kapı hatası mesajında kullanılan durum satırı: "psychology@2026.1=disabled" biçiminde.
export function runtimePackageActivationEntry(key: string): string {
  const entry = activationEntries.find((candidate) => candidate.key === key.trim());
  return `${entry?.key ?? key.trim()}=${entry?.enabled ? "enabled" : "disabled"}`;
}

// Öğretmen/ürün yüzeyi için listelenebilen branşlar: yalnız kapısı açık olanlar.
export function listActivatedDisciplines(): readonly string[] {
  return Object.freeze(
    activationEntries.filter((entry) => entry.enabled).map((entry) => entry.disciplineCode),
  );
}
