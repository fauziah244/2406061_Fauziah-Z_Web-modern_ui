import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KulinerNusantara — Katalog Kuliner Indonesia",
  description:
    "Katalog kuliner modern bertema Nusantara dengan desain dark mode, komponen shadcn/ui, efek visual Aceternity UI, dan animasi Motion.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="dark">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
