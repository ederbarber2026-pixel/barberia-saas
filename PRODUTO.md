# BarberIA — SaaS para barbearias (nome de trabalho)

Decisão de Diogo em 21/12/2026: criar um SaaS completo para barbearias e vender
por mensalidade para várias barbearias. Diferencial: agente de IA no WhatsApp
(ConversIA) integrado à agenda, recuperação de clientes sumidos e
preenchimento automático de horários vagos.

## Posicionamento

Não é só agendamento. É encher a agenda e fazer o cliente voltar:
agenda online + caixa + comissões + assinatura + IA no WhatsApp.

## MVP (primeira versão vendável)

1. Conta da barbearia (multi-tenant: cada barbearia isolada)
2. Barbeiros, serviços e horários de funcionamento
3. Página pública de agendamento (link próprio da barbearia)
4. Agenda visual por barbeiro (dia/semana), encaixes e fila de espera
5. Clientes com histórico (último corte, serviço e barbeiro preferidos)
6. Caixa básico: lançamento de serviço/produto, forma de pagamento, fechamento do dia
7. Comissão por barbeiro calculada automaticamente
8. Lembrete e confirmação de horário

## Fase 2

- Clube de assinatura do cliente (plano mensal com controle de uso)
- Fidelidade
- Estoque com alerta de reposição
- Financeiro completo (contas a pagar, DRE simples)
- Relatórios: faturamento por barbeiro, horários fracos, clientes que mais gastam
- Multiunidade

## Diferencial com IA (ConversIA)

- Agente no WhatsApp que responde, agenda, confirma e remarca
- Recuperação de cliente sumido (30/45/60 dias sem voltar)
- Horário cancelado oferecido automaticamente à fila de espera
- Campanhas segmentadas (aniversário, cliente VIP, horário fraco)

## Tecnologia proposta

- Next.js (web responsiva, funciona no celular do dono e do cliente)
- PostgreSQL (Supabase) com isolamento por barbearia
- Autenticação por e-mail/senha e papéis: dono, barbeiro, recepção
- Pagamentos da mensalidade: Pix/cartão recorrente (a definir)
- Hospedagem: a definir (Vercel + Supabase para começar barato)

## Planos sugeridos (validar com Diogo)

- Essencial: agenda + clientes + caixa — barbearia pequena
- Profissional: + comissões, assinatura, fidelidade, relatórios
- Premium: + agente de IA no WhatsApp e campanhas de recuperação

## Próximos passos

1. Diogo cria o repositório privado `barberia-saas` no GitHub e seleciona
   no app da Muse (a integração não pode criar repositório sozinha).
2. Confirmar nome definitivo e preços dos planos.
3. Construir o MVP e validar com 1 barbearia piloto antes de escalar.
