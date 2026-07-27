# Política 2026 — demonstração comercial

Base reutilizável de site público + painel operacional para campanhas e mandatos. Stack: **Next.js (App Router)**, **Neon (PostgreSQL)**, **Drizzle ORM**, deploy na **Vercel**.

Este repositório é a versão **neutra** para demonstração comercial. O projeto original da Luzia Mary permanece intacto em seu repositório próprio.

## Personalização rápida

1. Edite `src/config/site.ts` (nome, cargo, cidade, partido, bio, contato, redes)
2. Coloque fotos do cliente em `public/` e aponte em `src/config/candidate-media.ts`
3. Ajuste cores em `src/app/globals.css`
4. Veja também `CUSTOMIZACAO.md`

## Requisitos

- Node.js 20+ (recomendado)
- Conta Neon (banco) e Vercel (produção), quando for publicar

## Instalação

```bash
npm install
cp .env.example .env.local
```

Edite `.env.local` com os valores do ambiente (nunca versione esse arquivo).

## Variáveis de ambiente

| Variável | Uso |
|----------|-----|
| `DATABASE_URL` | Connection string do Neon (PostgreSQL). Sem ela, o site público usa conteúdo de fallback e o formulário de demandas fica desativado. |
| `NEXT_PUBLIC_SITE_URL` | URL canônica do site (sitemap, OG, ICS). Em produção, use o domínio oficial. |
| `AUTH_SECRET` | Segredo para assinar o cookie de sessão do painel (string longa e aleatória). |
| `ADMIN_EMAIL` | E-mail permitido no login administrativo. |
| `ADMIN_PASSWORD` | Senha em texto (apenas desenvolvimento / bootstrap). Prefira `ADMIN_PASSWORD_HASH` em produção. |
| `ADMIN_PASSWORD_HASH` | Hash bcrypt da senha do admin (recomendado). |

Modelo comentado: [`.env.example`](.env.example).

**Não** grave senhas, tokens ou connection strings no repositório, no README ou em issues.

## Banco de dados

- ORM: Drizzle (`src/db/schema.ts`)
- Cliente serverless Neon (`src/db/index.ts`)
- Sem `DATABASE_URL`, eventos do painel podem ir para store local em `.data/` (não usar como fonte de verdade em produção)

### Migrações / schema

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

Fluxo típico local/produção (primeira vez):

1. Criar projeto no Neon e copiar a connection string para `DATABASE_URL`
2. `npm run db:push`
3. `npm run db:seed`
4. Configurar `AUTH_SECRET`, `ADMIN_EMAIL` e senha/hash

## Painel administrativo

Acesse `/admin` após configurar as variáveis de autenticação.

## Scripts úteis

```bash
npm run dev
npm run build
npm run test
npm run check
```

## Estrutura

```
src/
  app/                 # Rotas públicas e /admin
  components/          # UI do site e do painel
  config/              # Conteúdo e constantes (site, agenda, bandeiras, privacidade)
  db/                  # Schema e cliente Drizzle
  lib/                 # Dados, agenda, metadados, utilitários
public/
  hero/                # Hero da home
  images/              # Fotos e assets da campanha
```
