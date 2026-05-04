import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nabil Arefin",
  description: "Making some interesting projects in different languages.",
  keywords: ["Nabil Arefin", "Portfolio", "Developer", "Projects"],
  authors: [{ name: "Nabil Arefin" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Nabil Arefin",
    description: "Making some interesting projects in different languages.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white relative`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
