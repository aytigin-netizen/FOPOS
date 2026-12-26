/**
 * İsteğin `Origin` başlığının istek URL'si ile aynı kökten gelip gelmediğini
 * güvenli biçimde denetler.
 *
 * Eksik veya biçimsiz `Origin` başlıkları yakalanmamış `TypeError` (500)
 * üretmek yerine `false` döndürür; API rotaları bu durumda `403` döner.
 */
export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}
