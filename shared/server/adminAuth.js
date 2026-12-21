import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_SESSION_COOKIE_NAME = "perfil_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;
const SESSION_TTL_MS = SESSION_TTL_SECONDS * 1000;

function getAdminPassword() {
  const password = process.env.ADMIN_PASSWORD;

  if (typeof password !== "string" || password.trim().length === 0) {
    const error = new Error("ADMIN_PASSWORD is not configured.");
    error.code = "MISSING_ADMIN_PASSWORD";
    error.statusCode = 503;
    throw error;
  }

  return password;
}

function getSigningKey() {
  const rawSecret =
    process.env.ADMIN_SESSION_SECRET?.trim() || getAdminPassword();
  return createHash("sha256").update(rawSecret).digest();
}

function sha256Buffer(value) {
  return createHash("sha256").update(String(value)).digest();
}

function signExpiration(expiresAtMs) {
  return createHmac("sha256", getSigningKey())
    .update(String(expiresAtMs))
    .digest("hex");
}

export function verifyAdminPassword(inputPassword) {
  const expectedPassword = getAdminPassword();

  if (typeof inputPassword !== "string" || inputPassword.length === 0) {
    return false;
  }

  return timingSafeEqual(
    sha256Buffer(inputPassword),
    sha256Buffer(expectedPassword)
  );
}

export function createSessionToken() {
  const expiresAtMs = Date.now() + SESSION_TTL_MS;
  const signature = signExpiration(expiresAtMs);
  return `${expiresAtMs}.${signature}`;
}

export function verifySessionToken(token) {
  if (typeof token !== "string" || !token.includes(".")) {
    return false;
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return false;
  }

  const [expiresRaw, signatureHex] = parts;
  if (!/^\d+$/.test(expiresRaw) || !/^[a-f0-9]{64}$/i.test(signatureHex)) {
    return false;
  }

  const expiresAtMs = Number(expiresRaw);
  if (!Number.isFinite(expiresAtMs) || expiresAtMs <= Date.now()) {
    return false;
  }

  let expectedHex;
  try {
    expectedHex = signExpiration(expiresAtMs);
  } catch {
    return false;
  }

  const actualBuffer = Buffer.from(signatureHex, "hex");
  const expectedBuffer = Buffer.from(expectedHex, "hex");

  if (actualBuffer.length !== expectedBuffer.length) {
    return false;
  }

  return timingSafeEqual(actualBuffer, expectedBuffer);
}

export function isAdminRequestAuthenticated(request) {
  const token = request?.cookies?.get(ADMIN_SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function applyAdminSessionCookie(response, token) {
  response.cookies.set(ADMIN_SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });

  return response;
}

export function clearAdminSessionCookie(response) {
  response.cookies.set(ADMIN_SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}
