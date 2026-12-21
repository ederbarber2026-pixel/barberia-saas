import { formatarReais, servicos } from "@/lib/mock-data";

export default function ServicosPage() {
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Serviços</h1>
          <p className="subtitle">
            Cardápio da barbearia usado na página de agendamento e no caixa.
            Preços de exemplo da barbearia fictícia.
          </p>
        </div>
      </div>

      <section className="box">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Serviço</th>
                <th className="num">Duração</th>
                <th className="num">Preço</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {servicos.map((s) => (
                <tr key={s.id}>
                  <td>
                    <strong>{s.nome}</strong>
                    <span className="sub">{s.descricao}</span>
                  </td>
                  <td className="num">{s.duracaoMinutos} min</td>
                  <td className="num"><strong>{formatarReais(s.precoCentavos)}</strong></td>
                  <td>
                    <span className={`pill ${s.ativo ? "pill-confirmado" : "pill-neutro"}`}>
                      {s.ativo ? "Ativo" : "Pausado"}
                    </span>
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
