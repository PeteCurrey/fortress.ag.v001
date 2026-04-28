import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FORTRESS | Autonomous Cybersecurity for UK SMBs",
  description: "Next-generation autonomous defense, continuous attack-surface scanning, and incident response for growing businesses.",
  keywords: ["cybersecurity", "SMB", "UK", "autonomous defense", "vulnerability scanning", "breach simulation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full selection:bg-amber selection:text-graphite">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-graphite text-carbon-100 min-h-full flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
