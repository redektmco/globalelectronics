---
name: LP Global Electronics – Cubas Ultrassônicas
description: Vitrine comercial das cubas Cleansonic na identidade Global (azul, branco, inox), com WhatsApp por modelo.
colors:
  azul-global: "#0b63c7"
  azul-luz: "#1269cf"
  azul-escuro: "#074a9a"
  azul-noite: "#05264f"
  gelo: "#f1f5fa"
  inox: "#e4eaf1"
  linha: "#d8e1eb"
  branco: "#ffffff"
  tinta: "#0c1a2b"
  texto: "#2a3a4d"
  suave: "#56677b"
  verde-whatsapp: "#12823f"
  verde-whatsapp-escuro: "#0d6b33"
  verde-claro: "#e3f5ea"
  ouro-estrela: "#f2a900"
typography:
  display:
    fontFamily: "Montserrat Variable, Montserrat, system-ui, sans-serif"
    fontSize: "2.85rem"
    fontWeight: 780
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  heading:
    fontFamily: "Montserrat Variable, Montserrat, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 750
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  card-title:
    fontFamily: "Montserrat Variable, Montserrat, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 750
    lineHeight: 1.3
    letterSpacing: "0em"
  price:
    fontFamily: "Montserrat Variable, Montserrat, system-ui, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Montserrat Variable, Montserrat, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  button:
    fontFamily: "Montserrat Variable, Montserrat, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.04em"
rounded:
  pill: "999px"
  card: "14px"
  media: "16px"
  frame: "22px"
  panel: "28px"
spacing:
  gutter: "clamp(16px, 4vw, 40px)"
  section: "clamp(64px, 9vw, 112px)"
  grid-gap: "20px"
  max-width: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.azul-escuro}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "14px 26px"
    height: "52px"
  button-whatsapp:
    backgroundColor: "{colors.verde-whatsapp}"
    textColor: "{colors.branco}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "14px 26px"
    height: "52px"
  button-whatsapp-hover:
    backgroundColor: "{colors.verde-whatsapp-escuro}"
  card-produto:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.card}"
    padding: "14px 18px 18px"
  chip-filtro-ativo:
    backgroundColor: "{colors.azul-global}"
    textColor: "{colors.branco}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
---

## Overview

Loja de uma página dentro da identidade que a Global Electronics já usa: barra azul com o logo branco, campos azuis drenados na abertura e no fechamento, e o miolo comercial em branco e gelo, onde o inox das cubas é o protagonista. O visitante vê a cuba funcionando, compara capacidade e preço em cards de e-commerce e chama no WhatsApp com a capacidade já escrita na mensagem. A emoção é confiança técnica: nada de exagero, produto real e preço real primeiro.

Elementos próprios: o iPhone em CSS (moldura de titânio em degradê prata) com o vídeo vertical, as ondas ultrassônicas concêntricas que saem dele, e os cards de produto no padrão de loja (selo, "% Off" em itálico, galeria com setas, nome em caixa alta, De/Por, parcelas).

## Colors

### Primary
- **Azul Global** `#0b63c7`: cor da marca. Barra do topo, campos do hero e do CTA final, selos de oferta, filtro ativo, ícones.
- **Azul luz** `#1269cf` e **azul escuro** `#074a9a`: extremos do degradê radial dos campos azuis. O ponto claro nunca passa de `#1269cf`, para o branco manter AA.

### Secondary
- **Verde WhatsApp** `#12823f` (hover `#0d6b33`): exclusivo dos botões de contato. Mais escuro que o verde da marca WhatsApp para o texto branco passar AA.

### Neutral
- **Azul noite** `#05264f`: fundo da demonstração em vídeo e do rodapé.
- **Gelo** `#f1f5fa`, **inox** `#e4eaf1`, **linha** `#d8e1eb`: fundos da vitrine e do FAQ, painéis e filetes.
- **Tinta** `#0c1a2b` (títulos e preço), **texto** `#2a3a4d`, **suave** `#56677b` (apoio).

