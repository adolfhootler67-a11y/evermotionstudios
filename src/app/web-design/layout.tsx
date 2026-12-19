import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Professional Web Design for Businesses | EverMotion Studios",
  description:
    "EverMotion Studios creates modern, responsive websites for businesses worldwide. Get a professional website designed to grow your online presence.",
  alternates: {
    canonical: "https://evermotionstudios.com/web-design",
  },
  openGraph: {
    title: "Professional Web Design | EverMotion Studios",
    description:
      "Modern, responsive website design for businesses worldwide.",
    url: "https://evermotionstudios.com/web-design",
    siteName: "EverMotion Studios",
    type: "website",
  },
};

export default function WebDesignLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return children;
}
