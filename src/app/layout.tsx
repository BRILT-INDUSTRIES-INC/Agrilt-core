import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agrilt Systems | Decentralized Agricultural Marketplace",
  description:
    "Agrilt Systems is a decentralized agricultural marketplace connecting farmers directly to buyers through transparent pricing, smart contract settlements, and global reach.",
  keywords: [
    "agriculture",
    "decentralized marketplace",
    "blockchain",
    "farm-to-market",
    "smart contracts",
    "Agrilt",
    "BRILT Industries",
  ],
  openGraph: {
    title: "Agrilt Systems | Decentralized Agricultural Marketplace",
    description:
      "Revolutionizing agriculture through decentralization and blockchain technology.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
