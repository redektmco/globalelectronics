type Params = Record<string, string | number | undefined>;
declare global { interface Window { dataLayer: unknown[] } }

function track(event: string, params: Params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

/* Cliques no WhatsApp: um evento só, com tipo (produto/geral), local e modelo */
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-wa]');
  if (el) {
    track('clique_whatsapp', {
      whatsapp_tipo: el.dataset.wa,
      whatsapp_local: el.dataset.local,
      modelo: el.dataset.modelo || undefined,
      modelo_id: el.dataset.modeloId || undefined,
      valor: el.dataset.valor ? Number(el.dataset.valor) : undefined,
      moeda: el.dataset.valor ? 'BRL' : undefined,
    });
    return;
  }
  const cta = (e.target as HTMLElement).closest<HTMLElement>('[data-track="ver_opcoes"]');
  if (cta) track('clique_ver_opcoes', { cta_local: 'hero' });
});

/* Visualização da vitrine (uma vez por página) */
const vitrine = document.getElementById('modelos');
if (vitrine && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    if (entries.some((en) => en.isIntersecting)) { track('visualizacao_produtos'); io.disconnect(); }
  }, { threshold: 0.25 });
  io.observe(vitrine);
}

/* Vídeos: capa leve, o YouTube só carrega no clique */
function tocar(box: HTMLElement) {
  const id = box.dataset.youtube;
  if (!id) return;
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1`;
  iframe.title = box.dataset.titulo || 'Vídeo';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  box.querySelector('[data-video-play]')?.remove();
  box.querySelector('iframe')?.remove();
  box.appendChild(iframe);
  box.dataset.tocando = '1';
  track('video_interacao', { video_acao: 'play', video_local: box.dataset.local, video_titulo: box.dataset.titulo, video_id: id });
}
document.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-video-play]');
  if (!btn) return;
  const box = btn.closest<HTMLElement>('[data-video]');
  if (box) tocar(box);
});

/* Vídeo próprio (MP4): play, pausa, 25/50/75% e fim */
document.querySelectorAll<HTMLVideoElement>('[data-video-mp4]').forEach((v) => {
  const box = v.closest<HTMLElement>('[data-video]');
  const base = () => ({ video_local: box?.dataset.local, video_titulo: box?.dataset.titulo });
  const marcos = new Set<number>();
  v.addEventListener('play', () => track('video_interacao', { video_acao: 'play', ...base() }));
  v.addEventListener('pause', () => { if (!v.ended) track('video_interacao', { video_acao: 'pause', ...base() }); });
  v.addEventListener('ended', () => track('video_interacao', { video_acao: 'fim', ...base() }));
  v.addEventListener('timeupdate', () => {
    if (!v.duration) return;
    const pct = (v.currentTime / v.duration) * 100;
    for (const m of [25, 50, 75]) if (pct >= m && !marcos.has(m)) { marcos.add(m); track('video_interacao', { video_acao: `${m}%`, ...base() }); }
  });
});

/* iPhone do hero: vídeo vertical em autoplay (mudo, exigência dos navegadores) */
const cel = document.querySelector<HTMLElement>('[data-celular]');
if (cel) {
  const id = cel.dataset.youtube || '';
  const frameBox = cel.querySelector<HTMLElement>('[data-cel-frame]');
  const mp4 = cel.querySelector<HTMLVideoElement>('[data-cel-video]');
  const som = cel.querySelector<HTMLButtonElement>('[data-cel-som]');
  const somTxt = cel.querySelector<HTMLElement>('[data-cel-som-txt]');
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const base = { video_local: cel.dataset.local, video_titulo: cel.dataset.titulo, video_id: id || undefined };
  let iframe: HTMLIFrameElement | null = null;
  let comSom = false;

  const montar = (mudo: boolean) => {
    if (!frameBox || !id || iframe) return;
    iframe = document.createElement('iframe');
    const q = new URLSearchParams({ autoplay: '1', mute: mudo ? '1' : '0', loop: '1', playlist: id, controls: '0', playsinline: '1', rel: '0', modestbranding: '1', iv_load_policy: '3', disablekb: '1', enablejsapi: '1' });
    iframe.src = `https://www.youtube.com/embed/${id}?${q}`;
    iframe.title = cel.dataset.titulo || 'Vídeo';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
    iframe.tabIndex = -1;
    iframe.addEventListener('load', () => {
      /* Pede ao player que avise o estado; a capa só sai quando o vídeo estiver tocando de fato */
      const ouvir = () => iframe?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 'cel', channel: 'widget' }), '*');
      ouvir(); setTimeout(ouvir, 600); setTimeout(ouvir, 1500);
    }, { once: true });
    frameBox.appendChild(iframe);
    track('video_interacao', { video_acao: mudo ? 'autoplay' : 'play', ...base });
  };
  window.addEventListener('message', (e) => {
    if (!iframe || e.source !== iframe.contentWindow || !/youtube/.test(e.origin)) return;
    let d: any; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch { return; }
    const estado = d?.event === 'onStateChange' ? d.info : d?.info?.playerState;
    if (estado === 1) cel.classList.add('tocando');
  });
  const comando = (func: string) => iframe?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*');
  const marcar = (on: boolean) => {
    comSom = on;
    som?.setAttribute('aria-pressed', String(on));
    if (somTxt) somTxt.textContent = on ? 'Som ativado' : 'Ativar som';
  };

  if (mp4) {
    if (calmo) { mp4.pause(); mp4.removeAttribute('autoplay'); }
  } else if (calmo) {
    if (somTxt) somTxt.textContent = 'Assistir vídeo';
  } else {
    const iniciar = () => ('requestIdleCallback' in window ? (window as any).requestIdleCallback(() => montar(true), { timeout: 1200 }) : setTimeout(() => montar(true), 300));
    if (document.readyState === 'complete') iniciar(); else window.addEventListener('load', iniciar, { once: true });
  }

  som?.addEventListener('click', () => {
    if (mp4) {
      if (mp4.paused) mp4.play();
      mp4.muted = comSom;
      marcar(!comSom);
    } else if (!iframe) {
      montar(false);
      marcar(true);
    } else {
      comando(comSom ? 'mute' : 'unMute');
      comando('playVideo');
      marcar(!comSom);
    }
    track('video_interacao', { video_acao: comSom ? 'ativar_som' : 'desativar_som', ...base });
  });
}

