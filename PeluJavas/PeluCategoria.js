// Productos de una categoría: filtros a la izquierda y tarjetas grandes a la derecha
// (orden y ubicación copiados de la tienda de Nintendo, con los colores de Pastel Plushes)
(() => {
const raiz = document.getElementById('productos-categoria');
if (!raiz) return;
const categoria = raiz.dataset.categoria;
const LOGO = '../../PeluAssets/Iconos/Logo.png';

// ================== AJUSTES FÁCILES ==================
// Marcas disponibles en el filtro de cada categoría (la primera de cada lista es la marca por defecto)
const MARCAS_POR_CATEGORIA = {
  Anime:   ['Animeche', 'JKAeluche'],
  Sonic:   ['SEGA', 'DC'],
  Snoopys: ['Snooparca'],
  Pokemon: ['PokeOficial']
};
const MARCA_POR_DEFECTO = {                      // para productos sin marca guardada
  Anime: 'JKAeluche', Sonic: 'SEGA', Snoopys: 'Snooparca', Pokemon: 'PokeOficial'
};
const CATEGORIAS_CON_GENERO = ['Anime'];         // el filtro Masculino/Femenino solo sale aquí
const DATOS_EXTRA = {                            // marca y género por nombre de producto
  'Jujutsu kaisen - Yuji Itadori': { marca: 'Animeche', genero: 'Masculino' },
  'Jujutsu kaisen - Gojo Satoru':  { marca: 'Animeche', genero: 'Masculino' }
};
const RANGOS_PRECIO = [
  { id: 'r1', texto: '$1 - $9.999',        min: 1,     max: 9999 },
  { id: 'r2', texto: '$10.000 - $19.999',  min: 10000, max: 19999 },
  { id: 'r3', texto: '$20.000 - $29.999',  min: 20000, max: 29999 },
  { id: 'r4', texto: '$30.000+',           min: 30000, max: Infinity }
];
// =====================================================

document.head.insertAdjacentHTML('beforeend', `<style>
  .pc-wrap { padding-top: 10px; }
  .pc-titulo { display:flex; align-items:center; gap:12px; padding-bottom:10px; margin-bottom:24px; border-bottom:2px solid rgba(255,255,255,.85); }
  .pc-titulo img { width:46px; height:46px; object-fit:cover; border-radius:50%; background:#fff; }
  .pc-titulo h2 { margin:0; color:#4e3629; font-weight:800; }

  .pc-filtros { background:rgba(215,196,183,.94); border-radius:18px; padding:14px; position:sticky; top:12px; }
  .pc-borrar { display:block; width:100%; background:none; border:0; color:#4e3629; opacity:.75; font-weight:700; padding:6px 0 12px; cursor:pointer; }
  .pc-borrar:hover { opacity:1; }
  .pc-grupo { background:#fff; border-radius:12px; margin-bottom:10px; overflow:hidden; }
  .pc-grupo summary { list-style:none; cursor:pointer; padding:14px 16px; font-weight:700; color:#4e3629; display:flex; justify-content:space-between; align-items:center; }
  .pc-grupo summary::-webkit-details-marker { display:none; }
  .pc-grupo summary::after { content:''; width:9px; height:9px; border-right:2px solid #4e3629; border-bottom:2px solid #4e3629; transform:rotate(-135deg); transition:transform .2s; margin-top:4px; }
  .pc-grupo:not([open]) summary::after { transform:rotate(45deg); margin-top:-4px; }
  .pc-ops { padding:0 8px 12px; }
  .pc-op { display:flex; align-items:center; gap:10px; padding:6px 8px; color:#4e3629; cursor:pointer; }
  .pc-op input { width:20px; height:20px; accent-color:#4e3629; cursor:pointer; }
  .pc-cont { font-size:.72rem; color:#8a7a6e; }

  .pc-orden { display:flex; justify-content:flex-end; align-items:center; gap:10px; margin-bottom:18px; color:#4e3629; font-weight:600; }
  .pc-orden label { background:rgba(255,255,255,.8); padding:4px 10px; border-radius:10px; }
  .pc-orden select { border:1px solid #4e3629; border-radius:10px; padding:8px 14px; font-weight:700; color:#4e3629; background:#fff; min-width:190px; }

  .pc-card { background:#fff; border:1px solid #e6ddd5; border-radius:16px; overflow:hidden; height:100%; display:flex; flex-direction:column; box-shadow:0 2px 8px rgba(0,0,0,.08); transition:transform .3s, box-shadow .3s; }
  .pc-card:hover { transform:translateY(-5px); box-shadow:0 10px 20px rgba(0,0,0,.12); }
  .pc-img { width:100%; height:300px; object-fit:contain; padding:18px; background:#fff; border-bottom:1px solid #f0e8e1; }
  .pc-cuerpo { padding:16px 18px 14px; display:flex; flex-direction:column; flex:1; }
  .pc-nombre { font-weight:800; font-size:1.15rem; color:#4e3629; margin:0 0 4px; }
  .pc-sub { font-size:.85rem; color:#7a6659; margin:0 0 8px; }
  .pc-marca { display:inline-block; align-self:flex-start; background:#4e3629; color:#ffe2c7; font-size:.72rem; font-weight:700; border-radius:999px; padding:3px 12px; margin-bottom:10px; }
  .pc-precio-bloque { margin-top:auto; }
  .pc-precio { font-size:1.5rem; font-weight:800; color:#198754; }
  .pc-iva { display:block; font-size:.74rem; color:#6c757d; }
  .pc-stock { display:block; font-size:.78rem; font-weight:700; color:#6c757d; margin-bottom:10px; }
  .pc-stock.agotado { color:#dc3545; }
  .pc-botones { display:flex; gap:8px; }
  .pc-botones .btn { flex:1; font-weight:600; }
  .btn-info-prod { background:#D7C4B7; color:#4e3629; }
  .btn-info-prod:hover { background:#c4ae9d; color:#4e3629; }
  .btn-add-cart { background:#4e3629; color:#fff; }
  .btn-add-cart:hover { background:#3b281f; color:#fff; }
  .pc-pie { display:flex; justify-content:space-between; align-items:center; margin-top:14px; font-size:.78rem; color:#6c5b4f; }
  .pc-cat { display:flex; align-items:center; gap:6px; }
  .pc-cat img { width:20px; height:20px; border-radius:50%; object-fit:cover; }
  .pc-fav { background:none; border:0; padding:0; cursor:pointer; line-height:0; }
  .pc-vacio { background:rgba(255,255,255,.9); border-radius:14px; padding:30px; text-align:center; color:#4e3629; font-weight:700; }
</style>`);

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));
const clp = n => '$' + Number(n).toLocaleString('es-CL');

