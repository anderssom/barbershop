# Publicação

A Vercel publica sozinha: cada push no `main` vai para produção, e os outros branches geram uma prévia.

## Variáveis de ambiente

| Nome                                        | Valor                                                            |
| ------------------------------------------- | ---------------------------------------------------------------- |
| `DATABASE_URL`                              | Conexão do Supabase. Na Vercel, use a porta `6543`               |
| `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET` | Cliente OAuth do Google Cloud                                    |
| `NEXTAUTH_SECRET`                           | Chave aleatória: `openssl rand -base64 32`                       |
| `NEXTAUTH_URL`                              | Só no computador: `http://localhost:3000`. Na Vercel não precisa |

Depois de mudar uma variável na Vercel, publique de novo (**Deployments → ⋯ → Redeploy**).

## Banco de dados

A Vercel **não** roda as migrações. Quando houver uma nova em `prisma/migrations`, aplique antes de publicar, com o `.env` apontando para o banco de produção na porta `5432`:

```bash
npx prisma migrate status   # confira o que falta
npx prisma migrate deploy
```

## Login com Google

Em [Credenciais](https://console.cloud.google.com/apis/credentials), no cliente OAuth usado pelo site, cadastre em **URIs de redirecionamento autorizados**:

```
https://SEU-ENDERECO/api/auth/callback/google
http://localhost:3000/api/auth/callback/google
```

Se o endereço do site mudar, cadastre o novo também.

## Problemas comuns

| Sintoma                               | Causa provável                                                  |
| ------------------------------------- | --------------------------------------------------------------- |
| Google mostra `redirect_uri_mismatch` | O endereço do site não está cadastrado no Google                |
| Erro 500 e `NO_SECRET` no log         | Falta `NEXTAUTH_SECRET`, ou o nome foi digitado errado          |
| `Can't reach database server at base` | `DATABASE_URL` colada com aspas ou com o nome na frente         |
| `tenant/user ... not found`           | O endereço é de outro projeto do Supabase, ou de outra região   |
| `password authentication failed`      | Senha errada. Crie outra em **Database → Settings** no Supabase |
| 404 `DEPLOYMENT_NOT_FOUND`            | Nenhuma publicação de produção deu certo ainda                  |

Se a Vercel mostrar **Blocked**, o commit foi assinado por uma conta sem acesso ao projeto. No plano gratuito, repositórios privados só aceitam commits da conta dona. Confira com `git config user.email`.
