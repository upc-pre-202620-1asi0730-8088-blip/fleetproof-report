# Registro de Versiones del Informe

| Versión | Fecha | Autor | Descripción de modificación |
|---|---|---|---|
| 0.1.0 | 2026-09-02 | BLIP | Estructura inicial del informe en Markdown hasta Capítulo V. |
| 0.2.0 | 2026-09-13 | Reyes Limo, Sebastian Eduardo | Desarrollo del Capítulo II, evidencias de Needfinding, Big Picture Event Storming y mejora del Ubiquitous Language. |
| 0.3.0 | 2026-09-20 | Reyes Limo, Sebastian Eduardo | Corrección de los datos de colaboración del `README.md` (códigos y usuarios de GitHub), incorporación de los enlaces de los repositorios del proyecto, actualización de los roles y del estado de AV1, conclusiones del Student Outcome por integrante y cierre de los entregables del plan AV1. Se agregó el video About-the-Team y se completaron las evidencias de ejecución del Capítulo V (US01 a US04) y los anexos de entrevistas y de navegación del prototipo. |
| 0.4.0 | 2026-11-15 | BLIP | AV2: se actualizó el Sprint 3 con evidencias de integración y despliegue, las entrevistas de validación y el video About the Team. |
| v1.0.0 | 2026-11-25 | BLIP | Normalización administrativa del número de versión del informe acumulado AV1, TB1 y AV2; sin cambios de contenido entre v1.0.0 y v4.0.0. |
| v2.0.0 | 2026-11-25 | BLIP | Normalización administrativa del número de versión del informe acumulado AV1, TB1 y AV2; sin cambios de contenido entre v1.0.0 y v4.0.0. |
| v3.0.0 | 2026-11-25 | BLIP | Normalización administrativa del número de versión del informe acumulado AV1, TB1 y AV2; sin cambios de contenido entre v1.0.0 y v4.0.0. |
| v4.0.0 | 2026-11-25 | BLIP | Normalización administrativa del número de versión del informe acumulado AV1, TB1 y AV2; sin cambios de contenido entre v1.0.0 y v4.0.0. |
| v4.0.1 | 2026-12-01 | Reyes Limo, Sebastian Eduardo | Revisión de TB2: actualización de evidencia Git/PR, contrato del catálogo, resultados técnicos, responsables, Student Outcome, formato y enlaces. Fuentes y PDF incorporados a main; sin crear una etiqueta release adicional. |

**Corte TB2 — 01/12/2026:** v4.0.1 identifica esta revisión documental publicada en main. La última release etiquetada continúa en v4.0.0; integrar el documento a main no mueve esa etiqueta histórica.

# Project Report Collaboration Insights

## Repositorio

URL del repositorio del informe: https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report

## Estrategia de colaboración

El equipo BLIP elabora el informe en Markdown usando GitHub como sistema de control de versiones. El archivo principal es `README.md` y cada capítulo tiene un archivo independiente en `docs/`, con el fin de reducir conflictos de edición y evidenciar aportes individuales.

## Evidencias por entrega

| Entrega | Evidencia requerida | Estado |
|---|---|---|
| AV1 | Organización del informe, capítulos iniciales y aportes por integrante. | Historial de septiembre y seis PR integrados; la exposición AV1 se referencia en el Anexo A y no se presenta como About-the-Team. |
| TB1 | Desarrollo de la aplicación y revisión de artefactos del Sprint 2. | Capítulo V, Sprint 2, y commits de octubre de los cinco integrantes; Student Outcome TB1 recuperado de `fae26fb`. |
| TB2 | Catálogo externo con ACL, pruebas, idioma, revisión de documentación y evidencia del cierre. | Backend PR #2 y frontend PR #1 integrados en develop; PR #2–#5 del frontend integrados, con contribuciones de los cuatro integrantes. Las evidencias de publicación distinguen el incremento integrado del servicio público. |
| AV2 | Evidencias ampliadas de colaboración, validación y mejoras. | PR #10 y #12 de evidencia audiovisual; PR #14 de arquitectura. PR #13, #15 y #16 integrados en develop durante la revisión del 25/11/2026, preservando los cambios de Rodrigo y el Student Outcome acumulado. |

El avance de TB2 se registra en 5.2.4. Las capturas de estadísticas se tomaron antes de publicar este avance del informe; las mejoras técnicas de frontend y API descritas como locales todavía no están desplegadas.

## Analíticos de GitHub del informe

![Analíticos de colaboración del repositorio del informe](assets/chapter-5/sprint-3/analiticos-report-contributors.png)