const usuarioActual = () => {
  try { return JSON.parse(localStorage.getItem('usuarioLogueado')); } catch (e) { return null; }
};

// ---------- datos ----------
const extra = p => {
  const e = DATOS_EXTRA[p.nombre] || {};
  return {
    marca: p.marca || e.marca || (/jujutsu/i.test(p.nombre) ? 'Animeche' : (MARCA_POR_DEFECTO[categoria] || 'Pelusengan')),
    genero: p.genero || e.genero || ''
  };
};
const productosDeLaCategoria = () =>
  obtenerProductos().filter(p => p.categoria === categoria).map(p => ({ ...p, ...extra(p) }));

// Si la categoría no está en la lista (ej. una creada por el admin), se usan las marcas que tengan sus productos
const MARCAS = MARCAS_POR_CATEGORIA[categoria] || [...new Set(productosDeLaCategoria().map(p => p.marca))];

const catInfo = (typeof obtenerCategorias === 'function' ? obtenerCategorias() : []).find(c => c.nombre === categoria);
const iconoCat = (catInfo && catInfo.imagen) || LOGO;
const tieneGenero = CATEGORIAS_CON_GENERO.includes(categoria);

// ---------- favoritos (corazón) ----------
const claveFav = () => 'favoritosPeluches_' + ((usuarioActual() || {}).correo || 'invitado');
const leerFav = () => { try { return JSON.parse(localStorage.getItem(claveFav())) || []; } catch (e) { return []; } };
const corazon = on => `<svg viewBox="0 0 24 24" width="28" height="28" fill="${on ? '#e0313b' : 'none'}" stroke="#e0313b" stroke-width="2" stroke-linejoin="round"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;

// ---------- carrito ----------
function agregar(id) {
  const usuario = usuarioActual();
  if (!usuario || !usuario.correo) {
    alert('Debes iniciar sesión para agregar productos al carro.');
    location.href = '../Principales/PeluIniciar.html';
    return;
  }
  const prod = obtenerProductos().find(p => p.id === id);
  if (!prod) return alert('Este producto ya no está disponible.');

  const stock = Math.min(50, Math.max(0, Number(prod.stock)));
  if (stock <= 0) { alert(`Lo sentimos, "${prod.nombre}" está agotado.`); pintar(); return; }

  const clave = `carritoPeluches_${usuario.correo}`;
  let carrito = [];
  try { carrito = JSON.parse(localStorage.getItem(clave)) || []; } catch (e) { carrito = []; }

  const item = carrito.find(p => p.nombre === prod.nombre);
  const enCarro = item ? (Number(item.cantidad) || 1) : 0;
  if (enCarro + 1 > stock) {
    return alert(`No puedes agregar más unidades. Solo quedan ${stock} disponibles de "${prod.nombre}".`);
  }
  if (item) item.cantidad = enCarro + 1;
  else carrito.push({ nombre: prod.nombre, precio: Number(prod.precio), imagen: prod.imagen || LOGO, cantidad: 1, seleccionado: true });

  localStorage.setItem(clave, JSON.stringify(carrito));
  alert(`¡Se añadió "${prod.nombre}" al Carro Exitosamente!`);
  if (typeof actualizarCampanaNotificaciones === 'function') actualizarCampanaNotificaciones();
  if (typeof actualizarBurbujaCarrito === 'function') actualizarBurbujaCarrito();
}

// ---------- filtros ----------
const filtros = { precio: new Set(), marca: new Set(), genero: new Set() };
let orden = 'destacados';

function cumple(p) {
  if (filtros.precio.size) {
    const ok = [...filtros.precio].some(id => {
      const r = RANGOS_PRECIO.find(x => x.id === id);
      return r && p.precio >= r.min && p.precio <= r.max;
    });
    if (!ok) return false;
  }
  if (filtros.marca.size && !filtros.marca.has(p.marca)) return false;
  if (filtros.genero.size && !filtros.genero.has(p.genero)) return false;
  return true;
}

function grupo(titulo, clave, opciones) {
  return `<details class="pc-grupo" open><summary>${titulo}</summary><div class="pc-ops">
    ${opciones.map(o => `<label class="pc-op"><input type="checkbox" data-grupo="${clave}" value="${esc(o.valor)}">
      <span>${esc(o.texto)}</span><span class="pc-cont">${o.n}</span></label>`).join('')}
  </div></details>`;
}

function armarBarra() {
  const todos = productosDeLaCategoria();
  let html = `<button type="button" class="pc-borrar" id="pcBorrar">✕ Borrar todo</button>`;
  html += grupo('Precio', 'precio', RANGOS_PRECIO.map(r => ({
    valor: r.id, texto: r.texto, n: todos.filter(p => p.precio >= r.min && p.precio <= r.max).length
  })));
  html += grupo('Marca', 'marca', MARCAS.map(m => ({
    valor: m, texto: m, n: todos.filter(p => p.marca === m).length
  })));
  if (tieneGenero) {
    html += grupo('Género', 'genero', ['Masculino', 'Femenino'].map(g => ({
      valor: g, texto: g, n: todos.filter(p => p.genero === g).length
    })));
  }
  return html;
}

// ---------- tarjetas ----------
function tarjeta(p, favs) {
  const neto = Math.round(p.precio / 1.19);
  const agotado = p.stock <= 0;
  const detalle = p.detalle && p.detalle !== '#' ? '../Principales/' + p.detalle : '#';
  return `
  <div class="col">
    <article class="pc-card" data-id="${p.id}">
      <img class="pc-img" src="${esc(p.imagen || LOGO)}" alt="${esc(p.nombre)}" style="${agotado ? 'opacity:.55' : ''}" onerror="this.onerror=null;this.src='${LOGO}'">
      <div class="pc-cuerpo">
        <h5 class="pc-nombre">${esc(p.nombre)}</h5>
        <p class="pc-sub">${esc(p.descripcion || '')}</p>
        <span class="pc-marca">${esc(p.marca)}</span>
        <div class="pc-precio-bloque">
          <div class="pc-precio">${clp(p.precio)}</div>
          <small class="pc-iva">IVA incluido (Neto: ${clp(neto)} + IVA: ${clp(p.precio - neto)})</small>
          <small class="pc-stock ${agotado ? 'agotado' : ''}">${agotado ? 'Agotado (0 disponibles)' : 'Stock disponible: ' + p.stock + ' / 50'}</small>
          <div class="pc-botones">
            <a class="btn btn-sm btn-info-prod" href="${esc(detalle)}">Ver info</a>
            <button type="button" class="btn btn-sm btn-add-cart" data-accion="carro" ${agotado ? 'disabled' : ''}>${agotado ? 'Agotado' : 'Al Carro'}</button>
          </div>
        </div>
        <div class="pc-pie">
          <span class="pc-cat"><img src="${esc(iconoCat)}" alt="" onerror="this.style.display='none'">${esc(categoria)}</span>
          <button type="button" class="pc-fav" data-accion="fav" aria-label="Favorito">${corazon(favs.includes(p.id))}</button>
        </div>
      </div>
    </article>
  </div>`;
}

function pintar() {
  const grid = document.getElementById('pcGrid');
  const favs = leerFav();
  let lista = productosDeLaCategoria().filter(cumple);
  if (orden === 'menor') lista.sort((a, b) => a.precio - b.precio);
  else if (orden === 'mayor') lista.sort((a, b) => b.precio - a.precio);
  else if (orden === 'az') lista.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  grid.innerHTML = lista.length
    ? lista.map(p => tarjeta(p, favs)).join('')
    : '<div class="col-12"><div class="pc-vacio">No hay peluches con esos filtros.</div></div>';
}

// ---------- armar la página ----------
raiz.className = 'container-xxl pc-wrap mb-5';
raiz.innerHTML = `
  <div class="pc-titulo">
    <img src="${esc(iconoCat)}" alt="" onerror="this.src='${LOGO}'">
    <h2>${esc(categoria)}</h2>
  </div>
  <div class="row g-4">
    <div class="col-lg-3"><aside class="pc-filtros" id="pcBarra">${armarBarra()}</aside></div>
    <div class="col-lg-9">
      <div class="pc-orden">
        <label for="pcOrden">Organizar por:</label>
        <select id="pcOrden">
          <option value="destacados">Destacados</option>
          <option value="menor">Precio: menor a mayor</option>
          <option value="mayor">Precio: mayor a menor</option>
          <option value="az">Nombre: A - Z</option>
        </select>
      </div>
      <div id="pcGrid" class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4"></div>
    </div>
  </div>`;

document.getElementById('pcBarra').addEventListener('change', e => {
  const c = e.target.closest('input[data-grupo]');
  if (!c) return;
  const set = filtros[c.dataset.grupo];
  if (c.checked) set.add(c.value); else set.delete(c.value);
  pintar();
});
document.getElementById('pcBorrar').addEventListener('click', () => {
  Object.values(filtros).forEach(s => s.clear());
  document.querySelectorAll('#pcBarra input[type=checkbox]').forEach(c => { c.checked = false; });
  pintar();
});
document.getElementById('pcOrden').addEventListener('change', e => { orden = e.target.value; pintar(); });

document.getElementById('pcGrid').addEventListener('click', e => {
  const btn = e.target.closest('[data-accion]');
  if (!btn) return;
  const id = Number(btn.closest('.pc-card').dataset.id);
  if (btn.dataset.accion === 'carro') agregar(id);
  if (btn.dataset.accion === 'fav') {
    let favs = leerFav();
    favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id];
    localStorage.setItem(claveFav(), JSON.stringify(favs));
    btn.innerHTML = corazon(favs.includes(id));
  }
});

pintar();
})();
