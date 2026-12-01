# Caso real: cuando la documentación y la trazabilidad fallan

## Mars Climate Orbiter (NASA, 1999): pérdida de una nave por un supuesto no documentado

**Actividad:** Guía 4 — Documentación y Trazabilidad
**Programa:** ADSO — SENA
**Aprendiz:** _(completar nombre)_
**Fecha:** 30/11/2026

---

## 1. Ficha del caso

| Dato | Detalle |
| --- | --- |
| **Caso** | Pérdida del *Mars Climate Orbiter* |
| **Organización** | NASA (JPL) con Lockheed Martin como contratista |
| **Año** | 1999 |
| **Tipo de software** | Software de navegación y cálculo de trayectoria |
| **Falla** | Desacuerdo de unidades entre dos sistemas: libras-fuerza segundo (`lbf·s`) vs. newton segundo (`N·s`) |
| **Consecuencia** | La nave se aproximó demasiado a Marte y se destruyó en la atmósfera |
| **Pérdida estimada** | Orbitador valorado en ~US$125 millones; programa completo: US$327,6 millones |
| **Documento oficial** | *Mars Climate Orbiter Mishap Investigation Board — Phase I Report* (10/11/1999) |

---

## 2. ¿Qué ocurrió?

El 11 de diciembre de 1998 la NASA lanzó el *Mars Climate Orbiter* con el
objetivo de estudiar el clima de Marte. El 23 de septiembre de 1999, durante la
inserción en órbita, se perdió la comunicación con la nave. La investigación
determinó que la nave pasó a unos **57 km** de la superficie, cuando el mínimo
seguro estimado era de **80 km** y la altitud planificada era de **226 km**.

La causa técnica fue una **inconsistencia de unidades**:

- El software de Lockheed Martin calculaba el impulso de los propulsores en
  **libras-fuerza segundo** (`lbf·s`), aunque su *Software Interface
  Specification* (SIS) decía que debía entregarlo en **newton segundo** (`N·s`).
- El software de navegación de la NASA recibía ese dato y lo interpretaba como
  `N·s`, generando un error de un factor de **4,45** en cada corrección de
  trayectoria.

El dato incorrecto se acumuló durante meses. Días antes del ingreso a la órbita,
algunos navegantes notaron que la altitud calculada era menor a la esperada,
pero sus preocupaciones no se documentaron en el formato establecido y no
escalaron con la fuerza suficiente para detener la misión.

---

## 3. ¿Por qué fue un problema de documentación y trazabilidad?

Aunque el error fue técnico, la investigación concluyó que el fallo real fue de
**ingeniería de sistemas y de los mecanismos de control**. La documentación
existía, pero no estaba conectada con la implementación ni con las pruebas.

| Fallo en el proceso documental | Evidencia en el caso | Consecuencia |
| --- | --- | --- |
| **Especificación de interfaz no verificada** | La SIS indicaba `N·s`, pero el software entregaba `lbf·s` y nadie comparó el documento con la salida real. | El error viajó sin detectarse durante toda la misión. |
| **Sin trazabilidad requisito → código → prueba** | No había una matriz que obligara a probar cada supuesto de la interfaz. | Un requisito documentado no tenía evidencia de cumplimiento. |
| **Supuestos no documentados** | La convención de unidades no estaba registrada ni validada en ambos extremos. | Cada equipo asumió que el otro usaba su misma unidad. |
| **Falta de pruebas de contrato entre subsistemas** | NASA y Lockheed Martin probaron sus módulos por separado, no la integración con datos reales. | La incompatibilidad solo apareció en vuelo. |
| **Canal de reporte poco usable** | Navegantes detectaron la anomalía, pero el formato de reporte era burocrático y sus alertas se descartaron. | La información crítica no llegó a la cadena de decisión. |
| **Control de cambios y revisión independiente débiles** | Se discutió una maniobra correctiva (TCM-5), pero no se ejecutó ni quedó registrada formalmente. | Se perdió la última oportunidad de corregir la trayectoria. |
| **Sin lecciones aprendidas aplicadas** | No se usaron listas de verificación de misiones anteriores para validar interfaces. | Se repitieron errores evitables. |

