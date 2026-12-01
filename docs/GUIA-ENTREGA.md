# Guía de entrega — Documentación y Trazabilidad

Esta guía resume **qué se entregó**, **dónde está** y **cómo verificarlo** para la
Guía 4 del programa ADSO.

---

## 1. Checklist de la actividad 3.4

| Punto de la guía | Entregable | Ubicación | Estado |
| --- | --- | --- | --- |
| README con título, descripción y badges | README profesional en Markdown | `README.md` | ✅ |
| Prerrequisitos y comandos de instalación paso a paso | Sección de instalación reproducible | `README.md` | ✅ |
| Variables de entorno de ejemplo | Plantilla `.env.example` | `.env.example` | ✅ |
| Al menos 5 funciones críticas comentadas | 13 funciones con JSDoc + `@traceability` | `src/services/*.js` | ✅ |
| Documentación interactiva de la API | OpenAPI 3.0.3 + Swagger UI | `docs/openapi.yaml`, `/api-docs` | ✅ |
| Matriz de Trazabilidad (RTM) | 14 HU + 1 RNF con código y pruebas | `docs/RTM.md` | ✅ |
| Caso real y análisis de mejora | Caso Mars Climate Orbiter + CrowdStrike | `docs/CASO-REAL.md` | ✅ |
| Pruebas automatizadas | 30 pruebas en 7 suites | `tests/` | ✅ |

---

## 2. Cómo verificar el proyecto en 5 minutos

```bash
# 1. Instalar dependencias exactas
npm ci

# 2. Crear el archivo de entorno
cp .env.example .env

# 3. Ejecutar pruebas (deben pasar las 30)
npm test

# 4. Iniciar el servidor
npm run dev
```

Luego abrir en el navegador:

- Salud: <http://localhost:3000/health>
- Swagger UI: <http://localhost:3000/api-docs>
- Especificación JSON: <http://localhost:3000/api-docs.json>

---

## 3. Recorrido sugerido para la exposición

1. **Problema:** un repositorio sin README, sin contrato de API y sin trazabilidad.
2. **Solución:** README + `.env.example` + OpenAPI/Swagger + JSDoc + RTM.
3. **Demostración:** abrir Swagger, autenticarse y ejecutar un endpoint.
4. **Evidencia de calidad:** mostrar `npm test` con 30 pruebas aprobadas.
5. **Trazabilidad:** abrir `docs/RTM.md` y mostrar cómo una HU llega al código y a la prueba.
6. **Reflexión:** presentar el caso real y las mejoras aplicadas.

---

## 4. Comandos útiles de Git

```bash
# Ver el estado de los cambios
git status

# Agregar todos los archivos nuevos y modificados
git add .

# Crear el commit de la entrega
git commit -m "docs: agrega README, OpenAPI, JSDoc y matriz de trazabilidad"

# Subir a tu repositorio (reemplaza la URL por la tuya)
git remote set-url origin https://github.com/gdiegosg-byte/-Documentaci-n-y-Trazabilidad-diego-.git
git push -u origin main
```

> **Importante:** el archivo `.env` real no se sube. Solo se versiona
> `.env.example`. Si `git status` muestra `.env`, revisa que `.gitignore` esté
> aplicado.

---

## 5. Criterios de evaluación cubiertos

| Criterio de la guía | Cómo se evidencia |
| --- | --- |
| Modifica la documentación técnica de acuerdo con los cambios | README, OpenAPI y JSDoc actualizados con el código real. |
| Estructura la matriz de trazabilidad con coherencia | Cada HU tiene módulo, prueba y estado QA verificable. |
| Aplica estándares de documentación e historias de usuario | Markdown, OpenAPI 3.0.3, JSDoc y formato `HU-xxx`. |

---

## 6. Recomendaciones antes de entregar

- [ ] Reemplazar `<tu-usuario>` en el README y en la URL del repositorio.
- [ ] Completar tu nombre en `docs/CASO-REAL.md`.
- [ ] Verificar que `npm test` pasa en tu máquina.
- [ ] Confirmar que `.env` no está versionado.
- [ ] Revisar que el repositorio sea público o que el instructor tenga acceso.
- [ ] Ejecutar el peer-review con la lista de `docs/CHECKLIST-PEER-REVIEW.md`.
