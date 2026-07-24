import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const heading = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Peach OS — Luca's Instruction Manual",
  description:
    "A romantic, playful operating system disguised as an instruction manual. Handle with care.",
};

export const viewport: Viewport = {
  themeColor: "#0e0b12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-void text-cream font-sans selection:bg-gold selection:text-void">
        {children}
      </body>
    </html>
  );
}
