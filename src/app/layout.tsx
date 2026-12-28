import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WLRamos CRM | Gestão comercial inteligente",
  description: "Plataforma inteligente de prospecção, relacionamento e gestão comercial da WLRamos.dev.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
