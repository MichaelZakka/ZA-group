import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "./ClientLayout";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin", "arabic"],
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ZA Gıda - الجودة والثقة منذ 1998",
  description: "ZA Gıda - Leading food products company since 1998, specializing in Salep, Cream Chantilly, Hot Chocolate, and Caramel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${inter.variable}`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
