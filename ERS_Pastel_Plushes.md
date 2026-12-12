# Especificación de Requisitos de Software (ERS)

**Proyecto:** Pastel Plushes, "Lo Quieres, Te lo Vendo"
**Asignatura:** DSY1104 Desarrollo Fullstack II
**Equipo:** Grupo 8, Jóvenes Vendedores. Integrantes: [COMPLETAR NOMBRES]
**Fecha:** 11 de diciembre de 2026
**Versión:** 1.0

---

## 1. Introducción

### 1.1 Propósito

Este documento describe los requisitos del sistema Pastel Plushes. Sirve como referencia para el equipo de desarrollo, para el docente que evalúa y para quien continúe el proyecto.

### 1.2 Alcance

Pastel Plushes es una tienda en línea de peluches de colección ubicada en Santiago de Chile. El sistema permite:

- Consultar un catálogo de peluches organizado en cuatro categorías: Anime, Pokemon, Sonic y Snoopys.
- Crear una cuenta, iniciar sesión y mantener la sesión con tokens JWT.
- Agregar productos a un carrito y simular su pago con desglose de IVA.
- Consultar el historial de compras.
- Gestionar órdenes y productos según el rol del usuario.
- Revisar un reporte de ventas y administrar cuentas de usuario.

Quedan fuera del alcance: pasarela de pago real, despacho real, envío de correos y recuperación de contraseña. El pago es simulado, no existe conexión con una pasarela.

### 1.3 Definiciones

| Término | Significado |
| :--- | :--- |
| ERS | Especificación de Requisitos de Software |
| JWT | Token firmado que identifica a un usuario autenticado |
| REST | Estilo de comunicación entre servicios mediante HTTP |
| CRUD | Crear, leer, actualizar y eliminar registros |
| IVA | Impuesto de 19% incluido en el precio de venta |
| Neto | Precio sin IVA |
| CLP | Peso chileno |
| Rol | Tipo de usuario que define sus permisos |
| Stock | Unidades disponibles de un producto |
| localStorage | Almacenamiento interno del navegador |

---

## 2. Descripción general

### 2.1 Perspectiva del producto

El sistema tiene dos partes:

1. **Frontend web.** Páginas HTML, CSS y JavaScript con Bootstrap 5.3.8, publicadas en GitHub Pages.
2. **Backend.** Tres servicios independientes: autenticación (puerto 8082), órdenes (puerto 8084) y productos (puerto 8086). Se consumen por REST desde el archivo `api.js`.

Parte de los datos (catálogo visible, carrito, órdenes mostradas, historial y cuentas locales) se guarda hoy en el `localStorage` del navegador. El estado de integración de cada funcionalidad está en el Documento APIs e Integración.

### 2.2 Funciones principales

Catálogo y búsqueda, carrito y compra, historial, perfil de usuario, gestión de órdenes, gestión de productos, reporte de ventas, administración de usuarios y contenido informativo (noticias, Pokédex y clima).

### 2.3 Tipos de usuario

Los permisos salen del archivo `permisos.js`.

| Rol | Permisos |
| :--- | :--- |
| Invitado | Ver productos y ver detalle de producto |
| Cliente (`user`) | Ver productos y detalle, comprar, ver carrito, ver sus pedidos, editar perfil |
| Vendedor | Ver productos y detalle, ver órdenes y su detalle, editar estado de orden, editar perfil |
| Administrador | Todos los permisos |

### 2.4 Restricciones

- El navegador debe ser reciente (Chrome, Edge, Firefox o Safari).
- Las URL del backend están escritas con `localhost`, por lo que los servicios deben ejecutarse en el mismo equipo del navegador.
- La Pokédex, las noticias de anime y el clima dependen de servicios externos de internet.
- El stock máximo por producto es 50 unidades.

### 2.5 Supuestos

- El usuario dispone de conexión a internet.
- El backend está encendido cuando se registra o inicia sesión.
- Una cuenta pertenece a una sola persona y su correo no se repite.

---

## 3. Requisitos funcionales

Estados usados en la columna final:

- **Integrado:** funciona contra el backend.
- **Local:** funciona con datos del navegador, sin backend.
- **Parcial:** funciona con limitaciones descritas en el Documento APIs e Integración.

