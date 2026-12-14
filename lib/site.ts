import type { Metadata } from "next";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

/**
 * Builds consistent route metadata with canonical path and optional noindex directives.
 */
export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  if (noIndex) {
    return {
      title,
      description,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | CALDIM-DAS`,
      description,
      url: path,
    },
  };
}
