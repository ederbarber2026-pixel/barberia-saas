/**
 * Dados de exemplo do BarberIA.
 *
 * ATENÇÃO: tudo aqui é fictício, só para demonstrar as telas.
 * Na próxima etapa, este módulo é substituído pela camada de banco
 * (PostgreSQL/Supabase), mantendo os mesmos tipos. Cada registro já
 * carrega `barbeariaId` para refletir o isolamento multi-tenant:
 * toda consulta real deve filtrar pela barbearia do usuário logado.
 * Veja docs/modelo-de-dados.md.
 */

export type Papel = "dono" | "barbeiro" | "recepcao";

export interface Barbearia {
  id: string;
  nome: string;
  slug: string;
  cidade: string;
  whatsapp: string;
  horarioAbertura: string;
  horarioFechamento: string;
  plano: "essencial" | "profissional" | "premium";
}

export interface Barbeiro {
  id: string;
  barbeariaId: string;
  nome: string;
  especialidade: string;
  comissaoPercentual: number;
  ativo: boolean;
}

export interface Servico {
  id: string;
  barbeariaId: string;
  nome: string;
  descricao: string;
  duracaoMinutos: number;
  precoCentavos: number;
  ativo: boolean;
}

export interface Cliente {
  id: string;
  barbeariaId: string;
  nome: string;
  telefone: string;
  ultimoAtendimento: string;
  totalVisitas: number;
  barbeiroPreferidoId: string;
  observacao?: string;
  diasSemVoltar: number;
}

export type StatusAgendamento =
  | "confirmado"
  | "aguardando"
  | "em_atendimento"
  | "concluido"
  | "cancelado"
  | "faltou";

export interface Agendamento {
  id: string;
  barbeariaId: string;
  clienteId: string;
  barbeiroId: string;
  servicoId: string;
  horario: string; // "HH:mm" do dia demonstrado
  status: StatusAgendamento;
  origem: "online" | "whatsapp_ia" | "balcao";
}

export type FormaPagamento = "pix" | "cartao" | "dinheiro";

export interface LancamentoCaixa {
  id: string;
  barbeariaId: string;
  descricao: string;
  tipo: "entrada" | "saida";
  valorCentavos: number;
  formaPagamento: FormaPagamento;
  horario: string;
  barbeiroId?: string;
  agendamentoId?: string;
}

/** Barbearia fictícia usada na demonstração e na página pública. */
export const barbeariaExemplo: Barbearia = {
  id: "barb_001",
  nome: "Navalha de Ouro",
  slug: "navalha-de-ouro",
  cidade: "Palmas — TO",
  whatsapp: "+55 63 90000-0000",
  horarioAbertura: "09:00",
  horarioFechamento: "19:00",
  plano: "premium",
};

export const barbeiros: Barbeiro[] = [
  { id: "prof_001", barbeariaId: "barb_001", nome: "Rafael Costa", especialidade: "Degradê e barba desenhada", comissaoPercentual: 40, ativo: true },
  { id: "prof_002", barbeariaId: "barb_001", nome: "Lucas Mendes", especialidade: "Corte social e tesoura", comissaoPercentual: 35, ativo: true },
  { id: "prof_003", barbeariaId: "barb_001", nome: "Thiago Alves", especialidade: "Pigmentação e freestyle", comissaoPercentual: 40, ativo: true },
];

export const servicos: Servico[] = [
  { id: "serv_001", barbeariaId: "barb_001", nome: "Corte", descricao: "Corte na máquina e tesoura, finalização com pomada.", duracaoMinutos: 40, precoCentavos: 4500, ativo: true },
  { id: "serv_002", barbeariaId: "barb_001", nome: "Barba", descricao: "Barba desenhada com toalha quente e navalha.", duracaoMinutos: 30, precoCentavos: 3500, ativo: true },
  { id: "serv_003", barbeariaId: "barb_001", nome: "Corte + Barba", descricao: "Combo completo com lavagem e finalização.", duracaoMinutos: 60, precoCentavos: 7000, ativo: true },
  { id: "serv_004", barbeariaId: "barb_001", nome: "Pigmentação", descricao: "Pigmentação capilar ou de barba.", duracaoMinutos: 45, precoCentavos: 6000, ativo: true },
  { id: "serv_005", barbeariaId: "barb_001", nome: "Sobrancelha", descricao: "Design e limpeza na navalha.", duracaoMinutos: 15, precoCentavos: 2000, ativo: true },
  { id: "serv_006", barbeariaId: "barb_001", nome: "Platinado", descricao: "Descoloração e tonalização. Requer avaliação.", duracaoMinutos: 120, precoCentavos: 15000, ativo: true },
];

