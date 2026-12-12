<div align="center">
  <img src="PeluAssets/Iconos/Logo.png" alt="Pastel Plushes" width="180">

  # Pastel Plushes

  **Tienda online de peluches y personajes de colección**  
  Santiago de Chile · Frontend

  ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
  ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
  ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
  ![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.8-7952B3?style=flat-square&logo=bootstrap&logoColor=white)
  ![Vitest](https://img.shields.io/badge/Tests-Vitest-729B1B?style=flat-square&logo=vitest&logoColor=white)

  [Visitar la tienda](https://danielgonzalezw16.github.io/LosPeluchesDelLado/) · [Manual de usuario](manual_de_usuario.md) · [Repositorio](https://github.com/danielgonzalezw16/LosPeluchesDelLado)
</div>

---

## Sobre el proyecto

Pastel Plushes es una tienda web dedicada a la compra y venta de peluches de Pokémon, Snoopy, Sonic y distintas series de anime. El proyecto reúne en un mismo sitio el catálogo, la experiencia de compra del cliente y las herramientas de gestión que utilizan vendedores y administradores.

La interfaz utiliza una estética de colores pastel, imágenes de los personajes y elementos propios de cada colección. Además de la tienda, incorpora noticias, contenido sobre las franquicias y una Pokédex interactiva.

> [!IMPORTANT]
> Este repositorio corresponde exclusivamente al **Frontend**. La versión del frontend aquí documentada utiliza `localStorage` para simular y conservar datos en el navegador.

## Contenido

- [Funcionalidades](#funcionalidades)
- [Roles y permisos](#roles-y-permisos)
- [Tecnologías](#tecnologías)
- [Arquitectura y almacenamiento](#arquitectura-y-almacenamiento)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Pruebas](#pruebas)
- [Consideraciones técnicas](#consideraciones-técnicas)
- [Créditos](#créditos)

## Funcionalidades

### 🛍️ Tienda y catálogo

- Carrusel de inicio con acceso a las colecciones y buscador con sugerencias de categorías.
- Catálogo general y páginas de Pokémon, Snoopy, Sonic y Anime.
- Fichas de producto con imágenes, precios, disponibilidad y detalles.
- Filtros de catálogo y selección de favoritos.
- Precios en pesos chilenos (CLP), con desglose de monto neto e IVA del 19 %.
- Información de sucursales y contacto.

### Cuenta y experiencia de compra

- Registro de clientes, inicio y cierre de sesión.
- Perfil de usuario con edición de datos y fotografía.
- Carrito asociado a la cuenta, selección de artículos, modificación de cantidades y eliminación de productos.
- Despacho a domicilio o retiro en sucursal.
- Formulario de pago y procesamiento simulado de compras.
- Historial de compras, notificaciones y actualización local del inventario.

### Gestión de la tienda

- Consulta de productos, disponibilidad y stock.
- Administración del catálogo: incorporación y eliminación de productos.
- Listado de órdenes con búsqueda y detalle de los artículos y del cliente.
- Actualización del estado de las órdenes: pendiente, en preparación y entregada.
- Reportes por período, ingresos por fecha, ventas por categoría y estado de los productos.
- Gestión de usuarios y consulta de su historial de compras desde el panel administrativo.

### Contenido adicional

| Sección | Descripción |
| --- | --- |
| Noticias | Contenido relacionado con las franquicias presentes en la tienda. |
| Pokédex | Consulta interactiva de Pokémon mediante PokéAPI. |
| Clima | Información meteorológica de Santiago mediante Open-Meteo en cada pestaña. |
| Portafolio | Página complementaria dedicada a Snoopy. |

## Roles y permisos

La navegación y las acciones disponibles cambian según el perfil activo. El archivo [`permisos.js`](permisos.js) centraliza las reglas de acceso de la interfaz.

| Funcionalidad | Invitado | Cliente | Vendedor | Administrador |
| --- | :---: | :---: | :---: | :---: |
| Explorar catálogo y detalles | ✓ | ✓ | ✓ | ✓ |
| Carrito y compras | — | ✓ | — | ✓ |
| Historial personal | — | ✓ | — | ✓ |
| Editar perfil | — | ✓ | ✓ | ✓ |
| Consultar inventario de gestión | — | — | ✓ | ✓ |
| Consultar órdenes y cambiar estados | — | — | ✓ | ✓ |
| Administrar catálogo | — | — | — | ✓ |
| Reportes y gestión de usuarios | — | — | — | ✓ |

Los identificadores utilizados en el código son `invitado`, `user`, `vendedor` y `admin`. Las cuentas nuevas reciben el rol de cliente. Los atributos HTML `data-permiso` y `data-requiere` permiten controlar elementos y páginas según el rol.

## Tecnologías

| Tecnología | Uso dentro del proyecto |
| --- | --- |
| HTML5 | Estructura de páginas, formularios y componentes. |
| CSS3 | Identidad visual y estilos personalizados. |
| JavaScript vanilla | Interacciones, validaciones, catálogo, sesiones y lógica de compra. |
| Bootstrap 5.3.8 | Componentes de interfaz y distribución de contenido, mediante CDN. |
| Web Storage API | Persistencia local de los datos de demostración. |
| Fetch API | Consultas a servicios externos. |
| Vitest y jsdom | Pruebas automatizadas de JavaScript y del DOM. |
| GitHub Pages | Publicación del frontend. |

No se requiere un framework de JavaScript ni un proceso de compilación para abrir la tienda. Node.js y npm se utilizan para las herramientas de pruebas.

### Servicios externos

| Servicio | Uso |
| --- | --- |
| [PokéAPI](https://pokeapi.co/) | Datos, especies e imágenes de Pokémon. |
| [Jikan](https://jikan.moe/) | Consulta de información de anime. |
| [AniList](https://anilist.co/) | Información de anime mediante GraphQL. |
| [Open-Meteo](https://open-meteo.com/) | Temperatura y condiciones meteorológicas. |

## Arquitectura y almacenamiento

```mermaid
flowchart TD
    U[Usuario] --> F[Frontend · Pastel Plushes]
    F --> V[HTML y CSS / Bootstrap]
    F --> J[JavaScript]
    J --> L[(localStorage)]
    J --> A[APIs públicas externas]
    J -. Integración no incluida en esta versión .-> B[Backend · repositorio independiente]
```

La lógica de datos del frontend se concentra principalmente en `PeluJavas/datos.js`. Entre las claves de almacenamiento se encuentran:

| Clave | Contenido |
| --- | --- |
| `usuariosDB` | Usuarios registrados y cuentas iniciales. |
| `usuarioLogueado` | Sesión activa. |
| `productosDB` | Catálogo e inventario local. |
| `categoriasDB` | Categorías del catálogo. |
| `catalogoVersion` | Versión utilizada para migrar el catálogo local. |
| `ordenesDB` | Órdenes de compra. |
| `carritoPeluches_<correo>` | Carrito individual. |
| `ventasRealizadas_<correo>` | Historial individual de compras. |

El almacenamiento pertenece al navegador y al origen desde el que se abre la aplicación. Los cambios no se sincronizan automáticamente entre dispositivos si usamos solo FrontEnd.

## Estructura del repositorio

```text
LosPeluchesDelLado/
├── index.html                    # Inicio de la tienda
├── PeluPrincipalAction.js        # Sesiones, registro e interacciones comunes
├── PeluPrincipalDesign.css       # Estilos generales
├── permisos.js                   # Control de acceso de la interfaz
├── PeluAssets/                   # Recursos gráficos y multimedia
│   ├── Fondos/
│   ├── Iconos/
│   ├── Imagenes/
│   ├── Peluches/
│   ├── Tipografias/
│   ├── Videos/
│   └── Pruebas-Uso Opcional/
├── PeluDesigns/
│   ├── BusquedaGeneral.css
│   ├── PeluPanel.css
│   ├── PeluPerfil.css
│   └── portafolio.css
├── PeluJavas/
│   ├── datos.js                  # Catálogo, categorías, stock y órdenes
│   ├── PeluApis.js               # Servicios externos
│   ├── PeluBusquedaGeneral.js
│   ├── PeluBusquedaIndex.js
│   ├── PeluCategoria.js          # Filtros y catálogo por categoría
│   ├── PeluEditarPerfil.js
│   ├── PeluGestion.js            # Gestión de productos y órdenes
│   ├── PeluNoticias.js
│   ├── PeluPokedex.js
│   └── PeluReporte.js            # Reportes y usuarios
├── PeluPages/
│   ├── Categorias/               # Anime, Pokémon, Snoopy y Sonic
│   └── Principales/              # Compra, cuentas y administración
├── PeluTests/
│   ├── PeluTests.test.js
│   └── productos.test.js
├── datos/                        # Archivos JSON de Snoopy y Sonic
├── portafolio/
│   └── portafolioSnoopy.html
├── package.json
├── package-lock.json
├── manual_de_usuario.md
└── README.md
```

### Páginas Principales

| Archivo | Propósito |
| --- | --- |
| `index.html` | Portada, categorías y noticias. |
| `PeluDuctos.html` | Catálogo general. |
| `PeluDetalle.html` | Detalle de producto. |
| `PeluVentas.html` | Carrito y proceso de compra. |
| `PeluHistorial.html` | Historial de compras. |
| `PeluCrearCuenta.html` | Registro. |
| `PeluIniciar.html` | Inicio de sesión. |
| `PeluPerfil.html` | Perfil de usuario. |
| `PeluUsuario.html` | Vista de usuario. |
| `PeluListaProductos.html` | Inventario de gestión. |
| `PeluListaOrdenes.html` | Administración de órdenes. |
| `PeluReporte.html` | Reportes y usuarios. |
| `PeluSucursales.html` | Sucursales y contacto. |

Las páginas de esta tabla, excepto `index.html`, se encuentran en `PeluPages/Principales/`. También se conservan fichas individuales `detalle_*.html`.

## Instalación y ejecución

### Acceso en línea

La dirección de publicación indicada por el proyecto es:

**danielgonzalezw16.github.io/LosPeluchesDelLado**
**https://danielgonzalezw16.github.io/LosPeluchesDelLado/**

### Ejecución local

Se recomienda un navegador actualizado, Git y un servidor HTTP local. Para las pruebas, instalar también una versión de Node.js compatible con las dependencias del proyecto.

**1. Clonar el repositorio**

```bash
git clone https://github.com/danielgonzalezw16/LosPeluchesDelLado.git
cd LosPeluchesDelLado
```

**2. Levantar el frontend**

Desde Visual Studio Code se puede utilizar la extensión Live Server, abriendo `index.html` con **Open with Live Server**. Como alternativa, si se dispone de Python 3:

```bash
python -m http.server 8000
```

Abrir `http://localhost:8000/` en el navegador. No es necesario instalar las dependencias de pruebas para navegar por la tienda.

**3. Probar la aplicación**

Explorar el catálogo como invitado, crear una cuenta de prueba y recorrer el proceso de compra. Para las vistas de vendedor y administrador, consultar el [manual de usuario](manual_de_usuario.md), que documenta las cuentas de demostración.

## 🧪 Cuentas y Datos de prueba

Para facilitar la evaluación de Pastel Plushes, el sistema cuenta con usuarios predefinidos y tarjetas de prueba que permiten explorar las distintas funcionalidades.

### 👤 Usuarios Predefinidos

Las siguientes cuentas se inicializan automáticamente al ingresar al sitio por primera vez. Cada una dispone de los permisos correspondientes a su rol.

| Usuario | Correo electrónico | Contraseña | Rol |
| :--- | :--- | :--- | :--- |
| sonic | `sonic.unleashed@sega.com` | `sonicgraciasporhacermesonreir` | Cliente |
| Pepe | `pepe.aguilarc@gmail.com` | `pepito15` | Vendedor |
| Juja | `juja.juja@juja.ju` | `jujaneitor` | Vendedor |
| Jadeicent | `pastelss@plushe.cl` | `somosadmin` | Administrador |
| shadow | `shadow.exe@sega.com` | `123456` | Administrador |

Es posible iniciar sesión utilizando el nombre de usuario o el correo electrónico junto con su respectiva contraseña.

#### Permisos Según Rol

- **Cliente:** Explorar el catálogo, realizar compras, gestionar el carrito, consultar el historial y editar su perfil.
- **Vendedor:** consultar el inventario de productos y gestionar las órdenes de compra.
- **Administrador:** acceder a las herramientas de gestión, administrar usuarios, productos, órdenes y generar reportes de ventas.

> [!NOTA]
> Las cuentas se encuentran definidas en `PeluPrincipalAction.js`
> Se almacenan mediante `localStorage`.
> Si sus datos o contraseñas son modificados previamente, se conservarán los cambios en el navegador.

### 💳 Tarjetas de Prueba

El proceso de compra incorpora una simulación de pagos que permite comprobar el comportamiento del sistema frente a distintos escenarios de validación bancaria.
Para reproducir los siguientes casos, se debe seleccionar **Débito** como tipo de tarjeta:

| Número de tarjeta | Escenario | Resultado esperado |
| :--- | :--- | :--- |
| `1111 1111 1111 1111` | Saldo Insuficiente | ❌ Pago Rechazado |
| `2222 2222 2222 2222` | Tarjeta Inexistente | ❌ Pago Rechazado |
| `3333 3333 3333 3333` | Saldo Insuficiente | ❌ Pago Rechazado |

#### Mensajes de Validación

| Escenario | Mensaje mostrado por el sistema |
| :--- | :--- |
| Saldo Insuficiente | Saldo insuficiente en la tarjeta de débito. |
| Tarjeta Inexistente | La tarjeta de débito ingresada no existe. |

Para simular una compra exitosa, se puede utilizar otro número de 16 dígitos que cumpla con las validaciones del formulario y no corresponda a las tarjetas de rechazo indicadas anteriormente.

La lógica de validación se encuentra implementada en
`PeluPages/Principales/PeluVentas.html`.

> [!IMPORTANTE]
> Las cuentas y tarjetas descritas en esta sección están destinadas exclusivamente a pruebas y demostraciones del Frontend.

## Pruebas

El proyecto incluye pruebas automatizadas con Vitest y jsdom. Para instalar las dependencias desde el archivo de bloqueo:

```bash
npm ci
```

Ejecutar todas las pruebas una vez:

```bash
npm run test:run
```

Ejecutar Vitest en modo interactivo:

```bash
npm test
```

| Archivo | Escenarios contemplados |
| --- | --- |
| `PeluTests.test.js` | Validación de registro: datos correctos, un campo inválido y múltiples errores. |
| `productos.test.js` | Carga del catálogo, permisos de administrador, alta y eliminación de productos, carrito y separación de datos por usuario. |

También existe una herramienta de pruebas de validación accesible desde la interfaz administrativa. La presencia de estas pruebas no implica que todos los escenarios estén actualizados o aprobados.

## Consideraciones técnicas

- **Autenticación y permisos:** las comprobaciones del frontend son útiles para la navegación, pero no constituyen una barrera de seguridad. La autorización definitiva debe realizarse en el Backend.
- **Persistencia:** el catálogo, las sesiones y las compras de esta versión se conservan localmente. Borrar los datos del sitio puede eliminar los cambios realizados.
- **Pagos:** el flujo de compra es una simulación; no acredita una integración con una pasarela de pago real. No introducir datos bancarios reales.
- **Servicios externos:** Bootstrap por CDN y las consultas a APIs públicas dependen de la conexión a Internet y de la disponibilidad de dichos servicios.

## Créditos

**Pastel Plushes** — Grupo 8 de Jóvenes Vendedores.

Los personajes, franquicias y recursos de terceros pertenecen a sus respectivos titulares. Su inclusión en el catálogo no implica afiliación oficial con sus propietarios.
---

<div align="center">
  <img src="PeluAssets/Iconos/Logo.png" alt="Pastel Plushes" width="65">

  **Pastel Plushes**  
  © 2026 Pastel Plushes. Todos los derechos reservados sobre los elementos propios, conforme a la licencia aplicable.
</div>


Grupo 8 de Jóvenes Vendedores — © 2026 Pastel Plushes. Todos los derechos reservados.
