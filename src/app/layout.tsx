import type { Metadata } from "next";
import "./globals.css";
import { MainLayout } from "@/components/layout/main-layout";

export const metadata: Metadata = {
  title: "Beservices Marketing Hub",
  description: "Content Management Dashboard — Beservices Marketing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
