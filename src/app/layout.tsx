import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JINIL BTCUSD MT5 Bot",
  description: "Next.js shell for Exness MT5 data, Gann slots, risk controls, and future bot execution."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}

