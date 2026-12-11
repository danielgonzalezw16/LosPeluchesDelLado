// --Reporte--
const HISTORIAL_DEMO = [
    {
        "id": "demo-1",
        "fecha": "2026-11-05",
        "cliente": "Pepa12",
        "estado": "Entregada",
        "simulada": true,
        "items": [
            {
                "productoId": 2,
                "cantidad": 1,
                "precio": 28000
            },
            {
                "productoId": 6,
                "cantidad": 1,
                "precio": 15000
            },
            {
                "productoId": 2,
                "cantidad": 1,
                "precio": 28000
            },
            {
                "productoId": 4,
                "cantidad": 1,
                "precio": 23000
            },
            {
                "productoId": 7,
                "cantidad": 1,
                "precio": 25000
            },
            {
                "productoId": 8,
                "cantidad": 1,
                "precio": 29000
            }
        ]
    },
    {
        "id": "demo-2",
        "fecha": "2026-11-12",
        "cliente": "FinoEre",
        "estado": "Entregada",
        "simulada": true,
        "items": [
            {
                "productoId": 8,
                "cantidad": 1,
                "precio": 29000
            },
            {
                "productoId": 4,
                "cantidad": 1,
                "precio": 23000
            },
            {
                "productoId": 1,
                "cantidad": 1,
                "precio": 26500
            },
            {
                "productoId": 2,
                "cantidad": 1,
                "precio": 28000
            },
            {
                "productoId": 2,
                "cantidad": 1,
                "precio": 28000
            },
            {
                "productoId": 5,
                "cantidad": 1,
                "precio": 10000
            }
        ]
    },
    {
        "id": "demo-3",
        "fecha": "2026-11-25",
        "cliente": "JavierQuin1",
        "estado": "Entregada",
        "simulada": true,
        "items": [
            {
                "productoId": 2,
                "cantidad": 1,
                "precio": 28000
            },
            {
                "productoId": 8,
                "cantidad": 1,
                "precio": 29000
            },
            {
                "productoId": 1,
                "cantidad": 1,
                "precio": 26500
            },
            {
                "productoId": 8,
                "cantidad": 1,
                "precio": 29000
            },
            {
                "productoId": 6,
                "cantidad": 1,
                "precio": 15000
            }
        ]
    }
];


