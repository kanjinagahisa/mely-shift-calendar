import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SWRegister from "./sw-register";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "mely shift calendar",
  description: "シフト表をカレンダーに追加",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "mely",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={inter.className}>
        {children}
        <SWRegister />
      </body>
    </html>
  );
}

