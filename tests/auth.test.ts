import test from "node:test";
import assert from "node:assert/strict";
import {
  constantTimeStringEqual,
  createSessionToken,
  verifySessionToken,
} from "../lib/auth.ts";

test("session tokens fail when auth secrets are unconfigured", () => {
  const prevSecret = process.env.SESSION_SECRET;
  const prevUser = process.env.ADMIN_USERNAME;
  const prevPass = process.env.ADMIN_PASSWORD;

  try {
    delete process.env.SESSION_SECRET;
    delete process.env.ADMIN_USERNAME;
    delete process.env.ADMIN_PASSWORD;

    assert.equal(verifySessionToken("123456.abcdef"), false);
    assert.throws(() => createSessionToken(), /not configured/);
  } finally {
    if (prevSecret !== undefined) process.env.SESSION_SECRET = prevSecret;
    else delete process.env.SESSION_SECRET;
    if (prevUser !== undefined) process.env.ADMIN_USERNAME = prevUser;
    else delete process.env.ADMIN_USERNAME;
    if (prevPass !== undefined) process.env.ADMIN_PASSWORD = prevPass;
    else delete process.env.ADMIN_PASSWORD;
  }
});

test("session tokens roundtrip using derived ADMIN_PASSWORD secret and reject tampering", () => {
  const prevSecret = process.env.SESSION_SECRET;
  const prevUser = process.env.ADMIN_USERNAME;
  const prevPass = process.env.ADMIN_PASSWORD;

  try {
    delete process.env.SESSION_SECRET;
    process.env.ADMIN_USERNAME = "admin";
    process.env.ADMIN_PASSWORD = "test-password-123";

    const token = createSessionToken();
    assert.equal(verifySessionToken(token), true);
    assert.equal(verifySessionToken(`${token}a`), false);
    assert.equal(verifySessionToken("9999999999999.0000"), false);
    assert.equal(verifySessionToken(undefined), false);
  } finally {
    if (prevSecret !== undefined) process.env.SESSION_SECRET = prevSecret;
    else delete process.env.SESSION_SECRET;
    if (prevUser !== undefined) process.env.ADMIN_USERNAME = prevUser;
    else delete process.env.ADMIN_USERNAME;
    if (prevPass !== undefined) process.env.ADMIN_PASSWORD = prevPass;
    else delete process.env.ADMIN_PASSWORD;
  }
});

test("constantTimeStringEqual compares strings safely", () => {
  assert.equal(constantTimeStringEqual("caldim-secret", "caldim-secret"), true);
  assert.equal(constantTimeStringEqual("caldim", "caldim-extra"), false);
  assert.equal(constantTimeStringEqual("caldim-1", "caldim-2"), false);
});
