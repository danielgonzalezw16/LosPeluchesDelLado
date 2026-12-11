// ==========================================
// DATOS DE EJEMPLO
// ==========================================
const CATEGORIAS_INICIALES = [
  { nombre: "Anime", imagen: "../../PeluAssets/Peluches/Yuji Itadori.png" },
  { nombre: "Pokemon", imagen: "../../PeluAssets/Peluches/eevee.png" },
  { nombre: "Sonic", imagen: "../../PeluAssets/Peluches/sonic pequeño.png" },
  { nombre: "Snoopys", imagen: "../../PeluAssets/Peluches/snoopy rosa.png" }
];

function obtenerCategorias() {
  try {
    const guardadas = JSON.parse(localStorage.getItem("categoriasDB"));
    if (Array.isArray(guardadas) && guardadas.length > 0) {
      return guardadas;
    }
  } catch (e) {}
  localStorage.setItem("categoriasDB", JSON.stringify(CATEGORIAS_INICIALES));
  return CATEGORIAS_INICIALES.slice();
}

function guardarCategorias(lista) {
  localStorage.setItem("categoriasDB", JSON.stringify(lista));
}

// ---------- CATÁLOGO ----------
// Sube este número cada vez que agregues productos nuevos aquí abajo:
// así se fusionan con el catálogo que ya tengan guardado los navegadores (sin borrar nada).
const CATALOGO_VERSION = 3;

const _IMG = "../../PeluAssets/Peluches/";
const _GENERO_FEMENINO = ["Uraraka Ochaco", "Mikasa Ackerman", "Emilia", "Emilia Arco 6", "Beatrice", "Rem", "Megumin", "Darkness Lalatina", "Aqua", "Sakura"];
let _ultimoId = 8;

// Cada fila: [nombre, precio con IVA, alto en cm, archivo de imagen, serie]
function _lote(categoria, marca, filas) {
  return filas.map(([nombre, precio, cm, archivo, serie]) => {
    _ultimoId += 1;
    const prod = {
      id: _ultimoId,
      categoria,
      marca,
      nombre,
      precio,
      stock: 6 + (_ultimoId * 7) % 15,
      eliminado: false,
      descripcion: `Peluche de ${nombre}${serie ? " (" + serie + ")" : ""}, ${cm} cm, relleno suave.`,
      imagen: _IMG + archivo,
      detalle: "PeluDetalle.html?nombre=" + encodeURIComponent(nombre)
    };
    if (categoria === "Anime") prod.genero = _GENERO_FEMENINO.includes(nombre) ? "Femenino" : "Masculino";
    return prod;
  });
}

const _BASE = [
  { id: 1, categoria: "Anime", marca: "Animeche", genero: "Masculino", nombre: "Jujutsu kaisen - Yuji Itadori", precio: 26500, stock: 15, eliminado: false, descripcion: "Peluche suave de Yuji Itadori, 30 cm, relleno hipoalergénico.", imagen: "../../PeluAssets/Peluches/Yuji Itadori.png", detalle: "detalle_itadori.html" },
  { id: 2, categoria: "Anime", marca: "Animeche", genero: "Masculino", nombre: "Jujutsu kaisen - Gojo Satoru", precio: 28000, stock: 12, eliminado: false, descripcion: "Peluche de Gojo Satoru, 30 cm, relleno suave.", imagen: "../../PeluAssets/Peluches/Gojo Satoru.png", detalle: "detalle_gojo.html" },
  { id: 3, categoria: "Pokemon", marca: "PokeOficial", nombre: "Eevee", precio: 29000, stock: 22, eliminado: false, descripcion: "Peluche Eevee, 25 cm.", imagen: "../../PeluAssets/Peluches/eevee.png", detalle: "detalle_eevee.html" },
  { id: 4, categoria: "Pokemon", marca: "PokeOficial", nombre: "Snorlax", precio: 23000, stock: 10, eliminado: false, descripcion: "Peluche Snorlax, 35 cm.", imagen: "../../PeluAssets/Peluches/snorlax.png", detalle: "detalle_snorlax.html" },
  { id: 5, categoria: "Sonic", marca: "SEGA", nombre: "Sonic Pequeño", precio: 10000, stock: 8, eliminado: false, descripcion: "Sonic Pequeño, 10 cm.", imagen: "../../PeluAssets/Peluches/sonic pequeño.png", detalle: "detalle_sonic.html" },
  { id: 6, categoria: "Sonic", marca: "DC", nombre: "Shadow Batman", precio: 15000, stock: 5, eliminado: false, descripcion: "Shadow edición Batman, 20 cm.", imagen: "../../PeluAssets/Peluches/shadow Batman.png", detalle: "detalle_shadow.html" },
  { id: 7, categoria: "Snoopys", marca: "Snooparca", nombre: "Snoopy Rosa", precio: 25000, stock: 8, eliminado: false, descripcion: "Snoopy Rosa, 35 cm.", imagen: "../../PeluAssets/Peluches/snoopy rosa.png", detalle: "detalle_snoopy_rosa.html" },
  { id: 8, categoria: "Snoopys", marca: "Snooparca", nombre: "Snoopy el Piloto-Mecánico", precio: 29000, stock: 6, eliminado: false, descripcion: "Snoopy el Piloto-Mecánico, 35 cm.", imagen: "../../PeluAssets/Peluches/snoopy mecanico.png", detalle: "detalle_snoopy_piloto.html" }
];

