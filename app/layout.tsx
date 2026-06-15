import type { Metadata } from "next";
import { Inter, Cormorant, League_Spartan } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorant = Cormorant({ subsets: ["latin"], variable: "--font-cormorant" });
const spartan = League_Spartan({ subsets: ["latin"], variable: "--font-spartan"});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en" className={`${inter.variable} ${cormorant.variable} ${spartan.variable}`} >
      <body>{children}</body>
      </html>
  );
}
