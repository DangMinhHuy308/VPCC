import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Văn phòng Công chứng ABC",
  description: "Hệ thống quản lý công chứng điện tử",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
