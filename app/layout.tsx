import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CTK46 - Lab 01",
  description: "Bai thuc hanh 1 - Cac cong nghe moi trong PTPM",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
