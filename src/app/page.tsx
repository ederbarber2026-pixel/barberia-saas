import Link from "next/link";
import { Logo } from "@/components/logo";
import { barbeariaExemplo } from "@/lib/mock-data";

const diferenciais = [
  {
    icon: "🤖",
    titulo: "Agente de IA no WhatsApp",
    texto:
      "A IA responde, agenda, confirma e remarca pelo WhatsApp da barbearia, inclusive fora do horário comercial. Nenhum cliente fica esperando resposta.",
    destaque: true,
  },
  {
    icon: "🔁",
    titulo: "Recuperação de cliente sumido",
    texto:
      "O sistema detecta quem não volta há 30, 45 ou 60 dias e chama no WhatsApp com a mensagem certa, na hora certa.",
    destaque: true,
  },
  {
    icon: "⚡",
    titulo: "Horário vago preenchido sozinho",
    texto:
      "Cancelou um horário? O sistema oferece a vaga automaticamente para a fila de espera. Agenda cheia sem esforço da recepção.",
    destaque: true,
  },
  {
    icon: "📅",
    titulo: "Agenda online da barbearia",
    texto:
      "Página própria com link da sua barbearia: o cliente escolhe serviço, barbeiro e horário e agenda sozinho, em menos de um minuto.",
  },
  {
    icon: "💈",
    titulo: "Caixa e comissões automáticas",
    texto:
      "Cada atendimento entra no caixa e a comissão de cada barbeiro é calculada na hora. Fim da planilha e da discussão no fechamento.",
  },
  {
    icon: "👑",
    titulo: "Clube de assinatura e fidelidade",
    texto:
      "Cliente paga mensal e corta dentro do plano, com controle de uso. Receita previsível todo mês e cliente fiel à casa.",
  },
];

const planos = [
  {
    nome: "Essencial",
    para: "Para barbearia pequena começando a se organizar",
    itens: ["Agenda online com link próprio", "Cadastro de clientes e histórico", "Caixa do dia e fechamento", "Lembrete de horário"],
  },
  {
    nome: "Profissional",
    para: "Para quem quer gestão completa da operação",
    itens: ["Tudo do Essencial", "Comissões automáticas por barbeiro", "Clube de assinatura e fidelidade", "Relatórios de faturamento e horários"],
    destaque: true,
  },
  {
    nome: "Premium",
    para: "Para encher a agenda com inteligência artificial",
    itens: ["Tudo do Profissional", "Agente de IA no WhatsApp", "Recuperação de clientes sumidos", "Preenchimento automático de horários vagos"],
  },
];

export default function LandingPage() {
  return (
    <>
      <header className="topbar">
        <div className="container topbar-inner">
          <Logo />
          <nav>
            <a href="#diferenciais">Diferenciais</a>
            <a href="#como-funciona">Como funciona</a>
            <a href="#planos">Planos</a>
          </nav>
          <div className="topbar-actions">
            <Link href="/login" className="btn btn-ghost">Entrar</Link>
            <Link href={`/agendar/${barbeariaExemplo.slug}`} className="btn btn-gold">
              Ver demonstração
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <span className="badge">Sistema completo para barbearias</span>
            <h1>
              Não é só agendamento. É <em>encher a agenda</em> e fazer o cliente voltar.
            </h1>
            <p>
              Agenda online, caixa, comissões e clube de assinatura — com um agente de IA
              no WhatsApp que responde, agenda e recupera o cliente que sumiu.
            </p>
            <div className="hero-ctas">
              <Link href={`/agendar/${barbeariaExemplo.slug}`} className="btn btn-gold">
                Testar agendamento online
              </Link>
              <Link href="/painel" className="btn btn-ghost">
                Conhecer o painel
              </Link>
            </div>
            <p className="hero-note">
              Demonstração com barbearia fictícia. Funciona no celular do dono, do barbeiro e do cliente.
            </p>
          </div>
        </section>

        <section className="section" id="diferenciais">
          <div className="container">
            <h2>O que destaca o BarberIA dos demais</h2>
            <p className="sub">
              Sistema de marcar horário qualquer um tem. O BarberIA trabalha para a sua
              agenda não ficar vazia.
            </p>
            <div className="grid grid-3">
              {diferenciais.map((d) => (
                <article key={d.titulo} className={`card${d.destaque ? " highlight" : ""}`}>
                  <div className="icon" aria-hidden="true">{d.icon}</div>
                  <h3>{d.titulo}</h3>
                  <p>{d.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="como-funciona">
          <div className="container">
            <h2>Como funciona</h2>
            <p className="sub">Da contratação ao primeiro agendamento em três passos.</p>
            <div className="grid grid-3 steps">
              <article className="card step">
                <h3>Cadastre sua barbearia</h3>
                <p>Barbeiros, serviços, preços e horários de funcionamento. Cada barbearia tem seu espaço isolado e seguro.</p>
              </article>
              <article className="card step">
                <h3>Divulgue seu link</h3>
                <p>Coloque o link de agendamento no Instagram e no WhatsApp. O cliente agenda sozinho e recebe lembrete automático.</p>
              </article>
              <article className="card step">
                <h3>Acompanhe e cresça</h3>
                <p>Veja o faturamento do dia, as comissões e quem sumiu. A IA chama o cliente de volta e preenche os horários vagos.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="planos">
          <div className="container">
            <h2>Planos para cada tamanho de barbearia</h2>
            <p className="sub">Mensalidade simples, sem taxa de instalação escondida. Valores sob consulta.</p>
            <div className="grid grid-3">
              {planos.map((plano) => (
                <article key={plano.nome} className={`card plan${plano.destaque ? " highlight" : ""}`}>
                  {plano.destaque && <span className="plan-tag">Mais escolhido</span>}
                  <h3>{plano.nome}</h3>
                  <p>{plano.para}</p>
                  {/* TODO: definir preços com Diogo antes de publicar valores. */}
                  <div className="price">Sob consulta <small>/mês</small></div>
                  <ul>
                    {plano.itens.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Link href="/login" className={`btn ${plano.destaque ? "btn-gold" : "btn-ghost"}`}>
                    Começar com o {plano.nome}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="cta-final">
              <h2>Sua cadeira vazia custa mais que o sistema</h2>
              <p>
                Veja como o cliente agenda na página da barbearia e como o dono acompanha
                tudo pelo painel — na demonstração, com dados fictícios.
              </p>
              <div className="hero-ctas">
                <Link href={`/agendar/${barbeariaExemplo.slug}`} className="btn btn-gold">
                  Abrir página de agendamento
                </Link>
                <Link href="/painel" className="btn btn-ghost">Abrir painel da barbearia</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <Logo />
          <p>BarberIA — agenda cheia, cliente de volta. Demonstração com dados fictícios.</p>
        </div>
      </footer>
    </>
  );
}
