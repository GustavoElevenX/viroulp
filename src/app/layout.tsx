import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const description =
  "Transforme o link da sua bio em pedidos, orçamentos, agendamentos e reservas com uma jornada inteligente criada para o seu negócio.";

export const metadata: Metadata = {
  title: "Virou — Sua bio virou negócio",
  description,
  openGraph: {
    title: "Virou — Sua bio virou negócio",
    description,
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0F1115", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
