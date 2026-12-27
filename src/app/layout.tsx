import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { LenisProvider } from "@/lib/lenis";
import { CurtainProvider } from "@/components/site/curtains";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const SITE_URL = "https://evermotionstudios.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "EverMotion Studios — We build digital experiences beyond ordinary",
    template: "%s — EverMotion Studios",
  },
  description:
    "EverMotion Studios is a web design and development studio crafting modern, visually impressive and functional digital experiences for businesses. Websites from $290.",
  keywords: [
    "web design",
    "web development",
    "responsive websites",
    "website management",
    "EverMotion Studios",
    "creative studio",
    "digital experiences",
  ],
  authors: [{ name: "EverMotion Studios" }],
  creator: "EverMotion Studios",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "EverMotion Studios — We build digital experiences beyond ordinary",
    description:
      "Creative web design and development for businesses looking to establish a stronger digital presence.",
    url: SITE_URL,
    siteName: "EverMotion Studios",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "EverMotion Studios",
    description:
      "We build digital experiences beyond ordinary. Creative web design and development.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/assets/fonts/IntegralCF-Bold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} font-body antialiased bg-ink text-foreground selection:bg-accent/30 selection:text-white`}
      >
        <LenisProvider>
          <CurtainProvider>
            {children}
            <SonnerToaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: "var(--elevated)",
                  color: "#f4f5f7",
                  border: "1px solid var(--hairline)",
                },
              }}
            />
          </CurtainProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