Captura histórica del repositorio `fleetproof-report`, rama `develop`, con el período del 10 de octubre al 14 de noviembre de 2026. Esta evidencia corresponde al corte registrado para AV2; no representa los commits de corrección posteriores a la evaluación.

## Analíticos acumulados y correcciones

![Contributors de GitHub del informe](assets/chapter-5/sprint-3/github-report-contributors-2026-11-25.jpg)

Captura nativa realizada el 25/11/2026 en [GitHub Contributors](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/graphs/contributors), rama `develop`, período visible del 22 de agosto al 21 de noviembre de 2026, excluyendo commits de fusión. GitHub muestra Harrison1024 (20), sebasdev28 (16), llegastian11 (16), DanielPM23 (16) y rod670 (15). Es un corte acumulado calculado por GitHub; no atribuye los commits de las correcciones de hoy a las entregas anteriores.

## Estadísticas de GitHub al 30/11/2026

![Insights actuales del informe](assets/chapter-5/sprint-4/github-report-insights.jpg)

![Contribuciones de los cinco integrantes en el informe](assets/chapter-5/sprint-4/github-report-insights-members.jpg)

Capturas de Contributors sobre `develop`, filtro «Last 3 months», sin commits de fusión. GitHub muestra llegastian11 (29), Harrison1024 (21), sebasdev28 (16), DanielPM23 (16) y rod670 (15). El gráfico agregado indica semanas del 29 de agosto al 28 de noviembre de 2026. Son estadísticas acumuladas del período, no aportes exclusivos de TB2. La auditoría de los cinco repositorios está en [5.2.4.8](06-chapter-5-implementation-validation-deployment.md#5248-team-collaboration-insights-during-sprint) y las capturas completas en el [Anexo H](09-annexes.md#anexo-h-auditoría-de-github).

## Convenciones de GitFlow

| Tipo | Convención |
|---|---|
| Main branch | `main` |
| Development branch | `develop` |
| Documentation branch | `docs/<scope>` |
| Feature branch | `feature/sprint<n>/<short-name>` |
| Release branch | `release/vX.Y.Z` |
| Hotfix branch | `hotfix/<short-name>` |

## Versiones requeridas por producto

| Producto | Releases requeridos |
|---|---|
| Landing Page | `v1.0.0`, `v2.0.0`, `v3.0.0`, `v4.0.0` |
| Frontend Web Application | `v1.0.0`, `v2.0.0`, `v3.0.0` |
| Web Services | `v1.0.0`, `v2.0.0` |

## Evidencia del incremento TB2 al 01/12/2026

El frontend integró [PR #1](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/pull/1), commit `3e4c5fc`, y la API integró [PR #2](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-platform/pull/2), commit `9b6bbe0`, el 30/11/2026 a las 22:21 UTC−5. Las capturas se obtuvieron el 01/12/2026 desde la cuenta del coordinador. La fecha del merge se toma del historial Git, no del rótulo relativo del navegador.

![Figura CI-1. PR #1 del frontend integrado en develop; no acredita un despliegue de producción.](assets/chapter-5/sprint-4/cierre-2026-12-01/frontend-pr-1-integrado.jpg)

Figura CI-1. PR #1 del frontend integrado en develop; no acredita un despliegue de producción.

![Figura CI-2. PR #2 de la API integrado en develop, con el catálogo y las pruebas del incremento.](assets/chapter-5/sprint-4/cierre-2026-12-01/backend-pr-2-integrado.jpg)

Figura CI-2. PR #2 de la API integrado en develop, con el catálogo y las pruebas del incremento.

Los gráficos de Contributors se conservan como estadísticas acumuladas. El Anexo H añade las capturas del 01/12/2026; las tablas de commits y los PR identifican el trabajo concreto del incremento.

**Cierre de integración del 01/12/2026:** Harrison PR #2 (`295e299`), Rodrigo PR #3 (`dd5018b`), Becerra PR #4 (`6fa20c3`) y Daniel PR #5 (`1eea823`) están integrados en develop. El código conjunto supera 19 pruebas y build. Las ramas actuales utilizan `feature/sprint4/`; el historial de los PR conserva su nombre original.

## Publicación de main y actividad de repositorios

El corte del 01/12/2026 incorpora los aportes de los cinco integrantes en main. API PR #3, frontend PR #6 e informe PR #19 publican los respectivos develop. Contributors y commits actuales se incluyen para los cinco repositorios en el Anexo H. La landing ya estaba sincronizada y el mock se documenta como histórico, conservando sus contribuciones originales.
