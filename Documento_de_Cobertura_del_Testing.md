# Documento de Cobertura del Testing

**Proyecto:** Pastel Plushes
**Asignatura:** DSY1104 Desarrollo Fullstack II
**Fecha:** 11 de diciembre de 2026

---

## 1. Estado actual

En los archivos revisados no existe ningún archivo de pruebas automatizadas. Por eso **no hay una medición de cobertura** y este documento no incluye porcentajes. Los porcentajes se agregan en la sección 6 después de ejecutar las pruebas.

Lo que sí existe:

- `package.json` con `vitest` 5.0.5 y `jsdom` 30.1.3, y los comandos `npm test` y `npm run test:run`.
- Un panel de "Pruebas Unitarias" visible para el administrador. Ejecuta tres revisiones sobre una copia de la función de validación del registro. La primera revisión tiene el resultado escrito a mano ("0 errores"). Solo la segunda y la tercera se calculan. No cuenta como cobertura del código real.

---

## 2. Objetivo y alcance

Verificar la lógica del frontend que no depende de la pantalla: validaciones, cálculo de IVA, permisos por rol, manejo de tokens, catálogo, stock y órdenes.

Quedan fuera de este documento las pruebas del backend y las pruebas de interfaz de punta a punta.

---

## 3. Herramientas

| Herramienta | Estado | Observación |
| :--- | :--- | :--- |
| Vitest y jsdom | Instaladas | Permiten ejecutar JavaScript con un navegador simulado |
| Jasmine y Karma | No instaladas | La pauta de evaluación las nombra para las pruebas del frontend |

Decisión pendiente del equipo: usar Jasmine y Karma como pide la pauta, o mantener Vitest y justificarlo ante el docente. Los casos de la sección 4 sirven con cualquiera de las dos herramientas, solo cambia la sintaxis (`describe`, `it` y `expect` existen en ambas).

Para medir cobertura con Vitest:

```
npm install --save-dev @vitest/coverage-v8
npx vitest run --coverage
```

Nota técnica: los archivos actuales son scripts de navegador con funciones globales, no módulos. Para probarlos hay que cargarlos dentro de un entorno jsdom o agregar una exportación al final de cada archivo.

---

## 4. Plan de pruebas

Los resultados esperados salen de leer el código actual. La columna "Estado" se actualiza al ejecutar cada caso.

### 4.1 Permisos (`permisos.js`)

| ID | Caso | Entrada | Resultado esperado | Estado |
| :--- | :--- | :--- | :--- | :--- |
| T01 | Sin sesión, permiso permitido | Sin `usuarioLogueado`, permiso `productos` | `true` | Por ejecutar |
| T02 | Sin sesión, permiso no permitido | Sin sesión, permiso `comprar` | `false` | Por ejecutar |
| T03 | Administrador | Rol `admin`, cualquier permiso | `true` | Por ejecutar |
| T04 | Cliente no puede ver órdenes | Rol `user`, permiso `ver_ordenes` | `false` | Por ejecutar |
| T05 | Vendedor puede editar estado | Rol `vendedor`, permiso `editar_estado_orden` | `true` | Por ejecutar |
| T06 | Vendedor no puede comprar | Rol `vendedor`, permiso `comprar` | `false` | Por ejecutar |
| T07 | Rol desconocido | Rol `cliente`, permiso `comprar` | `false` (documenta la diferencia 1 del Documento APIs e Integración) | Por ejecutar |
| T08 | Sesión con JSON dañado | `usuarioLogueado` con texto inválido | Se trata como invitado | Por ejecutar |
| T09 | Elemento sin permiso | Elemento con `data-permiso="comprar"` y rol invitado | El elemento se elimina del documento | Por ejecutar |

### 4.2 Tokens y llamadas al backend (`api.js`)

| ID | Caso | Entrada | Resultado esperado | Estado |
| :--- | :--- | :--- | :--- | :--- |
| T10 | Decodificar token válido | Token con `sub` y `role` | Devuelve el contenido del token | Por ejecutar |
| T11 | Decodificar token inválido | Texto sin formato de token | Devuelve `null` | Por ejecutar |
| T12 | Rol administrador | Token con `role: "ROLE_ADMIN"` | `usuarioLogueado.rol` es `admin` | Por ejecutar |
| T13 | Rol vendedor | Token con `role: "VENDEDOR"` | Rol `vendedor` | Por ejecutar |
| T14 | Rol por defecto | Token sin `role` | Rol `cliente` | Por ejecutar |
| T15 | Error del servidor | Respuesta con `success: false` y `message` | Se lanza un error con ese `message` | Por ejecutar |
| T16 | Renovación automática | Primera respuesta 401, renovación correcta | La solicitud se repite una vez y devuelve datos | Por ejecutar |
| T17 | Renovación fallida | 401 y renovación rechazada | Se borran tokens y sesión | Por ejecutar |
| T18 | Mapeo de productos | Respuesta con `cantidad` y `detalle` | El resultado trae `stock` y `descripcion` | Por ejecutar |

### 4.3 Catálogo, stock y órdenes (`datos.js`)

