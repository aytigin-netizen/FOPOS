// Sınıfsız programlarda (Psikoloji, Mantık) paket, sınıf damgalı kopyalar üretir:
// PSK.1 -> PSK.10.1, PSK.1.1 -> PSK.10.1.1. Kopyalar tek kaynaktan gelir.
//
// Bu çözümleyici, damgalı kodu temel (sınıfsız) koda indirger. Yazılmış içerik ve
// onay kayıtları temel kodla yazılır; paket koduyla eşleştirme bu indirgeme ile
// yapılır, böylece bir içerik kümesi 10/11/12 sınıflarının üçüne de hizmet eder.
export function baseCurriculumCode(code: string, prefix: string): string {
  const parts = code.split(".");
  if (parts.length < 3 || parts[0] !== prefix) return code;
  return [parts[0], ...parts.slice(2)].join(".");
}
