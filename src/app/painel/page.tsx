import Link from "next/link";
import {
  agendamentosHoje,
  barbeiroPorId,
  caixaHoje,
  clientePorId,
  clientes,
  formatarReais,
  rotuloOrigem,
  rotuloStatus,
  servicoPorId,
} from "@/lib/mock-data";

export default function DashboardPage() {
  const validos = agendamentosHoje.filter((a) => a.status !== "cancelado");
  const concluidos = agendamentosHoje.filter((a) => a.status === "concluido").length;
  const viaIa = validos.filter((a) => a.origem === "whatsapp_ia").length;
  const entradas = caixaHoje
    .filter((l) => l.tipo === "entrada")
    .reduce((soma, l) => soma + l.valorCentavos, 0);
  const saidas = caixaHoje
    .filter((l) => l.tipo === "saida")
    .reduce((soma, l) => soma + l.valorCentavos, 0);
  const sumidos = clientes.filter((c) => c.diasSemVoltar >= 30);
  const proximos = validos
    .filter((a) => a.status !== "concluido")
    .sort((a, b) => a.horario.localeCompare(b.horario));

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Visão do dia</h1>
          <p className="subtitle">Como está a agenda e o caixa hoje (dados de demonstração).</p>
        </div>
        <Link href="/painel/agenda" className="btn btn-gold">Ver agenda completa</Link>
      </div>

      <section className="kpis" aria-label="Indicadores do dia">
        <article className="kpi">
          <small>Agendamentos hoje</small>
          <div className="value">{validos.length}</div>
          <p className="hint"><b>{concluidos} concluídos</b> até agora</p>
        </article>
        <article className="kpi">
          <small>Entradas no caixa</small>
          <div className="value">{formatarReais(entradas)}</div>
          <p className="hint">Saldo do dia: <b>{formatarReais(entradas - saidas)}</b></p>
        </article>
        <article className="kpi">
          <small>Agendados pela IA</small>
          <div className="value">{viaIa}</div>
          <p className="hint">pelo WhatsApp, sem ocupar a recepção</p>
        </article>
        <article className="kpi">
          <small>Clientes sumidos</small>
          <div className="value">{sumidos.length}</div>
          <p className="hint">há 30 dias ou mais sem voltar</p>
        </article>
      </section>

      <div className="panel-grid">
        <section className="box">
          <h2>Próximos atendimentos</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Horário</th>
                  <th>Cliente</th>
                  <th>Serviço</th>
                  <th>Barbeiro</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {proximos.map((a) => (
                  <tr key={a.id}>
                    <td><strong>{a.horario}</strong></td>
                    <td>
                      {clientePorId(a.clienteId)?.nome}
                      <span className="sub">{rotuloOrigem[a.origem]}</span>
                    </td>
                    <td>{servicoPorId(a.servicoId)?.nome}</td>
                    <td>{barbeiroPorId(a.barbeiroId)?.nome}</td>
                    <td><span className={`pill pill-${a.status}`}>{rotuloStatus[a.status]}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="box">
          <h2>Para agir agora <small>(a IA pode fazer por você)</small></h2>
          <div className="alert-list">
            {sumidos.map((c) => (
              <div className="alert-item" key={c.id}>
                <span aria-hidden="true">🔁</span>
                <p>
                  <strong>{c.nome}</strong> não volta há {c.diasSemVoltar} dias.
                  A IA pode chamar no WhatsApp oferecendo o horário preferido dele.
                </p>
              </div>
            ))}
            <div className="alert-item">
              <span aria-hidden="true">⚡</span>
              <p>
                <strong>Horário cancelado às 18:00.</strong> A fila de espera pode ser
                avisada automaticamente para preencher a vaga.
              </p>
            </div>
            <div className="alert-item">
              <span aria-hidden="true">⏰</span>
              <p>
                <strong>2 confirmações pendentes.</strong> O lembrete de confirmação já
                foi enviado pelo WhatsApp.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
