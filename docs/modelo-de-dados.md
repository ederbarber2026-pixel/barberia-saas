# Modelo de dados — BarberIA

Banco proposto: **PostgreSQL (Supabase)**. Arquitetura **multi-tenant**:
várias barbearias no mesmo sistema, cada uma isolada. Toda tabela de
negócio carrega `barbearia_id` e toda consulta filtra por ele (com
Row Level Security no Supabase como segunda trava).

Valores monetários em **centavos** (inteiro), para não ter erro de
arredondamento. Horários de agendamento em `timestamptz`.

## Tabelas

### barbearias
A conta cliente do SaaS (o tenant).
`id`, `nome`, `slug` (único, vira o link público de agendamento),
`cidade`, `whatsapp`, `horario_abertura`, `horario_fechamento`,
`plano` (`essencial` | `profissional` | `premium`),
`status_assinatura` (`ativa` | `trial` | `inadimplente` | `cancelada`),
`criado_em`.

### usuarios
Quem acessa o painel. Um usuário pertence a uma barbearia.
`id`, `barbearia_id` → barbearias, `nome`, `email` (único),
`senha_hash` (ou vínculo com o Auth do Supabase),
`papel` (`dono` | `barbeiro` | `recepcao`), `barbeiro_id` (opcional,
quando o usuário é um barbeiro), `ativo`.

Permissões por papel: dono vê tudo (caixa, comissões, relatórios);
barbeiro vê a própria agenda e comissão; recepção agenda e lança caixa.

### barbeiros
Profissionais que atendem (podem ou não ter login).
`id`, `barbearia_id`, `nome`, `especialidade`,
`comissao_percentual`, `ativo`.
Horários de trabalho por dia da semana podem virar tabela própria
(`barbeiro_horarios`) na fase de agenda avançada.

### servicos
Cardápio da barbearia.
`id`, `barbearia_id`, `nome`, `descricao`, `duracao_minutos`,
`preco_centavos`, `ativo`.

### clientes
Clientes da barbearia (não confundir com a conta do SaaS).
`id`, `barbearia_id`, `nome`, `telefone` (WhatsApp, chave de contato
e de deduplicação junto com `barbearia_id`), `data_nascimento`
(opcional, para campanha de aniversário), `observacao`, `criado_em`.
Histórico, total de visitas e dias sem voltar são calculados dos
agendamentos concluídos — base da recuperação de cliente sumido.

### agendamentos
`id`, `barbearia_id`, `cliente_id`, `barbeiro_id`, `servico_id`,
`inicio` (timestamptz), `fim` (calculado pela duração do serviço),
`status` (`aguardando` | `confirmado` | `em_atendimento` |
`concluido` | `cancelado` | `faltou`),
`origem` (`online` | `whatsapp_ia` | `balcao`), `criado_em`.
Regra: impedir sobreposição de horário do mesmo barbeiro
(constraint de exclusão no PostgreSQL ou validação transacional).

### fila_espera
Quem quer encaixe quando vagar horário.
`id`, `barbearia_id`, `cliente_id`, `barbeiro_id` (opcional),
`servico_id`, `data_desejada`, `status`
(`aguardando` | `avisado` | `agendou` | `desistiu`).
Ao cancelar um agendamento, o sistema avisa o primeiro da fila
compatível pelo WhatsApp.

### lancamentos_caixa
Entradas e saídas do caixa.
`id`, `barbearia_id`, `descricao`, `tipo` (`entrada` | `saida`),
`valor_centavos`, `forma_pagamento` (`pix` | `cartao` | `dinheiro`),
`barbeiro_id` (opcional), `agendamento_id` (opcional, quando é
pagamento de atendimento), `criado_em`.
Fechamento do dia = soma por forma de pagamento.

### comissoes
Pode ser calculada dos lançamentos (como na demonstração) ou
registrada ao fechar o período, para travar o valor pago.
`id`, `barbearia_id`, `barbeiro_id`, `periodo_inicio`, `periodo_fim`,
`faturado_centavos`, `percentual`, `valor_centavos`,
`status` (`aberta` | `paga`), `paga_em`.
Regras futuras: percentual diferente para produto e assinatura.

### assinaturas_clientes (clube de assinatura)
Plano mensal do cliente final com a barbearia.
`id`, `barbearia_id`, `cliente_id`, `plano_nome`,
`valor_mensal_centavos`, `usos_por_mes` (nulo = ilimitado),
`usos_no_ciclo`, `ciclo_inicio`, `status`
(`ativa` | `pausada` | `cancelada`).

### assinaturas_saas
Mensalidade que a barbearia paga pelo BarberIA.
`id`, `barbearia_id`, `plano`, `valor_centavos`, `vencimento`,
`status` (`pendente` | `paga` | `atrasada`), `forma_pagamento`.
Integração de cobrança (Pix/cartão recorrente) a definir.

### mensagens_whatsapp (integração ConversIA)
Registro do que o agente de IA enviou/recebeu, para auditoria e
para não repetir campanha para o mesmo cliente.
`id`, `barbearia_id`, `cliente_id`, `tipo`
(`lembrete` | `confirmacao` | `recuperacao` | `fila_espera` |
`campanha` | `conversa`), `direcao` (`enviada` | `recebida`),
`conteudo`, `criado_em`.

## Relações (resumo)

- barbearia 1—N usuários, barbeiros, serviços, clientes,
  agendamentos, lançamentos, comissões, assinaturas
- cliente 1—N agendamentos; barbeiro 1—N agendamentos;
  serviço 1—N agendamentos
- agendamento 1—0/1 lançamento de caixa (pagamento)
- cliente 1—0/1 assinatura do clube ativa por vez

## Onde isso entra no código

Hoje as telas leem `src/lib/mock-data.ts`, cujos tipos já espelham
estas tabelas. A troca é: criar a camada `src/lib/db/` com as
consultas (filtrando por `barbearia_id` da sessão) e manter os
componentes como estão.
