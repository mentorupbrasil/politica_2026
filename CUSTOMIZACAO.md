# Personalização rápida — demo comercial

## 1. Dados do candidato

Edite `src/config/site.ts`:

- nome completo;
- nome de urna;
- iniciais;
- número;
- partido;
- slogan;
- biografia;
- e-mail, WhatsApp e redes sociais;
- CNPJ e responsável legal após o registro.

## 2. Fotografias do candidato

Edite `src/config/candidate-media.ts`:

```ts
export const candidateMedia = {
  heroDesktop: null,   // opcional — a Hero usa fundo institucional
  heroMobile: null,
  biography: "/images/cliente-bio.jpg",
  profile: "/images/cliente-perfil.jpg",
  about: "/images/cliente-sobre.jpg",
  participate: null,
  socialShare: "/images/cliente-og.jpg",
};
```

Com `null`, o site exibe um placeholder premium (gradiente + iniciais), sem “imagem quebrada”.

O fundo da Hero (`/hero/place.jpg`) é institucional (cidade/ponte) e não usa foto de pessoa.

## 3. Cores

Edite as variáveis no início de `src/app/globals.css` / `src/styles/base.css`:

- `--hero-blue`, `--hero-yellow`, `--hero-green`
- demais tokens de marca

## 4. Conteúdo demonstrativo

```bash
npm run db:push
npm run db:seed
```

O conteúdo poderá ser administrado em `/admin`.
