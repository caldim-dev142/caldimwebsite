import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Industries We Serve",
  description:
    "Engineering-grade enterprise software tailored for manufacturing, automotive, supply chain, and industrial automation.",
  path: "/industries",
});

export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
