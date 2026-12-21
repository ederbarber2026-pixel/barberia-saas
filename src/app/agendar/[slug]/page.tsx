"use client";

import Link from "next/link";
import { use, useMemo, useState } from "react";
import { Logo } from "@/components/logo";
import {
  barbeariaExemplo,
  barbeiros,
  formatarReais,
  horariosDisponiveis,
  horariosOcupados,
  servicos,
} from "@/lib/mock-data";

/**
 * Página pública de agendamento da barbearia.
 * Nesta etapa o fluxo é demonstrativo (nada é salvo): na versão real,
 * a confirmação grava o agendamento no banco, dispara o lembrete e
 * pode ser feita também pelo agente de IA no WhatsApp.
 */
export default function AgendarPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const barbearia = barbeariaExemplo; // TODO: buscar pela slug no banco

  const [servicoId, setServicoId] = useState<string | null>(null);
  const [barbeiroId, setBarbeiroId] = useState<string | null>(null);
  const [dia, setDia] = useState<string | null>(null);
  const [horario, setHorario] = useState<string | null>(null);
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [confirmado, setConfirmado] = useState(false);

  const dias = useMemo(() => {
    const lista: { rotulo: string; valor: string }[] = [];
    const hoje = new Date();
    for (let i = 0; i < 7; i++) {
      const data = new Date(hoje);
      data.setDate(hoje.getDate() + i);
      const rotulo =
        i === 0
          ? "Hoje"
          : i === 1
            ? "Amanhã"
            : data.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");
      lista.push({
        rotulo: `${rotulo} ${data.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}`,
        valor: data.toISOString().slice(0, 10),
      });
    }
    return lista;
  }, []);

  const servico = servicos.find((s) => s.id === servicoId);
  const barbeiro = barbeiros.find((b) => b.id === barbeiroId);
  const ocupados = barbeiroId ? (horariosOcupados[barbeiroId] ?? []) : [];
  const podeConfirmar = Boolean(servico && barbeiro && dia && horario && nome.trim() && telefone.trim());

  if (slug !== barbearia.slug) {
    return (
      <main className="booking">
        <div className="container booking-head">
          <Logo />
          <h1>Barbearia não encontrada</h1>
          <p>Confira o link de agendamento e tente novamente.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="booking">
      <div className="container">
        <div className="booking-head">
          <Logo />
          <h1>{barbearia.nome}</h1>
          <p>
            {barbearia.cidade} · Aberto das {barbearia.horarioAbertura} às {barbearia.horarioFechamento}
            <br />
            Agende em menos de um minuto, sem precisar ligar.
          </p>
        </div>

        <div className="booking-card">
          {confirmado ? (
            <div className="success">
              <div className="big" aria-hidden="true">✅</div>
              <h2>Horário reservado, {nome.split(" ")[0]}!</h2>
              <p>
                {servico?.nome} com {barbeiro?.nome},{" "}
                {dias.find((d) => d.valor === dia)?.rotulo.toLowerCase()} às {horario}.
                Você receberá um lembrete no WhatsApp {telefone} para confirmar.
              </p>
              <p style={{ marginTop: 14 }}>
                <span className="pill pill-ia">Demonstração — nada foi salvo de verdade</span>
              </p>
              <div className="hero-ctas">
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    setConfirmado(false);
                    setHorario(null);
                  }}
                >
                  Agendar outro horário
                </button>
                <Link href="/" className="btn btn-gold">Conhecer o BarberIA</Link>
              </div>
            </div>
          ) : (
            <>
              <section className="booking-step">
                <h2><span className="n">1</span> Escolha o serviço</h2>
                <div className="choice-grid">
                  {servicos.filter((s) => s.ativo).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`choice${servicoId === s.id ? " selected" : ""}`}
                      onClick={() => setServicoId(s.id)}
                      aria-pressed={servicoId === s.id}
                    >
                      <strong>{s.nome}</strong>
                      <small>{s.descricao}</small>
                      <span className="price">
                        {formatarReais(s.precoCentavos)} · {s.duracaoMinutos} min
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              <section className="booking-step">
                <h2><span className="n">2</span> Escolha o barbeiro</h2>
                <div className="choice-grid">
                  {barbeiros.filter((b) => b.ativo).map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      className={`choice${barbeiroId === b.id ? " selected" : ""}`}
                      onClick={() => {
                        setBarbeiroId(b.id);
                        setHorario(null);
                      }}
                      aria-pressed={barbeiroId === b.id}
                    >
                      <strong>{b.nome}</strong>
                      <small>{b.especialidade}</small>
                    </button>
                  ))}
                </div>
              </section>

              <section className="booking-step">
                <h2><span className="n">3</span> Escolha o dia e o horário</h2>
                <div className="chips" style={{ marginBottom: 14 }}>
                  {dias.map((d) => (
                    <button
                      key={d.valor}
                      type="button"
                      className={`chip${dia === d.valor ? " selected" : ""}`}
                      onClick={() => setDia(d.valor)}
                      aria-pressed={dia === d.valor}
                    >
                      {d.rotulo}
                    </button>
                  ))}
                </div>
                {barbeiroId ? (
                  <div className="chips">
                    {horariosDisponiveis.map((h) => {
                      const ocupado = ocupados.includes(h);
                      return (
                        <button
                          key={h}
                          type="button"
                          className={`chip${horario === h ? " selected" : ""}`}
                          disabled={ocupado}
                          title={ocupado ? "Horário ocupado" : undefined}
                          onClick={() => setHorario(h)}
                          aria-pressed={horario === h}
                        >
                          {h}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="empty">Escolha o barbeiro para ver os horários livres.</p>
                )}
              </section>

              <section className="booking-step">
                <h2><span className="n">4</span> Seus dados</h2>
                <div className="choice-grid">
                  <div className="field" style={{ marginTop: 0 }}>
                    <label htmlFor="nome">Nome</label>
                    <input
                      id="nome"
                      placeholder="Seu nome"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      autoComplete="name"
                    />
                  </div>
                  <div className="field" style={{ marginTop: 0 }}>
                    <label htmlFor="telefone">WhatsApp</label>
                    <input
                      id="telefone"
                      placeholder="(63) 99999-9999"
                      value={telefone}
                      onChange={(e) => setTelefone(e.target.value)}
                      autoComplete="tel"
                      inputMode="tel"
                    />
                  </div>
                </div>
              </section>

              {servico && barbeiro && dia && horario && (
                <div className="summary" aria-label="Resumo do agendamento">
                  <div><span>Serviço</span><strong>{servico.nome} ({servico.duracaoMinutos} min)</strong></div>
                  <div><span>Barbeiro</span><strong>{barbeiro.nome}</strong></div>
                  <div>
                    <span>Quando</span>
                    <strong>{dias.find((d) => d.valor === dia)?.rotulo} às {horario}</strong>
                  </div>
                  <div><span>Valor</span><strong>{formatarReais(servico.precoCentavos)}</strong></div>
                </div>
              )}

              <button
                type="button"
                className="btn btn-gold"
                style={{ width: "100%" }}
                disabled={!podeConfirmar}
                onClick={() => setConfirmado(true)}
              >
                Confirmar agendamento
              </button>
              <p className="empty" style={{ textAlign: "center", marginTop: 14 }}>
                Prefere pelo WhatsApp? O agente de IA da {barbearia.nome} agenda por lá também.
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
