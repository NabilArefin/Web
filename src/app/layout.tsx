import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Nabil Arefin",
  description:
    "Portfolio of Nabil Arefin — Computer Science & Engineering student building practical, performance-driven software, from C algorithms to interactive web apps.",
  keywords: ["Nabil Arefin", "Portfolio", "Developer", "Projects"],
  authors: [{ name: "Nabil Arefin" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Nabil Arefin",
    description:
      "Computer Science & Engineering student building practical, performance-driven software — from algorithms in C to interactive web apps.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased bg-black text-white relative`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
