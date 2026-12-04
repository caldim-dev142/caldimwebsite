export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import fallbackProductsData from "@/data/products.json";

function getProducts() {
  try {
    const productsFilePath = path.join(process.cwd(), "data", "products.json");
    if (fs.existsSync(productsFilePath)) {
      return JSON.parse(fs.readFileSync(productsFilePath, "utf8"));
    }
  } catch (err) {
    console.error("[Video API] Failed to read dynamic products.json:", err);
  }
  return fallbackProductsData;
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { productId } = await params;

  const products = getProducts();
  const product = products.find((p: any) => p.id === productId);

  if (!product || !product.videoUrl) {
    return new NextResponse("Video not found", { status: 404 });
  }

  // If it's an external URL (e.g. YouTube, Vimeo), redirect to it
  if (product.videoUrl.startsWith("http")) {
    return NextResponse.redirect(product.videoUrl);
  }

  // Normalize: Strip any leading absolute VPS prefixes
  let cleanRelative = product.videoUrl
    .replace(/^\/var\/www\/Expo-Page\/public\/?/, "")
    .replace(/^\/public\/?/, "")
    .replace(/^\/+/, "");

  // Base directories to inspect
  const baseDirs = [
    path.join(process.cwd(), "public"),
    "/var/www/Expo-Page/public",
  ];

  let resolvedPath: string | null = null;

  // 1. Direct match check
  for (const base of baseDirs) {
    const directPath = path.join(base, cleanRelative);
    if (fs.existsSync(directPath)) {
      resolvedPath = directPath;
      break;
    }
    const decodedPath = path.join(base, decodeURIComponent(cleanRelative));
    if (fs.existsSync(decodedPath)) {
      resolvedPath = decodedPath;
      break;
    }
  }

  // 2. Case-insensitive & fuzzy match fallback (handles Linux case sensitivity)
  if (!resolvedPath) {
    const targetFilename = path.basename(cleanRelative).toLowerCase().replace(/s\.mp4$/, ".mp4");
    const subFolder = path.dirname(cleanRelative); // e.g. "Product Videos"

    for (const base of baseDirs) {
      const folderPath = path.join(base, subFolder);
      if (fs.existsSync(folderPath)) {
        try {
          const files = fs.readdirSync(folderPath);
          const matched = files.find((f) => {
            const fLower = f.toLowerCase();
            return (
              fLower === targetFilename ||
              fLower === path.basename(cleanRelative).toLowerCase() ||
              fLower.replace(/s\.mp4$/, ".mp4") === targetFilename
            );
          });
          if (matched) {
            resolvedPath = path.join(folderPath, matched);
            break;
          }
        } catch (_) {}
      }
    }
  }

  if (!resolvedPath || !fs.existsSync(resolvedPath)) {
    // If local file is not found, fallback to authoritative remote CDN host
    const filename = path.basename(cleanRelative);
    const remoteUrl = `https://caldimproducts.com/Product%20Videos/${encodeURIComponent(filename)}`;
    return NextResponse.redirect(remoteUrl, 307);
  }

  try {
    const stat = fs.statSync(resolvedPath);
    const fileSize = stat.size;
    const range = req.headers.get("range");

    if (range) {
      // Handle HTTP 206 Partial Content range requests for video seeking/scrubbing
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

      const chunksize = end - start + 1;
      const file = fs.createReadStream(resolvedPath, { start, end });
      const head = {
        "Content-Range": `bytes ${start}-${end}/${fileSize}`,
        "Accept-Ranges": "bytes",
        "Content-Length": chunksize.toString(),
        "Content-Type": "video/mp4",
      };

      return new NextResponse(file as any, {
        status: 206,
        headers: head,
      });
    } else {
      // Return full video
      const head = {
        "Content-Length": fileSize.toString(),
        "Content-Type": "video/mp4",
      };
      const file = fs.createReadStream(resolvedPath);
      return new NextResponse(file as any, {
        status: 200,
        headers: head,
      });
    }
  } catch (error) {
    console.error("[Video API] Streaming error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