### Named Rules
- **Verde só fala WhatsApp.** Nenhum outro elemento usa verde, exceto o selo "Pronta entrega" (verde claro com texto verde escuro).
- **Texto sobre azul é branco ou `#eef5fe`.** Nunca cinza.

## Typography

Montserrat variável (fonte da LP anterior), auto-hospedada. Hierarquia por peso e tamanho, tracking negativo nos títulos, zero no corpo.

### Hierarchy
- Display (hero): 1.85rem → 2.85rem, peso 780, -0.03em, máx. 24ch.
- Títulos de seção: 1.75rem → 2.75rem, peso 750, -0.02em.
- Nome do produto: 0.95rem (0.78rem no celular), caixa alta, peso 750.
- Preço: 1.6rem (1.2rem no celular), peso 750, números tabulares.
- Botões: 0.95rem caixa alta, 0.04em; nos cards 0.76rem para caber em uma linha.

## Layout

Largura máxima 1200 px com gutter fluido. Seções com 64–112 px de respiro. Vitrine em 4 colunas, 3 abaixo de 1100 px e 2 no celular (padrão de loja, sem carrossel lateral: nada sai da tela). No celular o botão do card vira "Consultar" com o ícone do WhatsApp e a linha técnica some. Hero em duas colunas no desktop: título, subtítulo e um botão à esquerda; iPhone com vídeo vertical em autoplay mudo à direita, inteiro dentro de 1440×900 e avançando sobre o branco. No celular, empilhado e centralizado.

## Elevation & Depth

Sombras sempre com deslocamento e desfoque suave, em tinta neutra. Card em repouso com sombra baixa, sobe no hover. A moldura do vídeo tem a sombra mais profunda da página.

## Shapes

Pílula para botões, selos, filtros e chips. 14 px nos cards, 16 px nas mídias, 22 px na moldura do vídeo, 28 px nos painéis de produto.

## Components

### Buttons
Primário branco sobre azul (só no hero). WhatsApp verde em todos os contatos. Escala 0.97 ao pressionar.

### Card de produto
Selo à esquerda, "% Off" em itálico à direita (desce para a linha do preço no celular). Galeria quadrada com rolagem por swipe, setas brancas nas bordas (aparecem no hover) e pontos. Nome, uso, estrelas só com nota real, linha técnica, De (riscado, só com desconto real) / Por, PIX, parcelas, botão "Consultar no WhatsApp".

### Selo Cleansonic (hero)
Acima do título do hero: "**Clean**sonic" em texto (Clean peso 760, sonic peso 400, como a marca impressa nas cubas), filete branco e "por Global Electronics". Sem símbolo desenhado enquanto não houver logo oficial. A marca também aparece no subtítulo do hero, no título da vitrine e no nome de cada modelo.

### Navigation
Barra azul translúcida fixa com âncoras (desktop) e botão branco "Falar com especialista".

### iPhone do hero (assinatura)
Aparelho desenhado em CSS (titânio, ilha dinâmica, botões laterais). O vídeo vertical carrega depois do load, mudo e em loop; a capa só sai quando o player confirma que está tocando. Botão "Ativar som" em vidro escuro. Com redução de movimento não há autoplay e o botão vira "Assistir vídeo". Ondas ultrassônicas concêntricas saem do aparelho.

### Fotos de produto
Recortes em fundo branco sobre estúdio claro (degradê gelo com horizonte e sombra elíptica no chão), fundidos com `mix-blend-mode: multiply`.

## Do's and Don'ts

### Do:
- Mostrar a foto real de estúdio e o preço antes de qualquer promessa.
- Manter o número de linhas do título do hero em 3 ou menos no desktop.
- Esconder (campo vazio) tudo o que não tiver dado real: PIX, estrelas, depoimentos, antes e depois.

### Don't:
- Não usar preço riscado sem desconto real nem estrelas sem avaliações reais.
- Não usar verde fora do WhatsApp nem cinza sobre azul.
- Não trocar a identidade azul Global por outra paleta.
