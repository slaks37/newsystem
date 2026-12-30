import { createHmac } from "node:crypto";
import { getDatabase, schema } from "@/lib/db";
import { eq } from "drizzle-orm";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { UserRole } from "./rbac";

export interface SessionPayload {
  userId: string;
  id?: string;
  email: string;
  name: string;
  role: UserRole;
  organizationId?: string;
  organizationName?: string;
  isDemo?: boolean;
  [key: string]: unknown;
}

function signingKey(elevated: boolean) {
  const fallback =
    process.env.NODE_ENV === "production"
      ? undefined
      : "newsystem_local_session_for_development_only";
  const value =
    (elevated ? process.env.NS_OWNER_SESSION_KEY : undefined) ||
    process.env.CMS_JWT_SECRET ||
    fallback;
  if (!value) throw new Error("Session signing key is missing");
  return new TextEncoder().encode(value);
}
const SESSION_COOKIE_NAME = "newsystem_cms_session";
const SESSION_EXPIRATION_SECONDS = 7 * 24 * 60 * 60; // 7 days

export async function createSessionToken(
  payload: SessionPayload,
): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_EXPIRATION_SECONDS}s`)
    .sign(signingKey(payload.role !== "CUSTOMER"));
}

export async function verifySessionToken(
  token: string,
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, signingKey(true), {
      algorithms: ["HS256"],
    });
    return payload as unknown as SessionPayload;
  } catch {
    if (!process.env.NS_OWNER_SESSION_KEY) return null;
  }
  try {
    const { payload } = await jwtVerify(token, signingKey(false), {
      algorithms: ["HS256"],
    });
    if (payload.role !== "CUSTOMER") return null;
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}

export function accountVersion(hash: string) {
  return createHmac("sha256", signingKey(true))
    .update("admin-session:" + hash)
    .digest("hex");
}
export async function getCurrentUser(): Promise<SessionPayload | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;
    const session = await verifySessionToken(token);
    if (!session || session.role === "CUSTOMER") return session;
    const [u] = await getDatabase()
      .select()
      .from(schema.users)
      .where(eq(schema.users.id, session.userId));
    if (!u?.active || u.role !== session.role || u.email !== session.email)
      return null;
    if (
      session.version
        ? session.version !== accountVersion(u.passwordHash)
        : u.updatedAt.getTime() !== u.createdAt.getTime()
    )
      return null;
    return session;
  } catch {
    return null;
  }
}

export async function setSessionCookie(
  payload: SessionPayload,
): Promise<string> {
  const token = await createSessionToken(payload);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_EXPIRATION_SECONDS,
  });
  return token;
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}
