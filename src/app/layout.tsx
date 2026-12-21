import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BarberIA — sistema completo para barbearias",
  description:
    "Agenda online, caixa, comissões, clube de assinatura e agente de IA no WhatsApp para encher a agenda da sua barbearia e fazer o cliente voltar.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
