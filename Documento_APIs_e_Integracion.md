# Documento APIs e Integración

**Proyecto:** Pastel Plushes
**Asignatura:** DSY1104 Desarrollo Fullstack II
**Fecha:** 11 de diciembre de 2026

Este documento explica cómo se conectan el frontend y el backend, qué parte ya está integrada, qué diferencias existen entre ambos lados y qué falta para cerrar la integración. Las rutas y los campos de cada servicio están en la Documentación de APIs.

---

## 1. Arquitectura

```
Navegador (HTML, CSS, JS, Bootstrap)
        |
        |  api.js (BackendAPI)
        |
        +--> ms-auth       http://localhost:8082/auth
        +--> ms-productos  http://localhost:8086/api/v1/productos
        +--> ms-orden      http://localhost:8084/api/v1/ordenes

Navegador (localStorage)
        |
        +--> catálogo, carrito, historial, órdenes, cuentas locales

Servicios externos: PokéAPI, Jikan, AniList, Open-Meteo
```

Todo el acceso a los servicios propios pasa por el objeto `BackendAPI` del archivo `api.js`. Ese objeto concentra la construcción de las solicitudes, el manejo de tokens y la lectura de errores.

---

## 2. Flujo de autenticación

1. El usuario envía el formulario de inicio de sesión. La función `loginUsuario` llama a `BackendAPI.login`.
2. `BackendAPI.login` hace `POST /auth/login` con usuario y contraseña.
3. Si la respuesta es correcta, `guardarTokens` guarda `accessToken` y `refreshToken` en el almacenamiento del navegador.
4. `guardarTokens` decodifica el token con `parseJwt`, calcula el rol y guarda `usuarioLogueado` con nombre, correo y rol.
5. El usuario pasa a la página de inicio. `permisos.js` lee `usuarioLogueado` para decidir qué páginas y elementos mostrar.
6. En cada solicitud posterior, `apiFetch` agrega el encabezado `Authorization: Bearer <accessToken>`.
7. Si el servidor responde 401, `apiFetch` llama a `renovarToken`, que hace `POST /auth/refresh`. Si funciona, guarda los tokens nuevos y repite la solicitud una sola vez. Si falla, borra tokens y sesión.
8. Al recargar la página, `usuarioLogueado` y los tokens siguen en el almacenamiento, por lo que la sesión continúa.

---

## 3. Mapa de datos entre frontend y backend

### Producto

| Frontend | Backend | Observación |
| :--- | :--- | :--- |
| stock | cantidad | `listarProductos` hace el cambio de nombre |
| descripcion | detalle | Igual |
| imagen | no existe | El front la fija al logo del sitio |
| marca, genero | no existen | El catálogo local las usa para los filtros |
| eliminado | no existe | El front hace eliminación lógica; el backend elimina el registro |

### Orden

| Frontend (orden local) | Backend | Observación |
| :--- | :--- | :--- |
| cliente | nombreCliente | |
| fecha | fecha | |
| estado: Pendiente, En preparación, Entregada | estado: PAGADA por defecto | Los conjuntos de valores no coinciden |
| items (producto, cantidad, precio) | no existe | La creación de orden envía solo el total |
| correo, metodoPago, entrega | no existen | |

### Usuario y sesión

| Frontend | Origen | Observación |
| :--- | :--- | :--- |
| nombre | `sub` del token | |
| correo | `sub` del token | Es el nombre de usuario, no un correo real |
| rol | `role` o `roles` del token | Valores posibles: admin, vendedor, cliente |

---

## 4. Estado de la integración por funcionalidad

| Funcionalidad | Fuente de datos hoy | Endpoint disponible | Integrada |
| :--- | :--- | :--- | :--- |
| Registro | Backend | POST /auth/register | Sí |
| Inicio de sesión | Backend | POST /auth/login | Sí |
| Renovación de token | Backend | POST /auth/refresh | Sí |
| Cerrar sesión | Navegador | No aplica | Parcial |
| Listar productos (catálogo) | localStorage | GET /productos | No |
| Agregar producto (admin) | localStorage | POST /productos | No |
| Editar producto | No existe pantalla | PUT /productos/{id} | No |
| Eliminar producto (admin) | localStorage | DELETE /productos/{id} | No |
| Descontar stock al comprar | localStorage | PUT /productos/{id} | No |
| Crear orden al pagar | localStorage | POST /ordenes | No |
| Listar órdenes (vendedor) | localStorage | GET /ordenes | No |
| Cambiar estado de orden | localStorage | PUT /ordenes/{id} | No |
| Eliminar orden | No existe pantalla | DELETE /ordenes/{id} | No |
| Reporte de ventas | localStorage | GET /ordenes | No |
| Gestión de usuarios (admin) | localStorage | No hay endpoint documentado | No |
| Edición de perfil | localStorage | No hay endpoint documentado | No |

