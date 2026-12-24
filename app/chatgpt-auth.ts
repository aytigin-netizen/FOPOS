import { headers } from "next/headers";
import type { AuthenticatedUserIdentity } from "./core/authenticated-user";
import { resolveAuthenticatedUser } from "./core/resolve-authenticated-user";
import { getRuntimeEnvironment } from "./core/runtime-environment";

export type ChatGPTUser = AuthenticatedUserIdentity;

export { chatGPTSignOutPath, safeRelativeReturnPath } from "./core/auth-return-path";
export { resolveAuthenticatedUser };

export async function getChatGPTUser(): Promise<ChatGPTUser | null> {
  return resolveAuthenticatedUser(await headers(), getRuntimeEnvironment());
}
