import { agendamentosHoje, barbeiros, comissoesDoDia, formatarReais } from "@/lib/mock-data";

function iniciais(nome: string) {
  return nome.split(" ").map((p) => p[0]).slice(0, 2).join("");
}

export default function BarbeirosPage() {
  const comissoes = comissoesDoDia();

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Barbeiros</h1>
          <p className="subtitle">Equipe da barbearia, especialidades e comissão de cada um.</p>
        </div>
      </div>

      <div className="grid grid-3" style={{ marginTop: 0 }}>
        {barbeiros.map((barbeiro) => {
          const hoje = agendamentosHoje.filter(
            (a) => a.barbeiroId === barbeiro.id && a.status !== "cancelado",
          ).length;
          const comissao = comissoes.find((c) => c.barbeiro.id === barbeiro.id);

          return (
            <article className="card" key={barbeiro.id}>
              <div className="barber-head">
                <span className="avatar" aria-hidden="true">{iniciais(barbeiro.nome)}</span>
                <div>
                  <strong>{barbeiro.nome}</strong>
                  <small>{barbeiro.especialidade}</small>
                </div>
              </div>
              <p>
                {hoje} agendamentos hoje · comissão de {barbeiro.comissaoPercentual}%
                <br />
                Comissão acumulada no dia:{" "}
                <strong style={{ color: "var(--gold-strong)" }}>
                  {formatarReais(comissao?.comissaoCentavos ?? 0)}
                </strong>
              </p>
            </article>
          );
        })}
      </div>
    </>
  );
}
