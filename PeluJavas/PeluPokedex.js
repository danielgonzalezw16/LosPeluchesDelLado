// Pokédex de Pastel Plushes (usa PokéAPI: https://pokeapi.co).
// Se activa solo si la página tiene <div id="pokedex"></div> (Categoria_Pokemon.html).
// - Buscador por número o por nombre en inglés (la API no busca por nombre en español).
// - Lista paginada de todos los Pokémon; al hacer clic se abre la ficha con tipos, stats, habilidades y descripción en español.
(() => {
const raiz = document.getElementById('pokedex');
if (!raiz) return;

const API = 'https://pokeapi.co/api/v2/';
const ARTE = id => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
const POR_PAGINA = 24;
const LOGO = '../../PeluAssets/Iconos/Logo.png';

const TIPOS = {
  normal: ['Normal', '#a8a77a'], fire: ['Fuego', '#ee8130'], water: ['Agua', '#6390f0'], electric: ['Eléctrico', '#f7d02c'],
  grass: ['Planta', '#7ac74c'], ice: ['Hielo', '#96d9d6'], fighting: ['Lucha', '#c22e28'], poison: ['Veneno', '#a33ea1'],
  ground: ['Tierra', '#e2bf65'], flying: ['Volador', '#a98ff3'], psychic: ['Psíquico', '#f95587'], bug: ['Bicho', '#a6b91a'],
  rock: ['Roca', '#b6a136'], ghost: ['Fantasma', '#735797'], dragon: ['Dragón', '#6f35fc'], dark: ['Siniestro', '#705746'],
  steel: ['Acero', '#b7b7ce'], fairy: ['Hada', '#d685ad']
};
const STATS = { hp: 'PS', attack: 'Ataque', defense: 'Defensa', 'special-attack': 'At. Esp.', 'special-defense': 'Def. Esp.', speed: 'Velocidad' };

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const num = id => '#' + String(id).padStart(4, '0');
const pedir = async url => {
  const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(r.status);
  return r.json();
};

document.head.insertAdjacentHTML('beforeend', `<style>
  .pd-wrap { background:rgba(215,196,183,.94); border-radius:22px; padding:22px; }
  .pd-cab { display:flex; flex-wrap:wrap; gap:12px; align-items:center; justify-content:space-between; margin-bottom:18px; }
  .pd-cab h2 { margin:0; color:#4e3629; font-weight:800; }
  .pd-buscar { display:flex; gap:8px; }
  .pd-buscar input { border:1px solid #4e3629; border-radius:999px; padding:8px 16px; min-width:240px; background:#fff; color:#4e3629; }
  .pd-buscar button, .pd-pag button { background:#4e3629; color:#ffe2c7; border:0; border-radius:999px; padding:8px 18px; font-weight:700; }
  .pd-buscar button:hover, .pd-pag button:hover:not(:disabled) { background:#3b281f; }
  .pd-pag button:disabled { opacity:.4; }
  .pd-msg { color:#b0305c; font-weight:700; min-height:1.4em; margin-bottom:8px; }
  .pd-card { background:#fff; border-radius:16px; padding:10px; text-align:center; cursor:pointer; height:100%;
    box-shadow:0 2px 8px rgba(0,0,0,.1); transition:transform .25s, box-shadow .25s; border:0; width:100%; }
  .pd-card:hover { transform:translateY(-4px); box-shadow:0 10px 18px rgba(0,0,0,.15); }
  .pd-card img { width:100%; aspect-ratio:1; object-fit:contain; }
  .pd-card .pd-n { display:block; color:#8a7a6e; font-size:.75rem; font-weight:700; }
  .pd-card .pd-nom { display:block; color:#4e3629; font-weight:800; text-transform:capitalize; }
  .pd-pag { display:flex; justify-content:center; align-items:center; gap:14px; margin-top:18px; color:#4e3629; font-weight:700; }
  .pd-tipo { display:inline-block; color:#fff; font-size:.78rem; font-weight:700; padding:2px 12px; border-radius:999px; margin-right:6px; }
  .pd-stat { display:flex; align-items:center; gap:8px; font-size:.85rem; margin-bottom:4px; }
  .pd-stat span:first-child { width:84px; color:#4e3629; font-weight:600; }
  .pd-stat .pd-barra { flex:1; background:#eee; border-radius:999px; height:10px; overflow:hidden; }
  .pd-stat .pd-barra i { display:block; height:100%; background:#4e3629; }
</style>`);

raiz.className = 'container-xxl mb-5';
raiz.innerHTML = `
  <div class="pd-wrap">
    <div class="pd-cab">
      <h2>Pokédex</h2>
      <form class="pd-buscar" id="pdForm">
        <input id="pdInput" type="text" placeholder="Número o nombre en inglés (ej. 25 o pikachu)" aria-label="Buscar Pokémon">
        <button type="submit">Buscar</button>
      </form>
    </div>
    <div class="pd-msg" id="pdMsg"></div>
    <div id="pdGrid" class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-xl-6 g-3"></div>
    <div class="pd-pag">
      <button type="button" id="pdPrev">‹ Anterior</button>
      <span id="pdPagina"></span>
      <button type="button" id="pdNext">Siguiente ›</button>
    </div>
    <p class="text-center small mt-3 mb-0" style="color:#4e3629">Datos e imágenes: <a href="https://pokeapi.co" target="_blank" rel="noopener" style="color:#4e3629">PokéAPI</a></p>
  </div>
  <div class="modal fade" id="pdModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-lg modal-dialog-centered">
      <div class="modal-content" style="border-radius:20px">
        <div class="modal-header"><h5 class="modal-title" id="pdTitulo" style="color:#4e3629;font-weight:800"></h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>
        <div class="modal-body" id="pdCuerpo"></div>
      </div>
    </div>
  </div>`;

const grid = raiz.querySelector('#pdGrid');
const msg = raiz.querySelector('#pdMsg');
const etiqueta = raiz.querySelector('#pdPagina');
const prev = raiz.querySelector('#pdPrev');
const next = raiz.querySelector('#pdNext');
let pagina = 0;
let total = 0;
let modal = null;

async function cargarPagina() {
  msg.textContent = '';
  grid.innerHTML = '<div class="col-12 text-center" style="color:#4e3629;font-weight:700">Cargando Pokédex...</div>';
  try {
    const d = await pedir(`${API}pokemon?limit=${POR_PAGINA}&offset=${pagina * POR_PAGINA}`);
    total = d.count;
    grid.innerHTML = d.results.map(p => {
      const id = p.url.split('/').filter(Boolean).pop();
      return `<div class="col"><button type="button" class="pd-card" data-id="${esc(p.name)}">
        <img loading="lazy" src="${ARTE(id)}" alt="${esc(p.name)}" onerror="this.onerror=null;this.src='${LOGO}'">
        <span class="pd-n">${num(id)}</span><span class="pd-nom">${esc(p.name)}</span></button></div>`;
    }).join('');
    const paginas = Math.ceil(total / POR_PAGINA);
    etiqueta.textContent = `Página ${pagina + 1} de ${paginas}`;
    prev.disabled = pagina === 0;
    next.disabled = pagina >= paginas - 1;
  } catch (e) {
    console.error(e);
    grid.innerHTML = '<div class="col-12 text-center" style="color:#b0305c;font-weight:700">No pudimos cargar la Pokédex. Intenta más tarde.</div>';
  }
}

async function abrir(idONombre) {
  const titulo = raiz.querySelector('#pdTitulo');
  const cuerpo = raiz.querySelector('#pdCuerpo');
  titulo.textContent = 'Cargando...';
  cuerpo.innerHTML = '';
  modal = modal || new bootstrap.Modal(raiz.querySelector('#pdModal'));
  modal.show();
  try {
    const p = await pedir(API + 'pokemon/' + encodeURIComponent(idONombre));
    const s = await pedir(p.species.url);
    const nombreEs = (s.names.find(x => x.language.name === 'es') || {}).name || cap(p.name);
    const especie = (s.genera.find(x => x.language.name === 'es') || {}).genus || '';
    const texto = (s.flavor_text_entries.filter(x => x.language.name === 'es').pop() || {}).flavor_text || '';
    titulo.textContent = `${nombreEs}  ${num(p.id)}`;
    cuerpo.innerHTML = `
      <div class="row g-3 align-items-center">
        <div class="col-md-5 text-center">
          <img src="${ARTE(p.id)}" alt="${esc(nombreEs)}" class="img-fluid" style="max-height:280px" onerror="this.onerror=null;this.src='${LOGO}'">
        </div>
        <div class="col-md-7">
          <p class="mb-2">${p.types.map(t => { const [nom, col] = TIPOS[t.type.name] || [t.type.name, '#777']; return `<span class="pd-tipo" style="background:${col}">${esc(nom)}</span>`; }).join('')}
            <small class="text-muted">${esc(especie)}</small></p>
          <p class="small">${esc(texto.replace(/\s+/g, ' '))}</p>
          <p class="small mb-2"><b>Altura:</b> ${p.height / 10} m &nbsp; <b>Peso:</b> ${p.weight / 10} kg</p>
          <p class="small mb-3"><b>Habilidades:</b> ${p.abilities.map(a => esc(cap(a.ability.name.replace('-', ' ')))).join(', ')}</p>
          ${p.stats.map(st => `<div class="pd-stat"><span>${STATS[st.stat.name] || esc(st.stat.name)}</span><span class="pd-barra"><i style="width:${Math.min(100, st.base_stat / 2)}%"></i></span><span>${st.base_stat}</span></div>`).join('')}
        </div>
      </div>`;
  } catch (e) {
    console.error(e);
    titulo.textContent = 'Ups';
    cuerpo.innerHTML = '<p class="mb-0">No pudimos cargar la ficha de ese Pokémon.</p>';
  }
}

raiz.querySelector('#pdForm').addEventListener('submit', async ev => {
  ev.preventDefault();
  const v = raiz.querySelector('#pdInput').value.trim().toLowerCase();
  if (!v) return;
  msg.textContent = '';
  try {
    await pedir(API + 'pokemon/' + encodeURIComponent(v)); // comprueba que existe antes de abrir la ficha
    abrir(v);
  } catch (e) {
    msg.textContent = 'No encontré ese Pokémon. Prueba con su número o su nombre en inglés.';
  }
});
grid.addEventListener('click', ev => {
  const c = ev.target.closest('.pd-card');
  if (c) abrir(c.dataset.id);
});
prev.addEventListener('click', () => { pagina -= 1; cargarPagina(); });
next.addEventListener('click', () => { pagina += 1; cargarPagina(); });

cargarPagina();
})();