| ID | Requisito | Rol | Prioridad | Estado |
| :--- | :--- | :--- | :--- | :--- |
| RF01 | El sistema debe permitir crear una cuenta con nombre de usuario, contraseña, confirmación y correo, validando el formato de cada campo antes de enviar. | Invitado | Alta | Parcial |
| RF02 | El sistema debe permitir iniciar sesión con usuario y contraseña, y mostrar el mensaje de error recibido si falla. | Invitado | Alta | Integrado |
| RF03 | El sistema debe renovar el token de acceso con el token de renovación cuando el servidor responde 401. | Todos | Alta | Integrado |
| RF04 | El sistema debe permitir cerrar sesión. | Todos | Alta | Parcial |
| RF05 | El sistema debe restringir páginas y elementos de pantalla según el rol del usuario. | Todos | Alta | Local |
| RF06 | El sistema debe listar los peluches por categoría con filtros de precio, marca y género (solo Anime) y ordenamiento por precio o nombre. | Todos | Alta | Local |
| RF07 | El sistema debe mostrar la ficha de un peluche. | Todos | Media | Local |
| RF08 | El sistema debe sugerir categorías mientras el usuario escribe en el buscador y abrir la categoría elegida. | Todos | Media | Local |
| RF09 | El sistema debe permitir marcar y desmarcar peluches como favoritos. | Todos | Baja | Local |
| RF10 | El sistema debe agregar un peluche al carrito solo si hay sesión iniciada y quedan unidades disponibles. | Cliente | Alta | Local |
| RF11 | El sistema debe permitir cambiar cantidades, quitar productos y seleccionar cuáles se compran. | Cliente | Alta | Local |
| RF12 | El sistema debe permitir elegir entre despacho a domicilio y retiro en sucursal. | Cliente | Media | Local |
| RF13 | El sistema debe mostrar neto, IVA y total, y validar los datos de la tarjeta (16 dígitos, CVV de 3 o 4 dígitos) antes de procesar la venta. | Cliente | Alta | Local |
| RF14 | El sistema debe descontar del stock las unidades compradas. | Cliente | Alta | Local |
| RF15 | El sistema debe registrar cada compra como una orden con estado inicial "Pendiente". | Cliente | Alta | Local |
| RF16 | El sistema debe mostrar al cliente su historial de compras, de la más reciente a la más antigua. | Cliente | Media | Local |
| RF17 | El sistema debe mostrar notificaciones: productos en el carrito y aviso de cupón para quien no ha comprado. | Cliente | Baja | Local |
| RF18 | El sistema debe permitir editar foto, nombre, biografía, correo y contraseña del propio perfil. | Cliente, Vendedor, Administrador | Media | Local |
| RF19 | El sistema debe listar órdenes y filtrarlas por número, cliente o estado. | Vendedor, Administrador | Alta | Local |
| RF20 | El sistema debe permitir cambiar el estado de una orden entre Pendiente, En preparación y Entregada. | Vendedor, Administrador | Alta | Local |
| RF21 | El sistema debe listar productos con precio, desglose de IVA y stock. | Vendedor, Administrador | Alta | Local |
| RF22 | El sistema debe permitir agregar productos al catálogo. | Administrador | Alta | Local |
| RF23 | El sistema debe permitir eliminar productos del catálogo mediante eliminación lógica. | Administrador | Alta | Local |
| RF24 | El sistema debe generar un reporte de ventas por período con ingresos, IVA, cantidades por estado, ventas por categoría y por día, con opción de imprimir. | Administrador | Media | Local |
| RF25 | El sistema debe permitir al administrador ver, crear y editar cuentas (nombre, correo, biografía, contraseña y rol). | Administrador | Media | Local |
| RF26 | El sistema debe mostrar una Pokédex consultando la PokéAPI, con búsqueda por número o nombre y ficha detallada. | Todos | Baja | Integrado (API externa) |
| RF27 | El sistema debe mostrar noticias por categoría en un carrusel. | Todos | Baja | Local (contenido escrito a mano) |
| RF28 | El sistema debe mostrar el clima actual de Santiago en la barra superior. | Todos | Baja | Integrado (API externa) |

---

## 4. Reglas de negocio

| ID | Regla |
| :--- | :--- |
| RN01 | El precio publicado incluye IVA de 19%. |
| RN02 | Neto = precio total dividido por 1,19, redondeado al entero más cercano. IVA = total menos neto. |
| RN03 | El stock de un producto está entre 0 y 50. Un producto con stock 0 se muestra como "Agotado" y no se puede comprar. |
| RN04 | La cantidad de un producto en el carrito no puede superar su stock. |
| RN05 | Una orden tiene tres estados posibles: Pendiente, En preparación y Entregada. |
| RN06 | En el reporte, solo las órdenes en estado Entregada suman ingresos. |
| RN07 | El reporte no admite fechas anteriores al 20 de agosto de 2026 y la fecha de inicio no puede ser posterior a la de término. |
| RN08 | En el registro, el nombre de usuario solo admite letras y espacios. |
| RN09 | En el perfil, el nombre admite letras, números, espacios, guiones y guiones bajos. |
| RN10 | La contraseña nueva en el perfil debe tener al menos 6 caracteres y coincidir con su confirmación. |
| RN11 | El correo y el nombre de usuario no pueden repetirse entre cuentas. |
| RN12 | La foto de perfil debe ser PNG, JPG o WebP y pesar hasta 1 MB. |
| RN13 | Un administrador no puede quitarse a sí mismo el rol de administrador. |
| RN14 | Eliminar un producto lo marca como eliminado y lo oculta del catálogo, pero no borra las órdenes que lo contienen. |
| RN15 | El carrito y las compras pertenecen a un usuario, identificado por su correo. |

