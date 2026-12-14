import fs from "fs";
import path from "path";
import staticProducts from "../data/products.json" with { type: "json" };

const productsFilePath = path.join(process.cwd(), "data", "products.json");

/**
 * Reads the enterprise product catalog from disk with bundled JSON fallback.
 */
export function readProductsCatalog<T = (typeof staticProducts)[number]>(): T[] {
  try {
    if (fs.existsSync(productsFilePath)) {
      const data = fs.readFileSync(productsFilePath, "utf8");
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        return parsed as T[];
      }
    }
  } catch (error) {
    console.error("[Products] Failed to read dynamic products.json:", error);
  }
  return staticProducts as unknown as T[];
}

export function getProductsFilePath(): string {
  return productsFilePath;
}
