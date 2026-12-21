"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { barbeariaExemplo } from "@/lib/mock-data";

const links = [
  { href: "/painel", rotulo: "Visão do dia", icon: "📊" },
  { href: "/painel/agenda", rotulo: "Agenda", icon: "📅" },
  { href: "/painel/clientes", rotulo: "Clientes", icon: "👥" },
  { href: "/painel/servicos", rotulo: "Serviços", icon: "✂️" },
  { href: "/painel/barbeiros", rotulo: "Barbeiros", icon: "💈" },
  { href: "/painel/caixa", rotulo: "Caixa do dia", icon: "🧾" },
  { href: "/painel/comissoes", rotulo: "Comissões", icon: "💰" },
];

export default function PainelLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="panel">
      <aside className="sidebar">
        <Logo />
        <div className="shop">
          <strong>{barbeariaExemplo.nome}</strong>
          <small>
            {barbeariaExemplo.cidade} · plano {barbeariaExemplo.plano}
            <br />
            (barbearia fictícia de demonstração)
          </small>
        </div>
        <nav aria-label="Painel da barbearia">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`side-link${pathname === link.href ? " active" : ""}`}
            >
              <span aria-hidden="true">{link.icon}</span> {link.rotulo}
            </Link>
          ))}
        </nav>
        <div className="spacer" />
        <Link href={`/agendar/${barbeariaExemplo.slug}`} className="side-link">
          <span aria-hidden="true">🔗</span> Página de agendamento
        </Link>
        <Link href="/" className="side-link">
          <span aria-hidden="true">↩</span> Sair da demonstração
        </Link>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}
