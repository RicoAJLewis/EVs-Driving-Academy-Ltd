import type { Metadata } from "next";
import { AcademyProvider } from "@/components/academy/AcademyProvider";
import { StudentChatWidget } from "@/components/chat/StudentChatWidget";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.urls.production),
  title: siteConfig.businessName,
  description: siteConfig.description,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: siteConfig.businessName,
    description: siteConfig.description,
    url: siteConfig.urls.production,
    siteName: siteConfig.businessName,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.businessName,
    description: siteConfig.description
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AcademyProvider>
          {children}
          <StudentChatWidget />
        </AcademyProvider>
      </body>
    </html>
  );
}
