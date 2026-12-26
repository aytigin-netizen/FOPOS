import {
  authenticatedUserFromHeaders,
  type AuthenticatedUserIdentity,
} from "./authenticated-user.ts";
import {
  selfHostedIdentityConfigured,
  type FoposRuntimeEnvironment,
} from "./runtime-environment.ts";
import {
  readCookie,
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "./self-hosted-session.ts";

/**
 * Oturum kimliğini verilen başlıklar ve çalışma zamanı ortamına göre çözer.
 *
 * İki sağlayıcı desteklenir:
 * - "self": Cloudflare Workers dağıtımı. Gerekli üç `FOPOS_*` değeri
 *   tanımlıysa kimlik yalnızca imzalı oturum çerezinden okunur; eksik veya
 *   geçersiz çerezde Sites başlıklarına kesinlikle düşülmez.
 * - "chatgpt": OpenAI Sites dağıtımı. Yalnızca kendi oturum ortamı
 *   yapılandırılmadığında barındırma katmanı başlıklarından okunur.
 */
export async function resolveAuthenticatedUser(
  requestHeaders: Pick<Headers, "get">,
  environment: FoposRuntimeEnvironment | null,
): Promise<AuthenticatedUserIdentity | null> {
  if (selfHostedIdentityConfigured(environment) && environment) {
    const cookie = readCookie(
      requestHeaders.get("cookie"),
      SESSION_COOKIE_NAME,
    );
    const session = await verifySessionToken(
      cookie ?? "",
      environment.FOPOS_SESSION_SECRET ?? "",
    );
    if (!session) return null;
    const displayName = session.name?.trim() || session.email;
    return {
      provider: "self",
      providerSubject: session.email,
      displayName,
      email: session.email,
      fullName: session.name?.trim() || null,
    };
  }

  return authenticatedUserFromHeaders(requestHeaders);
}
