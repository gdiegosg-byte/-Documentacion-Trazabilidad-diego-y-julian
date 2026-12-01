# Matriz de Trazabilidad de Requisitos (RTM)

**Proyecto:** Puesto de Chance API
**Programa:** Análisis y Desarrollo de Software (ADSO) — SENA
**Guía:** 4. Documentación y Trazabilidad
**Versión:** 1.0
**Fecha:** 30/11/2026

---

## 1. Objetivo

Garantizar que **cada requisito** del sistema esté implementado en un componente
de código y verificado por al menos un caso de prueba automatizado. La matriz
permite responder con evidencia:

- ¿Qué requisito implementa esta función?
- ¿Con qué prueba se valida?
- ¿Cuál es el estado de calidad del requisito?

La cadena de trazabilidad utilizada es:

```text
Historia de Usuario (HU) → Requisito → Módulo / Función → Caso de prueba → Estado QA
```

---

## 2. Convenciones

| Campo | Descripción |
| --- | --- |
| **ID HU** | Identificador único de la historia de usuario. |
| **Descripción** | Necesidad funcional expresada como requisito verificable. |
| **Módulo / Controlador** | Archivo y función donde se implementa. |
| **Caso de prueba** | Nombre exacto del `test()` que valida el requisito. |
| **Estado QA** | `Aprobado`, `Pendiente` o `Fallido` según la última ejecución. |

En el código, cada función crítica incluye la etiqueta JSDoc
`@traceability HU-xxx`, de modo que la relación requisito → código es
verificable directamente en el repositorio.

---

## 3. Matriz de trazabilidad