> Frase de Edward Weiler, administrador asociado de ciencia de la NASA:
> *"El problema no fue el error; fue la falla de la ingeniería de sistemas de la
> NASA y de los controles y equilibrios de nuestros procesos para detectarlo.
> Por eso perdimos la nave."*

---

## 4. Costos del caso

| Tipo de costo | Impacto |
| --- | --- |
| **Económico directo** | Pérdida del orbitador (~US$125 millones) y del programa (~US$327,6 millones). |
| **Tiempo** | 286 días de misión y años de trabajo de ingeniería perdidos. |
| **Científico** | Se perdió la misión de estudio del clima marciano y el relevo de comunicaciones del *Mars Polar Lander*. |
| **Reputacional** | Cuestión pública sobre la gestión de calidad y los controles de la NASA. |
| **Oportunidad** | Retraso y rediseño de misiones posteriores. |

---

## 5. ¿Qué faltó mejorar en el proceso de calidad documental?

### 5.1 Controles que debieron existir

1. **Documentación de interfaces con unidades explícitas.** Cada campo debía
   declarar unidad, rango, precisión y responsable.
2. **Matriz de trazabilidad de requisitos (RTM).** Cada requisito de interfaz
   debía enlazar con el módulo que lo implementa y con la prueba que lo verifica.
3. **Pruebas de contrato e integración.** Probar la salida real de un sistema
   contra la entrada esperada del otro, con datos de frontera.
4. **Revisión independiente de la documentación.** Un par externo al equipo debía
   validar que el documento coincidiera con el comportamiento observado.
5. **Gestión de configuración y control de cambios.** Versionar especificaciones,
   software y resultados de prueba, y registrar toda decisión con su justificación.
6. **Canal simple y obligatorio para reportar anomalías.** Cualquier discrepancia
   debía quedar registrada, asignada y con seguimiento hasta su cierre.
7. **Listas de verificación y lecciones aprendidas.** Convertir errores previos en
   controles obligatorios antes del lanzamiento.
8. **Criterios de aceptación verificables.** No aprobar una interfaz solo porque
   "el documento está firmado", sino porque existe evidencia de prueba.

### 5.2 Traducción a prácticas concretas

| Control | Artefacto o práctica | Evidencia |
| --- | --- | --- |
| Unidades y contratos explícitos | Esquema OpenAPI con descripciones, rangos y ejemplos | `docs/openapi.yaml` |
| Código autoexplicativo y trazable | JSDoc con `@param`, `@returns`, `@throws` y `@traceability` | `src/services/*.js` |
| Requisito ↔ código ↔ prueba | Matriz RTM actualizada | `docs/RTM.md` |
| Verificación automática | Pruebas de API y de reglas de negocio | `tests/*.test.js` |
| Instalación reproducible | README con prerrequisitos, pasos y `.env.example` | `README.md` |
| Cambios controlados | Revisión de PR con checklist documental | Este repositorio |
| Decisiones registradas | ADR (Architecture Decision Record) por cambio relevante | `docs/adr/` (recomendado) |

---

## 6. Plan de mejora aplicado a este proyecto

Para evitar que un caso así se repita en el **Puesto de Chance API**, se
implementaron y se recomiendan las siguientes acciones:

### Implementadas

- [x] README con arquitectura, instalación reproducible y variables de entorno.
- [x] `.env.example` versionado y `.env` real excluido en `.gitignore`.
- [x] Especificación OpenAPI 3.0.3 con esquemas, ejemplos y códigos de error.
- [x] Swagger UI disponible en `/api-docs` para probar la API contra el contrato.
- [x] JSDoc en las funciones críticas, con etiqueta `@traceability HU-xxx`.
- [x] Matriz RTM que enlaza 14 historias de usuario con código y pruebas.
- [x] Pruebas automatizadas de reglas de negocio, autorización y documentación.
- [x] Registro de auditoría en la anulación de tiquetes (usuario, motivo, fecha).

