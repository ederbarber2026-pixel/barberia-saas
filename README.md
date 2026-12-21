# BarberIA

SaaS completo para barbearias: agenda online, clientes, caixa, comissões,
clube de assinatura e agente de IA no WhatsApp.

Diferencial: encher a agenda e fazer o cliente voltar — recuperação de
clientes sumidos e preenchimento automático de horários vagos.

Veja a especificação do produto em [PRODUTO.md](PRODUTO.md) e o modelo
de dados em [docs/modelo-de-dados.md](docs/modelo-de-dados.md).

## Como rodar

Pré-requisito: Node.js 20 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000 no navegador.

Outros comandos:

```bash
npm run build      # build de produção
npm run start      # sobe o build de produção
npm run lint       # ESLint
npm run typecheck  # checagem de tipos do TypeScript
```

Variáveis de ambiente: copie `.env.example` para `.env.local` quando
for conectar banco/autenticação. A demonstração atual não precisa de
nenhuma variável.

## O que já funciona nesta base

Demonstração navegável, com uma barbearia fictícia e dados de exemplo
(`src/lib/mock-data.ts`) — nada é salvo ainda:

- `/` — landing page do SaaS (proposta de valor, diferenciais, planos)
- `/login` — login visual (sem backend nesta etapa)
- `/painel` — visão do dia: indicadores, próximos atendimentos, alertas
- `/painel/agenda` — agenda do dia por barbeiro
- `/painel/clientes` — clientes com histórico e alerta de sumidos
- `/painel/servicos` — cardápio de serviços
- `/painel/barbeiros` — equipe e comissões do dia
- `/painel/caixa` — lançamentos e fechamento do dia
- `/painel/comissoes` — comissão automática por barbeiro
- `/agendar/navalha-de-ouro` — página pública de agendamento com fluxo
  interativo (serviço → barbeiro → dia/horário → confirmação)

## Estrutura

```
src/
  app/            rotas (App Router): landing, login, painel, agendar
  components/     componentes compartilhados (logo)
  lib/            dados de exemplo e tipos (mock-data.ts)
docs/             modelo de dados multi-tenant
PRODUTO.md        especificação do produto
```

## Próximos passos técnicos

1. Banco PostgreSQL (Supabase) + camada `src/lib/db/` substituindo o mock
2. Autenticação real com papéis (dono, barbeiro, recepção)
3. CRUDs: barbearia, barbeiros, serviços, clientes e agendamentos
   (com trava contra choque de horário)
4. Agendamento público gravando de verdade + lembrete de confirmação
5. Integração com a ConversIA: agente de IA no WhatsApp, recuperação
   de sumidos e fila de espera automática
6. Cobrança da mensalidade do SaaS (Pix/cartão recorrente)
