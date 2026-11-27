import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VetClinic.io — Platform Manajemen Klinik Hewan",
  description: "Web Dashboard & Platform Manajemen Klinik Hewan Terpadu",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-[#f7f7f2] text-[#263331]">
        {children}
      </body>
    </html>
  );
}