// ----- ANIME (marca JKAeluche) -----
const _ANIME = _lote("Anime", "JKAeluche", [
  ["Midoriya Izuku", 27000, 30, "midoriya.jpg", "Boku no Hero Academia"],
  ["Uraraka Ochaco", 26500, 28, "uraraka.jpg", "Boku no Hero Academia"],
  ["Bakugo Katsuki", 27500, 30, "bakugo.jpg", "Boku no Hero Academia"],
  ["Lida Tenia", 26000, 30, "lida.jpg", "Boku no Hero Academia"],
  ["Eren Jaeger", 28000, 30, "eren.jpg", "Shingeki no Kyojin"],
  ["Mikasa Ackerman", 28000, 30, "mikasa.jpg", "Shingeki no Kyojin"],
  ["Levi Ackerman", 29000, 30, "levi.jpg", "Shingeki no Kyojin"],
  ["Subaru", 26500, 30, "subaru.jpg", "Re:Zero"],
  ["Subaru Arco 6", 27500, 30, "subaru_arco6.jpg", "Re:Zero"],
  ["Emilia", 27500, 30, "emilia.jpg", "Re:Zero"],
  ["Emilia Arco 6", 28500, 30, "emilia_arco6.jpg", "Re:Zero"],
  ["Beatrice", 26000, 25, "beatrice.jpg", "Re:Zero"],
  ["Rem", 28500, 30, "rem.jpg", "Re:Zero"],
  ["Satou Kazuma", 25500, 30, "kazuma.jpg", "Konosuba"],
  ["Megumin", 27500, 30, "megumin.jpg", "Konosuba"],
  ["Darkness Lalatina", 26500, 30, "darkness.jpg", "Konosuba"],
  ["Aqua", 26500, 30, "aqua.jpg", "Konosuba"],
  ["Naruto", 28000, 30, "naruto.jpg", "Naruto"],
  ["Sasuke", 28000, 30, "sasuke.jpg", "Naruto"],
  ["Sakura", 26000, 30, "sakura.jpg", "Naruto"],
  ["Naruto (Niño)", 24000, 25, "naruto_nino.jpg", "Naruto"],
  ["Shikamaru", 25500, 30, "shikamaru.jpg", "Naruto"],
  ["Kurama (Chibi)", 22000, 20, "kurama_chibi.jpg", "Naruto"],
  ["Goku UltraInstinto", 32000, 30, "goku_ultrainstinto.jpg", "Dragon Ball Super"],
  ["Goku SSB", 30000, 30, "goku_ssb.jpg", "Dragon Ball Super"],
  ["Vegeta SSB", 30000, 30, "vegeta_ssb.jpg", "Dragon Ball Super"],
  ["Vegeta UltraEgo", 32000, 30, "vegeta_ultraego.jpg", "Dragon Ball Super"],
  ["Goku SSJ", 28000, 30, "goku_ssj.jpg", "Dragon Ball Super"],
  ["Vegeta SSJ", 28000, 30, "vegeta_ssj.jpg", "Dragon Ball Super"],
  ["Gohan SSJ2", 28500, 30, "gohan_ssj2.jpg", "Dragon Ball Super"],
  ["Majin Buu", 26500, 30, "majin_buu.jpg", "Dragon Ball Super"],
  ["Jiren", 29000, 30, "jiren.jpg", "Dragon Ball Super"],
  ["Freezer", 27000, 30, "freezer.jpg", "Dragon Ball Super"]
]);

