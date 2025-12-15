import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FixLab Renovations | Premium Painting & Finishing — New Zealand",
  description:
    "FixLab Renovations - Interior & Exterior Painting, Residential & Commercial. Quality Workmanship Guaranteed. Serving New Zealand.",
  keywords: [
    "painting",
    "renovations",
    "New Zealand",
    "interior painting",
    "exterior painting",
    "residential",
    "commercial",
  ],
  openGraph: {
    title: "FixLab Renovations | Premium Painting & Finishing",
    description:
      "Interior & Exterior Painting, Residential & Commercial. Quality Workmanship Guaranteed.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
