document.addEventListener("DOMContentLoaded", () => {
    const $ = id => document.getElementById(id);
    let usuario = obtenerUsuarioActivo();
    if (!usuario) {
        location.replace("PeluIniciar.html");
        return;
    }

    const normal = valor => String(valor || "").trim().toLowerCase();
    const logo = "../../PeluAssets/Iconos/Logo.png";
    const roles = { user: "Usuario", admin: "Administrador", vendedor: "Vendedor" };
    const mensaje = $("mensajePerfil");
    let fotoNueva = null;

    function mostrarPerfil() {
        $("perfilNombre").textContent = usuario.nombre;
        $("perfilCorreo").textContent = usuario.correo;
        $("perfilRol").textContent = roles[usuario.rol] || usuario.rol;
        $("perfilBio").textContent = usuario.biografia || "Sin biografía";
        $("fotoVista").src = usuario.foto || logo;
    }

    function informar(texto, error = false) {
        mensaje.textContent = texto;
        mensaje.dataset.error = String(error);
    }

    $("fotoVista").onerror = () => {
        $("fotoVista").onerror = null;
        $("fotoVista").src = logo;
    };
    mostrarPerfil();
    $("salirPerfil").onclick = () => {
        localStorage.removeItem("usuarioLogueado");
        location.href = "../../index.html";
    };

    if (!tienePermiso("editar_perfil")) {
        informar("La edición de perfil no está disponible para este rol.");
        return;
    }

    $("editarPerfil").hidden = false;
    $("nombrePerfil").value = usuario.nombre;
    $("correoPerfil").value = usuario.correo;
    $("bioPerfil").value = usuario.biografia || "";

    // --Foto--
    function leerFoto(archivo) {
        if (!["image/png", "image/jpeg", "image/webp"].includes(archivo.type) || archivo.size > 1048576)
            return Promise.reject(new Error("Selecciona una imagen PNG, JPG o WebP de hasta 1 MB."));
        return new Promise((resolver, rechazar) => {
            const lector = new FileReader();
            lector.onload = () => resolver(lector.result);
            lector.onerror = () => rechazar(new Error("No se pudo leer la imagen."));
            lector.readAsDataURL(archivo);
        });
    }

    $("fotoPerfil").onchange = async () => {
        const archivo = $("fotoPerfil").files[0];
        fotoNueva = null;
        $("fotoPrevia").hidden = true;
        if (!archivo) return;
        try {
            fotoNueva = await leerFoto(archivo);
            $("fotoPrevia").src = fotoNueva;
            $("fotoPrevia").hidden = false;
            informar("");
        } catch (error) {
            $("fotoPerfil").value = "";
            informar(error.message, true);
        }
    };

    // --Guardar--
    $("editarPerfil").onsubmit = async evento => {
        evento.preventDefault();
        const campo = evento.submitter?.value;
        if (!["foto", "nombre", "biografia", "correo", "clave"].includes(campo)) return;
        
        const clave = $("clavePerfil").value;
        const confirmacion = $("confPerfil").value;
        try {
            const lista = JSON.parse(localStorage.getItem("usuariosDB") || "[]");
            const indice = lista.findIndex(cuenta => normal(cuenta.correo) === normal(usuario.correo));
            if (indice < 0) throw new Error("Cuenta no encontrada.");
            const cuenta = lista[indice];
            const nombre = campo === "nombre" ? $("nombrePerfil").value.trim() || cuenta.nombre : cuenta.nombre;
            const correo = campo === "correo" ? normal($("correoPerfil").value) : cuenta.correo;
            if (campo === "correo" && (!correo || !$("correoPerfil").validity.valid))
                throw new Error("Correo inválido.");
            if (campo === "nombre" && nombre !== cuenta.nombre && !/^[\p{L}\p{N} _-]+$/u.test(nombre))
                throw new Error("Nombre inválido.");
            if (campo === "nombre" && normal(nombre) !== normal(cuenta.nombre) &&
                lista.some((otra, i) => i !== indice && normal(otra.nombre) === normal(nombre)))
                throw new Error("Nombre ya utilizado.");
            if (campo === "correo" && correo !== normal(cuenta.correo) &&
                lista.some((otra, i) => i !== indice && normal(otra.correo) === correo))
                throw new Error("Correo ya utilizado.");
            if (campo === "clave") {
                if ($("actualPerfil").value !== cuenta.contrasena || clave !== confirmacion || clave.length < 6)
                    throw new Error("Revisa la contraseña actual, confirmación y mínimo de 6 caracteres.");
            }
            const archivo = $("fotoPerfil").files[0];
            if (campo === "foto" && !archivo) throw new Error("Selecciona una imagen.");
            const foto = campo === "foto" ? await leerFoto(archivo) : cuenta.foto || "";
            const nuevo = { ...cuenta, nombre, correo, foto,
                biografia: campo === "biografia" ? $("bioPerfil").value.trim() : cuenta.biografia, contrasena: campo === "clave" ? clave : cuenta.contrasena };
            const cambios = new Map();
            if (correo !== cuenta.correo) {
                const ordenes = obtenerOrdenes();
                cambios.set("ordenesDB", JSON.stringify(ordenes.map(orden =>
                    normal(orden.correo) === normal(cuenta.correo) ? { ...orden, correo } : orden)));
                for (const prefijo of ["carritoPeluches_", "ventasRealizadas_"]) {
                    const anterior = prefijo + cuenta.correo;
                    const destino = prefijo + correo;
                    const datos = localStorage.getItem(anterior);
                    if (datos !== null) {
                        if (localStorage.getItem(destino) !== null)
                            throw new Error("El correo de destino ya tiene datos asociados.");
                        cambios.set(destino, datos);
                        cambios.set(anterior, null);
                    }
                }
            }
            lista[indice] = nuevo;
            cambios.set("usuariosDB", JSON.stringify(lista));
            cambios.set("usuarioLogueado", JSON.stringify(nuevo));
            const respaldo = new Map([...cambios.keys()].map(key => [key, localStorage.getItem(key)]));
            try {
                for (const [key, valor] of cambios)
                    valor === null ? localStorage.removeItem(key) : localStorage.setItem(key, valor);
            } catch (error) {
                for (const [key, valor] of respaldo)
                    valor === null ? localStorage.removeItem(key) : localStorage.setItem(key, valor);
                throw error;
            }
            usuario = nuevo;
            mostrarPerfil();
            if (campo === "clave") for (const id of ["actualPerfil", "clavePerfil", "confPerfil"]) $(id).value = "";
            if (campo === "foto") { $("fotoPerfil").value = ""; $("fotoPrevia").hidden = true; fotoNueva = null; }
            if (campo === "nombre") $("nombrePerfil").value = nombre;
            if (campo === "correo") $("correoPerfil").value = correo;
            informar("Cambios guardados correctamente.");
            const enlace = document.querySelector(".init_button a");
            if (enlace) enlace.textContent = usuario.rol === "admin" ? `${nombre.split(" ")[0]} | Admin |` : usuario.rol === "vendedor" ? `${nombre.split(" ")[0]} | Vendedor |` : `Hola, ${nombre.split(" ")[0]}`;
        } catch (error) {
            informar(error.message || "No se pudieron guardar los cambios.", true);
        }
    };
});