// ----- SONIC (marca SEGA; las ediciones DC llevan marca DC) -----
const _SONIC_SEGA = _lote("Sonic", "SEGA", [
  ["Shadow The Hedgehog", 15000, 25, "shadow_the_hedgehog.jpg", "Sonic"],
  ["Super Shadow", 17000, 25, "super_shadow.jpg", "Sonic"],
  ["Super Sonic", 17000, 25, "super_sonic.jpg", "Sonic"],
  ["Sonic The Hedgehog", 14000, 25, "sonic_the_hedgehog.jpg", "Sonic"],
  ["Amy (Genesis)", 12000, 20, "amy_genesis.jpg", "Sonic"],
  ["Tails (Genesis)", 12000, 20, "tails_genesis.jpg", "Sonic"],
  ["Knuckles (Genesis)", 12000, 20, "knuckles_genesis.jpg", "Sonic"],
  ["Knuckles Vaquero", 16000, 25, "knuckles_vaquero.jpg", "Sonic"],
  ["Tails Cyborg", 16000, 25, "tails_cyborg.jpg", "Sonic"],
  ["Sonic Flash", 16000, 25, "sonic_flash.jpg", "Sonic"],
  ["Amy Maravilla", 16000, 25, "amy_maravilla.jpg", "Sonic"],
  ["Amy Rose", 14000, 25, "amy_rose.jpg", "Sonic"],
  ["Silver The Hedgehog", 15000, 25, "silver_the_hedgehog.jpg", "Sonic"],
  ["Tails Miles Prower", 14000, 25, "tails_miles_prower.jpg", "Sonic"],
  ["Knuckles The Echidna", 14000, 25, "knuckles_the_echidna.jpg", "Sonic"],
  ["Emerl", 13000, 22, "emerl.jpg", "Sonic"],
  ["Gemerl", 13000, 22, "gemerl.jpg", "Sonic"],
  ["Cream y Cheese", 15000, 22, "cream_y_cheese.jpg", "Sonic"],
  ["Eggman Robot", 18000, 30, "eggman_robot.jpg", "Sonic"],
  ["Metal Sonic", 16000, 25, "metal_sonic.jpg", "Sonic"],
  ["Eggman (Genesis)", 12000, 20, "eggman_genesis.jpg", "Sonic"],
  ["Sonic the Werehog", 17000, 28, "sonic_werehog.jpg", "Sonic"],
  ["Blaze The Cat", 15000, 25, "blaze_the_cat.jpg", "Sonic"],
  ["Big the Cat", 16000, 28, "big_the_cat.jpg", "Sonic"],
  ["Rouge the Bat", 15000, 25, "rouge_the_bat.jpg", "Sonic"],
  ["Rouge Pirata", 17000, 25, "rouge_pirata.jpg", "Sonic"],
  ["Hyper Knuckles", 17000, 25, "hyper_knuckles.jpg", "Sonic"],
  ["Dark Spine Sonic", 17000, 25, "dark_spine_sonic.jpg", "Sonic"],
  ["Shadow Lanzelot", 18000, 25, "shadow_lanzelot.jpg", "Sonic y los Caballeros Negros"],
  ["Sonic (Película)", 20000, 30, "sonic_pelicula.jpg", "Sonic la película"],
  ["Shadow (Película)", 20000, 30, "shadow_pelicula.jpg", "Sonic la película"]
]);
const _SONIC_DC = _lote("Sonic", "DC", [
  ["Knuckles Superman", 18000, 25, "knuckles_superman.jpg", "Sonic x DC"]
]);

// ----- SNOOPY (marca Snooparca) -----
const _SNOOPY = _lote("Snoopys", "Snooparca", [
  ["Snoopy Joe Cool", 26000, 30, "snoopy_joe_cool.jpg", "Peanuts"],
  ["Snoopy As de la Aviación", 28000, 32, "snoopy_as_aviacion.jpg", "Peanuts"],
  ["Snoopy Astronauta", 29000, 32, "snoopy_astronauta.jpg", "Peanuts"],
  ["Snoopy Navidad", 27000, 30, "snoopy_navidad.jpg", "Peanuts"],
  ["Snoopy Beagle Scout", 25000, 30, "snoopy_beagle_scout.jpg", "Peanuts"],
  ["Snoopy Escritor", 26500, 30, "snoopy_escritor.jpg", "Peanuts"],
  ["Snoopy en su Casita", 31000, 35, "snoopy_casita.jpg", "Peanuts"],
  ["Woodstock", 15000, 18, "woodstock.jpg", "Peanuts"],
  ["Spike", 24000, 30, "spike.jpg", "Peanuts"],
  ["Snoopy Halloween", 27000, 30, "snoopy_halloween.jpg", "Peanuts"]
]);

