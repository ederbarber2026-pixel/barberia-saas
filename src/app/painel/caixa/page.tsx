import {
  barbeiroPorId,
  caixaHoje,
  formatarReais,
  rotuloPagamento,
} from "@/lib/mock-data";

export default function CaixaPage() {
  const entradas = caixaHoje.filter((l) => l.tipo === "entrada");
  const saidas = caixaHoje.filter((l) => l.tipo === "saida");
  const totalEntradas = entradas.reduce((s, l) => s + l.valorCentavos, 0);
  const totalSaidas = saidas.reduce((s, l) => s + l.valorCentavos, 0);
  const porForma = (["pix", "cartao", "dinheiro"] as const).map((forma) => ({
    forma,
    total: entradas
      .filter((l) => l.formaPagamento === forma)
      .reduce((s, l) => s + l.valorCentavos, 0),
  }));

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Caixa do dia</h1>
          <p className="subtitle">Lançamentos de serviços, produtos e despesas de hoje.</p>
        </div>
      </div>

      <section className="kpis" aria-label="Resumo do caixa">
        <article className="kpi">
          <small>Entradas</small>
          <div className="value">{formatarReais(totalEntradas)}</div>
          <p className="hint">{entradas.length} lançamentos</p>
        </article>
        <article className="kpi">
          <small>Saídas</small>
          <div className="value">{formatarReais(totalSaidas)}</div>
          <p className="hint">{saidas.length} lançamento(s)</p>
        </article>
        <article className="kpi">
          <small>Saldo do dia</small>
          <div className="value">{formatarReais(totalEntradas - totalSaidas)}</div>
          <p className="hint">antes das comissões</p>
        </article>
        <article className="kpi">
          <small>Por forma de pagamento</small>
          <div className="hint" style={{ marginTop: 10, fontSize: ".95rem" }}>
            {porForma.map(({ forma, total }) => (
              <div key={forma}>
                {rotuloPagamento[forma]}: <b>{formatarReais(total)}</b>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="box" style={{ marginTop: 18 }}>
        <h2>Lançamentos</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Horário</th>
                <th>Descrição</th>
                <th>Barbeiro</th>
                <th>Pagamento</th>
                <th className="num">Valor</th>
              </tr>
            </thead>
            <tbody>
              {[...caixaHoje]
                .sort((a, b) => a.horario.localeCompare(b.horario))
                .map((l) => (
                  <tr key={l.id}>
                    <td>{l.horario}</td>
                    <td>{l.descricao}</td>
                    <td>{l.barbeiroId ? barbeiroPorId(l.barbeiroId)?.nome : "—"}</td>
                    <td>{rotuloPagamento[l.formaPagamento]}</td>
                    <td
                      className="num"
                      style={{ color: l.tipo === "entrada" ? "#a5cf92" : "#e79a8c", fontWeight: 700 }}
                    >
                      {l.tipo === "entrada" ? "+" : "−"} {formatarReais(l.valorCentavos)}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