### Recomendadas para la siguiente iteración

- [ ] **Pruebas de contrato** que validen que la respuesta real cumple el esquema OpenAPI.
- [ ] **Cobertura mínima** (por ejemplo, 80 %) y reporte en el pipeline de CI.
- [ ] **Pipeline de integración continua** que ejecute `npm ci` y `npm test` en cada PR.
- [ ] **ADR** para decisiones de negocio sensibles (reglas de premios, caducidad, cierre de caja).
- [ ] **Checklist de revisión** que bloquee PR sin README, OpenAPI ni RTM actualizados.
- [ ] **Registro de incidentes** con causa raíz, acción correctiva y responsable.
- [ ] **Versionado de la API** (`/api/v1`) y política de cambios incompatibles.

---

## 7. Caso complementario reciente: CrowdStrike (19 de julio de 2024)

Como ejemplo actual de la misma familia de fallos, el 19 de julio de 2024 una
actualización defectuosa de contenido de CrowdStrike afectó aproximadamente a
**8,5 millones de dispositivos Windows** en todo el mundo. Aerolíneas, bancos y
hospitales detuvieron operaciones; Delta Air Lines canceló miles de vuelos y
estimó pérdidas cercanas a **US$500 millones**.

El informe de causa raíz de la compañía reconoció fallas en la **validación del
contenido** y en el **despliegue gradual**: la actualización se distribuyó sin
una prueba escalonada que permitiera detectar el problema antes de afectar a
todos los clientes. Desde la documentación y la trazabilidad, las lecciones son
similares:

- Todo cambio debe tener **registro, versión, alcance y plan de reversión**.
- Debe existir un **runbook** claro para restaurar el servicio.
- El despliegue debe ser **gradual y verificable**, con criterios de aceptación.
- La comunicación de incidentes debe estar documentada y ser rastreable.

**Fuentes:** comunicado técnico de CrowdStrike y blog de Microsoft sobre el
incidente (ver referencias).

---

## 8. Conclusión

La documentación no es un trámite posterior al desarrollo: es un **mecanismo de
control de calidad**. Un documento que no se verifica contra el código y que no
está conectado con una prueba no previene fallos; solo da una falsa sensación de
seguridad.

La trazabilidad convierte la documentación en evidencia: permite demostrar que
un requisito fue implementado, probado y aceptado. En el caso del *Mars Climate
Orbiter*, la diferencia entre tener un documento y tener **trazabilidad real**
costó una nave, cientos de millones de dólares y años de trabajo científico.

**Pregunta para reflexión:** ¿en tu proyecto actual podrías demostrar, con un
documento y una prueba, qué requisito implementa cada función crítica y quién
aprobó cada cambio?

---

## 9. Referencias

1. NASA. (1999). *Mars Climate Orbiter Mishap Investigation Board — Phase I
   Report*. <https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf>
2. IEEE Spectrum. (1999). *Why the Mars Probe went off course*.
   <https://spectrum.ieee.org/why-the-mars-probe-went-off-course>
3. CNN. (1999). *Metric mishap caused loss of NASA orbiter*.
   <http://www.cnn.com/TECH/space/9909/30/mars.metric.02/index.html>
4. Wikipedia. *Mars Climate Orbiter*.
   <https://en.wikipedia.org/wiki/Mars_Climate_Orbiter>
5. CrowdStrike. (2024). *Falcon update for Windows hosts — technical details*.
   <https://www.crowdstrike.com/blog/falcon-update-for-windows-hosts-technical-details/>
6. Microsoft. (2024). *Helping our customers through the CrowdStrike outage*.
   <https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/>