// ----- POKÉMON (marca PokeOficial) -----
const _POKEMON = _lote("Pokemon", "PokeOficial", [
  ["Treecko", 16000, 22, "treecko.jpg", "Pokémon"],
  ["Sceptile", 24000, 30, "sceptile.jpg", "Pokémon"],
  ["Blaziken", 25000, 30, "blaziken.jpg", "Pokémon"],
  ["Mudkip", 16000, 22, "mudkip.jpg", "Pokémon"],
  ["Torchic", 16000, 22, "torchic.jpg", "Pokémon"],
  ["Charizard", 32000, 35, "charizard.jpg", "Pokémon"],
  ["Gengar", 26000, 30, "gengar.jpg", "Pokémon"],
  ["Squirtle", 17000, 22, "squirtle.jpg", "Pokémon"],
  ["Mew", 22000, 25, "mew.jpg", "Pokémon"],
  ["Rayquaza", 35000, 45, "rayquaza.jpg", "Pokémon"],
  ["Groudon", 33000, 35, "groudon.jpg", "Pokémon"],
  ["Kyogre", 33000, 35, "kyogre.jpg", "Pokémon"],
  ["Mewtwo", 30000, 32, "mewtwo.jpg", "Pokémon"],
  ["Articuno", 28000, 32, "articuno.jpg", "Pokémon"],
  ["Zapdos", 28000, 32, "zapdos.jpg", "Pokémon"],
  ["Moltres", 28000, 32, "moltres.jpg", "Pokémon"],
  ["Raikou", 27000, 30, "raikou.jpg", "Pokémon"],
  ["Entei", 27000, 30, "entei.jpg", "Pokémon"],
  ["Suicune", 27000, 30, "suicune.jpg", "Pokémon"],
  ["Lucario", 27000, 30, "lucario.jpg", "Pokémon"],
  ["Garchomp", 28000, 32, "garchomp.jpg", "Pokémon"],
  ["Riolu", 17000, 22, "riolu.jpg", "Pokémon"],
  ["Piplup", 16000, 22, "piplup.jpg", "Pokémon"],
  ["Togepi", 14000, 18, "togepi.jpg", "Pokémon"],
  ["Gardevoir", 27000, 30, "gardevoir.jpg", "Pokémon"],
  ["Gallade", 27000, 30, "gallade.jpg", "Pokémon"],
  ["Ash Ketchum", 24000, 30, "ash_ketchum.jpg", "Pokémon"],
  ["James (Equipo Rocket)", 23000, 30, "james_equipo_rocket.jpg", "Pokémon"],
  ["Jesse (Equipo Rocket)", 23000, 30, "jesse_equipo_rocket.jpg", "Pokémon"],
  ["Brock", 23000, 30, "brock.jpg", "Pokémon"],
  ["Misty", 23000, 30, "misty.jpg", "Pokémon"],
  ["Aura (Esmeralda)", 23000, 30, "aura_esmeralda.jpg", "Pokémon"],
  ["Celebi", 22000, 25, "celebi.jpg", "Pokémon"],
  ["Reshiram", 33000, 38, "reshiram.jpg", "Pokémon"],
  ["Pikachu", 18000, 25, "pikachu.jpg", "Pokémon"],
  ["Pichu", 14000, 18, "pichu.jpg", "Pokémon"],
  ["Fletchling", 14000, 18, "fletchling.jpg", "Pokémon"]
]);

const PRODUCTOS_INICIALES = [..._BASE, ..._ANIME, ..._SONIC_SEGA, ..._SONIC_DC, ..._SNOOPY, ..._POKEMON];

// Trae al catálogo guardado los productos nuevos de PRODUCTOS_INICIALES (por nombre)
// y les pone marca a los que no tenían. Se ejecuta una sola vez por versión.
function _migrarCatalogo(guardados) {
  if (Number(localStorage.getItem("catalogoVersion") || 0) >= CATALOGO_VERSION) return guardados;
  const lista = guardados.map(p => ({ ...p }));
  const porNombre = new Map(lista.map(p => [String(p.nombre).toLowerCase(), p]));
  const idsUsados = new Set(lista.map(p => Number(p.id)));
  PRODUCTOS_INICIALES.forEach(ini => {
    const existente = porNombre.get(ini.nombre.toLowerCase());
    if (existente) {
      if (!existente.marca) existente.marca = ini.marca;
      if (!existente.genero && ini.genero) existente.genero = ini.genero;
      return;
    }
    let id = ini.id;
    while (idsUsados.has(id)) id += 1;
    idsUsados.add(id);
    lista.push({ ...ini, id });
  });
  localStorage.setItem("productosDB", JSON.stringify(lista));
  localStorage.setItem("catalogoVersion", String(CATALOGO_VERSION));
  return lista;
}

