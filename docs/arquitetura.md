# Arquitetura

## Pastas

| Caminho                | O que tem                                                   |
| ---------------------- | ----------------------------------------------------------- |
| `app/page.tsx`         | Início: busca, atalhos, próximos horários e barbearias      |
| `app/barbershops`      | Lista com busca, e a página de cada barbearia em `[id]`     |
| `app/bookings`         | Agendamentos do cliente                                     |
| `app/_actions`         | Ações do servidor: criar, cancelar e listar horários livres |
| `app/_data`            | Consultas usadas pelas páginas                              |
| `app/_lib/schedule.ts` | Regras de horário, com testes em `schedule.test.ts`         |
| `app/_components/ui`   | Componentes base (shadcn/ui)                                |
| `prisma`               | Modelo do banco, migrações e dados de exemplo               |

## Regras de reserva

- Horários das 08:00 às 18:00, de 30 em 30 minutos, sempre no fuso de São Paulo.
- Reserva com até 60 dias de antecedência (`MAX_DAYS_AHEAD`).
- Cada barbearia atende **uma** reserva por horário, qualquer que seja o serviço.
- É preciso estar logado para reservar.
- Só o dono cancela a reserva, e só antes do horário marcado.

O servidor confere todas essas regras. O que a tela esconde é só conveniência.

## Como uma reserva é criada

1. `fetchAvailableTimes` devolve só os horários livres do dia. Os dados das outras reservas não saem do servidor.
2. `createBooking` confere a sessão, os dados e o prazo.
3. Uma transação trava aquele horário daquela barbearia (`pg_advisory_xact_lock`), verifica se está livre e grava. Se dois clientes confirmarem juntos, só um consegue.

## Busca

O campo de busca procura no nome e no endereço da barbearia e no nome dos serviços. Os atalhos (Cabelo, Barba...) filtram pelo nome do serviço, então cada título em `app/_constants/search.ts` precisa existir em algum serviço cadastrado.

## Banco

`Barbershop` tem vários `BarbershopService`, e cada `Booking` liga um `User` a um serviço em uma data. `Account`, `Session` e `VerificationToken` são do NextAuth.

As tabelas têm Row Level Security ligada e nenhuma política. Isso fecha a API pública do Supabase. O app não é afetado, porque conecta direto no Postgres como dono das tabelas.
