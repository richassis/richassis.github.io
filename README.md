# richassis.github.io

Portfólio pessoal de Richard de Assis. Site estático, gerado com [Astro](https://astro.build).

Conteúdo baseado em `portfolio-dados.md` (fonte única da verdade para texto).
Identidade visual documentada em `DESIGN.md`.

## Desenvolvimento

```bash
npm install
npm run dev      # servidor local
npm run build    # build de produção (roda type-check antes)
npm run preview  # preview do build
```

Deploy é automático via GitHub Actions (`.github/workflows/deploy.yml`) a cada
push na branch `main`, publicando em GitHub Pages.
