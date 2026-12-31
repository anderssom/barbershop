# Identidade visual

O nome é **Japa Barbershop**. A marca é um noren, a cortina de tecido na entrada das lojas japonesas.

## Cores

Ficam em `app/globals.css`. O app tem só o tema escuro.

| Uso              | Variável             | Cor       |
| ---------------- | -------------------- | --------- |
| Fundo            | `--background`       | `#0d1626` |
| Cartões e topo   | `--card`             | `#14213a` |
| Botões neutros   | `--secondary`        | `#213253` |
| Realce (tecido)  | `--accent`           | `#2b4a87` |
| Ação principal   | `--primary`          | `#f0913a` |
| Cancelar e erros | `--destructive`      | `#f0616b` |
| Texto            | `--foreground`       | `#f6f1e7` |
| Texto de apoio   | `--muted-foreground` | `#aab6cc` |

O laranja indica onde clicar. Não use em enfeites.

## Letras

Dela Gothic One na marca e nos títulos principais, Geist no resto.

## Imagens

- `public/noren.svg`: cortina da página inicial.
- `public/servicos/*.svg`: uma arte por serviço.
- `app/icon.svg`, `favicon.ico`, `apple-icon.png` e `opengraph-image.png`: ícones e prévia de links.
- As fotos das barbearias têm 390×250. Por isso a página não as mostra maiores que isso. Para usar fotos grandes, cadastre versões com pelo menos 1200 px de largura.
- Fotos de fora só abrem se o domínio estiver em `next.config.ts` (hoje, `utfs.io`).
