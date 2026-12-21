"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/logo";

/**
 * Login apenas visual nesta etapa (sem backend).
 * Próximo passo: autenticação real (e-mail/senha) com papéis
 * dono/barbeiro/recepção e isolamento por barbearia.
 * Veja docs/modelo-de-dados.md.
 */
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function entrar(evento: React.FormEvent) {
    evento.preventDefault();
    // Demonstração: qualquer e-mail/senha leva ao painel de exemplo.
    router.push("/painel");
  }

  return (
    <main className="login-wrap">
      <form className="login-card" onSubmit={entrar}>
        <Logo />
        <h1>Entrar no BarberIA</h1>
        <p className="muted">Acesse o painel da sua barbearia.</p>

        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="voce@suabarbearia.com.br"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="senha">Senha</label>
          <input
            id="senha"
            type="password"
            autoComplete="current-password"
            placeholder="Sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-gold">Entrar no painel</button>

        <p className="demo-note">
          Demonstração: o login ainda é visual. Use qualquer e-mail e senha para
          conhecer o painel com dados fictícios.
        </p>
      </form>
    </main>
  );
}