document.addEventListener("DOMContentLoaded", () => {
    if (!tienePermiso("admin_reporte"))
        return;
    const $ = id => document.getElementById(id), clp = n => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP" }).format(n);
    function formatearFecha(fecha) {
        const [anio, mes, dia] = fecha.split("-");
        const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
            "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
        return `${dia} de ${meses[Number(mes) - 1]} de ${anio}`;
    }

    function mes() {
        const m = $("mes").value;
        if (!m)
            return;
        const [y, n] = m.split("-").map(Number);
        $("desde").value = m === "2026-08" ? "2026-08-20" : m + "-01";
        $("hasta").value = m + "-" + new Date(y, n, 0).getDate();
    }

    // --Resumen--
    const categorias = [["Anime", "Anime"], ["Pokemon", "Pokémon"], ["Sonic", "Sonic"], ["Snoopys", "Snoopy"]];
    const estados = ["Pendiente", "En preparación", "Entregada"], colores = ["#e6b58c", "#e6cf82", "#91b49a"];
    let resumenProductos = [];
    const suma = a => a.reduce((s, n) => s + n, 0);
    const normal = s => String(s || "").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").trim().toLowerCase();
    function nodo(tag, txt, cls) {
        const e = document.createElement(tag);
        if (txt !== undefined)
            e.textContent = txt;
        if (cls)
            e.className = cls;
        return e;
    }
    function clonar(id) {
        return $(id).content.firstElementChild.cloneNode(true);
    }

    function barras(id, filas) {
        const d = $(id);
        d.querySelectorAll(".pp-chart-row").forEach(fila => fila.remove());
        const max = Math.max(1, ...filas.map(f => f[1]));
        for (const [nombre, valor, color, etiqueta] of filas) {
            const r = clonar("tplBarra");
            r.querySelector("span").textContent = nombre;
            r.querySelector("b").textContent = etiqueta ?? valor;
            const bar = r.querySelector(".pp-track div");
            bar.style.width = 100 * valor / max + "%";
            bar.style.background = color;
            d.append(r);
        }
        return d;
    }
    function generar() {
        const a = $("desde").value, b = $("hasta").value;
        if (!a || !b || a > b || a < "2026-08-20") {
            alert("Selecciona un Período Válido.");
            return false;
        }
        const ordenes = [...obtenerOrdenes(), ...HISTORIAL_DEMO].filter(o => o.fecha >= a && o.fecha <= b);
        const productos = obtenerTodosProductos(), mapa = new Map(), dias = new Map();
        let total = 0, cantidades = [0, 0, 0];
        for (const o of ordenes)
            for (const i of o.items) {
                const n = Number(i.cantidad) || 0, v = n * (Number(i.precio) || 0), prod = productos.find(p => String(p.id) === String(i.productoId)) || productos.find(p => normal(p.nombre) === normal(i.nombre)), nombre = prod?.nombre || i.nombre || "Producto " + i.productoId, k = estados.indexOf(o.estado);
                if (k < 0)
                    continue;
                cantidades[k] += n;
                if (k === 2) {
                    total += v;
                    dias.set(o.fecha, (dias.get(o.fecha) || 0) + v);
                }
                const key = String(prod?.id ?? i.productoId ?? nombre), x = mapa.get(key) || {
                    nombre, n: [0, 0, 0], v: 0, imagen: prod?.imagen, categoria: prod?.categoria || i.categoria || "Otros"
                };
                x.n[k] += n;
                if (k === 2)
                    x.v += v;
                mapa.set(key, x);
            }
        $("periodo").textContent = `Desde ${formatearFecha(a)} hasta ${formatearFecha(b)}`;

        const neto = Math.round(total / 1.19);

        $("ingresosBrutos").textContent = clp(total);
        $("ingresosNetos").textContent = clp(neto);
        $("ivaReporte").textContent = "IVA (19%): " + clp(total - neto);
        $("totalPeluches").textContent = suma(cantidades);

        const donut = $("graficoEstados"), ring = donut.querySelector(".pp-donut");
        donut.querySelectorAll(".pp-legend").forEach(fila => fila.remove());

        const sum = suma(cantidades), p1 = sum ? cantidades[0] / sum * 100 : 0, p2 = sum ? (cantidades[0] + cantidades[1]) / sum * 100 : 0;
        ring.style.background = sum ? `conic-gradient(${colores[0]} 0 ${p1}%,${colores[1]} ${p1}% ${p2}%,${colores[2]} ${p2}% 100%)` : "#eadfd8";
        ring.querySelector("strong").textContent = sum;
        estados.forEach((e, i) => {
            const l = clonar("tplLeyenda");
            l.querySelector("i").style.background = colores[i];
            l.querySelector("span").textContent = e;
            l.querySelector("b").textContent = cantidades[i];
            donut.append(l);
        });

        barras("graficoCategorias", categorias.map(([id, label], i) => [label, [...mapa.values()].filter(x => x.categoria === id).reduce((s, x) => s + x.n[2], 0), ["#b99acb", "#e4bd75", "#8eb5ce", "#dca4ae"][i]]));
        barras("graficoFechas", [...dias].sort().map(([fecha, v]) => [fecha.slice(8) + "/" + fecha.slice(5, 7), v, "#b58b72", clp(v)]));
        cantidades.forEach((cantidad, i) => $("cantidad" + i).textContent = cantidad);
        $("ordenesEntregadas").textContent = ordenes.filter(o => o.estado === "Entregada").length;
        resumenProductos = [...mapa.values()].sort((a, b) => suma(b.n) - suma(a.n));
        mostrarProductos();
        return true;
    }
    function mostrarProductos() {
        const q = normal($("buscarProducto").value), cat = $("categoriaReporte").value, estado = $("estadoReporte").value, root = $("grafico");
        root.replaceChildren();
        const grupos = [...categorias];
        if (resumenProductos.some(x => !categorias.some(([id]) => id === x.categoria)))
            grupos.push(["Otros", "Otros"]);
        for (const [id, label] of grupos) {
            if (cat && cat !== id)
                continue;
            const col = clonar("tplCategoria");
            col.querySelector("h3").textContent = label;
            const lista = resumenProductos.filter(x => x.categoria === id && normal(x.nombre).includes(q) && (estado === "" || x.n[Number(estado)] > 0));
            if (!lista.length)
                col.append(nodo("p", "Sin resultados", "pp-empty"));
            for (const x of lista) {
                const d = clonar("tplProducto"), img = d.querySelector("img");
                if (x.imagen)
                    img.src = x.imagen;
                else
                    img.remove();
                d.querySelector("strong").textContent = x.nombre;
                d.querySelectorAll(".pp-product-states span").forEach((s, i) => s.textContent = estados[i] + ": " + x.n[i]);
                d.querySelector("small").textContent = "Ingresos: " + clp(x.v);
                col.append(d);
            }
            root.append(col);
        }
    }
    ["buscarProducto", "categoriaReporte", "estadoReporte"].forEach(id => $(id).addEventListener("input", mostrarProductos));
    $("mes").onchange = () => {
        mes();
        generar();
    };
    $("filtros").onsubmit = e => {
        e.preventDefault();
        generar();
    };
    $("pdf").onclick = () => {
        if (generar())
            window.print();
    };
    mes();
    generar();
    document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => {
        for (const id of ["reporte", "usuarios"])
            $(id).hidden = id !== b.dataset.tab;
        document.querySelector(".pp-switch").dataset.active = b.dataset.tab;
        document.querySelectorAll("[data-tab]").forEach(t => t.setAttribute("aria-pressed", String(t === b)));
        if (b.dataset.tab === "usuarios")
            listar();
        else
            generar();
    });

    // --Usuarios--
    const logo = "../../PeluAssets/Iconos/Logo.png", roles = { user: "Usuario", admin: "Administrador", vendedor: "Vendedor" };
    const cuentas = () => {
        const lista = JSON.parse(localStorage.getItem("usuariosDB") || "[]");
        return [...new Map(lista.map(u => [normal(u.correo), u])).values()];
    };
    const el = (tag, txt, cls) => {
        const e = document.createElement(tag);
        if (txt !== undefined)
            e.textContent = txt;
        if (cls)
            e.className = cls;
        return e;
    };
    function avatar(img, u) {
        img.src = u.foto || logo;
        img.onerror = () => {
            img.onerror = null;
            img.src = logo;
        };
    }
    function listar() {
        const lista = cuentas(), q = $("buscarUsuario").value.toLowerCase();
        $("listaUsuarios").replaceChildren();
        for (const u of lista.filter(u => (u.nombre + " " + (roles[u.rol] || u.rol)).toLowerCase().includes(q))) {
            const row = clonar("tplUsuario");
            avatar(row.querySelector("img"), u);
            row.querySelector("strong").textContent = u.nombre;
            row.children[1].lastElementChild.textContent = roles[u.rol] || u.rol;
            row.querySelector("button").onclick = () => detalle(u.correo);
            $("listaUsuarios").append(row);
        }
        if (!$("listaUsuarios").children.length)
            $("listaUsuarios").textContent = "No hay usuarios para mostrar.";
    }
    function detalle(correo) {
        const u = cuentas().find(x => x.correo === correo);
        if (!u)
            return;
        avatar($("fotoDetalle"), u);
        $("nombreDetalle").textContent = u.nombre;
        $("rolDetalle").textContent = roles[u.rol] || u.rol;
        $("correoDetalle").textContent = "Correo: " + u.correo;
        $("bioDetalle").textContent = "Biografía: " + (u.biografia || "Sin biografía");
        const f = $("editarUsuario"), fields = { nombre: $("editarNombre"), correo: $("editarCorreo"), biografia: $("editarBio"), contrasena: $("editarClave") }, r = $("editarRol"), msg = $("mensajeEdicion");
        fields.nombre.value = u.nombre;
        fields.correo.value = u.correo;
        fields.biografia.value = u.biografia || "";
        fields.contrasena.value = "";
        r.value = u.rol;
        msg.textContent = "";
        f.onsubmit = e => {
            e.preventDefault();
            const lista = cuentas(), i = lista.findIndex(x => x.correo === correo), nombre = fields.nombre.value.trim(), nuevoCorreo = fields.correo.value.trim().toLowerCase();
            if (i < 0 || !nombre || lista.some((x, k) => k !== i && (x.correo.toLowerCase() === nuevoCorreo || x.nombre.toLowerCase() === nombre.toLowerCase()))) {
                msg.textContent = "Nombre o correo inválido o repetido.";
                return;
            }
            const activo = obtenerUsuarioActivo();
            if (activo?.correo === correo && r.value !== "admin") {
                msg.textContent = "No puedes quitar tu propio rol administrador.";
                return;
            }
            const nuevo = {
                ...lista[i], nombre, correo: nuevoCorreo, biografia: fields.biografia.value.trim(), rol: r.value, contrasena: fields.contrasena.value || lista[i].contrasena
            };
            try {
                localStorage.setItem("usuariosDB", JSON.stringify(lista.map((x, k) => k === i ? nuevo : x)));
                if (activo?.correo === correo)
                    localStorage.setItem("usuarioLogueado", JSON.stringify(nuevo));
                const ordenes = obtenerOrdenes();
                if (nuevoCorreo !== correo)
                    localStorage.setItem("ordenesDB", JSON.stringify(ordenes.map(o => o.correo === correo ? { ...o, correo: nuevoCorreo } : o)));
                listar();
                detalle(nuevoCorreo);
            }
            catch (err) {
                msg.textContent = "No se pudieron guardar todos los cambios.";
            }
        };
        const historial = $("historialDetalle");
        historial.replaceChildren();
        const ordenes = obtenerOrdenes().filter(o => String(o.correo || "").toLowerCase() === u.correo.toLowerCase());
        if (!ordenes.length)
            historial.append(el("p", "Sin compras registradas."));
        for (const o of ordenes) {
            const card = clonar("tplOrden");
            card.querySelector("strong").textContent = "Orden #" + o.id + " · " + o.estado;
            card.querySelector("p").textContent = o.fecha;
            for (const i of o.items)
                card.append(el("div", (i.nombre || "Producto " + i.productoId) + " × " + i.cantidad + " · " + clp(i.precio * i.cantidad)));
            historial.append(card);
        }
        if (!$("detalleUsuario").open)
            $("detalleUsuario").showModal();
    }
    $("cerrarDetalle").onclick = () => $("detalleUsuario").close();
    $("buscarUsuario").oninput = listar;
    window.addEventListener("storage", e => {
        if (e.key === "ordenesDB" || e.key === "productosDB")
            generar();
        if (e.key === "usuariosDB")
            listar();
    });
    window.addEventListener("focus", () => generar());
    $("crearUsuario").onsubmit = e => {
        e.preventDefault();
        const lista = JSON.parse(localStorage.getItem("usuariosDB") || "[]"), nombre = $("nuevoNombre").value.trim(), correo = $("nuevoCorreo").value.trim().toLowerCase();
        if (!nombre || lista.some(u => u.correo.toLowerCase() === correo || u.nombre.toLowerCase() === nombre.toLowerCase())) {
            $("mensajeUsuario").textContent = "Nombre o correo inválido o repetido.";
            return;
        }
        lista.push({ nombre, correo, contrasena: $("nuevaClave").value, rol: $("nuevoRol").value });
        localStorage.setItem("usuariosDB", JSON.stringify(lista));
        $("crearUsuario").reset();
        $("mensajeUsuario").textContent = "Usuario creado sin cambiar la sesión.";
        listar();
    };
    listar();
});
