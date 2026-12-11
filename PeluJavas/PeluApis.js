// APIs de Pastel Plushes: cada bloque se activa solo si existe su caja en la página
(() => {
const RAIZ = location.pathname.includes('/PeluPages/') ? '../../' : '';

const pedir = async (url, opciones) => {
  const r = await fetch(url, { ...opciones, signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(r.status);
  return r.json();
};

function tarjeta(titulo, texto, imagen, enlace) {
  const crear = (tag, clase, contenido) => {
    const e = document.createElement(tag);
    e.className = clase;
    if (contenido) e.textContent = contenido;
    return e;
  };
  const col = crear('div', 'col-sm-6');
  const card = crear('div', 'card h-100');
  const body = crear('div', 'card-body');
  if (imagen) {
    const img = crear('img', 'card-img-top p-2');
    img.src = imagen; img.alt = titulo;
    img.style.cssText = 'height:200px;object-fit:contain';
    card.append(img);
  }
  body.append(crear('h5', 'card-title', titulo), crear('p', 'card-text', texto));
  if (enlace) {
    const a = crear('a', 'btn btn-primary', 'Leer más');
    a.href = enlace; a.target = '_blank'; a.rel = 'noopener';
    body.append(a);
  }
  card.append(body);
  col.append(card);
  return col;
}

async function cargar(id, obtener) {
  const caja = document.getElementById(id);
  if (!caja) return;
  caja.className = 'row g-3 justify-content-center mx-0 mb-4';
  caja.replaceChildren(tarjeta('Cargando...', ''));
  try {
    caja.replaceChildren(...await obtener());
  } catch (e) {
    console.error(id, e);
    caja.replaceChildren(tarjeta('Ups', 'No pudimos cargar los datos. Intenta más tarde.'));
  }
}

function iconoClima(code, isDay = 1) {
  if (code === 0) return isDay ? '☀️' : '🌙';
  if (code === 1 || code === 2) return isDay ? '🌤️' : '☁️';
  if (code === 3) return '☁️';
  if (code === 45 || code === 48) return '🌫️';
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return '🌧️';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return '❄️';
  if ([95, 96, 99].includes(code)) return '⛈️';
  return '🌡️';
}

async function actualizarClimaBarra() {
  const el = document.getElementById('caja-clima');
  if (!el) return;

  try {
    const url =
      'https://api.open-meteo.com/v1/forecast?latitude=-33.52&longitude=-70.60&current=temperature_2m,weather_code,is_day&timezone=America/Santiago';
    const res = await fetch(url);
    const d = await res.json();

    const grados = Math.round(d.current.temperature_2m);
    const icono = iconoClima(d.current.weather_code, d.current.is_day);
    el.textContent = `${icono} ${grados}°`;
  } catch (err) {
    console.error('Error clima:', err);
  }
}

document.addEventListener('DOMContentLoaded', actualizarClimaBarra);

// 2. Pokémon (PokéAPI)
cargar('caja-pokemon', () => Promise.all(['eevee', 'snorlax'].map(async nombre => {
  const [p, especie] = await Promise.all([
    pedir('https://pokeapi.co/api/v2/pokemon/' + nombre),
    pedir('https://pokeapi.co/api/v2/pokemon-species/' + nombre)
  ]);
  const es = especie.flavor_text_entries.find(t => t.language.name === 'es');
  return tarjeta(nombre.toUpperCase(), es ? es.flavor_text.replace(/\s+/g, ' ') : '',
    p.sprites.other['official-artwork'].front_default,
    'https://www.wikidex.net/wiki/' + nombre[0].toUpperCase() + nombre.slice(1));
})));

// 3. Anime (Jikan; si no responde, AniList)
cargar('caja-anime', async () => {
  try {
    const { data } = await pedir('https://api.jikan.moe/v4/anime?q=jujutsu%20kaisen&limit=2');
    return data.map(a => tarjeta(a.title, `Episodios: ${a.episodes} · Nota: ${a.score}`, a.images.jpg.image_url, a.url));
  } catch (e) {
    const { data } = await pedir('https://graphql.anilist.co', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: '{Page(perPage:2){media(search:"Jujutsu Kaisen",type:ANIME){title{romaji} episodes averageScore coverImage{large} siteUrl}}}' })
    });
    return data.Page.media.map(a => tarjeta(a.title.romaji, `Episodios: ${a.episodes} · Nota: ${a.averageScore}/100 (AniList)`, a.coverImage.large, a.siteUrl));
  }
});

// 4. Curiosidades propias (JSON locales)
for (const tema of ['sonic', 'snoopy']) {
  cargar('curiosidades-' + tema, async () =>
    (await pedir(`${RAIZ}datos/${tema}.json`)).map(c => tarjeta(c.nombre, c.dato, RAIZ + c.imagen, c.enlace)));
}
})();
