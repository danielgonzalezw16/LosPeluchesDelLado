// PeluJavas/api.js
const API_URLS = {
    AUTH: "http://localhost:8082/auth",
    ORDEN: "http://localhost:8084/api/v1/ordenes",
    PRODUCTOS: "http://localhost:8086/api/v1/productos"
};

// Decodifica el payload del JWT para extraer username y rol sin librerías externas
function parseJwt(token) {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join('')
        );
        return JSON.parse(jsonPayload);
    } catch (e) {
        return null;
    }
}

function guardarTokens(authData) {
    localStorage.setItem("accessToken", authData.accessToken);
    localStorage.setItem("refreshToken", authData.refreshToken);

    const payload = parseJwt(authData.accessToken);
    if (payload) {
        // Ajusta "role" o "roles" según el claim exacto que emita JwtUtil en ms-auth
        const rawRole = (payload.role || payload.roles || "USER").toString().toUpperCase();
        const rolNormalizado = rawRole.includes("ADMIN") ? "admin"
            : rawRole.includes("VENDEDOR") ? "vendedor"
            : "cliente";

        const usuario = {
            nombre: payload.sub || "Usuario",
            correo: payload.sub || "usuario@pastel.cl",
            rol: rolNormalizado
        };
        localStorage.setItem("usuarioLogueado", JSON.stringify(usuario));
    }
}

async function renovarToken() {
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) return false;

    const resp = await fetch(`${API_URLS.AUTH}/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken })
    });

    if (!resp.ok) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("usuarioLogueado");
        return false;
    }

    const json = await resp.json();
    if (json.success && json.data) {
        guardarTokens(json.data);
        return true;
    }
    return false;
}

async function apiFetch(url, options = {}, reintento = true) {
    const token = localStorage.getItem("accessToken");
    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {})
    };
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const resp = await fetch(url, { ...options, headers });

    if (resp.status === 401 && reintento) {
        const renovado = await renovarToken();
        if (renovado) {
            return apiFetch(url, options, false);
        }
    }

    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || data.success === false) {
        throw new Error(data.message || `Error HTTP ${resp.status}`);
    }
    return data;
}

// ==========================================
// SERVICIOS EXPUESTOS PARA EL FRONTEND
// ==========================================
const BackendAPI = {
    // 1. AUTENTICACIÓN (ms-auth)
    async login(username, password) {
        const res = await apiFetch(`${API_URLS.AUTH}/login`, {
            method: "POST",
            body: JSON.stringify({ username, password })
        }, false);
        guardarTokens(res.data);
        return res;
    },

    async register(username, password) {
        const res = await apiFetch(`${API_URLS.AUTH}/register`, {
            method: "POST",
            body: JSON.stringify({ username, password })
        }, false);
        guardarTokens(res.data);
        return res;
    },

    // 2. PRODUCTOS (ms-productos)
    async listarProductos() {
        const res = await apiFetch(API_URLS.PRODUCTOS, { method: "GET" });
        // Mapea Productos (backend) -> estructura que usan tus tarjetas HTML
        return (res.data || []).map(p => ({
            id: p.id,
            nombre: p.nombre,
            stock: p.cantidad,
            categoria: p.categoria,
            precio: p.precio,
            descripcion: p.detalle,
            imagen: "../../PeluAssets/Iconos/Logo.png",
            detalle: "#"
        }));
    },

    async crearProducto(prod) {
        return apiFetch(API_URLS.PRODUCTOS, {
            method: "POST",
            body: JSON.stringify({
                nombre: prod.nombre,
                cantidad: Number(prod.stock),
                categoria: prod.categoria,
                precio: Number(prod.precio),
                detalle: prod.descripcion || prod.nombre
            })
        });
    },

    async actualizarProducto(id, prod) {
        return apiFetch(`${API_URLS.PRODUCTOS}/${id}`, {
            method: "PUT",
            body: JSON.stringify({
                nombre: prod.nombre,
                cantidad: Number(prod.stock),
                categoria: prod.categoria,
                precio: Number(prod.precio),
                detalle: prod.descripcion || prod.nombre
            })
        });
    },

    async eliminarProducto(id) {
        return apiFetch(`${API_URLS.PRODUCTOS}/${id}`, { method: "DELETE" });
    },

    // 3. ÓRDENES (ms-orden)
    async listarOrdenes() {
        const res = await apiFetch(API_URLS.ORDEN, { method: "GET" });
        return res.data || [];
    },

    async crearOrden({ fecha, nombreCliente, estado = "PAGADA", total }) {
        return apiFetch(API_URLS.ORDEN, {
            method: "POST",
            body: JSON.stringify({ fecha, nombreCliente, estado, total: Number(total) })
        });
    },

    async actualizarOrden(id, ordenDto) {
        return apiFetch(`${API_URLS.ORDEN}/${id}`, {
            method: "PUT",
            body: JSON.stringify(ordenDto)
        });
    },

    async eliminarOrden(id) {
        return apiFetch(`${API_URLS.ORDEN}/${id}`, { method: "DELETE" });
    }
};