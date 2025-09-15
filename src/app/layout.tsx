import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

export const metadata: Metadata = {
  title: "tenders.fyi - Saudi Government Tenders",
  description: "Track and discover Saudi government tenders from Etimad platform with real-time updates and smart filtering.",
  keywords: ["Saudi Arabia", "government tenders", "Etimad", "procurement", "business opportunities"],
  authors: [{ name: "tenders.fyi" }],
  openGraph: {
    title: "tenders.fyi - Saudi Government Tenders",
    description: "Track and discover Saudi government tenders from Etimad platform",
    url: "https://tenders.fyi",
    siteName: "tenders.fyi",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "tenders.fyi - Saudi Government Tenders",
    description: "Track and discover Saudi government tenders from Etimad platform",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL('https://tenders.fyi'),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