/* Lista de vídeos da demonstração */
const demo = document.querySelector<HTMLElement>('[data-demo]');
if (demo) {
  const box = demo.querySelector<HTMLElement>('[data-video]')!;
  const nome = demo.querySelector<HTMLElement>('[data-demo-nome]');
  const wa = demo.querySelector<HTMLAnchorElement>('[data-demo-wa]');
  demo.querySelectorAll<HTMLButtonElement>('[data-demo-item]').forEach((item) => {
    item.addEventListener('click', () => {
      demo.querySelectorAll('[data-demo-item]').forEach((i) => i.removeAttribute('aria-current'));
      item.setAttribute('aria-current', 'true');
      box.dataset.youtube = item.dataset.youtube;
      box.dataset.titulo = item.dataset.titulo;
      if (nome) nome.textContent = item.dataset.titulo || '';
      if (wa && item.dataset.waHref) {
        wa.href = item.dataset.waHref;
        wa.dataset.modelo = item.dataset.modelo;
        wa.dataset.modeloId = item.dataset.modeloId;
        wa.dataset.valor = item.dataset.valor;
        wa.hidden = false;
      } else if (wa) wa.hidden = true;
      tocar(box);
      if (window.matchMedia('(max-width: 900px)').matches) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}

/* Galeria dos cards */
document.querySelectorAll<HTMLElement>('[data-galeria]').forEach((g) => {
  const trilho = g.querySelector<HTMLElement>('[data-trilho]')!;
  const ant = g.querySelector<HTMLButtonElement>('[data-ant]');
  const prox = g.querySelector<HTMLButtonElement>('[data-prox]');
  const pontos = g.querySelectorAll<HTMLElement>('.galeria-pontos span');
  const total = trilho.children.length;
  const atual = () => Math.round(trilho.scrollLeft / trilho.clientWidth);
  const ir = (i: number) => trilho.scrollTo({ left: Math.max(0, Math.min(total - 1, i)) * trilho.clientWidth, behavior: 'smooth' });
  const atualizar = () => {
    const i = atual();
    pontos.forEach((p, k) => p.classList.toggle('ativo', k === i));
    if (ant) ant.disabled = i <= 0;
    if (prox) prox.disabled = i >= total - 1;
  };
  ant?.addEventListener('click', () => ir(atual() - 1));
  prox?.addEventListener('click', () => ir(atual() + 1));
  trilho.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(atual() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); ir(atual() - 1); }
  });
  let raf = 0;
  trilho.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(atualizar); }, { passive: true });
  atualizar();
});

/* Filtro por capacidade */
const filtros = document.querySelector<HTMLElement>('[data-filtros]');
if (filtros) {
  const cards = document.querySelectorAll<HTMLElement>('[data-grade] .card');
  filtros.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-filtro]');
    if (!b) return;
    const f = b.dataset.filtro;
    filtros.querySelectorAll('[data-filtro]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    cards.forEach((c) => { c.hidden = f !== 'todas' && c.dataset.porte !== f; });
    track('filtro_capacidade', { filtro: f });
  });
}

export {};
