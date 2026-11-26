# Rastreamento (GTM + GA4)

A página carrega o GTM `GTM-MQMCH9QB` (o mesmo da LP antiga, em `site.json → rastreamento.gtm`) e envia eventos para o `dataLayer`. Falta só criar as tags no GTM.

## Eventos enviados pela página

| Evento (`event`) | Quando | Parâmetros |
|---|---|---|
| `clique_ver_opcoes` | Clique no botão "Ver opções de cubas" | `cta_local` = `hero` |
| `visualizacao_produtos` | Vitrine aparece na tela (1 vez por visita) | |
| `clique_whatsapp` | Qualquer botão de WhatsApp | `whatsapp_tipo` (`produto` ou `geral`), `whatsapp_local` (`vitrine`, `demonstracao`, `cabecalho`, `cta_final`, `flutuante`), `modelo` (ex.: `6,5 L`), `modelo_id` (ex.: `cuba-6-5l`), `valor`, `moeda` |
| `video_interacao` | Vídeo do hero começou sozinho (`autoplay`), `ativar_som`/`desativar_som` no botão do iPhone, play nos vídeos da demonstração; no MP4 também `pause`, `25%`, `50%`, `75%`, `fim` | `video_acao`, `video_local` (`hero`/`demonstracao`), `video_titulo`, `video_id` |
| `filtro_capacidade` | Clique nos filtros da vitrine | `filtro` |

Os vídeos do YouTube carregam com `enablejsapi=1`, então o acionador nativo **Vídeo do YouTube** do GTM também funciona para progresso (10/25/50/75/100%).

## Configuração no GTM (uma vez)

1. **Variáveis → Nova → Variável da camada de dados** para cada parâmetro: `whatsapp_tipo`, `whatsapp_local`, `modelo`, `modelo_id`, `valor`, `video_acao`, `video_local`, `video_titulo`.
2. **Acionadores → Evento personalizado** com o nome exato de cada evento da tabela.
3. **Tags → Google Analytics: evento do GA4**, uma por evento, com o mesmo nome e os parâmetros como "Parâmetros do evento".
4. No GA4, registre `modelo`, `whatsapp_tipo` e `whatsapp_local` como **dimensões personalizadas** (escopo de evento) para ver quais capacidades geram mais interesse.
5. Publique o contêiner.

## O que é (e o que não é) conversão

- `clique_whatsapp` mede **intenção**. Não é conversa iniciada nem lead qualificado.
- Conversa iniciada, lead qualificado, proposta e venda são registrados no atendimento/CRM. Para cruzar com a campanha, peça ao comercial que marque no CRM o **modelo** que veio na mensagem (cada botão já envia a capacidade no texto).
- Sugestão de conversão para os anúncios: `clique_whatsapp` como conversão secundária; a primária deve vir do CRM (lead qualificado) quando houver integração.
