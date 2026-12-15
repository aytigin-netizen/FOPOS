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
// ürün yüzeyini açmak için adım 3 (üretim içerik adaptörü) ve adım 4 (bayrak açma) gerekir.
//
// 15 Aralık 2026 — Felsefe 2026.2 paketi kaynak ve pedagojik sözleşme kanıtlarıyla etkinleştirildi. 2026.1 tarihsel uyumluluk için açık tutulur.\n// 12 Aralık 2026 — adım 4: Psikoloji ve Mantık bayrakları AÇILDI. Adım 3'te yazılan
// üretim içeriği öğretmen tarafından onaylandı (production-content-approval.ts, 30 çıktı),
// bu yüzden içerik kapısı da açıktır. Kapanan sözleşmeler: 13 kilitli test (liste karar
// belgesi §10'da) ve canlı işaret defterindeki #325 satırları.

export const RUNTIME_PACKAGE_ACTIVATION_SUMMARY: readonly string[] = Object.freeze([
  "philosophy@2026.1=enabled",
  "philosophy@2026.2=enabled",
  "sociology@2026.1=enabled",
  "psychology@2026.1=enabled",
  "logic@2026.1=enabled",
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
  datasetVersion?: string,
): boolean {
  const normalized = normalize(disciplineCode);
  const version = (datasetVersion ?? (normalized === "philosophy" ? "2026.2" : "2026.1")).trim();
  return (
    activationEntries.find(
      (entry) => entry.disciplineCode === normalized && entry.datasetVersion === version,
    )?.enabled === true
  );
}

// Kapı hatası mesajında kullanılan durum satırı: "<branş>@<sürüm>=disabled" biçiminde.
// (Somut bir ders adı burada yazılmaz: canlı işaret defteri kayma koruması bu metni
// aktivasyon tablosuyla çapraz denetler; buradaki kalıntı bir işaretin "kaynakta bulundu"
// sayılmasını yanlışlıkla sağlardı.)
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
