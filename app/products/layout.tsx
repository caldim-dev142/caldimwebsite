import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Enterprise Products",
  description:
    "Explore CALDIM's suite of 10+ enterprise digitalization platforms including CALTIMS, CALRIMS, CALBUY, CALTRACK, CALEMS, and AI automation tools.",
  path: "/products",
});

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
