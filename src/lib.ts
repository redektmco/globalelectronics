import dados from './data/site.json';

export const site = dados;
export type Produto = (typeof dados.produtos)[number];

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const moeda = (v: number) => brl.format(v).replace(/ /g, ' ');

export function linkWhatsApp(mensagem: string) {
  return `https://wa.me/${dados.empresa.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export function parcelasDe(p: Produto) {
  const cfg = (p.parcelas as { quantidade: number; semJuros: boolean } | null) ?? dados.vitrine.parcelasPadrao;
  if (!cfg || !cfg.quantidade || cfg.quantidade < 2) return null;
  return { quantidade: cfg.quantidade, valor: p.preco / cfg.quantidade, semJuros: cfg.semJuros };
}

export function pixDe(p: Produto) {
  if (p.pix && p.pix > 0) return p.pix;
  const pct = dados.vitrine.pixPadraoPercentual;
  if (pct && pct > 0) return Math.round(p.preco * (1 - pct / 100) * 100) / 100;
  return 0;
}

export function descontoDe(p: Produto) {
  if (!p.precoAntigo || p.precoAntigo <= p.preco) return 0;
  return Math.floor((1 - p.preco / p.precoAntigo) * 100);
}
