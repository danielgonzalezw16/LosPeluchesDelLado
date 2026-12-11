// BUSCADOR CON AUTOCOMPLETAR (igual al de index.html)
// Sirve para cualquier página: acepta los ids del index (barraBusquedaIndex)
// y los ids generales (barraBusqueda). Si la página no tiene buscador, no hace nada.
(() => {
  const busq = document.querySelector(".busqueda");
  const text = document.getElementById("barraBusquedaIndex") || document.getElementById("barraBusqueda");
  const lista = document.querySelector(".sugerencias_busquedaIndex") || document.querySelector(".sugerencias_busqueda");
  if (!busq || !text || !lista) return;

  // Elementos que podemos buscar
  const sugerenciasBusqueda = ["Snoopy", "Sonic", "Anime", "Pokemon"];

  // Desde cualquier página dentro de PeluPages/ se sube dos niveles; desde la raíz no
  const base = window.location.pathname.includes("/PeluPages/")
    ? "../../PeluPages/Categorias/"
    : "PeluPages/Categorias/";
  const destinos = {
    snoopy: "Categoria_Snoopys.html",
    sonic: "Categoria_Sonic.html",
    anime: "Categoria_Anime.html",
    pokemon: "Categoria_Pokemon.html"
  };

  // Escritura en tiempo real
  text.addEventListener("input", function () {
    const valor = text.value.trim().toLowerCase();
    lista.innerHTML = "";

    if (valor === "") {
      lista.style.display = "none";
      return;
    }

    const coincidencias = sugerenciasBusqueda.filter(termino =>
      termino.toLowerCase().includes(valor)
    );

    if (coincidencias.length > 0) {
      lista.style.display = "block";
      coincidencias.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        // Al hacer clic en una sugerencia se rellena el input y se oculta la lista
        li.addEventListener("click", function () {
          text.value = item;
          lista.style.display = "none";
        });
        lista.appendChild(li);
      });
    } else {
      lista.style.display = "none";
    }
  });

  // Ocultar sugerencias si se hace clic fuera de la búsqueda
  document.addEventListener("click", function (evento) {
    if (!busq.contains(evento.target)) {
      lista.style.display = "none";
    }
  });

  // Envío del formulario
  busq.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const valor = text.value.trim().toLowerCase();
    lista.style.display = "none";
    if (destinos[valor]) {
      window.open(base + destinos[valor], "_blank");
    }
  });
})();
