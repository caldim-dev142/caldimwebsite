import crypto from "crypto";

const SESSION_MAX_AGE = 8 * 60 * 60; // 8 hours, in seconds
const MIN_SECRET_LENGTH = 32;
const DISALLOWED_PLACEHOLDER_SECRET = "fallback_secret_must_be_configured_in_env_32chars";

function getValidatedSessionSecret(): string | null {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.trim().length < MIN_SECRET_LENGTH) {
    return null;
  }
  if (secret === DISALLOWED_PLACEHOLDER_SECRET) {
    return null;
  }
  return secret;
}

export function isSessionSecretConfigured(): boolean {
  return getValidatedSessionSecret() !== null;
}

export function createSessionToken(): string {
  const secret = getValidatedSessionSecret();
  if (!secret) {
    throw new Error("Server authentication configuration missing");
  }
  const expires = Date.now() + SESSION_MAX_AGE * 1000;
  const payload = `${expires}`;
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const secret = getValidatedSessionSecret();
  if (!secret) return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [payload, sig] = parts;
  if (!/^\d+$/.test(payload) || !/^[a-f0-9]{64}$/i.test(sig)) {
    return false;
  }

  const expiresAt = Number(payload);
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= Date.now()) {
    return false;
  }

  const expected = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  const sigBuf = Buffer.from(sig, "hex");
  const expectedBuf = Buffer.from(expected, "hex");
  if (sigBuf.length !== expectedBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(sigBuf, expectedBuf);
}

export const SESSION_COOKIE_NAME = "admin_session";
export const SESSION_MAX_AGE_SECONDS = SESSION_MAX_AGE;