export const clientes: Cliente[] = [
  { id: "cli_001", barbeariaId: "barb_001", nome: "João Pedro Santos", telefone: "(63) 99111-2233", ultimoAtendimento: "há 12 dias", totalVisitas: 18, barbeiroPreferidoId: "prof_001", diasSemVoltar: 12 },
  { id: "cli_002", barbeariaId: "barb_001", nome: "Marcos Vinícius Lima", telefone: "(63) 99222-3344", ultimoAtendimento: "há 3 dias", totalVisitas: 9, barbeiroPreferidoId: "prof_002", diasSemVoltar: 3 },
  { id: "cli_003", barbeariaId: "barb_001", nome: "Felipe Andrade", telefone: "(63) 99333-4455", ultimoAtendimento: "há 47 dias", totalVisitas: 14, barbeiroPreferidoId: "prof_001", observacao: "Cliente do clube de assinatura", diasSemVoltar: 47 },
  { id: "cli_004", barbeariaId: "barb_001", nome: "Bruno Carvalho", telefone: "(63) 99444-5566", ultimoAtendimento: "há 21 dias", totalVisitas: 6, barbeiroPreferidoId: "prof_003", diasSemVoltar: 21 },
  { id: "cli_005", barbeariaId: "barb_001", nome: "André Ribeiro", telefone: "(63) 99555-6677", ultimoAtendimento: "há 8 dias", totalVisitas: 23, barbeiroPreferidoId: "prof_002", observacao: "Prefere horário no fim da tarde", diasSemVoltar: 8 },
  { id: "cli_006", barbeariaId: "barb_001", nome: "Gabriel Souza", telefone: "(63) 99666-7788", ultimoAtendimento: "há 63 dias", totalVisitas: 4, barbeiroPreferidoId: "prof_003", diasSemVoltar: 63 },
  { id: "cli_007", barbeariaId: "barb_001", nome: "Rodrigo Ferreira", telefone: "(63) 99777-8899", ultimoAtendimento: "há 15 dias", totalVisitas: 11, barbeiroPreferidoId: "prof_001", diasSemVoltar: 15 },
  { id: "cli_008", barbeariaId: "barb_001", nome: "Caio Nascimento", telefone: "(63) 99888-9900", ultimoAtendimento: "há 5 dias", totalVisitas: 7, barbeiroPreferidoId: "prof_003", diasSemVoltar: 5 },
];

export const agendamentosHoje: Agendamento[] = [
  { id: "agd_001", barbeariaId: "barb_001", clienteId: "cli_002", barbeiroId: "prof_002", servicoId: "serv_001", horario: "09:00", status: "concluido", origem: "online" },
  { id: "agd_002", barbeariaId: "barb_001", clienteId: "cli_008", barbeiroId: "prof_003", servicoId: "serv_003", horario: "09:30", status: "concluido", origem: "whatsapp_ia" },
  { id: "agd_003", barbeariaId: "barb_001", clienteId: "cli_001", barbeiroId: "prof_001", servicoId: "serv_003", horario: "10:00", status: "em_atendimento", origem: "online" },
  { id: "agd_004", barbeariaId: "barb_001", clienteId: "cli_005", barbeiroId: "prof_002", servicoId: "serv_002", horario: "10:30", status: "confirmado", origem: "whatsapp_ia" },
  { id: "agd_005", barbeariaId: "barb_001", clienteId: "cli_007", barbeiroId: "prof_001", servicoId: "serv_001", horario: "11:30", status: "confirmado", origem: "online" },
  { id: "agd_006", barbeariaId: "barb_001", clienteId: "cli_004", barbeiroId: "prof_003", servicoId: "serv_004", horario: "14:00", status: "confirmado", origem: "balcao" },
  { id: "agd_007", barbeariaId: "barb_001", clienteId: "cli_003", barbeiroId: "prof_001", servicoId: "serv_003", horario: "15:30", status: "aguardando", origem: "whatsapp_ia" },
  { id: "agd_008", barbeariaId: "barb_001", clienteId: "cli_006", barbeiroId: "prof_003", servicoId: "serv_001", horario: "17:00", status: "aguardando", origem: "online" },
  { id: "agd_009", barbeariaId: "barb_001", clienteId: "cli_002", barbeiroId: "prof_002", servicoId: "serv_005", horario: "18:00", status: "cancelado", origem: "online" },
];