---

## 5. Requisitos no funcionales

| ID | Categoría | Requisito | Estado |
| :--- | :--- | :--- | :--- |
| RNF01 | Compatibilidad | El sistema debe funcionar en las versiones recientes de Chrome, Edge, Firefox y Safari. | Por verificar |
| RNF02 | Responsividad | Las páginas deben adaptarse a distintos tamaños de pantalla usando Bootstrap. | Parcial: el carrusel de inicio usa medidas fijas |
| RNF03 | Seguridad | La autenticación debe usar tokens JWT enviados en el encabezado Authorization. | Cumple en login y registro |
| RNF04 | Seguridad | Las contraseñas no deben guardarse en texto plano. | No cumple en las cuentas locales de `usuariosDB` |
| RNF05 | Seguridad | Las restricciones por rol deben aplicarse también en el servidor. | Por verificar en el backend |
| RNF06 | Usabilidad | Los errores de formulario deben indicar qué campo falló. | Parcial: solo se marca el campo en rojo |
| RNF07 | Disponibilidad | Si una API externa no responde en 8 segundos, la pantalla debe mostrar un mensaje y seguir funcionando. | Cumple |
| RNF08 | Mantenibilidad | La lógica compartida debe estar en un solo lugar. | Parcial: el buscador y el catálogo tienen duplicaciones |
| RNF09 | Persistencia | La sesión debe mantenerse al recargar la página. | Cumple mientras no se borre el almacenamiento del navegador |

---

## 6. Modelo de datos

### 6.1 Datos que maneja el backend

**Producto** (servicio de productos)

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| id | número | Identificador |
| nombre | texto | Nombre del peluche |
| cantidad | número | Unidades en stock |
| categoria | texto | Anime, Pokemon, Sonic o Snoopys |
| precio | número | Precio con IVA, en CLP |
| detalle | texto | Descripción |

**Orden** (servicio de órdenes)

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| id | número | Identificador |
| fecha | texto | Fecha de la orden |
| nombreCliente | texto | Nombre de quien compra |
| estado | texto | Estado de la orden (valor por defecto enviado: PAGADA) |
| total | número | Total de la orden |

**Usuario** (servicio de autenticación): nombre de usuario, contraseña y rol. Los tokens emitidos llevan el nombre de usuario en el campo `sub` y el rol en `role` o `roles`.

### 6.2 Datos que maneja hoy el navegador

| Clave de localStorage | Contenido |
| :--- | :--- |
| usuarioLogueado | Nombre, correo y rol de la sesión |
| accessToken, refreshToken | Tokens JWT |
| usuariosDB | Cuentas locales (nombre, correo, contraseña, rol, foto, biografía) |
| productosDB | Catálogo (id, categoría, marca, género, nombre, precio, stock, eliminado, descripción, imagen, detalle) |
| categoriasDB | Categorías con su imagen |
| ordenesDB | Órdenes con cliente, correo, estado, medio de pago, entrega e ítems |
| carritoPeluches_{correo} | Carrito de cada usuario |
| ventasRealizadas_{correo} | Historial de cada usuario |
| favoritosPeluches_{correo} | Favoritos de cada usuario |
| catalogoVersion | Versión del catálogo ya migrada |

---

## 7. Trazabilidad con la pauta de evaluación

| Indicador de la pauta | Requisitos relacionados |
| :--- | :--- |
| HTML y CSS | RF06, RF07, RF27, RNF02 |
| Validación de formularios | RF01, RF08, RF13, RF18 |
| Repositorio colaborativo | Fuera de este documento; se muestra en GitHub |
| Frontend JS y responsividad | RF05 a RF28, RNF02 |
| Testing del frontend | Ver Documento de cobertura del testing |
| Backend con base de datos | RF02, RF03, RN03, RN05 y el modelo de la sección 6.1 |
| Integración REST con CRUD | RF19 a RF23 y Documento APIs e Integración |
| Autenticación y roles | RF02 a RF05, RNF03 a RNF05 |

---

## 8. Limitaciones conocidas

1. Varias funcionalidades usan datos locales del navegador y no el backend. El detalle está en el Documento APIs e Integración.
2. El sistema de pago es una simulación.
3. El aviso de "cupón de 50% en la primera compra" se muestra como notificación. En los archivos revisados no se comprobó que el descuento se aplique al total.
4. El reporte de ventas suma tres ventas de ejemplo (clientes Pepa12, FinoEre y JavierQuin1) a las órdenes reales.
