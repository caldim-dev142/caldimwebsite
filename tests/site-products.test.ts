import test from "node:test";
import assert from "node:assert/strict";
import { readProductsCatalog } from "../lib/products.ts";
import { createPageMetadata } from "../lib/site.ts";

test("readProductsCatalog returns valid product entries", () => {
  const products = readProductsCatalog();
  assert.ok(Array.isArray(products));
  assert.ok(products.length >= 10);
  const ids = new Set(products.map((p) => p.id));
  assert.equal(ids.has("caltims"), true);
  assert.equal(ids.has("calrims"), true);
  assert.equal(ids.has("calbuy"), true);
  assert.equal(ids.has("caltrack"), true);

  const caltims = products.find((p) => p.id === "caltims") as Record<string, unknown> | undefined;
  assert.ok(caltims);
  assert.ok(Array.isArray(caltims.audience) && caltims.audience.length === 3);
  assert.ok(Array.isArray(caltims.pricing) && caltims.pricing.length === 3);
  assert.ok(Array.isArray(caltims.faq) && caltims.faq.length === 5);
});

test("createPageMetadata formats canonical and noindex route metadata", () => {
  const pubMeta = createPageMetadata({
    title: "Enterprise Products",
    description: "Explore CALDIM enterprise suite.",
    path: "/products",
  });
  assert.equal(pubMeta.alternates?.canonical, "/products");
  assert.equal(pubMeta.openGraph?.url, "/products");

  const adminMeta = createPageMetadata({
    title: "Admin Portal",
    description: "Restricted.",
    path: "/admin",
    noIndex: true,
  });
  assert.deepEqual(adminMeta.robots, { index: false, follow: false });
  assert.equal(adminMeta.alternates, undefined);
});