export const caixaHoje: LancamentoCaixa[] = [
  { id: "cx_001", barbeariaId: "barb_001", descricao: "Corte — Marcos Vinícius Lima", tipo: "entrada", valorCentavos: 4500, formaPagamento: "pix", horario: "09:42", barbeiroId: "prof_002", agendamentoId: "agd_001" },
  { id: "cx_002", barbeariaId: "barb_001", descricao: "Corte + Barba — Caio Nascimento", tipo: "entrada", valorCentavos: 7000, formaPagamento: "cartao", horario: "10:35", barbeiroId: "prof_003", agendamentoId: "agd_002" },
  { id: "cx_003", barbeariaId: "barb_001", descricao: "Pomada modeladora (produto)", tipo: "entrada", valorCentavos: 5500, formaPagamento: "pix", horario: "10:36", barbeiroId: "prof_003" },
  { id: "cx_004", barbeariaId: "barb_001", descricao: "Reposição de lâminas e toalhas", tipo: "saida", valorCentavos: 4800, formaPagamento: "dinheiro", horario: "08:50" },
];

/** Horários oferecidos na página pública (demonstração). */
export const horariosDisponiveis = [
  "09:00", "09:40", "10:20", "11:00", "11:40",
  "13:00", "13:40", "14:20", "15:00", "15:40",
  "16:20", "17:00", "17:40", "18:20",
];

/** Horários já ocupados na demonstração, por barbeiro. */
export const horariosOcupados: Record<string, string[]> = {
  prof_001: ["10:20", "11:00", "15:40"],
  prof_002: ["09:00", "13:40", "17:00"],
  prof_003: ["09:40", "14:20", "18:20"],
};

// ---------- consultas (substituir por queries no banco) ----------

export const barbeiroPorId = (id: string) => barbeiros.find((b) => b.id === id);
export const servicoPorId = (id: string) => servicos.find((s) => s.id === id);
export const clientePorId = (id: string) => clientes.find((c) => c.id === id);

export function formatarReais(centavos: number): string {
  return (centavos / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export const rotuloStatus: Record<StatusAgendamento, string> = {
  confirmado: "Confirmado",
  aguardando: "Aguardando confirmação",
  em_atendimento: "Em atendimento",
  concluido: "Concluído",
  cancelado: "Cancelado",
  faltou: "Faltou",
};

export const rotuloOrigem: Record<Agendamento["origem"], string> = {
  online: "Página online",
  whatsapp_ia: "WhatsApp com IA",
  balcao: "Balcão",
};

export const rotuloPagamento: Record<FormaPagamento, string> = {
  pix: "Pix",
  cartao: "Cartão",
  dinheiro: "Dinheiro",
};

/** Comissão do dia por barbeiro, calculada dos lançamentos de serviço. */
export function comissoesDoDia() {
  return barbeiros.map((barbeiro) => {
    const atendimentos = caixaHoje.filter(
      (l) => l.tipo === "entrada" && l.barbeiroId === barbeiro.id && l.agendamentoId,
    );
    const faturado = atendimentos.reduce((soma, l) => soma + l.valorCentavos, 0);
    return {
      barbeiro,
      atendimentos: atendimentos.length,
      faturadoCentavos: faturado,
      comissaoCentavos: Math.round((faturado * barbeiro.comissaoPercentual) / 100),
    };
  });
}
