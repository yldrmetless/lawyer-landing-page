import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hukuk Bürosu | Adaleti Savunmak, Sonuçlar Sunmak",
  description:
    "Hukuk büromuz, haklarınızı korumak ve hedeflerinize ulaşmak için hukuki uzmanlığı kişiselleştirilmiş çözümlerle birleştirir.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased">{children}</body>
    </html>
  );
}

