// Noticias de Pastel Plushes con carrusel (3 por pantalla).
// OJO: estas noticias están escritas A MANO en las listas de abajo; NO vienen de una API.
//
// Cómo funciona el carrusel:
//   - Páginas de categoría sin video (Anime, Pokémon): carrusel HORIZONTAL con flechas ‹ ›.
//   - Páginas con video (Sonic, Snoopy; <div id="noticias" data-lado="derecha">): carrusel VERTICAL con ▲ ▼.
//   - index.html (<div id="noticias" data-tema="todas">): todas las noticias mezcladas en el orden
//     Anime → Pokémon → Snoopy → Sonic → Anime → ...
//   - Al hacer clic en la imagen de una noticia también se pasa a las siguientes 3.
//
// IMAGEN DE CADA NOTICIA (campo "imagen"): ruta dentro de PeluAssets/Peluches/ (se antepone IMG).
//   Si la imagen no existe se muestra la foto del peluche de la categoría y, si tampoco, el logo.
//   En las noticias de ANIME, si la imagen escrita a mano no existe, se usa un personaje de la serie traído de la API de AniList.
(() => {
const RAIZ = location.pathname.includes('/PeluPages/') ? '../../' : '';
const IMG = RAIZ + 'PeluAssets/Peluches/';
const LOGO = RAIZ + 'PeluAssets/Iconos/Logo.png';
const POR_PAGINA = 3;
const IMAGENES = new Map(); // nid -> <img> de cada noticia (para cambiarle la foto cuando llega AniList)
const ORDEN_INDEX = ['anime', 'pokemon', 'snoopy', 'sonic'];

const RESPALDO = {
  pokemon: IMG + 'eevee.png',
  anime: IMG + 'Yuji Itadori.png',
  sonic: IMG + 'sonic pequeño.png',
  snoopy: IMG + 'snoopy rosa.png'
};

const n = (titulo, fecha, texto, enlace, imagen = '') => ({ titulo, fecha, texto, enlace, imagen: imagen ? IMG + imagen : '' });

// ================= ANIME (7 series nuevas + Jujutsu Kaisen) =================
const ANIME_SERIES = [
  // Jujutsu Kaisen (la imagen viene de AniList)
  [
    { ...n('Jujutsu Kaisen: novedades de la temporada 4', '19 de diciembre de 2026',
      'La serie tendrá un escenario en Jump Festa 2027, donde se darán más detalles de la nueva temporada.',
      'https://wisevoter.com/world/2026/12/04/jujutsu-kaisen-season-4-jump-festa-2027'), anilist: true },
    { ...n('Exposición final en Tokio', '25 de diciembre al 25 de enero',
      'La exposición de Gege Akutami en Shinjuku muestra bocetos y material inédito del final del manga.',
      'https://www.cbr.com/jujutsu-kaisen-gege-akutami-final-exhibition-release-schedule/'), anilist: true }
  ],
  // Boku no Hero Academia
  [
    n('Jump Festa 2027: My Hero Academia vuelve al escenario', '19 y 20 de diciembre de 2026',
      'Shueisha confirmó el evento para esos días en Japón y la serie volverá con nuevos anuncios.',
      'https://gamerant.com/my-hero-academia-return-december-19-jump-festa-2027/', 'jump_fest.jpeg'),
    n('Figuras del 10.º aniversario de Deku y All Might', '22 de diciembre de 2026 (Japón)',
      'Las figuras Amazing Heroes de Izuku Midoriya y Toshinori Yagi debutan primero en Japón y luego en el resto del mundo.',
      'https://www.siliconera.com/my-hero-academia-10th-anniversary-deku-and-all-might-figures-debut-in-december', 'figuras.jpg'),
    n('El director Nezu llega a All’s Justice', '3 de diciembre de 2026',
      'El videojuego My Hero Academia: All’s Justice suma al director Nezu como personaje disponible.',
      'https://www.gamersheroes.com/gaming-news/principal-nezu-now-available-in-my-hero-academia-alls-justice/', 'director.jpg')
  ],
  // Shingeki no Kyojin
  [
    n('Attack on Titan 3 sale el 10 de diciembre', '10 de diciembre de 2026',
      'El nuevo juego de Koei Tecmo y Omega Force llega a PS5, Xbox Series, Switch 2 y PC.',
      'https://www.gamedeveloper.com/press-release/koei-tecmo-locks-in-dec-10-2026-release-date-for-attack-on-titan-3', 'snk3.jpg'),
    n('Demo de Attack on Titan 3 contra el Titán Bestia', '1 de diciembre de 2026',
      'La demo gratuita permite enfrentar al Titán Bestia y, con datos de guardado, desbloquear un accesorio exclusivo.',
      'https://tribune.com.pk/story/2643519/attack-on-titan-3-demo-gives-fans-early-battle-against-one-of-animes-major-threats', 'titan_bestia.jpg'),
    n('Nuevo arte por los 17 años de Attack on Titan', 'Septiembre de 2026',
      'Koei Tecmo celebró el aniversario de la franquicia con una ilustración nueva de Attack on Titan 3.',
      'https://www.koeitecmoamerica.com/?p=3999', '17anos.jpg')
  ],
  // Re:Zero
  [
    n('Re:Zero temporada 4 ya está en emisión', 'Desde el 8 de abril de 2026',
      'Son 19 episodios en dos cours, coincidiendo con el 10.º aniversario de la franquicia.',
      'https://respawn.outlookindia.com/pop-culture/pop-culture-news/rezero-season-4-release-and-10th-anniversary-celebration-details', 're4.jpg'),
    n('Comienza el Arco de Recaptura', '12 de agosto de 2026',
      'Tras cerrar el arco de la Pérdida, el episodio 12 abrió el Arco de Recaptura de la temporada 4.',
      'https://gamerant.com/rezero-season-4-episode-12-release-date-time/', 'recap.jpg'),
    n('Shaula y Reid Astrea se suman al elenco', 'Temporada 4 de Re:Zero',
      'Fairouz Ai da voz a Shaula y Tomokazu Sugita a Reid Astrea; el opening es “Recollect”.',
      'https://comicbook.com/anime/news/rezero-season-4-confirms-spring-2026-premiere-with-epic-trailer', 'shaurei.jpg')
  ],
  // Konosuba
  [
    n('Confirman la temporada 4 de KonoSuba', '13 de enero de 2026',
      'El anuncio llegó en la transmisión por los 10 años del anime.',
      'https://www.theouterhaven.net/konosuba-10th-anniversary-confirms-4th-tv-anime-season-and-game/', 'kono4.jpg'),
    n('KonoSuba 4 llegará en 2027 con el estudio ENGI', '26 de julio de 2026',
      'Se reveló el primer visual, el personal y la ventana de estreno de 2027.',
      'https://www.animenewsnetwork.com/news/2026-07-26/konosuba-god-blessing-on-this-wonderful-world-4-anime-reveals-staff-2027-debut/.239976', 'konoengi.jpg'),
    n('Nuevo juego móvil de KonoSuba', 'Julio de 2026',
      'Kadokawa presentó el RPG para móviles Machisuba junto al anuncio de la temporada 4.',
      'https://www.notebookcheck.net/KonoSuba-season-4-confirmed-as-new-mobile-RPG-Machisuba-drops.1353453.0.html', 'konogame.jpg')
  ],
  // Tensei Shitara Slime Datta Ken
  [
    n('Slime temporada 4: cinco cours en total', 'Desde el 3 de abril de 2026',
      'Los dos primeros cours se emitieron de abril a septiembre de 2026; el tercero llega en julio de 2027.',
      'https://en.wikipedia.org/wiki/That_Time_I_Got_Reincarnated_as_a_Slime_season_4'),
    n('Tercer cour en julio de 2027 y spin-off de Clayman', '25 de septiembre de 2026',
      'La staff confirmó el regreso en julio de 2027 y el estreno del spin-off Clayman’s Revenge en abril.',
      'https://www.animenewsnetwork.com/news/2026-09-25/that-time-i-got-reincarnated-as-a-slime-season-4-anime-returns-for-3rd-part-in-july-2027-clayman-/.242181'),
    n('Segunda película: Tears of the Azure Sea', '1 de mayo de 2026 (Reino Unido)',
      'Crunchyroll llevó el film a cines del Reino Unido e Irlanda, tras el estreno de la temporada 4.',
      'https://www.animenewsnetwork.com/press-release/2026-02-25/that-time-i-got-reincarnated-as-a-slime-the-movie-tears-of-the-azure-sea-coming-to-cinemas-in-uk-/.234572')
  ],
  // Naruto
  [
    n('Project Rasengan: una nueva era para Naruto', '10 de octubre de 2026',
      'En el NYCC se presentó una hoja de ruta con manga, anime, juego móvil y juego de cartas.',
      'https://www.viz.com/press-releases/v/1006772', 'rasengan.jpg'),
    n('Naruto x Ninkū: anime limitado de cuatro episodios', '10 de octubre de 2026',
      'Un crossover donde el Equipo 7 recibe una misión de Kakashi.',
      'https://tribune.com.pk/story/2634223/naruto-anime-series-and-shadow-rising-manga-announced-at-new-york-comic-con', 'narunin.jpg'),
    n('Kishimoto dibuja Naruto: Shadow Rising', '10 de octubre de 2026',
      'El creador trabaja en un nuevo manga; el teaser muestra a Naruto, Sasuke, Kakashi y Sakura.',
      'https://respawn.outlookindia.com/amp/story/pop-culture/pop-culture-news/kishimoto-reveals-new-naruto-manga-and-franchise-updates', 'rising.jpg')
  ],
  // Dragon Ball Super
  [
    n('Dragon Ball Super: Beerus se estrenó', '11 de octubre de 2026',
      'La versión mejorada de Super, con escenas nuevas y audio regrabado, llegó a Crunchyroll en todo el mundo.',
      'https://www.siliconera.com/dragon-ball-super-beerus-anime-debut-date-and-ads-announced/', 'beerus.jpg'),
    n('Se confirma Dragon Ball Super: The Galactic Patrol', 'Anunciado en 2026',
      'Es la continuación de Super desde el Arco de Supervivencia Universal.',
      'https://hypebeast.com/2026/1/dragon-ball-super-beerus-fall-launch-trailer-release-info', 'galactic.jpg'),
    n('Goku se enfrenta a Freezer en Beerus', '6 de diciembre de 2026',
      'Según los avances del episodio 9, Goku se transforma por fin en Super Saiyan Blue frente a Freezer.',
      'https://www.levelup.com/en/news/dragon-ball-super-beerus-fixes-one-of-the-franchises-biggest-inconsistencies-but-also-completely-removes-a-classic-anime-character/', 'gokufre.jpg')
  ]
];

// Nombre con el que se busca cada serie en AniList (mismo orden que ANIME_SERIES)
const ANIME_BUSQUEDAS = [
  'Jujutsu Kaisen',
  'Boku no Hero Academia',
  'Shingeki no Kyojin',
  'Re:Zero kara Hajimeru Isekai Seikatsu',
  'Kono Subarashii Sekai ni Shukufuku wo!',
  'Tensei shitara Slime Datta Ken',
  'Naruto',
  'Dragon Ball Super'
];
// Cada noticia recuerda de qué serie es y qué lugar ocupa dentro de ella (para elegir su personaje)
ANIME_SERIES.forEach((serie, si) => serie.forEach((x, pos) => { x.serie = si; x.pos = pos; }));

// Intercala las series para que no salgan todas las de una misma serie seguidas
function intercalar(listas) {
  const salida = [];
  for (let i = 0; listas.some(l => l.length > i); i++) listas.forEach(l => { if (l.length > i) salida.push(l[i]); });
  return salida;
}

const NOTICIAS = {
  anime: intercalar(ANIME_SERIES),

  pokemon: [
    n('Día de la Comunidad en Pokémon GO', '12 y 13 de diciembre de 2026',
      'Vuelven los 14 Pokémon destacados del año, desde Vulpix hasta Pawniard, con sus formas variocolor y movimientos exclusivos.',
      'https://www.pokemon-france.com/en/news/pokemon-go-december-community-day-brings-back-14-pokemon-and-their-exclusive-moves/', 'pokemon_go.jpg'),
    n('Lugia llega a TCG Pocket', '16 de diciembre de 2026',
      'La expansión Legend of the Silver Ocean trae a Lugia ex y tres mazos de préstamo.',
      'https://www.pokemon-france.com/en/news/', 'lugia_tgc.jpg'),
    n('Navidad en Pokémon Pokopia', '11 de diciembre al 10 de enero',
      'El evento de Delibird permite cambiar cajas de regalo por objetos y muebles.',
      'https://www.nintendolife.com/news/2026/12/pokemon-pokopia-embraces-the-festive-season-in-next-limited-time-event', 'poke_navi.jpg'),
    n('Nuevo reglamento M-D en Pokémon Champions', '2 de diciembre de 2026 al 3 de marzo de 2027',
      'El cuarto reglamento competitivo suma Pokémon, Megaevoluciones y objetos nuevos al juego.',
      'https://www.vice.com/en/article/pokemon-announces-new-mega-evolutions-arriving-in-december/', 'poke_champ.jpg'),
    n('Pokopia: expansión Dazzling Decorations', '9 de diciembre de 2026',
      'La nueva parte de la expansión pide la actualización 3.0.0 y trae a Galcremie al juego.',
      'https://pokemongohub.net/post/news/pokemon-news-this-week-wind-and-waves-starters-in-new-pokemon-music-video-galcremie-regulation-m-d-and-more/', 'pokedaz.jpg'),
    n('Los iniciales de la Gen 10, en un videoclip', 'Diciembre de 2026',
      'Un video musical muestra por primera vez en acción a los Pokémon iniciales de Winds y Waves.',
      'https://pokemongohub.net/post/news/pokemon-news-this-week-wind-and-waves-starters-in-new-pokemon-music-video-galcremie-regulation-m-d-and-more/', 'pokewind.jpg'),
    n('Pokémon Winds y Waves: la décima generación', 'Anunciado el 27 de febrero de 2026',
      'Los nuevos juegos principales llegarán a Nintendo Switch 2 durante 2027.',
      'https://dotesports.com/pokemon/news/pokemon-presents-2026-everything-revealed', 'pokewaves.jpg'),
    n('Pokémon Champions debuta en Switch', 'Desde el 26 de abril de 2026',
      'El juego de batallas competitivas llegó a Switch y Switch 2, con versión móvil más adelante en el año.',
      'https://www.cgccards.com/news/article/14980/pokemon-day-2026-direct/', 'pokechampions.jpg'),
    n('Pokémon cumple 30 años', '27 de febrero de 2026',
      'La transmisión del Día Pokémon trajo anuncios de juegos nuevos, lanzamientos retro y novedades de los juegos en línea.',
      'https://www.techradar.com/live/news/pokemon-presents-february-2026', 'poke30.jpg')
  ],

  sonic: [
    n('Primer tráiler de Sonic 4', 'Estreno: 19 de marzo de 2027',
      'Sonic y sus amigos, junto a Shadow, viajan en el tiempo para detener a Robotnik. Aparecen Amy y Metal Sonic.',
      'https://www.crunchyroll.com/news/latest/2026/12/9/sonic-the-hedgehog-4-first-trailer', 'trailer_sonic4.jpg'),
    n('Sonic Frontiers en Switch 2', '23 de junio de 2026',
      'Llegó la Definitive Edition, como parte del aniversario 35 de la saga.',
      'https://en.wikipedia.org/wiki/Sonic_Frontiers', 'sonic_frontiers2.jpg'),
    n('Sonic Rumble cambia de nombre', 'Marzo de 2026',
      'El juego de fiesta pasó a llamarse Sonic Rumble Party.',
      'https://en.wikipedia.org/wiki/Sonic_Rumble_Party', 'sonic_party.jpg'),
    n('SEGA y Lingokids: Sonic para los más pequeños', '3 de diciembre de 2026',
      'Nuevos juegos infantiles con Sonic desarrollados por Lingokids Studios junto a SEGA.',
      'https://sega.prezly.com/sega-partners-with-lingokids-to-bring-sonic-the-hedgehog-to-a-new-generation-of-fans', 'sonic_link.jpg'),
    n('Sonic aparece en Angry Birds 3', '23 de diciembre de 2026',
      'El erizo corre junto a Chuck en el tráiler de la película, que llega a cines ese día.',
      'https://www.complex.com/pop-culture/a/bernadette-giacomazzo/sonic-cameo-angry-birds-trailer', 'sonic_angry.jpg'),
    n('Animación del 35 aniversario: Memories and Beyond', 'Noviembre de 2026',
      'SEGA celebró los 35 años de Sonic con una animación especial.',
      'https://www.gematsu.com/2026/11/sonic-the-hedgehog-35th-anniversary-animation-memories-and-beyond', 'sonic35.jpg'),
    n('Metal Sonic con lentes en el fondo de diciembre', 'Diciembre de 2026',
      'Sonic Channel publicó su wallpaper del mes: el último personaje en ponerse anteojos es Metal Sonic.',
      'https://www.sonicstadium.org/articles/sonic/sonic-channel-posts-december-2026-wallpaper-artwork-featuring-metal-sonic-wearing-glasses-r3821/', 'metalentes.jpg'),
    n('IDW Sonic #92 con portada especial', '9 de diciembre de 2026',
      'El número sale con una portada alternativa en foil ilustrada por Natalie Haines.',
      'https://www.sonicstadium.org/', 'idw_p3.jpg'),
    n('Película del universo Sonic en diciembre de 2028', 'Confirmado por Paramount',
      'Paramount anunció un nuevo largometraje del universo Sonic, que podría ser un spin-off.',
      'https://www.psu.com/tag/sonic-the-hedgehog-spinoff/', 'evento2028.jpg')
  ],

  snoopy: [
    n('Snoopy celebra la Navidad en Burger King', 'Desde el 1 de diciembre de 2026',
      'Menú navideño en locales participantes de EE. UU., con gorros de Snoopy y juguetes, hasta agotar stock.',
      'https://qz.com/burger-king-peanuts-holiday-menu-snoopy-beanies-120126', 'snoopy_burger.jpg'),
    n('Joe Cool llega a Crocs', '8 de diciembre de 2026',
      'Un zueco forrado de invierno inspirado en el alter ego más relajado de Snoopy.',
      'https://screenrant.com/peanuts-snoopy-crocs-joe-cool-2026/', 'joe_crocs.jpg'),
    n('Snoopy Presents: 12 Days of Snoopy', '13 de noviembre de 2026',
      'Snoopy termina en la lista de traviesos de Santa y tiene 12 días para demostrar que es un buen beagle.',
      'https://www.apple.com/tv-pr/originals/snoopy-presents-12-days-of-snoopy/', '12days.jpg'),
    n('A Charlie Brown Christmas, gratis para ver', '12 y 13 de diciembre de 2026',
      'El clásico navideño tendrá una ventana de visionado gratuita, sin necesidad de un dispositivo Apple.',
      'https://blog.fivecentsplease.org/2026/10/?m=1', 'charlie_navidad.jpg'),
    n('Nuevo globo de Snoopy en el desfile de Macy’s', 'Otoño de 2026',
      'El desfile de Macy’s estrenó un globo nuevo de Snoopy.',
      'https://blog.fivecentsplease.org/2026/10/?m=1', 'snopyglobo.jpg'),
    n('Vaso otoñal de Snoopy en Starbucks', 'Septiembre de 2026',
      'Starbucks lanzó un vaso temático de otoño y una colección de Peanuts.',
      'https://abcnews.com/GMA/Food/starbucks-launches-fall-themed-snoopy-cup-peanuts-collection/story?id=136456139', 'starsnoopy.jpg'),
    n('Show de 600 drones de Snoopy en Taipéi', '3 de diciembre de 2026',
      'La colaboración culmina con un espectáculo de drones que lleva a Snoopy y su pandilla al cielo de Taipéi.',
      'https://www.wildbrain.com/trade-news/peanuts-builds-on-global-momentum-with-new-consumer-products-and-experiences-brokered-by-wildbrain', 'chasnoopy.jpg'),
    n('Snoopy Presents: There’s No Place Like Home, Snoopy', '31 de julio de 2026',
      'En el especial de Apple TV, la casita de Snoopy se vende por accidente en una venta de garaje.',
      'https://www.awn.com/tag/peanuts-worldwide', 'homesnoopy.jpg')
  ]
};

// Cada noticia recuerda su tema y su id (se usa para elegir el respaldo de imagen)
Object.keys(NOTICIAS).forEach(tema => NOTICIAS[tema].forEach((x, i) => { x.tema = tema; x.nid = tema + '-' + i; }));

// ---------- estilos ----------
document.head.insertAdjacentHTML('beforeend', `<style>
  @import url('https://googleapis.com');

  .nc-escena { display:flex; align-items:center; gap:14px; }
  .nc-v .nc-escena { flex-direction:column; }
  .nc-viewport { flex:1; min-width:0; width:100%; }
  .nc-v .nc-viewport { min-height:470px; }
  .nc-flecha { flex:none; width:52px; height:52px; border-radius:50%; border:0; background:#4e3629; color:#ffe2c7;
    font-size:30px; line-height:1; cursor:pointer; box-shadow:0 4px 10px rgba(0,0,0,.25); transition:transform .2s, background .2s; }
  .nc-flecha:hover { transform:scale(1.12); background:#3b281f; }
  .nc-info { text-align:center; margin-top:12px; }
  .nc-info span { display:inline-block; background:rgba(255,255,255,.85); color:#4e3629; font-weight:700; font-size:.85rem; padding:2px 14px; border-radius:999px; }
  .nc-fila.nc-an-d { animation:nc-der .35s ease; }
  .nc-fila.nc-an-i { animation:nc-izq .35s ease; }
  .nc-fila.nc-an-a { animation:nc-aba .35s ease; }
  .nc-fila.nc-an-u { animation:nc-arr .35s ease; }
  @keyframes nc-der { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:none; } }
  @keyframes nc-izq { from { opacity:0; transform:translateX(-40px); } to { opacity:1; transform:none; } }
  @keyframes nc-aba { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:none; } }
  @keyframes nc-arr { from { opacity:0; transform:translateY(-30px); } to { opacity:1; transform:none; } }

  /* Tarjeta y contenedor de imagen completa */
  .nc-card { background:#fff1e6; border-radius:24px; border:4px solid transparent !important; }
  .nc-img-box { position:relative; overflow:hidden; flex-shrink:0; background:#e9d8fd; }
  .nc-img-box img { width:100%; height:100%; object-fit:cover; object-position:center top; display:block; cursor:pointer; }

  /* Insignia esquina superior izquierda */
  .nc-badge { position:absolute; top:10px; left:10px; z-index:2; padding:4px 12px; border-radius:10px;
    font-weight:bold; line-height:1.1; box-shadow:0 3px 6px rgba(0,0,0,.3); pointer-events:none; }
  .nc-v .nc-badge { top:6px; left:6px; padding:2px 8px; font-size:.75rem !important; }

  /* 1. ANIME: Rojo, amarillo, celeste y verde pastel en estilo Manga/Cómic */
  .nc-tema-anime {
    border: 4px solid transparent !important;
    background: linear-gradient(#fff1e6, #fff1e6) padding-box,
                linear-gradient(135deg, #ff9aa2, #ffdac1, #fff3b0, #b5ead7, #a2d2ff) border-box;
  }
  .nc-tema-anime .nc-badge {
    font-family: 'Bangers', cursive;
    font-size: 1.25rem;
    letter-spacing: 1.5px;
    background: linear-gradient(120deg, #ff9aa2 0%, #fff3b0 35%, #b5ead7 68%, #a2d2ff 100%);
    color: #2b2d42;
    border: 2px solid #2b2d42;
    box-shadow: 3px 3px 0px #2b2d42; /* Sombra sólida estilo viñeta de cómic */
    text-shadow: 1px 1px 0px #ffffff;
  }

  /* 2. POKÉMON: Rojo con Blanco */
  .nc-tema-pokemon { border-color:#ee1515 !important; }
  .nc-tema-pokemon .nc-badge {
    font-family: 'Russo One', sans-serif;
    font-size: .95rem;
    letter-spacing: .5px;
    background: linear-gradient(180deg, #ee1515 50%, #ffffff 50%);
    color: #222222;
    border: 2px solid #222222;
    text-shadow: 0 0 4px #ffffff, 0 0 2px #ffffff;
  }

  /* 3. SONIC: Azul con Amarillo */
  .nc-tema-sonic { border-color:#0054a6 !important; }
  .nc-tema-sonic .nc-badge {
    font-family: 'Russo One', sans-serif;
    font-style: italic;
    font-size: .95rem;
    letter-spacing: .5px;
    background: #0054a6;
    color: #ffcc00;
    border: 2px solid #ffcc00;
    text-shadow: 2px 2px 0 #002855;
  }

  /* 4. SNOOPY: Celeste pastel y estilo tierno redondeado */
  .nc-tema-snoopy { border-color:#a2d2ff !important; }
  .nc-tema-snoopy .nc-badge {
    font-family: 'Fredoka', sans-serif;
    font-weight: 700;
    font-size: 1.05rem;
    border-radius: 999px; /* Forma de nube/píldora suave */
    background: #bde0fe;
    color: #ffffff;
    border: 2px solid #ffffff;
    text-shadow: 1px 1px 2px #5c9ead;
  }

  @media (max-width: 767px) { .nc-h .nc-escena { gap:6px; } .nc-flecha { width:40px; height:40px; font-size:24px; } }
</style>`);


function crear(tag, clase, texto) {
  const e = document.createElement(tag);
  e.className = clase;
  if (texto) e.textContent = texto;
  return e;
}

const ETIQUETAS = {
  anime: 'Anime',
  pokemon: 'Pokemon',
  sonic: 'SONIC',
  snoopy: 'Snoopy'
};

// ---------- tarjeta de una noticia ----------
function tarjeta(x, compacta, alClickImagen) {
  const col = compacta ? document.createElement('div') : crear('div', 'col');
  const card = crear('article', (compacta
    ? 'card shadow overflow-hidden flex-row'
    : 'card h-100 shadow overflow-hidden') + ' nc-card nc-tema-' + x.tema);

  const imgBox = crear('div', 'nc-img-box');
  imgBox.style.cssText = compacta ? 'width:130px;min-height:100%' : 'width:100%;aspect-ratio:16/10';

  const badge = crear('span', 'nc-badge', ETIQUETAS[x.tema] || '');

  const img = crear('img', 'nc-img-click');
  img.alt = x.titulo;
  img.title = 'Ver las siguientes noticias';
  img.dataset.nid = x.nid;
  IMAGENES.set(x.nid, img);
  img.src = x.imagen || RESPALDO[x.tema] || LOGO;

  img.onerror = () => {
    img.onerror = () => { img.onerror = null; img.src = LOGO; };
    x.fallo = true; // la imagen escrita a mano no existe
    img.src = x.imagenApi || RESPALDO[x.tema] || LOGO;
  };
  img.addEventListener('click', alClickImagen);

  imgBox.append(badge, img);

  const body = crear('div', compacta ? 'card-body p-3 d-flex flex-column' : 'card-body d-flex flex-column');
  const a = crear('a', 'fw-bold mt-auto align-self-start', 'Leer más');
  a.href = x.enlace; a.target = '_blank'; a.rel = 'noopener';
  a.style.color = '#b0305c';
  const parrafo = crear('p', compacta ? 'card-text small mb-2' : 'card-text', x.texto);
  if (compacta) parrafo.style.cssText = 'display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden';
  body.append(
    crear('small', 'text-muted', x.fecha),
    crear(compacta ? 'h6' : 'h5', 'card-title fw-bold my-1', x.titulo),
    parrafo,
    a
  );
  card.append(imgBox, body);
  col.append(card);
  return col;
}


// ---------- carrusel ----------
function carrusel(caja, lista, vertical) {
  const paginas = Math.ceil(lista.length / POR_PAGINA);
  let pag = 0;
  const cards = lista.map(x => tarjeta(x, vertical, () => mover(1)));

  caja.className = vertical ? 'nc nc-v' : 'nc nc-h container-xl mb-5';
  const fila = crear('div', 'nc-fila ' + (vertical
    ? 'd-flex flex-column gap-3'
    : 'row row-cols-1 row-cols-md-3 g-4 mx-0 justify-content-center'));
  const viewport = crear('div', 'nc-viewport');
  viewport.append(fila);
  const boton = (txt, etiqueta, dir) => {
    const b = crear('button', 'nc-flecha', txt);
    b.type = 'button';
    b.setAttribute('aria-label', etiqueta);
    b.addEventListener('click', () => mover(dir));
    if (paginas <= 1) b.style.display = 'none';
    return b;
  };
  const anterior = boton(vertical ? '▲' : '‹', 'Noticias anteriores', -1);
  const siguiente = boton(vertical ? '▼' : '›', 'Noticias siguientes', 1);
  const escena = crear('div', 'nc-escena');
  escena.append(anterior, viewport, siguiente);
  const info = crear('div', 'nc-info');
  const etiqueta = crear('span', '');
  info.append(etiqueta);
  caja.replaceChildren(escena, info);

  function pintar(dir) {
    fila.replaceChildren(...cards.slice(pag * POR_PAGINA, pag * POR_PAGINA + POR_PAGINA));
    etiqueta.textContent = (pag + 1) + ' / ' + paginas;
    fila.classList.remove('nc-an-d', 'nc-an-i', 'nc-an-a', 'nc-an-u');
    if (dir) {
      void fila.offsetWidth; // reinicia la animación
      fila.classList.add(vertical ? (dir > 0 ? 'nc-an-a' : 'nc-an-u') : (dir > 0 ? 'nc-an-d' : 'nc-an-i'));
    }
  }
  function mover(dir) {
    if (paginas <= 1) return;
    pag = (pag + dir + paginas) % paginas;
    pintar(dir);
  }
  pintar(0);
}

// ---------- imágenes de AniList para las noticias de anime ----------
// Una sola consulta trae, de cada serie, sus 3 personajes más populares (más el banner y la portada).
// La noticia 1 de la serie usa el personaje 1, la 2 el personaje 2, etc.
// Solo se usa si la noticia no tiene imagen propia o si esa imagen no existe; si AniList no responde, queda la foto de respaldo.
function imagenesAnilist() {
  const consulta = '{' + ANIME_BUSQUEDAS.map((nombre, i) =>
    's' + i + ':Media(search:' + JSON.stringify(nombre) + ',type:ANIME,format:TV,sort:SEARCH_MATCH){' +
      'bannerImage coverImage{extraLarge} characters(sort:FAVOURITES_DESC,perPage:3){nodes{image{large}}}}'
  ).join(' ') + '}';

  fetch('https://graphql.anilist.co', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ query: consulta })
  }).then(r => r.json())
    .then(d => {
      NOTICIAS.anime.forEach(x => {
        const m = d.data && d.data['s' + x.serie];
        if (!m) return;
        const personaje = m.characters && m.characters.nodes[x.pos] && m.characters.nodes[x.pos].image.large;
        const img = IMAGENES.get(x.nid);
        x.imagenApi = personaje || m.bannerImage || m.coverImage.extraLarge;
        if (!personaje && img) Object.assign(img.style, { objectFit: 'cover', padding: '0' });
        // se pone ahora solo si no hay imagen propia o ya falló; si no, entra sola cuando la propia falle
        if (img && (!x.imagen || x.fallo)) img.src = x.imagenApi;
      });
    })
    .catch(console.error);
}

// ---------- arranque ----------
const caja = document.getElementById('noticias');
if (!caja) return;
const tema = caja.dataset.tema;
const vertical = caja.dataset.lado === 'derecha'; // junto a un video: carrusel vertical

let lista;
if (tema === 'todas') {
  // Anime, Pokémon, Snoopy, Sonic, Anime, Pokémon... hasta que se acaben
  lista = intercalar(ORDEN_INDEX.map(t => NOTICIAS[t]));
} else if (NOTICIAS[tema]) {
  lista = NOTICIAS[tema];
} else {
  return;
}
carrusel(caja, lista, vertical && tema !== 'todas');
if (tema === 'anime' || tema === 'todas') imagenesAnilist();
})();
