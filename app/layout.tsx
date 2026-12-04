import type { Metadata, Viewport } from "next";
import {
  IBM_Plex_Mono,
  Plus_Jakarta_Sans,
  Inter,
} from "next/font/google";
import Script from "next/script";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://caldimproducts.com"),
  title: {
    default: "CALDIM-DAS — Enterprise Digital Solutions",
    template: "%s | CALDIM-DAS",
  },
  description:
    "CALDIM-DAS delivers enterprise software, AI solutions, and digital transformation services for manufacturing, automotive, and industrial enterprises.",
  keywords: [
    "enterprise software",
    "digital transformation",
    "ERP solutions",
    "custom software development",
    "AI solutions",
   
    "CALDIM",
    "manufacturing software",
    "industrial software",
  ],
  authors: [{ name: "CALDIM Software Division" }],
  creator: "CALDIM",
  publisher: "CALDIM",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://caldimproducts.com",
    siteName: "CALDIM Software Division",
    title: "CALDIM Software Division — Enterprise Digital Solutions",
    description:
      "Engineering-grade software solutions for modern enterprises. From ERP to AI, CALDIM delivers technology that works.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CALDIM Software Division — Enterprise Digital Solutions",
    description:
      "Engineering-grade software solutions for modern enterprises.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

import { AnalyticsTracker } from "@/components/shared/AnalyticsTracker";
import { MotionProvider } from "@/components/animations/Animations";
import { CaldimCursor } from "@/components/shared/CaldimCursor";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/animations/PageTransition";
import { FloatingConnectWidget } from "@/components/shared/FloatingConnectWidget";
import { SplashScreen } from "@/components/shared/SplashScreen";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var p=window.location.pathname||"/";if(!p.startsWith("/admin")&&!window.sessionStorage.getItem("caldim_splash_seen")){document.documentElement.setAttribute("data-caldim-splash","pending");}}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "CALDIM Software Division",
              url: "https://caldimproducts.com",
              logo: "https://caldimproducts.com/logo.png",
              description:
                "Enterprise software solutions and digital transformation services",
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "sales",
                areaServed: "IN",
              },
            }),
          }}
        />
      </head>
      <body
        style={{
          fontFamily: "var(--font-body, 'Inter', sans-serif)",
        }}
      >
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}
        <AnalyticsTracker />
        <SplashScreen />
        <MotionProvider>
          <CaldimCursor />
          <Navbar />
          <PageTransition>
            {children}
          </PageTransition>
          <FloatingConnectWidget />
        </MotionProvider>
      </body>
    </html>
  );
}
