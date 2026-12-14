export const dynamic = "force-dynamic";
export const revalidate = 0;

import { NextResponse } from "next/server";
import { readProductsCatalog } from "@/lib/products";

export async function GET() {
  try {
    const products = readProductsCatalog();
    return NextResponse.json(products, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Failed to load products catalog" },
      { status: 500 }
    );
  }
}
