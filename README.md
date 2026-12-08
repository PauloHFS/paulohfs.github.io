# paulohfs.github.io

Personal website, blog, and digital garden (**My Brain**) built with [Docusaurus 3](https://docusaurus.io/) and TypeScript, supporting both **English (`en`)** and **Brazilian Portuguese (`pt-BR`)**.

## Requirements

- Node.js `>= 20` (CI uses Node 24)
- `pnpm` (`10.x`)

## Commands

Install dependencies:

```bash
pnpm install
```

Run local development server:

```bash
# Default locale (en)
pnpm start

# Brazilian Portuguese locale (pt-BR)
pnpm start:pt
```

Typecheck and production build (builds all configured locales into `build/`):

```bash
pnpm typecheck
pnpm build
```

Serve the production build locally:

```bash
pnpm serve
```
