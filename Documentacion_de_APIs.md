# Documentación de APIs

**Proyecto:** Pastel Plushes
**Asignatura:** DSY1104 Desarrollo Fullstack II
**Fecha:** 11 de diciembre de 2026

Este documento describe las APIs que usa el frontend. Los datos salen del archivo `api.js` y del resto del código del frontend. Lo que depende del código del backend y no se puede confirmar desde el frontend está marcado como **[VERIFICAR EN SWAGGER]**.

---

## 1. Convenciones generales

| Aspecto | Detalle |
| :--- | :--- |
| Formato | JSON en solicitud y respuesta |
| Encabezados | `Content-Type: application/json` y, si hay token guardado, `Authorization: Bearer <accessToken>` |
| Envoltorio de respuesta | `{ "success": boolean, "message": texto, "data": ... }` |
| Manejo de error en el front | Si la respuesta HTTP no es correcta o `success` es `false`, se lanza un error con el texto de `message` (o "Error HTTP" más el código) |
| Token vencido | Ante una respuesta 401 se llama una vez a `/auth/refresh` y se repite la solicitud original |

### URL base de cada servicio

| Servicio | URL base | Puerto |
| :--- | :--- | :--- |
| Autenticación | `http://localhost:8082/auth` | 8082 |
| Órdenes | `http://localhost:8084/api/v1/ordenes` | 8084 |
| Productos | `http://localhost:8086/api/v1/productos` | 8086 |

---

## 2. Servicio de autenticación

### 2.1 POST /auth/register

Crea una cuenta nueva y devuelve los tokens.

Cuerpo de la solicitud:

```json
{ "username": "texto", "password": "texto" }
```

Respuesta correcta, dentro de `data`:

```json
{ "accessToken": "texto", "refreshToken": "texto" }
```

Nota: el frontend valida y recoge un correo electrónico en el formulario, pero no lo envía en esta solicitud.

### 2.2 POST /auth/login

Inicia sesión.

Cuerpo de la solicitud:

```json
{ "username": "texto", "password": "texto" }
```

Respuesta correcta: igual a la del registro. Si falla, el front muestra el texto de `message` en la caja de error del formulario.

### 2.3 POST /auth/refresh

Entrega un nuevo par de tokens a partir del token de renovación.

Cuerpo de la solicitud:

```json
{ "refreshToken": "texto" }
```

Respuesta correcta: `data` con `accessToken` y `refreshToken`. Si la respuesta no es correcta, el frontend borra `accessToken`, `refreshToken` y `usuarioLogueado`.

### 2.4 Datos que el frontend lee del token

El frontend decodifica el cuerpo del `accessToken` y usa:

| Campo del token | Uso |
| :--- | :--- |
| `sub` | Nombre de usuario (se guarda como nombre y como correo de la sesión) |
| `role` o `roles` | Se convierte a mayúsculas: si contiene ADMIN, el rol es `admin`; si contiene VENDEDOR, `vendedor`; en cualquier otro caso, `cliente` |

---

## 3. Servicio de productos

Todas las llamadas envían el token Bearer.

### 3.1 GET /api/v1/productos

Lista todos los productos. `data` es una lista de objetos con este formato:

```json
{
  "id": 1,
  "nombre": "texto",
  "cantidad": 10,
  "categoria": "Anime",
  "precio": 26500,
  "detalle": "texto"
}
```

El frontend los transforma así para sus tarjetas:

| Campo del backend | Campo del frontend |
| :--- | :--- |
| id | id |
| nombre | nombre |
| cantidad | stock |
| categoria | categoria |
| precio | precio |
| detalle | descripcion |
| (no existe) | imagen, fijada al logo del sitio |
| (no existe) | detalle, fijado a `#` |

### 3.2 POST /api/v1/productos

Crea un producto.

```json
{
  "nombre": "texto",
  "cantidad": 10,
  "categoria": "Anime",
  "precio": 26500,
  "detalle": "texto"
}
```

`cantidad` y `precio` se envían como números. Si no hay descripción, `detalle` toma el nombre del producto.

### 3.3 PUT /api/v1/productos/{id}

Actualiza un producto. El cuerpo es el mismo de la creación.

### 3.4 DELETE /api/v1/productos/{id}

Elimina un producto. No lleva cuerpo.

---

## 4. Servicio de órdenes

Todas las llamadas envían el token Bearer.

### 4.1 GET /api/v1/ordenes

Lista las órdenes. `data` es una lista.

### 4.2 POST /api/v1/ordenes

Crea una orden.

```json
{
  "fecha": "2026-12-11",
  "nombreCliente": "texto",
  "estado": "PAGADA",
  "total": 54500
}
```

Si no se indica `estado`, se envía `PAGADA`. `total` se envía como número. Esta solicitud no incluye los productos de la orden.

### 4.3 PUT /api/v1/ordenes/{id}

Actualiza una orden. El frontend envía como cuerpo el objeto que recibe, sin transformarlo. **[VERIFICAR EN SWAGGER]** los campos que acepta el servicio.

### 4.4 DELETE /api/v1/ordenes/{id}

Elimina una orden.

---

## 5. Códigos de respuesta

Del frontend solo se puede confirmar este comportamiento:

| Código | Qué hace el frontend |
| :--- | :--- |
| 401 | Intenta renovar el token una vez y repite la solicitud |
| Cualquier otro código fuera de 200 a 299 | Lanza un error con el `message` recibido |

Los demás códigos que devuelve cada servicio (por ejemplo, para datos inválidos, recurso inexistente o falta de permisos) deben tomarse de Swagger. **[VERIFICAR EN SWAGGER]**

---

## 6. Swagger

La pauta exige mostrar los endpoints en Swagger. Antes de la entrega hay que agregar a este documento:

1. La URL de Swagger de cada uno de los tres servicios. **[COMPLETAR]**
2. Una captura de pantalla por servicio con sus endpoints a la vista. **[COMPLETAR]**
3. Los códigos de respuesta reales de cada endpoint, tomados de esas capturas. **[COMPLETAR]**

---

## 7. APIs externas

| Servicio | Solicitud | Uso |
| :--- | :--- | :--- |
| PokéAPI | `GET https://pokeapi.co/api/v2/pokemon?limit=24&offset=N` | Lista paginada de la Pokédex |
| PokéAPI | `GET https://pokeapi.co/api/v2/pokemon/{número o nombre}` | Ficha de un Pokémon |
| PokéAPI | `GET https://pokeapi.co/api/v2/pokemon-species/{número o nombre}` | Descripción y nombre en español |
| Jikan | `GET https://api.jikan.moe/v4/anime?q=jujutsu%20kaisen&limit=2` | Tarjetas de anime |
| AniList | `POST https://graphql.anilist.co` con una consulta GraphQL | Imágenes de personajes para las noticias de anime, y respaldo de Jikan |
| Open-Meteo | `GET https://api.open-meteo.com/v1/forecast?latitude=-33.52&longitude=-70.60&current=temperature_2m,weather_code,is_day&timezone=America/Santiago` | Temperatura y estado del tiempo en la barra superior |

Todas las llamadas a la Pokédex y a las tarjetas esperan un máximo de 8 segundos. Si fallan, se muestra un mensaje y el resto de la página sigue funcionando.

### Archivos JSON propios

Las páginas de Sonic y Snoopy leen `datos/sonic.json` y `datos/snoopy.json`. Cada elemento tiene los campos `nombre`, `imagen`, `dato` y `enlace`.
