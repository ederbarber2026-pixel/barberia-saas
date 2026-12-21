import { comissoesDoDia, formatarReais } from "@/lib/mock-data";

export default function ComissoesPage() {
  const linhas = comissoesDoDia();
  const totalComissoes = linhas.reduce((s, l) => s + l.comissaoCentavos, 0);
  const totalFaturado = linhas.reduce((s, l) => s + l.faturadoCentavos, 0);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Comissões</h1>
          <p className="subtitle">
            Calculadas automaticamente sobre os atendimentos lançados no caixa.
            Sem planilha, sem discussão no fechamento.
          </p>
        </div>
      </div>

      <section className="box">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Barbeiro</th>
                <th className="num">Atendimentos pagos</th>
                <th className="num">Faturado em serviços</th>
                <th className="num">Percentual</th>
                <th className="num">Comissão do dia</th>
              </tr>
            </thead>
            <tbody>
              {linhas.map(({ barbeiro, atendimentos, faturadoCentavos, comissaoCentavos }) => (
                <tr key={barbeiro.id}>
                  <td>
                    <strong>{barbeiro.nome}</strong>
                    <span className="sub">{barbeiro.especialidade}</span>
                  </td>
                  <td className="num">{atendimentos}</td>
                  <td className="num">{formatarReais(faturadoCentavos)}</td>
                  <td className="num">{barbeiro.comissaoPercentual}%</td>
                  <td className="num">
                    <strong style={{ color: "var(--gold-strong)" }}>
                      {formatarReais(comissaoCentavos)}
                    </strong>
                  </td>
                </tr>
              ))}
              <tr>
                <td><strong>Total do dia</strong></td>
                <td className="num">{linhas.reduce((s, l) => s + l.atendimentos, 0)}</td>
                <td className="num"><strong>{formatarReais(totalFaturado)}</strong></td>
                <td className="num">—</td>
                <td className="num"><strong>{formatarReais(totalComissoes)}</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="empty">
          Produtos vendidos e clube de assinatura podem ter regra própria de comissão
          na próxima etapa.
        </p>
      </section>
    </>
  );
}
