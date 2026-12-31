# Japa Barbershop

Agendamento online para barbearias. O cliente escolhe a barbearia, o serviço e o horário, entra com a conta Google e reserva.

Site: https://barbershop-zeta-eight.vercel.app

Feito com Next.js 16, React 19, Tailwind CSS 4, Prisma 7, PostgreSQL (Supabase) e NextAuth 4.

## Como rodar

Você precisa do Node 20.19 ou mais novo e de um banco PostgreSQL.

```bash
npm install
cp .env.example .env        # preencha os valores
npx prisma migrate deploy   # cria as tabelas
npx prisma db seed          # opcional: 10 barbearias de exemplo
npm run dev                 # http://localhost:3000
```

> **Cuidado:** se o `.env` aponta para o banco do site publicado, as reservas feitas no seu computador são reais. Para testar à vontade, use um banco local:
>
> ```bash
> docker run -d --name japa-db -p 127.0.0.1:5434:5432 -e POSTGRES_PASSWORD=postgres postgres:17
> # DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:5434/postgres"
> ```

## Verificações

```bash
npm test          # regras de horário
npm run lint
npx tsc --noEmit
npm run build
```

## Documentação

- [Arquitetura e regras de negócio](docs/arquitetura.md)
- [Publicação, variáveis e solução de problemas](docs/publicacao.md)
- [Identidade visual](docs/identidade.md)