| ID HU | Descripción del requisito | Módulo / Función | Caso(s) de prueba | Estado QA |
| --- | --- | --- | --- | --- |
| **HU-001** | Iniciar sesión con usuario y contraseña, recibiendo un token JWT y los datos públicos del usuario. | `src/services/authService.js` → `login()` | `tests/auth.test.js` → `test_login_exitoso`, `test_login_credenciales_invalidas` | Aprobado |
| **HU-002** | Consultar el perfil autenticado y restringir el acceso según el rol (`ADMIN` / `VENDEDOR`). | `src/controllers/authController.js` → `perfil()` y `src/middlewares/auth.js` → `autenticar()`, `permitir()` | `tests/auth.test.js` → `test_perfil_autenticado`, `test_ruta_protegida_sin_token`; `tests/tickets.test.js` → `test_admin_no_vende` | Aprobado |
| **HU-003** | Consultar el catálogo de sorteos, filtrando por tipo y estado, y obtener un sorteo por su identificador. | `src/services/sorteoService.js` → `listar()`, `obtener()` | `tests/sorteos.test.js` → `test_listar_sorteos`, `test_filtrar_sorteos_por_tipo`, `test_obtener_sorteo`, `test_obtener_sorteo_inexistente` | Aprobado |
| **HU-004** | Crear un sorteo con fecha futura, validando tipo, nombre y fecha. Solo el rol `ADMIN` puede hacerlo. | `src/services/sorteoService.js` → `crear()` | `tests/caja.test.js` → `test_admin_crea_sorteo`; `tests/sorteos.test.js` → `test_crear_sorteo_fecha_pasada`, `test_vendedor_no_crea_sorteo` | Aprobado |
| **HU-005** | Registrar el resultado oficial de un sorteo y liquidar automáticamente todos sus tiquetes activos. | `src/services/sorteoService.js` → `registrarResultado()`, `liquidarTicket()` | `tests/tickets.test.js` → `test_resultado_y_pago_premio` | Aprobado |
| **HU-006** | Vender un tiquete de chance con 1 a 5 apuestas, calculando el total y generando un código único. | `src/services/ticketService.js` → `venderChance()` | `tests/tickets.test.js` → `test_venta_chance`, `test_venta_sorteo_cerrado` | Aprobado |
| **HU-007** | Validar apuestas de chance (cifras, modalidad, valor mínimo/máximo y múltiplo de 100) y calcular el premio según la tabla de pagos. | `src/services/chanceService.js` → `validarApuesta()`, `calcularPremio()` | `tests/chance.test.js` → `test_validacion_apuesta_invalida`, `test_premio_directo_4_cifras`, `test_premio_directo_ultimas_cifras`, `test_premio_combinado_divide_por_permutaciones` | Aprobado |
| **HU-008** | Vender un tiquete de baloto con 1 a 10 jugadas manuales o aleatorias, calculando el total. | `src/services/ticketService.js` → `venderBaloto()` | `tests/tickets.test.js` → `test_venta_baloto` | Aprobado |
| **HU-009** | Validar jugadas de baloto (5 números únicos del 1 al 43 y superbalota del 1 al 16) y calcular premios por categoría de aciertos. | `src/services/balotoService.js` → `validarJugada()`, `calcularPremio()` | `tests/baloto.test.js` → `test_jugada_aleatoria_valida`, `test_jugada_numeros_repetidos`, `test_premio_por_aciertos` | Aprobado |
| **HU-010** | Listar los tiquetes del usuario (el `ADMIN` ve todos) y consultar un tiquete por código con los datos del sorteo y si es ganador. | `src/services/ticketService.js` → `listar()`, `consultar()` | `tests/tickets.test.js` → `test_listar_y_consultar_tickets` | Aprobado |
| **HU-011** | Anular un tiquete propio dentro de la ventana de tiempo configurada, registrando usuario, motivo y fecha para auditoría. | `src/services/ticketService.js` → `anular()` | `tests/tickets.test.js` → `test_anulacion_ticket`, `test_anulacion_fuera_de_tiempo` | Aprobado |
| **HU-012** | Pagar el premio de un tiquete ganador, evitando el doble pago y controlando la caducidad. | `src/services/ticketService.js` → `pagarPremio()` | `tests/tickets.test.js` → `test_resultado_y_pago_premio` | Aprobado |
| **HU-013** | Consultar el resumen diario de caja: tiquetes vendidos, anulados, ventas por tipo, premios pagados y saldo esperado. | `src/services/cajaService.js` → `resumen()` | `tests/caja.test.js` → `test_resumen_caja_diario` | Aprobado |
| **HU-014** | Cerrar la caja del día comparando el efectivo reportado con el saldo esperado y clasificando el resultado en `CUADRADA`, `SOBRANTE` o `FALTANTE`. | `src/services/cajaService.js` → `cerrar()` | `tests/caja.test.js` → `test_cierre_caja_con_faltante` | Aprobado |
| **RNF-001** | Mantener documentación técnica versionada: README de instalación, especificación OpenAPI, Swagger UI, JSDoc y RTM. | `README.md`, `docs/openapi.yaml`, `src/docs/swagger.js`, JSDoc en `src/services/` | `tests/docs.test.js` → `test_openapi_spec_disponible`, `test_swagger_ui_disponible` | Aprobado |

---

## 4. Resumen de cobertura

| Indicador | Resultado |
| --- | --- |
| Total de historias de usuario | 14 |
| Requisitos no funcionales documentados | 1 |
| Requisitos con implementación identificada | 15 / 15 |
| Requisitos con al menos una prueba automatizada | 15 / 15 |
| Requisitos aprobados | 15 / 15 |
| Requisitos pendientes | 0 |

> El estado se actualiza después de ejecutar `npm test`. Si una prueba falla, el
> requisito asociado debe marcarse como `Fallido` y abrirse una incidencia.

---

## 5. Mantenimiento de la matriz

La matriz es un artefacto vivo. Debe actualizarse cuando:

1. Se crea, modifica o elimina una historia de usuario.
2. Cambia la función o el módulo que implementa un requisito.
3. Se agrega, renombra o elimina un caso de prueba.
4. Cambia el estado de calidad de un requisito.

**Regla de revisión:** ningún Pull Request se aprueba si agrega funcionalidad sin
actualizar la fila correspondiente de esta matriz y la especificación OpenAPI.