function obtenerTodosProductos() {
  try {
    let guardados = JSON.parse(localStorage.getItem("productosDB"));
    if (Array.isArray(guardados) && guardados.length > 0) {
      guardados = _migrarCatalogo(guardados);
      return guardados.map(p => ({
        ...p,
        precio: Math.max(0, Number(p.precio || 0)),
        stock: Math.min(50, Math.max(0, Number(p.stock !== undefined ? p.stock : 50))),
        eliminado: Boolean(p.eliminado),
        descripcion: p.descripcion || p.nombre
      }));
    }
  } catch (e) {}
  localStorage.setItem("productosDB", JSON.stringify(PRODUCTOS_INICIALES));
  localStorage.setItem("catalogoVersion", String(CATALOGO_VERSION));
  return PRODUCTOS_INICIALES.slice();
}

// Devuelve solo los productos activos (no eliminados) para catálogo y vendedor
function obtenerProductos() {
  return obtenerTodosProductos().filter(p => !p.eliminado);
}

function guardarProductos(lista) {
  const normalizada = lista.map(p => ({
    ...p,
    precio: Math.max(0, Number(p.precio || 0)),
    stock: Math.min(50, Math.max(0, Number(p.stock !== undefined ? p.stock : 0))),
    eliminado: Boolean(p.eliminado)
  }));
  localStorage.setItem("productosDB", JSON.stringify(normalizada));
}

function descontarStock(itemsComprados) {
  const productos = obtenerTodosProductos();
  itemsComprados.forEach(item => {
    const prod = productos.find(
      p => p.nombre.toLowerCase() === String(item.nombre || "").toLowerCase() || p.id === item.productoId
    );
    if (prod) {
      prod.stock = Math.max(0, Number(prod.stock) - Number(item.cantidad));
    }
  });
  guardarProductos(productos);
}

const PRODUCTOS = obtenerProductos();

const ORDENES = [
  {
    id: 1001,
    fecha: "2026-11-18",
    cliente: "María González",
    correo: "maria.g@correo.cl",
    estado: "Entregada",
    items: [
      { productoId: 1, nombre: "Jujutsu kaisen - Yuji Itadori", cantidad: 2, precio: 26500 },
      { productoId: 7, nombre: "Snoopy Rosa", cantidad: 1, precio: 25000 }
    ]
  },
  {
    id: 1002,
    fecha: "2026-11-20",
    cliente: "Carlos Rojas",
    correo: "carlos.r@correo.cl",
    estado: "En preparación",
    items: [
      { productoId: 3, nombre: "Eevee", cantidad: 3, precio: 29000 }
    ]
  },
  {
    id: 1003,
    fecha: "2026-11-22",
    cliente: "Ana Pérez",
    correo: "ana.p@correo.cl",
    estado: "Pendiente",
    items: [
      { productoId: 5, nombre: "Sonic Pequeño", cantidad: 1, precio: 10000 },
      { productoId: 1, nombre: "Jujutsu kaisen - Yuji Itadori", cantidad: 1, precio: 26500 }
    ]
  }
];

const CLAVE_ORDENES = "ordenesDB";

function obtenerOrdenes() {
  try {
    const guardadas = JSON.parse(localStorage.getItem(CLAVE_ORDENES));
    if (Array.isArray(guardadas)) return guardadas;
  } catch (e) {}
  localStorage.setItem(CLAVE_ORDENES, JSON.stringify(ORDENES));
  return ORDENES.slice();
}

function guardarOrden(orden) {
  const ordenes = obtenerOrdenes();
  const siguienteId = ordenes.reduce((max, o) => Math.max(max, o.id), 1000) + 1;
  const nueva = {
    id: siguienteId,
    fecha: new Date().toLocaleDateString("sv-SE"),
    estado: "Pendiente",
    ...orden
  };
  ordenes.push(nueva);
  localStorage.setItem(CLAVE_ORDENES, JSON.stringify(ordenes));
  return nueva;
}

 // --Estado de órdenes--
function actualizarEstadoOrden(id, estado) {
  if (!tienePermiso("editar_estado_orden")) throw new Error("No tienes permiso.");
  if (!["Pendiente", "En preparación", "Entregada"].includes(estado)) throw new Error("Estado inválido.");
  const lista = obtenerOrdenes();
  const orden = lista.find(o => String(o.id) === String(id));
  if (!orden) throw new Error("Orden no encontrada.");
  orden.estado = estado;
  localStorage.setItem(CLAVE_ORDENES, JSON.stringify(lista));
  return orden;
}