| ID | Caso | Entrada | Resultado esperado | Estado |
| :--- | :--- | :--- | :--- | :--- |
| T19 | Límite superior de stock | Producto guardado con stock 80 | Se lee con stock 50 | Por ejecutar |
| T20 | Límite inferior de stock | Producto guardado con stock -3 | Se lee con stock 0 | Por ejecutar |
| T21 | Precio negativo | Producto con precio -100 | Se lee con precio 0 | Por ejecutar |
| T22 | Productos eliminados | Un producto con `eliminado: true` | No aparece en `obtenerProductos` | Por ejecutar |
| T23 | Descuento de stock | Stock 10, compra de 3 | Stock 7 | Por ejecutar |
| T24 | Descuento mayor al stock | Stock 2, compra de 5 | Stock 0, nunca negativo | Por ejecutar |
| T25 | Número de la primera orden nueva | Órdenes iniciales (1001 a 1003) | La nueva orden recibe el id 1004 y estado "Pendiente" | Por ejecutar |
| T26 | Estado válido | Cambiar orden a "Entregada" con permiso | El estado queda guardado | Por ejecutar |
| T27 | Estado inválido | Cambiar a "Cancelada" | Error "Estado inválido." | Por ejecutar |
| T28 | Orden inexistente | Id que no existe | Error "Orden no encontrada." | Por ejecutar |
| T29 | Sin permiso | Rol cliente cambia el estado | Error "No tienes permiso." | Por ejecutar |

### 4.4 Desglose de IVA (`PeluGestion.js`)

| ID | Caso | Entrada | Resultado esperado | Estado |
| :--- | :--- | :--- | :--- | :--- |
| T30 | Precio común | 28.000 | Neto 23.529, IVA 4.471, total 28.000 | Por ejecutar |
| T31 | Precio redondo | 10.000 | Neto 8.403, IVA 1.597, total 10.000 | Por ejecutar |
| T32 | Cero | 0 | Neto 0, IVA 0, total 0 | Por ejecutar |
| T33 | Suma exacta | Cualquier precio | Neto más IVA es igual al total | Por ejecutar |

### 4.5 Formulario de registro (`PeluPrincipalAction.js`)

| ID | Caso | Entrada | Resultado esperado | Estado |
| :--- | :--- | :--- | :--- | :--- |
| T34 | Datos válidos | Nombre "Pedro Perez", contraseñas iguales, correo `pedro@plushe.cl` | Los cuatro campos quedan con la marca de válido y se llama al registro | Por ejecutar |
| T35 | Nombre con números | "Pedro123" | El campo nombre queda inválido y no se llama al registro | Por ejecutar |
| T36 | Nombre vacío | "" | Campo nombre inválido | Por ejecutar |
| T37 | Contraseña vacía | "" | Campo contraseña inválido | Por ejecutar |
| T38 | Confirmación distinta | "1234" y "12345" | Campo de confirmación inválido | Por ejecutar |
| T39 | Correo mal escrito | "correo-malo" | Campo correo inválido | Por ejecutar |
| T40 | El servidor rechaza | El registro lanza un error | Se muestra el mensaje y no se redirige | Por ejecutar |

### 4.6 Carrito (`PeluCategoria.js`)

| ID | Caso | Entrada | Resultado esperado | Estado |
| :--- | :--- | :--- | :--- | :--- |
| T41 | Sin sesión | Agregar al carro sin usuario | Aviso y redirección al inicio de sesión | Por ejecutar |
| T42 | Producto agotado | Stock 0 | Aviso de agotado y no se agrega | Por ejecutar |
| T43 | Primera unidad | Stock 5, carrito vacío | El carrito queda con una unidad | Por ejecutar |
| T44 | Límite de stock | Stock 2, ya hay 2 en el carrito | Se rechaza la tercera unidad | Por ejecutar |

### 4.7 Cuentas semilla (`PeluPrincipalAction.js`)

| ID | Caso | Entrada | Resultado esperado | Estado |
| :--- | :--- | :--- | :--- | :--- |
| T45 | Primer arranque | Sin cuentas guardadas | Se crean las 5 cuentas iniciales | Por ejecutar |
| T46 | Segundo arranque | Cuentas ya guardadas | No se duplican | Por ejecutar |

---

## 5. Conceptos de testeo aplicados

Estos conceptos sirven para la presentación:

- **Prueba unitaria:** verifica una función aislada, como el cálculo de IVA.
- **Caso de prueba:** una entrada concreta con su resultado esperado, como cada fila de la sección 4.
- **Caso límite:** valores en el borde de una regla, como stock 0 y stock 50 (T19, T20, T24).
- **Prueba de error:** verifica que lo inválido falle como corresponde (T27, T28, T35).
- **Dependencia simulada:** se reemplaza lo externo, como `fetch` o `localStorage`, para probar solo la función.
- **Cobertura:** porcentaje de líneas o ramas del código que ejecutan las pruebas. Es una medida de qué se probó, no de si el código es correcto.

---

## 6. Resultados de cobertura

Esta tabla se completa después de ejecutar `npx vitest run --coverage` (o el comando equivalente de Karma).

| Archivo | Líneas | Funciones | Ramas |
| :--- | :--- | :--- | :--- |
| permisos.js | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |
| api.js | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |
| datos.js | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |
| PeluGestion.js | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |
| PeluPrincipalAction.js | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |
| PeluCategoria.js | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |

Meta propuesta por el equipo: cubrir al menos las funciones de lógica listadas en la sección 4. Ese número lo define el equipo y debe poder defenderlo.

### Registro de ejecución

| Fecha | Casos ejecutados | Aprobados | Fallidos | Observaciones |
| :--- | :--- | :--- | :--- | :--- |
| [COMPLETAR] | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |

---

## 7. Hallazgos que las pruebas deben dejar documentados

1. T07 expone el rol `cliente` sin permisos (diferencia 1 del Documento APIs e Integración).
2. El panel "Pruebas Unitarias" del administrador no prueba la función real de registro.
3. El proyecto no tiene archivos de prueba ni configuración de cobertura.
