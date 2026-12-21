import { barbeiroPorId, clientes } from "@/lib/mock-data";

export default function ClientesPage() {
  const ordenados = [...clientes].sort((a, b) => b.diasSemVoltar - a.diasSemVoltar);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Clientes</h1>
          <p className="subtitle">
            Histórico de cada cliente. Quem está há 30 dias ou mais sem voltar é
            candidato à recuperação pela IA no WhatsApp.
          </p>
        </div>
      </div>

      <section className="box">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Telefone</th>
                <th>Barbeiro preferido</th>
                <th className="num">Visitas</th>
                <th>Último atendimento</th>
                <th>Situação</th>
              </tr>
            </thead>
            <tbody>
              {ordenados.map((c) => (
                <tr key={c.id}>
                  <td>
                    <strong>{c.nome}</strong>
                    {c.observacao && <span className="sub">{c.observacao}</span>}
                  </td>
                  <td>{c.telefone}</td>
                  <td>{barbeiroPorId(c.barbeiroPreferidoId)?.nome}</td>
                  <td className="num">{c.totalVisitas}</td>
                  <td>{c.ultimoAtendimento}</td>
                  <td>
                    {c.diasSemVoltar >= 30 ? (
                      <span className="pill pill-alerta">Sumido há {c.diasSemVoltar} dias</span>
                    ) : (
                      <span className="pill pill-confirmado">Ativo</span>
                    )}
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