Las funciones `listarProductos`, `crearProducto`, `actualizarProducto`, `eliminarProducto`, `listarOrdenes`, `crearOrden`, `actualizarOrden` y `eliminarOrden` existen en `api.js`, pero en los archivos revisados ninguna pantalla las llama.

---

## 5. Diferencias detectadas y cómo corregirlas

| N° | Diferencia | Dónde | Efecto | Corrección propuesta |
| :--- | :--- | :--- | :--- | :--- |
| 1 | El token produce el rol `cliente`, pero `permisos.js` solo define `user`. | `api.js`, `permisos.js` | Un cliente autenticado por el backend queda sin permisos. | Usar el mismo nombre en ambos archivos. Lo más simple es que `guardarTokens` devuelva `user`. |
| 2 | Cerrar sesión borra `usuarioLogueado` pero deja `accessToken` y `refreshToken`. | `PeluEditarPerfil.js` | El token sigue guardado después de salir. | Borrar también ambos tokens al cerrar sesión. |
| 3 | El correo de la sesión es el nombre de usuario. | `api.js` | El carrito, el historial y los avisos se identifican con un valor que no es un correo. Si luego se cambia el nombre, se pierden. | Usar un identificador estable de la cuenta, o hacer que el backend devuelva el correo. |
| 4 | El registro valida un correo, pero no lo envía. | `PeluPrincipalAction.js` | El correo queda solo en el navegador. | Agregar el campo `email` al cuerpo y al servicio. |
| 5 | Los estados de orden difieren entre front y backend. | `datos.js`, `api.js` | Un cambio de estado en un lado no se entiende en el otro. | Definir un conjunto único de estados y usarlo en ambos lados. |
| 6 | `crearOrden` no envía los productos. | `api.js` | El backend no sabe qué se compró y el reporte por producto no se puede armar desde allí. | Ampliar el modelo de orden con una lista de ítems. |
| 7 | Las imágenes del backend no existen. | `api.js` | Todos los productos traídos del backend muestran el logo. | Agregar un campo `imagen` al producto del backend. |
| 8 | Las cuentas locales guardan la contraseña en texto plano. | `datos.js`, `PeluEditarPerfil.js` | Cualquiera con acceso al navegador puede leerlas. | Dejar toda la gestión de cuentas en el servicio de autenticación y eliminar `usuariosDB`. |
| 9 | Las restricciones por rol existen solo en el navegador. | `permisos.js` | Se pueden saltar desde la consola. | Validar el rol también en cada endpoint del backend. **[VERIFICAR EN BACKEND]** |
| 10 | Las URL usan `localhost`. | `api.js` | Desde GitHub Pages, el navegador de otra persona no encuentra el backend. | Pasar las URL a una variable de configuración y desplegar los servicios. |
| 11 | Los archivos JSON de Sonic y Snoopy se leen desde `datos/`. | `PeluApis.js` | Si los archivos están en la raíz del proyecto, las curiosidades no cargan. | Confirmar que existan en la carpeta `datos/`. |
| 12 | El token no se revisa al cargar cada página. | `permisos.js` | Una sesión con token vencido sigue pareciendo activa hasta la primera llamada protegida. | Revisar la fecha de expiración del token al cargar. |

---

## 6. Manejo de errores

| Situación | Comportamiento actual |
| :--- | :--- |
| El servicio no responde | La llamada falla y el formulario muestra el mensaje del error |
| Respuesta con `success: false` | Se muestra el `message` recibido |
| 401 con token de renovación válido | Se renueva y se repite la solicitud, sin que el usuario lo note |
| 401 con token de renovación inválido | Se borran tokens y sesión |
| Una API externa tarda más de 8 segundos | Se muestra un mensaje de error en la sección afectada |

---

## 7. CORS

Como el frontend se abre desde un origen distinto al de los servicios (GitHub Pages o un archivo local contra `localhost` con otros puertos), cada servicio debe permitir ese origen. Si no lo hace, el navegador bloquea las llamadas aunque el servicio funcione. **[VERIFICAR EN BACKEND]**

---

## 8. Plan para completar la integración

Orden sugerido, de menor a mayor esfuerzo:

1. Corregir las diferencias 1 y 2 (rol y cierre de sesión).
2. Mostrar el catálogo con `listarProductos` y quitar la lectura de `productosDB`.
3. Conectar el panel del administrador con `crearProducto` y `eliminarProducto`.
4. Unificar los estados de orden y ampliar la orden con ítems (diferencias 5 y 6).
5. Crear la orden con `crearOrden` al procesar la venta y descontar el stock con `actualizarProducto`.
6. Listar las órdenes del vendedor con `listarOrdenes` y cambiar el estado con `actualizarOrden`.
7. Hacer que el reporte lea las órdenes del backend.
8. Mover la gestión de cuentas y perfiles al servicio de autenticación.
9. Agregar las capturas de Swagger a la Documentación de APIs.

Cada paso se puede probar por separado desde Swagger antes de tocar la pantalla.
