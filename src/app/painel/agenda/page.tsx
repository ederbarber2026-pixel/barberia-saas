import {
  agendamentosHoje,
  barbeariaExemplo,
  barbeiros,
  clientePorId,
  formatarReais,
  rotuloOrigem,
  rotuloStatus,
  servicoPorId,
} from "@/lib/mock-data";

function iniciais(nome: string) {
  return nome.split(" ").map((p) => p[0]).slice(0, 2).join("");
}

export default function AgendaPage() {
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Agenda do dia</h1>
          <p className="subtitle">
            Funcionamento das {barbeariaExemplo.horarioAbertura} às {barbeariaExemplo.horarioFechamento}.
            Encaixes e fila de espera entram na próxima etapa.
          </p>
        </div>
      </div>

      <div className="agenda-cols">
        {barbeiros.map((barbeiro) => {
          const doBarbeiro = agendamentosHoje
            .filter((a) => a.barbeiroId === barbeiro.id)
            .sort((a, b) => a.horario.localeCompare(b.horario));

          return (
            <section className="box" key={barbeiro.id}>
              <div className="barber-head">
                <span className="avatar" aria-hidden="true">{iniciais(barbeiro.nome)}</span>
                <div>
                  <strong>{barbeiro.nome}</strong>
                  <small>{barbeiro.especialidade}</small>
                </div>
              </div>

              {doBarbeiro.length === 0 && <p className="empty">Nenhum agendamento hoje.</p>}
              {doBarbeiro.map((a) => {
                const servico = servicoPorId(a.servicoId);
                return (
                  <article key={a.id} className={`slot${a.status === "cancelado" ? " cancelado" : ""}`}>
                    <span className="when">{a.horario}</span>
                    <div className="who">{clientePorId(a.clienteId)?.nome}</div>
                    <div className="what">
                      {servico?.nome} · {servico?.duracaoMinutos} min ·{" "}
                      {servico ? formatarReais(servico.precoCentavos) : ""}
                    </div>
                    <div className="tags">
                      <span className={`pill pill-${a.status}`}>{rotuloStatus[a.status]}</span>
                      <span className={`pill ${a.origem === "whatsapp_ia" ? "pill-ia" : "pill-neutro"}`}>
                        {rotuloOrigem[a.origem]}
                      </span>
                    </div>
                  </article>
                );
              })}
            </section>
          );
        })}
      </div>
    </>
  );
}
