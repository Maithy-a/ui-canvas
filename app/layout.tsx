import type { Metadata } from "next";
import Footer from "@/components/Footer";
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
  title: "ui-canvas",
  description: "UI Canvas is a personal component library and playground powered by Next.js, React, TypeScript, Tailwind CSS, and shadcn/ui.",
  icons: {
    icon: "/favicon/circle.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en"
      className={[geistSans.variable, geistMono.variable].join(" ")}
      suppressHydrationWarning
    >
      <body className={`antialiased`}>
        {children}
        <Footer />
      </body>
    </html>
  );
}
