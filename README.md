# Puesto de Chance API

![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-29-C21325?logo=jest&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens)
![OpenAPI](https://img.shields.io/badge/OpenAPI-3.0.3-85EA2D?logo=openapiinitiative&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-blue)

API REST para la operación de un **puesto de chance**: venta y liquidación de
tiquetes de chance y baloto, administración de sorteos, pago de premios,
anulación trazable de tiquetes y cierre diario de caja.

El proyecto hace parte de la Guía 4 de **Documentación y Trazabilidad** del
programa Análisis y Desarrollo de Software (ADSO) del SENA.

**Integrantes:** Diego y Julián.

La documentación técnica (README, OpenAPI/Swagger, JSDoc y Matriz de Trazabilidad) se mantiene
versionada junto con el código.

---

## Tabla de contenido

- [Características](#características)
- [Arquitectura](#arquitectura)
- [Tecnologías](#tecnologías)
- [Prerrequisitos](#prerrequisitos)
- [Instalación paso a paso](#instalación-paso-a-paso)
- [Variables de entorno](#variables-de-entorno)
- [Ejecución](#ejecución)
- [Documentación de la API](#documentación-de-la-api)
- [Endpoints principales](#endpoints-principales)
- [Ejemplos de uso](#ejemplos-de-uso)
- [Pruebas](#pruebas)
- [Matriz de trazabilidad](#matriz-de-trazabilidad)
- [Caso real analizado](#caso-real-analizado)
- [Guía de entrega](#guía-de-entrega)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Licencia](#licencia)

---

## Características

- Autenticación con **JWT** y control de acceso por roles (`ADMIN`, `VENDEDOR`).
- Venta de tiquetes de **chance** (1 a 5 apuestas, modalidad directa o combinada).
- Venta de tiquetes de **baloto** (1 a 10 jugadas, manuales o aleatorias).
- Validación de reglas de negocio: rangos, múltiplos, fechas de cierre y duplicados.
- Registro de resultados y **liquidación automática** de los tiquetes del sorteo.
- Anulación con ventana de tiempo, motivo y **registro de auditoría**.
- Pago de premios con control de doble pago y caducidad.
- Resumen y cierre de caja con detección de faltante o sobrante.
- Documentación interactiva con **Swagger UI** generada desde `docs/openapi.yaml`.
- Pruebas automatizadas de API y de reglas de negocio con **Jest + Supertest**.

> Persistencia: el proyecto usa un almacén en memoria (`src/data/store.js`) con
> datos semilla. Al reiniciar el servidor, los datos vuelven al estado inicial.

---

## Arquitectura

El backend sigue una arquitectura por capas, con dependencias dirigidas hacia
el dominio:

```
Cliente HTTP
    │
    ▼
src/app.js  →  routes  →  controllers  →  services  →  data/store
                    │                         │
                    └── middlewares           └── utils / config
                        (auth, errores)
```

| Capa | Responsabilidad |
| --- | --- |
| `routes` | Define rutas, verbos HTTP y middlewares de autorización. |
| `controllers` | Traduce HTTP a llamadas de servicio y define el código de estado. |
| `services` | Contiene las reglas de negocio y validaciones. |
| `data/store` | Almacén en memoria con datos de ejemplo. |
| `middlewares` | Autenticación JWT, autorización por rol y manejo centralizado de errores. |
| `docs` | Especificación OpenAPI y configuración de Swagger UI. |

---

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| Node.js 18+ | Entorno de ejecución |
| Express 4 | Framework HTTP |
| JSON Web Token | Autenticación y sesión |
| bcryptjs | Hash de contraseñas |
| Jest + Supertest | Pruebas automatizadas |
| OpenAPI 3.0.3 + Swagger UI | Documentación interactiva |
| YAML | Formato de la especificación OpenAPI |

---

## Prerrequisitos

- **Node.js 18 o superior** y **npm 9 o superior**.
- Git para clonar el repositorio.
- Un cliente HTTP (curl, Postman, Insomnia o la interfaz de Swagger UI).

Verifica las versiones instaladas:

```bash
node --version
npm --version
```

---

## Instalación paso a paso

1. Clona el repositorio:

   ```bash
   git clone https://github.com/gdiegosg-byte/-Documentacion-Trazabilidad-diego-y-julian.git documentacionApi
   cd documentacionApi
   ```

2. Instala las dependencias exactas del `package-lock.json`:

   ```bash
   npm ci
   ```

   Si `npm ci` falla por un lockfile desactualizado, usa:

   ```bash
   npm install
   ```

3. Crea tu archivo de variables de entorno a partir del ejemplo:

   ```bash
   cp .env.example .env
   ```

4. Edita `.env` y cambia como mínimo `JWT_SECRET` por un valor largo y aleatorio.

5. Inicia el servidor:

   ```bash
   npm run dev
   ```

6. Verifica que el servicio responde:

   ```bash
   curl http://localhost:3000/health
   ```

   Respuesta esperada:

   ```json
   { "estado": "ok", "hora": "2026-11-30T14:05:00.000Z" }
   ```

---

## Variables de entorno

Todas las variables son opcionales en desarrollo porque `src/config/index.js`
define valores por defecto, pero **en producción se deben definir explícitamente**.
El archivo `.env.example` contiene la plantilla completa.

| Variable | Descripción | Valor por defecto |
| --- | --- | --- |
| `PORT` | Puerto HTTP del servidor | `3000` |
| `NODE_ENV` | Entorno de ejecución | `development` |
| `JWT_SECRET` | Secreto para firmar los tokens JWT | `cambiar-este-secreto` |
| `JWT_EXPIRES_IN` | Vigencia del token | `8h` |
| `ZONA_HORARIA` | Zona horaria para fechas y cierres | `America/Bogota` |
| `MINUTOS_ANULACION` | Minutos en que el vendedor puede anular | `10` |
| `MINUTOS_CIERRE_VENTAS` | Minutos antes del sorteo en que cierran las ventas | `15` |
| `APUESTA_MIN_CHANCE` | Apuesta mínima de chance | `500` |
| `APUESTA_MAX_CHANCE` | Apuesta máxima de chance | `50000` |
| `VALOR_BALOTO` | Valor de cada jugada de baloto | `5700` |
| `DIAS_CADUCIDAD_PREMIO` | Días para reclamar un premio | `365` |

> ⚠️ Nunca subas el archivo `.env` real al repositorio. `.gitignore` ya lo excluye.

---

## Ejecución

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor con recarga automática (nodemon). |
| `npm start` | Inicia el servidor en modo normal. |
| `npm test` | Ejecuta toda la suite de pruebas con Jest. |

Servicios disponibles al iniciar:

- API: `http://localhost:3000/api/v1`
- Salud: `http://localhost:3000/health`
- Swagger UI: `http://localhost:3000/api-docs`
- Especificación JSON: `http://localhost:3000/api-docs.json`

---

## Documentación de la API

La especificación se mantiene en [`docs/openapi.yaml`](docs/openapi.yaml) y se
sirve de forma interactiva con Swagger UI. Desde allí puedes autenticarte con el
botón **Authorize**, probar cada endpoint y ver los esquemas de entrada/salida.

```bash
npm run dev
# Abrir: http://localhost:3000/api-docs
```

La especificación incluye:

- Todos los endpoints, verbos HTTP y códigos de estado.
- Esquemas de payloads de entrada y salida.
- Esquema de seguridad `bearerAuth` (JWT).
- Ejemplos para cada operación.
- Referencia a la historia de usuario en la matriz de trazabilidad.

---

## Endpoints principales

| Método | Ruta | Rol | Descripción | HU |
| --- | --- | --- | --- | --- |
| `GET` | `/health` | Público | Estado del servicio | — |
| `POST` | `/api/v1/auth/login` | Público | Iniciar sesión y obtener JWT | HU-001 |
| `GET` | `/api/v1/auth/perfil` | Autenticado | Perfil del usuario | HU-002 |
| `GET` | `/api/v1/sorteos` | Autenticado | Listar y filtrar sorteos | HU-003 |
| `GET` | `/api/v1/sorteos/{id}` | Autenticado | Consultar sorteo | HU-003 |
| `POST` | `/api/v1/sorteos` | ADMIN | Crear sorteo | HU-004 |
| `POST` | `/api/v1/sorteos/{id}/resultado` | ADMIN | Registrar resultado y liquidar | HU-005 |
| `POST` | `/api/v1/tickets/chance` | VENDEDOR | Vender tiquete de chance | HU-006 |
| `POST` | `/api/v1/tickets/baloto` | VENDEDOR | Vender tiquete de baloto | HU-008 |
| `GET` | `/api/v1/tickets` | Autenticado | Listar tiquetes | HU-010 |
| `GET` | `/api/v1/tickets/{codigo}` | Autenticado | Consultar tiquete | HU-010 |
| `POST` | `/api/v1/tickets/{codigo}/anular` | Autenticado | Anular con auditoría | HU-011 |
| `POST` | `/api/v1/tickets/{codigo}/pagar` | VENDEDOR | Pagar premio | HU-012 |
| `GET` | `/api/v1/caja/resumen` | Autenticado | Resumen de caja | HU-013 |
| `POST` | `/api/v1/caja/cierre` | VENDEDOR | Cerrar caja del día | HU-014 |

La tabla completa, incluidos casos de prueba y estado QA, está en
[`docs/RTM.md`](docs/RTM.md).

---

## Ejemplos de uso

### 1. Iniciar sesión

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"usuario":"vendedor1","password":"vende123"}'
```

### 2. Consultar sorteos con el token

```bash
TOKEN="<pega-aquí-el-token>"

curl http://localhost:3000/api/v1/sorteos \
  -H "Authorization: Bearer $TOKEN"
```

### 3. Vender un tiquete de chance

```bash
curl -X POST http://localhost:3000/api/v1/tickets/chance \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
        "sorteoId": 1,
        "cliente": "María López",
        "apuestas": [
          { "numero": "1234", "modalidad": "DIRECTO", "valor": 5000 }
        ]
      }'
```

### 4. Registrar el resultado (ADMIN)

```bash
ADMIN_TOKEN="<token-del-admin>"

curl -X POST http://localhost:3000/api/v1/sorteos/1/resultado \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"resultado":"1234"}'
```

### Usuarios de ejemplo

| Usuario | Contraseña | Rol |
| --- | --- | --- |
| `admin` | `admin123` | ADMIN |
| `vendedor1` | `vende123` | VENDEDOR |
| `vendedor2` | `vende456` | VENDEDOR |

> Estos usuarios son solo para desarrollo y pruebas. No deben usarse en producción.

---

## Pruebas

```bash
npm test
```

La suite cubre autenticación, autorización por roles, reglas de chance y baloto,
venta, anulación, liquidación y pago de premios, caja y documentación.

| Suite | Qué verifica |
| --- | --- |
| `tests/auth.test.js` | Login, token inválido, ruta protegida y perfil |
| `tests/sorteos.test.js` | Listado, filtros, consulta, creación y permisos |
| `tests/chance.test.js` | Validaciones y cálculo de premios de chance |
| `tests/baloto.test.js` | Jugadas aleatorias, duplicados y tabla de premios |
| `tests/tickets.test.js` | Venta, anulación, resultado y pago de premios |
| `tests/caja.test.js` | Resumen, cierre con faltante y creación de sorteos |
| `tests/docs.test.js` | Disponibilidad de OpenAPI y Swagger UI |

---

## Matriz de trazabilidad

La **Matriz de Trazabilidad de Requisitos (RTM)** relaciona cada historia de
usuario con su implementación, su caso de prueba y su estado de calidad:

📄 [`docs/RTM.md`](docs/RTM.md)

Cada función crítica del backend incluye JSDoc con la etiqueta
`@traceability HU-xxx`, lo que permite navegar del código al requisito y de la
prueba al requisito.

---

## Caso real analizado

Como parte de la actividad se analizó un caso documentado en el que la falta de
documentación y trazabilidad generó pérdidas millonarias:

📄 [`docs/CASO-REAL.md`](docs/CASO-REAL.md)

Incluye los hechos, las causas desde la calidad documental, los costos, las
lecciones aprendidas y un plan de mejora aplicable a este proyecto.

---

## Guía de entrega

📄 [`docs/GUIA-ENTREGA.md`](docs/GUIA-ENTREGA.md) — checklist de la actividad,
verificación en 5 minutos, recorrido sugerido para la exposición y comandos de Git.

📄 [`docs/CHECKLIST-PEER-REVIEW.md`](docs/CHECKLIST-PEER-REVIEW.md) — lista de
chequeo para la revisión cruzada (actividad 3.5).

---

## Estructura del proyecto

```text
documentacionApi/
├── .github/workflows/ci.yml  # Integración continua (npm ci + npm test)
├── docs/
│   ├── CASO-REAL.md          # Análisis del caso y plan de mejora
│   ├── CHECKLIST-PEER-REVIEW.md
│   ├── GUIA-ENTREGA.md       # Checklist y pasos de entrega
│   ├── RTM.md                # Matriz de trazabilidad de requisitos
│   └── openapi.yaml          # Especificación OpenAPI 3.0.3
├── src/
│   ├── config/               # Variables de entorno y valores por defecto
│   ├── controllers/          # Adaptadores HTTP
│   ├── data/                 # Almacén en memoria y datos semilla
│   ├── docs/                 # Configuración de Swagger UI
│   ├── middlewares/          # Autenticación, autorización y errores
│   ├── routes/               # Definición de rutas
│   ├── services/             # Reglas de negocio documentadas con JSDoc
│   ├── utils/                # Utilidades y errores de aplicación
│   ├── app.js                # Configuración de Express
│   └── server.js             # Punto de entrada
├── tests/                    # Pruebas Jest + Supertest
├── .env.example              # Plantilla de variables de entorno
├── .gitignore
├── LICENSE
├── package.json
└── README.md
```

---

## Licencia

Este proyecto se distribuye bajo la licencia **MIT**. Consulta el archivo
[`LICENSE`](LICENSE) para más información.
