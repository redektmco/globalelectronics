# Como editar a LP da Global Electronics

Quase tudo o que muda fica em **um único arquivo**: `src/data/site.json`.
Preço, parcelas, PIX, selo, avaliações, mensagens do WhatsApp, textos e vídeos.

## Editando pelo GitHub (sem instalar nada)

1. Abra o repositório no GitHub e entre em `src/data/site.json`.
2. Clique no lápis (**Edit this file**).
3. Troque **só o que está do lado direito dos dois-pontos**. Exemplo: `"preco": 1940` → `"preco": 1890`.
4. Clique em **Commit changes** e deixe marcado **Commit directly to the main branch**.
5. Em 1 a 2 minutos a página atualiza sozinha na Vercel.

Cuidados:
- Não apague aspas, vírgulas, chaves `{ }` ou colchetes `[ ]`.
- Números de preço vão **sem aspas, sem R$ e com ponto no lugar da vírgula**: `1940` ou `1939.90`.
- Se a página não atualizar, quase sempre faltou uma vírgula ou aspas. Desfaça a última mudança.

## Produtos (`produtos`)

Cada cuba é um bloco `{ ... }`. Campos:

| Campo | O que faz | Vazio / zero |
|---|---|---|
| `nome` | Nome no card | obrigatório |
| `uso` | Linha curta abaixo do nome | obrigatório |
| `specs` | Linha técnica pequena (some no celular) | `""` esconde |
| `selo` | `"Pronta entrega"`, `"Oferta especial"` ou `"Mais vendido"` | `""` esconde |
| `preco` | Preço atual | obrigatório |
| `precoAntigo` | Preço riscado e "% Off". **Só com desconto real** | `0` esconde |
| `pix` | Valor no PIX (aparece "à vista" e "no PIX") | `0` esconde |
| `parcelas` | Ex.: `{ "quantidade": 10, "semJuros": true }` | `null` usa o padrão da vitrine |
| `avaliacao` | Ex.: `{ "nota": 4.8, "quantidade": 23 }`. **Só avaliação real** | nota `0` esconde as estrelas |
| `mensagem` | Texto que já chega escrito no WhatsApp | obrigatório |
| `pasta` | Pasta das fotos em `src/assets/produtos/` | obrigatório |

Padrões da vitrine (`vitrine`):
- `parcelasPadrao`: parcelamento de todos os cards que estão com `"parcelas": null`. Para esconder em todos: `{ "quantidade": 0, "semJuros": true }`.
- `pixPadraoPercentual`: desconto do PIX em % para todos os cards (ex.: `5`). `0` = desligado. Um `pix` preenchido no produto tem prioridade.

Para **tirar** um modelo da página: apague o bloco dele inteiro (do `{` ao `},`).
Para **adicionar** um modelo: copie um bloco, mude `id`, `pasta`, textos e preço, e envie as fotos (abaixo).

## Fotos dos produtos

- Ficam em `src/assets/produtos/<pasta>/`, numeradas `1.webp`, `2.webp`, `3.webp`, `4.webp` (a 1 é a capa).
- Fundo branco, quadradas. Para trocar: **Add file → Upload files** na pasta e mantenha o nome.
- A página gera sozinha as versões leves para celular.

## Vídeo da primeira dobra (Fernando)

O vídeo aparece dentro de um iPhone, na vertical, e começa sozinho e sem som (os navegadores só deixam tocar sozinho se estiver mudo). O visitante liga o som no botão "Ativar som". Em `hero.video`:
- Vídeo no YouTube: coloque o código em `"youtube"` (o trecho depois de `v=` no link). Grave na vertical (9:16). Se o vídeo for horizontal, a página mostra só a faixa do meio. Hoje está o unboxing já publicado, provisório.
- Arquivo MP4 próprio (recomendado, carrega mais rápido e sem a marca do YouTube): envie para `public/` (ex.: `public/fernando.mp4`, vertical, até ~10 MB) e preencha `"mp4": "/fernando.mp4"`. O MP4 tem prioridade sobre o YouTube.
- Capa (aparece até o vídeo começar): `"posterVertical"`, imagem vertical em `public/video/`. Vazio = usa a imagem do próprio vídeo no YouTube.

## Vídeos da demonstração

`demonstracao.videos`: lista de `{ "youtube": "código", "titulo": "...", "modelo": "6,5 L" }`.
O `modelo` precisa ser igual à `capacidade` do produto para o botão "Consultar este modelo" funcionar.

Antes e depois (`demonstracao.antesDepois`): envie as fotos para `public/antes-depois/` e preencha
`{ "antes": "/antes-depois/bico-antes.jpg", "depois": "/antes-depois/bico-depois.jpg", "legenda": "Bico injetor, 6,5 L" }`.

## Depoimentos

Em `depoimentos`: preencha `itens` e mude `"mostrar"` para `true`. Use só avaliações reais e autorizadas:
`{ "nome": "Carlos M.", "empresa": "Auto Center X", "segmento": "Oficina mecânica", "nota": 5, "texto": "...", "fonte": "Google", "fonteUrl": "https://..." }`

## Outros

| Quero mudar | Onde |
|---|---|
| Número do WhatsApp | `empresa.whatsapp` (só números, com 55 e DDD) e `empresa.whatsappExibicao` |
| Mensagem do botão flutuante e do cabeçalho | `whatsappGeral.mensagem` |
| Mensagem do botão final | `ctaFinal.mensagem` |
| Faixa de condições abaixo do vídeo | `faixaConfianca` |
| CNPJ no rodapé | `empresa.cnpj` (vazio = não aparece) |
| Perguntas frequentes | `faq` |
| Google Tag Manager | `rastreamento.gtm` |

Eventos de rastreamento e como configurar o GA4: veja [RASTREAMENTO.md](RASTREAMENTO.md).
