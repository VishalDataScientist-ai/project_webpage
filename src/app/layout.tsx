import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WasteLearnIQ | Smart System",
  description: "Self-Learning Solid Waste Composition Analyzer - Powered by AI & Blockchain",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
