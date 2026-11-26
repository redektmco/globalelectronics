# LP Global Electronics: Cubas Ultrassônicas

Vitrine das cubas ultrassônicas Cleansonic com botão de WhatsApp por modelo. Astro (site estático), publicado na Vercel a partir da branch `main`.

- Editar preços, condições, textos, vídeos e mensagens: [COMO-EDITAR.md](COMO-EDITAR.md) (tudo em `src/data/site.json`).
- Eventos do GTM/GA4: [RASTREAMENTO.md](RASTREAMENTO.md).
- Design system: [DESIGN.md](DESIGN.md). Produto e restrições: [PRODUCT.md](PRODUCT.md).

## Publicar na Vercel

1. Importe o repositório na Vercel (framework detectado: Astro; nada a mudar).
2. Aponte o domínio `lp.globalelectronics.com.br` para o projeto (hoje ele aponta para a GreatPages).

## Para quem desenvolve

- `npm install`, depois `npm run dev` (porta 3400) ou `npm run build` (gera `dist/`).
- Componentes em `src/components/`, script de interações e eventos em `src/scripts/main.ts`.
- Fotos de produto: loja oficial globalelectronics.com.br. Fotos de oficina e linha de produtos: LP anterior (GreatPages). Logo vetorizado a partir do PNG oficial da loja.
