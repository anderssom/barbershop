# FSW Barber

Agendamento online para barbearias, com Next.js, Prisma, PostgreSQL e login com Google.

## Como rodar

```bash
npm install
cp .env.example .env        # preencha os valores
npx prisma migrate deploy   # cria as tabelas
npx prisma db seed          # opcional: 10 barbearias de exemplo (não rode duas vezes)
npm run dev
```

## Verificações

```bash
npm test        # regras de horário
npm run lint
npm run build
```

## Regras de reserva

- Horários das 08:00 às 18:00, de 30 em 30 minutos, sempre no fuso de São Paulo (`app/_lib/schedule.ts`).
- Cada barbearia atende uma reserva por horário, qualquer que seja o serviço.
- Só o dono cancela a reserva, e só antes do horário marcado.
