# Capítulo V: Product Implementation, Validation & Deployment

## 5.1 Software Configuration Management

### 5.1.1 Software Development Environment Configuration

En esta sección se detallan las herramientas y plataformas de software adoptadas por el equipo para coordinar, diseñar, implementar y documentar el ciclo de vida del producto digital. Se especifican el propósito de uso de cada herramienta, su tipo de ejecución y la ruta de acceso o descarga oficial correspondiente:

| Herramienta / Software | Tipo / Modelo | Propósito en el Proyecto | Actividad Asociada | Enlace de Referencia / Acceso |
| :--- | :--- | :--- | :--- | :--- |
| **Miro** | SaaS (Nube) | Plataforma de pizarra visual colaborativa utilizada para la realización de las dinámicas de *EventStorming* (Big Picture y Design-Level), mapeo de procesos de negocio y exploración visual del dominio. | Requirements Management & Domain Modeling | [https://miro.com/](https://miro.com/) |
| **Figma** | SaaS (Nube) | Herramienta de diseño de interfaces vectoriales y prototipado empleada para definir la guía de estilos visuales, *wireframes*, *mock-ups* y los flujos de interacción del *Landing Page* y la aplicación web. | Product UX/UI Design | [https://figma.com/](https://figma.com/) |
| **HackMD (HackMD.io)** | SaaS (Nube) | Entorno de edición colaborativa en tiempo real en formato Markdown, utilizado para redactar, revisar y sincronizar colectivamente el contenido de las secciones del informe de proyecto. | Project Documentation & Reporting | [https://hackmd.io/](https://hackmd.io/) |
| **GitHub** | SaaS (Nube) | Plataforma de alojamiento de repositorios Git utilizada para la gestión centralizada del código fuente, aplicación del flujo *GitFlow*, seguimiento de *commits*, métricas de contribución y control de versiones del informe del proyecto. | Source Code Management & Collaboration | [https://github.com/](https://github.com/) |
| **Trello** | SaaS | Organización del backlog y consulta de tableros. | Project Management | https://trello.com/ |
| **UXPressia** | SaaS | User Personas, Journey Maps y mapas de experiencia. | UX Research | https://uxpressia.com/ |
| **Node.js / npm** | Local | Ejecución de Vue/Vite y pruebas JavaScript; versión compatible con package.json. | Frontend Development | https://nodejs.org/ |
| **.NET SDK / EF Core** | Local | Compilación ASP.NET Core, pruebas y migraciones. | Backend Development | https://dotnet.microsoft.com/download |
| **PostgreSQL / Docker** | Local y nube | Persistencia y base desechable para pruebas; se distingue de producción. | Data / Integration Testing | https://www.postgresql.org/ / https://www.docker.com/ |
| **Netlify / Render / GitHub Pages** | SaaS | Publicación de frontend, API y landing. | Deployment | https://www.netlify.com/ / https://render.com/ / https://pages.github.com/ |

### 5.1.2 Source Code Management

Para garantizar la integridad, trazabilidad y el trabajo colaborativo en el desarrollo de la solución, el equipo utiliza **GitHub** como plataforma centralizada de alojamiento y control de versiones bajo Git.

##### Repositorios del Proyecto

| Producto / Artefacto | Propósito | Enlace al Repositorio en GitHub |
| :--- | :--- | :--- |
| **Project Documentation Report** | Repositorio para la elaboración colaborativa del informe técnico del proyecto en formato Markdown. | [fleetproof-report](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report) |
| **Landing Page** | Repositorio del sitio web estático para la presentación comercial y conversión del modelo de negocio. | [fleetproof-website](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website) |
| **Frontend Web Application** | SPA Vue con pruebas y adaptadores de API. | [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) |
| **Web Services** | ASP.NET Core, PostgreSQL, migraciones, pruebas unitarias y smoke de integración. | [fleetproof-platform](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-platform) |
| **Fake Web Services (histórico)** | Contrato de demostración del Sprint 2; no es la API de producción actual. | [fleetproof-mock-platform](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-mock-platform) |

##### Flujo de Ramas: GitFlow Workflow

El equipo implementa el modelo de flujo de trabajo **GitFlow**, estructurando el ciclo de desarrollo a través de ramas principales y ramas temporales de soporte:

1. **Ramas Principales:**
   * `main`: Contiene el código fuente en estado de producción, estable y totalmente desplegable. Todo cambio en esta rama proviene exclusivamente de fusiones validadas de ramas de lanzamiento (*release*) o parches urgentes (*hotfix*).
   * `develop`: Actúa como la rama de integración continua y base para el desarrollo diario. En ella se consolidan todas las funcionalidades culminadas y revisadas que formarán parte de la siguiente iteración.

2. **Ramas de Soporte:**
   * `feature/<nombre-de-tarea>`: Se desprenden de `develop` para la construcción aislada de una historia de usuario, componente de interfaz o sección de documentación. Una vez completada y verificada la tarea, se integra nuevamente en `develop` a través de un *Pull Request* con revisión previa de pares.
     * *Convención para desarrollo de software:* `feature/sprint<n>/<short-description>` (Ejemplo: `feature/sprint4/reportes-es-en`, `feature/sprint4/importacion-csv`).
     * *Convención para informe de proyecto:* `feature/sprint<n>/capitulo-<id>` (Ejemplo: `feature/sprint4/capitulo-5`); las ramas históricas mantienen su nombre.
   * `release/v<MAJOR.MINOR.PATCH>`: Se crean a partir de `develop` al alcanzar el congelamiento de características planeadas para un hito de entrega (Sprint Review). Sirven para realizar pruebas de aceptación finales, ajustes menores de documentación y preparar el despliegue. Se fusionan hacia `main` (etiquetando el lanzamiento) y de vuelta hacia `develop`.
   * `hotfix/v<MAJOR.MINOR.PATCH>`: Se desprenden directamente de `main` en caso de requerir la corrección crítica e inmediata de un defecto en el entorno de producción. Se fusionan simultáneamente a `main` y a `develop`.

##### Versionado Semántico (Semantic Versioning 2.0.0)

Para el control de versiones y etiquetado de los lanzamientos oficiales (*releases*), se adopta el estándar **SemVer 2.0.0** bajo la nomenclatura `vMAJOR.MINOR.PATCH`:

* **MAJOR:** Incrementa ante cambios incompatibles con versiones previas (*breaking changes*) o entregas de arquitectura estructurales mayores (Ejemplo: transición de entregas mayores finales).
* **MINOR:** Incrementa cuando se añaden nuevas funcionalidades, vistas o endpoints que son compatibles con las versiones existentes hacia atrás (Ejemplo: cierre de un nuevo Sprint como `v0.1.0` para Sprint 1, `v0.2.0` para Sprint 2).
* **PATCH:** Incrementa cuando se introducen correcciones de errores, ajustes de accesibilidad o parches menores que no alteran la compatibilidad previa (Ejemplo: `v0.1.1`).

##### Convención de Mensajes: Conventional Commits

Para mantener un historial de confirmaciones (*commits*) claro, legible y automatizable, los mensajes deben redactarse en idioma inglés siguiendo la especificación de **Conventional Commits**:

* **Estructura obligatoria:**
  ```text
  <type>(<scope>): <short description in present tense>
  ```

### 5.1.3 Source Code Style Guide & Coding Conventions

Para garantizar la legibilidad, mantenibilidad y consistencia del código fuente a lo largo del ciclo de vida del proyecto, el equipo adopta estándares oficiales de codificación reconocidos en la industria.

Como principio general, todos los identificadores en el código (nombres de archivos, variables, funciones, métodos, clases, interfaces, comentarios en el código y mensajes de error o registros) deben redactarse estrictamente en idioma inglés.

##### Convenciones Generales de Nomenclatura

| Lenguaje / Tecnología | Elemento de Código | Convención de Nomenclatura | Ejemplo |
| :--- | :--- | :--- | :--- |
| **HTML5** | Nombres de etiquetas y atributos | lowercase | `<section class="hero">`, `<img src="..." alt="...">` |
| **CSS3** | Clases y selectores | kebab-case | `.btn-primary`, `.vehicle-card-header` |
| **JavaScript / Vue** | Variables y funciones | camelCase | `licensePlate`, `fetchVehicleReports()` |
| **JavaScript / Vue** | Constantes globales | UPPER_SNAKE_CASE | `API_BASE_URL`, `DEFAULT_TIMEOUT` |
| **JavaScript / Vue** | Componentes Vue y Clases | PascalCase | `VehicleReport.vue`, `RiskAssessmentService` |
| **C# (.NET Core)** | Clases, Registros y Structs | PascalCase | `Vehicle`, `ReportService` |
| **C# (.NET Core)** | Interfaces | PascalCase con prefijo 'I' | `IVehicleRepository`, `INotificationService` |
| **C# (.NET Core)** | Métodos y Propiedades | PascalCase | `GetByIdAsync()`, `LicensePlate` |
| **C# (.NET Core)** | Variables locales y parámetros | camelCase | `reportId`, `cancellationToken` |
| **C# (.NET Core)** | Campos privados de clase | _camelCase (guion bajo) | `_dbContext`, `_logger` |

##### Estándares por Lenguaje y Marco de Trabajo

###### 1. HTML5
Se adoptan las directrices de la *Google HTML/CSS Style Guide* y las especificaciones de *W3Schools*:
* **Semántica estructural:** Se prioriza el uso de elementos semánticos de HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) en lugar de contenedores genéricos `<div>`.
* **Sintaxis limpia:** No se emplean mayúsculas en nombres de elementos o atributos. Todos los valores de atributos deben delimitarse con comillas dobles.
* **Accesibilidad (a11y):** Toda imagen debe incluir el atributo `alt` con una descripción textual representativa. Los elementos interactivos deben incluir atributos ARIA (`aria-label`, `aria-expanded`, etc.) cuando la semántica nativa resulte insuficiente.

###### 2. CSS3
Se adoptan las directrices de la *Google HTML/CSS Style Guide*:
* **Formato e indentación:** Se emplea una indentación consistente de 2 espacios sin tabulaciones.
* **Especificidad de selectores:** Se diseñan estilos basados en clases reutilizables (*kebab-case*). Se restringe estrictamente el uso de selectores de ID (`#`) para aplicar estilos y se evita el uso de declaraciones `!important`.
* **Diseño adaptativo:** Las reglas de visualización adaptable deben organizarse mediante consultas de medios (*Media Queries*) siguiendo el enfoque de diseño responsivo.

###### 3. JavaScript & Vue.js
Se adoptan las directrices de la *Google JavaScript Style Guide* y la *Vue Style Guide*:
* **Declaración de variables:** Se prohíbe el uso de la palabra clave `var`. Se utiliza `const` de manera predeterminada y `let` únicamente cuando la variable requiera reasignación.
* **Componentes Vue:** Los nombres de componentes de archivo único (*Single File Components*) deben estructurarse en *PascalCase* y constar de más de una palabra para evitar colisiones con elementos HTML nativos (por ejemplo, `ReportCard.vue` en lugar de `Card.vue`).
* **Manejo asíncrono:** Se prioriza el uso de la sintaxis `async/await` estructurada con bloques `try/catch` para el consumo de servicios asíncronos y llamadas HTTP.

###### 4. C# & ASP.NET Core
Se adoptan las directrices oficiales de *Microsoft C# Coding Conventions* y *Microsoft ASP.NET Core Coding Guidelines*:
* **Estructura y llaves:** Se sigue el estilo Allman para la apertura y cierre de bloques de código, colocando las llaves (`{ }`) en una línea independiente alineada con el nivel de indentación correspondiente (4 espacios).
* **Inyección de dependencias:** Los servicios y repositorios deben desacoplarse mediante interfaces inyectadas vía constructor, almacenándolos en campos privados de solo lectura (`private readonly`).
* **Operaciones asíncronas:** Todo método asíncrono debe llevar el sufijo `Async` (por ejemplo, `SaveVehicleAsync`) y recibir o propagar un token de cancelación (`CancellationToken`) cuando aplique.


### 5.1.4 Software Deployment Configuration

A continuación, se describen las especificaciones técnicas y los procedimientos de construcción y despliegue de FleetProof. La Landing Page utiliza GitHub Pages; la Web Application del Sprint 2 utiliza Netlify y consume una Fake API desplegada en Render. Esta API de demostración no sustituye los servicios backend de producción.

| Producto | Proveedor | Pasos de construcción y despliegue | Variables por nombre, sin secretos | URL y verificación |
|---|---|---|---|---|
| Landing Page | GitHub Pages | 1. Integración de los cambios terminados hacia la rama `main` mediante Pull Request aprobado.<br>2. En el repositorio de GitHub, navegar a **Settings** > **Pages**.<br>3. En la sección **Build and deployment** > **Source**, seleccionar **Deploy from a branch**.<br>4. En el menú desplegable de rama, elegir `main` y en la carpeta seleccionar `/ (root)`. Presionar **Save**.<br>5. GitHub ejecuta de manera automática el workflow de GitHub Actions denominado `pages-build-deployment`. | No aplica justificado. Al tratarse de un sitio web estático desarrollado con HTML5 semántico, CSS3 y JavaScript vanilla, los archivos son interpretados directamente por el navegador del cliente y no requieren variables de entorno ni compilación del lado del servidor. | URL: `https://upc-pre-202620-1asi0730-8088-blip.github.io/fleetproof-website/`<br>Verificación: Respuesta HTTP 200 OK, renderizado responsivo correcto, funcionamiento del selector de idioma (ES/EN), apertura y foco de los modales legales y visualización de notificaciones toast en las llamadas a la acción. |
| Frontend Web Application | Netlify | Vue.js / Vite; construcción con `npm run build`, publicación de `dist/` y redirección SPA. | `VITE_FLEETPROOF_API_URL`, `VITE_AUTH_MODE`, `VITE_PRIME_UI_LICENSE_KEY` | **Done (Sprint 2).** [Aplicación publicada](https://zesty-sorbet-f6d433.netlify.app/login). El panel de Netlify registra la publicación del 10 de octubre de 2026. Evidencia en 5.2.2.5 y 5.2.2.7. |
| Fake Web Services | Render | Node.js / JSON Server; contrato de demostración descrito en 5.2.2.6. | Consultar la configuración y el README del mock; no se publican secretos. | **Done (Sprint 2).** [Health check de la Fake API](https://fleetproof-mock-api.onrender.com/api/v1/health). No incluye fuentes oficiales, pagos reales ni base de datos de producción. |
| Web Services | Render | ASP.NET Core, EF Core y PostgreSQL mediante Docker. | `ConnectionStrings__FleetProof`, `Cors__Origins__0` | [Health check del backend](https://fleetproof-platform.onrender.com/api/v1/health). Evidencia en 5.2.3.7. |

## 5.2 Landing Page, Services & Applications Implementation

### 5.2.1 Sprint 1

#### 5.2.1.1 Sprint Planning 1

**Calendario presencial comunicado por la coordinación para esta entrega:** 2026-09-16, 07:00 PM–10:00 PM (UTC−5). Este calendario organiza la documentación del equipo y se distingue de las fechas de commits y de los registros históricos de trabajo.


El equipo llevó a cabo la sesión de Sprint Planning con el propósito de definir el objetivo central de la iteración, establecer el alcance operativo para el hito AV1 y seleccionar del Product Backlog las historias de usuario orientadas a la implementación, estilizado y despliegue del sitio web estático (Landing Page).

A continuación se presenta el resumen formal de la reunión de planificación del Sprint 1:

| Sprint # | Sprint 1 |
| :--- | :--- |
| **Sprint Planning Background** | |
| **Date** | 2026-08-30 |
| **Time** | 14:00 - 15:30 |
| **Location** | Sesión virtual vía Discord |
| **Prepared By** | Gómez De La Torre Huertas, Rodrigo Fernando |
| **Attendees (to planning meeting)** | Gómez De La Torre Huertas, Rodrigo  / reyes Limo, Sebastian / Palomino Murga, Daniel / Becerra Durand, Sebastian / Payesa Torres Harrison |
| **Sprint 0 Review Summary** | Al tratarse del primer sprint del ciclo de desarrollo, no existe un incremento de software previo sujeto a revisión formal. El equipo consolidó los requerimientos iniciales, los arquetipos de usuario y las directrices de diseño visual en Figma. |
| **Sprint 0 Retrospective Summary** | Como retrospectiva previa, el equipo acordó estandarizar el flujo de trabajo mediante ramas GitFlow y Conventional Commits para evitar conflictos de integración en el repositorio del informe y del producto. |
| **Sprint Goal & User Stories** | |
| **Sprint 1 Goal** | Our focus is on presenting FleetProof and its service offering to potential users.<br>We believe it delivers a clear understanding of vehicle information and fleet monitoring services to individual and business visitors.<br>This will be confirmed when visitors can navigate the published landing page, identify the offering for their segment and access its call to action. |
| **Sprint 1 Velocity** | 11 Story Points |
| **Sum of Story Points** | 11 Story Points |

###### User Stories Comprometidas en el Sprint 1

Para cumplir con el Sprint Goal formulado, se incluyeron en el Sprint Backlog la totalidad de historias de usuario asociadas al Epic EP01 (Landing Page):

* **US001 - View value proposition** (2 Story Points): Presentación visual de la propuesta de valor, segmentos objetivo y llamada a la acción principal.
* **US002 - Fleet monitoring CTA** (2 Story Points): Enlace y redirección de conversión hacia el flujo de incorporación y monitoreo empresarial de flotas.
* **US003 - Vehicle report CTA** (2 Story Points): Enlace y redirección hacia el flujo de consulta y reporte unitario para propietarios y compradores particulares.
* **US004 - Compare plans** (3 Story Points): Cuadro comparativo de los tres planes de suscripción (Personal, Fleet Starter y Fleet Business) con sus respectivos límites y capacidades.
* **US005 - View legal pages** (2 Story Points): Enlaces en el pie de página hacia los Términos y Condiciones del Servicio y las Políticas de Privacidad.


#### 5.2.1.2 Aspect Leaders and Collaborators

| Team Member | GitHub Username | SCM and Rubric | Lean UX | UX Research | Requirements | Product Design and Landing Page |
|---|---|---|---|---|---|---|
| Reyes Limo Sebastian | llegastian11 | L | C | C | C | C |
| Palomino Murga Daniel Stalin | DanielPM23 | C | L | C | C | C |
| Becerra Durand Sebastian Uriel | Sebasdev28 | C | C | L | C | C |
| Gómez De La Torre Huertas Rodrigo Fernando | rod670 | C | C | C | L | C |
| Payesa Torres Harrison Hubert | Harrison1024 | C | C | C | C | L |

#### 5.2.1.3 Sprint Backlog 1

En esta sección se presenta el Sprint Backlog correspondiente al Sprint 1, detallando la descomposición de las historias de usuario del Epic EP01 (Landing Page) en tareas de trabajo (Work-items / Tasks) ejecutables por los miembros del equipo. Cada ítem cuenta con su estimación de esfuerzo en horas, la asignación de un responsable y el seguimiento de su estado de cumplimiento.

###### Tablero de Gestión del Sprint 1

Para el control del flujo de trabajo y seguimiento ágil bajo Kanban/Scrum, el registro histórico enlaza un espacio de Miro:
* **Enlace público al tablero de gestión:** https://miro.com/welcomeonboard/UGpPdEgzanRlS0RmMFBmWXpyclVZeHJiQVhRRjI0dTZpV0I0czlPeWNyUnVVdWJOcXF3eE8rTEZKMnNBaW1jb1hVYkptMmpacEpSWE0zMXBlcGVEQjNXS2xZSFczaFM3dnl6c3dmVnNJdlY5akRQMjhSZVFOanFHWGhnUVhycVN0R2lncW1vRmFBVnlLcVJzTmdFdlNRPT0hdjE=?share_link_id=821007824686

![image](https://hackmd.io/_uploads/SypwBBUFMx.png)


###### Distribución de Tarjetas en el Tablero Digital

* **Lista: To-do (Por hacer)**
  * *(Vacía al cierre del Sprint 1)*
* **Lista: In-Process (En proceso)**
  * *(Vacía al cierre del Sprint 1)*
* **Lista: To-Review (En revisión / QA)**
  * *(Vacía tras la verificación de criterios de aceptación)*
* **Lista: Done (Completado)**
  * `[T01]` Estructuración HTML semántica del encabezado y Hero (US001) - DanielPM23
  * `[T02]` Estilización CSS responsiva y tokens de diseño Material Design (US001) - Sebasdev28
  * `[T03]` Maquetación de la sección y llamada a la acción empresarial (US002) - Harrison1024
  * `[T04]` Configuración de eventos de redirección para monitoreo de flotas (US002) - llegastian11
  * `[T05]` Construcción visual del bloque de consulta vehicular para particulares (US003) - DanielPM23
  * `[T06]` Enrutamiento y script de interacción para reporte unitario (US003) - llegastian11
  * `[T07]` Maquetación HTML de tarjetas de planes de suscripción (US004) - Sebasdev28
  * `[T08]` Diseño responsivo en cuadrícula (CSS Grid/Flexbox) de planes (US004) - DanielPM23
  * `[T09]` Redacción y estructura de Términos de Servicio y Privacidad (US005) - Harrison1024
  * `[T10]` Integración de navegación en el pie de página y metadatos SEO/a11y (US005) - Harrison1024
  * `[T11]` Publicación en GitHub Pages y verificación HTTPS (Restricción) - rod670
  * `[T12]` Documentación técnica del Capítulo V y preparación del informe (Restricción) - rod670

###### Tabla de Control de Estado de Tareas - Sprint 1

**Sprint #: Sprint 1**

| Story Id | Story Title | Task Id | Task Title | Task Description | Estimation (Hours) | Assigned To | Status |
|---|---|---|---|---|---:|---|---|
| **US001** | View value proposition | T01 | **HTML Semantic Layout** | Estructurar el marcado semántico del encabezado y la sección hero principal con la propuesta de valor. | 4 | DanielPM23 (Daniel) | Done |
| **US001** | View value proposition | T02 | **Hero Section Styling** | Aplicar reglas de estilo CSS adaptativas, tipografía y elementos visuales basados en Material Design. | 4 | Sebasdev28 (Becerra) | Done |
| **US002** | Fleet monitoring CTA | T03 | **Enterprise CTA Component** | Maquetar y estilar el componente de llamada a la acción enfocado en administradores de flotas. | 4 | Harrison1024 (Harrison) | Done |
| **US002** | Fleet monitoring CTA | T04 | **Enterprise Redirect Behavior** | Implementar la lógica de redirección y eventos de navegación hacia el flujo empresarial. | 4 | llegastian11 (Reyes) | Done |
| **US003** | Vehicle report CTA | T05 | **B2C CTA Component** | Construir la sección de consulta vehicular individual y diseño del botón de acción para particulares. | 4 | DanielPM23 (Daniel) | Done |
| **US003** | Vehicle report CTA | T06 | **B2C Query Navigation** | Configurar el enrutamiento interactivo para redirigir a los visitantes hacia la consulta por placa. | 4 | llegastian11 (Reyes) | Done |
| **US004** | Compare plans | T07 | **Subscription Pricing Layout** | Diseñar la estructura HTML y tarjetas comparativas para los planes Personal, Fleet Starter y Fleet Business. | 5 | Sebasdev28 (Becerra) | Done |
| **US004** | Compare plans | T08 | **Pricing Grid Responsiveness** | Ajustar el diseño responsivo en cuadrícula (CSS Grid/Flexbox) para la visualización en móviles y escritorio. | 4 | DanielPM23 (Daniel) | Done |
| **US005** | View legal pages | T09 | **Legal Content Views** | Redactar y maquetar los términos de servicio (Terms) y políticas de privacidad (Privacy Policy). | 4 | Harrison1024 (Harrison) | Done |
| **US005** | View legal pages | T10 | **Footer Navigation Links** | Integrar los enlaces de navegación y metadatos de accesibilidad en el pie de página. | 4 | Harrison1024 (Harrison) | Done |
| **General** | Sprint Constraint | T11 | **Deployment Pipeline Setup** | Configurar GitHub Pages vinculado a la rama main de GitHub y validar disponibilidad HTTPS. | 4 | rod670 (Gómez De La Torre) | Done |
| **General** | Sprint Constraint | T12 | **Sprint Documentation & Verification** | Consolidar las evidencias técnicas, matrices y redacción del Capítulo V en el informe Markdown. | 6 | rod670 (Gómez De La Torre) | Done |

**Revisión de estimaciones:** T03, T04, T05 y T06 se reestiman de 3 a 4 h; T10, de 2 a 4 h, para ajustarse al rango de 4–8 h. Son estimaciones revisadas el 25/11/2026, no horas consumidas ni una modificación de las fechas de ejecución. Las estimaciones originales permanecen en el historial Git.

**Esfuerzo estimado revisado: 51 horas.**

#### 5.2.1.4 Development Evidence for Sprint Review

El historial de la release v1.0.0 permite identificar los commits del primer incremento. Las fechas se muestran en UTC−5; las capturas históricas se conservan como apoyo, no sustituyen los identificadores.

| Repository | Branch | Commit Id | Commit Message | Commit Message Body | Committed on (Date) |
|---|---|---|---|---|---|
| [fleetproof-website](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website) | `main` / tag `v1.0.0` | [de9cf13](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website/commit/de9cf1303288d1814acc27e6a555e9a3bc2962ca) | Merge pull request #5 from 1ASI0730-8088-Blit/feature/localization-accesibility-support | Feature/localization accesibility support | 2026-09-19 18:57 UTC−5 |
| [fleetproof-website](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website) | `main` / tag `v1.0.0` | [3ec6392](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website/commit/3ec639211e154e0b8b39d644731a3beeef3d58a8) | Merge pull request #4 from 1ASI0730-8088-Blit/feature/landing-subscription-plans | feat: implement FleetProof subscription plans | 2026-09-18 19:24 UTC−5 |
| [fleetproof-website](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website) | `main` / tag `v1.0.0` | [fe9879b](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website/commit/fe9879b02f2ea9981604f07b8a198761b70416fb) | Merge pull request #3 from 1ASI0730-8088-Blit/feature/landing-product-solutions | Feature/landing product solutions | 2026-09-16 22:55 UTC−5 |
| [fleetproof-website](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website) | `main` / tag `v1.0.0` | [1dd20a8](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website/commit/1dd20a84a82bf307d504a3c248d8173beb039551) | Merge pull request #2 from 1ASI0730-8088-Blit/feature/landing-hero-benefits | feat: add hero and product benefits sections | 2026-09-16 21:17 UTC−5 |
| [fleetproof-website](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website) | `main` / tag `v1.0.0` | [3d031da](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website/commit/3d031daa06892e702dc0a6a1934e4321ae293733) | Merge pull request #1 from 1ASI0730-8088-Blit/feature/landing-navigation | feat: implement landing page navigation and base layout | 2026-09-15 11:20 UTC−5 |

![image](https://hackmd.io/_uploads/rJtIvi2Yfg.png)

![image](https://hackmd.io/_uploads/Hy4ldjnKMg.png)

![image](https://hackmd.io/_uploads/BJcVus3tGe.png)

![image](https://hackmd.io/_uploads/SJa2_o2tGg.png)

![image](https://hackmd.io/_uploads/BJo4Fontze.png)

#### 5.2.1.5 Execution Evidence for Sprint Review

#### 1
![image](https://hackmd.io/_uploads/HJsiF5htMg.png)
![image](https://hackmd.io/_uploads/Sy2nK92Kzg.png)

#### 2
![image](https://hackmd.io/_uploads/SyALccnKfl.png)
![image](https://hackmd.io/_uploads/BkrKqq3KGg.png)

#### 3
![image](https://hackmd.io/_uploads/S1V3cc3Fzx.png)

#### 4
![image](https://hackmd.io/_uploads/HyWZicntGg.png)

A continuación, se presentan las evidencias de ejecución y validación funcional de la Landing Page correspondientes al cierre del Sprint 1, organizadas por historia de usuario y escenarios de prueba:

| User Story / escenario | Resultado esperado | Resultado observado | Captura / video | Estado |
|---|---|---|---|---|
| **US01: Diseño adaptable (Desktop y Móvil)** | La landing page debe adaptarse fluidamente a pantallas de escritorio y dispositivos móviles sin desbordamientos ni textos truncados. | El diseño responsivo se ajusta correctamente en diferentes resoluciones; los bloques de navegación, tarjetas de planes y secciones informativas mantienen legibilidad. | ![Diseño adaptable en móvil (390 px) y escritorio (1280 px)](assets/evidences/us01-responsive.png) | Aprobado |
| **US02: Soporte Multi-idioma (i18n)** | Al cambiar el selector de idioma (EN/ES), todos los encabezados, descripciones y planes de suscripción deben actualizarse dinámicamente sin recargar la página. | La interfaz actualiza reactivamente los textos en base al atributo `data-i18n`, traduciendo títulos, botones y monedas de manera instantánea. | ![Soporte de idiomas con la interfaz en español](assets/evidences/us02-localization.png) | Aprobado |
| **US03: Diálogos Legales Accesibles** | Al pulsar sobre "Terms" o "Privacy" en el pie de página, debe desplegarse un diálogo modal accesible que presente los términos y permita cerrarse con `Escape` o clic externo. | El modal se renderiza correctamente sobre la interfaz, bloquea la interacción de fondo y se cierra sin inconvenientes al presionar la tecla `Escape` o el botón de cierre. | ![Modal legal de Terms of Service](assets/evidences/us03-modal-legal.png) | Aprobado |
| **US04: Enrutamiento de Acciones y Notificaciones Toast** | Al hacer clic en los botones de llamada a la acción (CTA) de los planes o de inicio de sesión, el sistema debe disparar un toast informativo de demostración. | Se despliega la notificación toast flotante en la esquina inferior derecha informando la ruta de demostración configurada, permaneciendo visible temporalmente. | ![Notificación toast con la ruta de demostración](assets/evidences/us04-toast-cta.png) | Aprobado |


#### 5.2.1.6 Services Documentation Evidence for Sprint Review

Durante el desarrollo del **Sprint 1**, el alcance operativo planificado en el Sprint Backlog estuvo focalizado de manera exclusiva en el diseño, estructuración semántica, estilización responsiva, accesibilidad, soporte multi-idioma y despliegue del sitio web estático (Landing Page). 

Por lo tanto, en la presente iteración **no se implementaron servicios web (Web Services / APIs) del lado del servidor**, ni se generaron endpoints operativos ni especificaciones OpenAPI/Swagger.

La arquitectura del backend y los servicios RESTful correspondientes al núcleo de la solución (gestión de flotas, generación de reportes y autenticación) están programados para su diseño e implementación formal a partir del **Sprint 2 (Hito AV2)**. En dicho hito se incorporará la documentación exhaustiva de las APIs, especificaciones interactivas de Swagger/OpenAPI, URLs base de los servicios desplegados y las respectivas evidencias de consumo de endpoints.

#### 5.2.1.7 Software Deployment Evidence for Sprint Review

A continuación, se documenta el registro formal y las evidencias del despliegue en producción de la Landing Page correspondiente al cierre del Sprint 1:

| Producto | Versión / tag real | Commit | URL desplegada | Fecha | Evidencia de despliegue y verificación |
|---|---|---|---|---|---|
| Landing Page | `main` (o `v1.0.0`) | `635ceaa` | `https://upc-pre-202620-1asi0730-8088-blip.github.io/fleetproof-website/` | 2026-09-19 | ![image](https://hackmd.io/_uploads/rJCV2ahYzg.png) |

##### Verificación del Despliegue Operativo

* **Plataforma de Alojamiento:** GitHub Pages mediante GitHub Actions workflow (`pages-build-deployment`).
* **Estado de Disponibilidad:** Operativo con código de respuesta HTTP 200 OK.
* **Criterios Validados:** Carga responsiva completa, funcionamiento del selector bilingüe (ES/EN), apertura interactiva de modales legales y notificación flotante (toast) en llamadas a la acción.
#### 5.2.1.8 Team Collaboration Insights during Sprint

| Integrante | Aporte concreto | Evidencia verificable | Revisión o colaboración |
|---|---|---|---|
| Reyes Limo, Sebastian Eduardo | Capitulo número 2 y feat 4 de la landing page | ![image](https://hackmd.io/_uploads/BkQaaqhFMg.png)| Completo |
| Palomino Murga, Daniel Stalin | La primera mitad del capitulo 4 y feat 1 de la landing page| ![image](https://hackmd.io/_uploads/BJjyyi2tfl.png) | Completo |
| Becerra Durand, Sebastian Uriel | Segunda mitad del capitulo 4 y feat 2 de la landing page| ![image](https://hackmd.io/_uploads/HJY3qs3YMg.png)| Completo |
| Payesa Torres, Harrison Hubert | Capitulos 1 y 3 y feat 3 de la landing page  | ![image](https://hackmd.io/_uploads/ByZXkohFzx.png)| Completo |
| Gómez De La Torre Huertas, Rodrigo Fernando | Capitulo número 5 y feat 5 de la landing| ![image](https://hackmd.io/_uploads/rJ_95o3YGl.png)| Completo |

### 5.2.2 Sprint 2

Esta iteración corresponde al hito **TB1** y se centra en una primera Web Application ejecutable, adaptable e integrada con una Fake RESTful API. La documentación se basa en las User Stories y Story Points del Capítulo III, el diseño del Capítulo IV y los commits verificables de los repositorios. El equipo realizó sesiones de trabajo los días **7 y 8 de octubre de 2026**, según lo informado por el Team Leader. Las estimaciones de tareas son propuestas de planificación, no horas efectivamente trabajadas.

#### 5.2.2.1 Sprint Planning 2

**Calendario presencial comunicado por la coordinación para esta entrega:** 2026-10-07, 07:00 PM–10:00 PM (UTC−5). Este calendario organiza la documentación del equipo y se distingue de las fechas de commits y de los registros históricos de trabajo.


El incremento permite al cliente acceder a su cuenta, solicitar un reporte individual por placa mediante pago simulado, descargar su PDF y gestionar vehículos y planes de flota. La información de Consulta Vehicular, SOAT y SBS Accidentes es ficticia: no se implementan extracción de fuentes, pagos reales ni envío de correos.

| Sprint # | Sprint 2 |
|---|---|
| **Sprint Planning Background** | El Sprint 1 entregó el Landing Page de FleetProof para comunicar la propuesta de valor, los segmentos empresarial y particular, los planes y las condiciones legales. Se trabajaron US001-US005 del Epic EP01, con 11 Story Points, y se documentaron el diseño adaptable, la localización ES/EN y la publicación en GitHub Pages. Esta base de negocio, requisitos y diseño permite enfocar el Sprint 2 en la primera Web Application con Vue.js, integrada con una Fake RESTful API mediante JSON Server. El incremento pasa de presentar los servicios a permitir acceso de usuarios, solicitud de reportes por placa, descarga PDF y gestión de vehículos y suscripciones con datos de demostración. |
| Date | 2026-10-07 — calendario de coordinación |
| Time | 07:00 PM–10:00 PM (UTC−5) |
| Location | Presencial; sala de trabajo con computadoras. |
| Prepared By | Reyes Limo, Sebastian Eduardo; responsable del frontend y consolidación de este registro. |
| Attendees (to planning meeting) | Participación del equipo comunicada por el Team Leader. La relación nominal de asistencia a cada sesión no consta en el registro disponible. |
| Sprint 1 Review Summary | Durante el Sprint 1 se implementaron la propuesta de valor (US001), los CTA de flota y reporte individual (US002 y US003), la comparación de planes (US004) y las páginas legales (US005). El informe registra el Landing Page desplegado en GitHub Pages y evidencias de visualización adaptable, idioma ES/EN, diálogos legales y CTA de demostración. Estos entregables constituyen la base del Sprint 2: el cliente debe poder ejecutar los flujos del producto en una Web Application, no solamente conocer su propuesta comercial. |
| Sprint 1 Retrospective Summary | A partir del trabajo del Sprint 1 se identifica la necesidad de mantener coherencia entre User Stories, wireframes e implementación, mejorar la legibilidad de diagramas y conservar trazabilidad de contribuciones y pruebas. Para la siguiente etapa se organiza el frontend por los seis bounded contexts del Capítulo IV, reutilizando componentes e infraestructura compartidos. También se diferencia el alcance de demostración de los servicios reales: pagos, fuentes oficiales y correos no se consideran integrados por disponer de una Fake API. Esta síntesis se basa en los artefactos y correcciones del repositorio. |
| **Sprint Goal & User Stories** | |
| **Sprint Goal & User Stories** | |
| Sprint 2 Goal | Nuestro objetivo es habilitar el registro de vehículos, los reportes vehiculares y el seguimiento de flotas dentro de la plataforma web utilizando datos de prueba. Creemos que esto ofrece una forma centralizada y sencilla de revisar y organizar la información de los vehículos, tanto para conductores particulares como para administradores de flotas. Sabremos que lo logramos cuando los usuarios puedan completar sin problemas todos los recorridos y acciones previstas directamente en la plataforma web publicada. |
| Sprint 2 Velocity | **31 Story Points como capacidad objetivo propuesta** para las nueve historias seleccionadas. Se diferencia de la velocidad lograda, que se calcula con historias aceptadas al cierre; los 11 SP del Sprint 1 no se extrapolan como medición de esta iteración. |
| Sum of Story Points | **31 SP** para la propuesta de selección indicada a continuación; no representa velocidad lograda ni aceptación de todas las historias. |

| Story Id | Story Title | Story Points | Alcance propuesto y límites |
|---|---|---:|---|
| US006 | Manage user access | 3 | Registro, inicio y cierre de sesión, persistencia de sesión y acceso a datos propios. Perfil adicional sujeto a aprobación del backlog. |
| US007 | View plan usage | 2 | Visualización de consumo y plan; cuotas de demostración, no tarifas comerciales aprobadas. |
| US008 | Register vehicle | 3 | Registro y validación de vehículos de la cuenta, organización por flotas. |
| US009 | Import vehicles | 5 | Importación CSV y reporte de filas inválidas. |
| US010 | Search and filter fleet | 3 | Búsqueda y filtros de tipo, sede y riesgo, incluyendo resultados vacíos. |
| US011 | Request vehicle report | 3 | Solicitud individual por placa y confirmación de pago simulada; sin consulta oficial real. |
| US015 | Download vehicle report | 2 | PDF con diseño, placa, fecha y las tres fuentes ficticias consultadas. |
| US017 | Prioritize critical vehicles | 5 | Dashboard y diferenciación de unidades por riesgo simulado. |
| US020 | Provide vehicle report API | 5 | Endpoints de reportes en Fake RESTful API; no constituye el backend definitivo en C#. |

**Ajuste de alcance de cierre:** la [revisión de criterios en el Capítulo III](04-chapter-3-requirements-specification.md) conserva los identificadores de US012–US015 y US018–US019 y distingue el flujo automático de demostración de las integraciones futuras. US007 y US011 documentan la frecuencia del plan y el pago simulado. Los cambios no amplían retroactivamente las historias comprometidas en Sprint 2 ni declaran aceptación grupal.

#### 5.2.2.2 Aspect Leaders and Collaborators

La matriz registra la distribución de responsabilidad por bounded context indicada por el Team Leader para que los cinco integrantes participen en revisión, pruebas y mejoras del incremento. **L** indica responsable del contexto y **C** colaborador. Esta asignación no modifica la autoría del código existente ni acredita tareas futuras como realizadas.

| Team Member | GitHub Username | Fleet Management | Report Management | IAM | Subscription Management | Vehicle Monitoring | Vehicle Information |
|---|---|---|---|---|---|---|---|
| Reyes Limo, Sebastian Eduardo | llegastian11 | L | L | C | C | C | C |
| Palomino Murga, Daniel Stalin | DanielPM23 | C | C | L | C | C | C |
| Becerra Durand, Sebastian Uriel | sebasdev28 | C | C | C | C | C | L |
| Gómez De La Torre Huertas, Rodrigo Fernando | rod670 | C | C | C | C | L | C |
| Payesa Torres, Harrison Hubert | Harrison1024 | C | C | C | L | C | C |

Cada responsable revisará su contexto, comprobará sus escenarios y registrará sus propias mejoras y evidencias en una rama feature. Las contribuciones previas se mantienen en 5.2.2.8 con sus autores reales. Subir una copia del código existente no sustituye un aporte técnico propio ni justifica reescribir el historial.

#### 5.2.2.3 Sprint Backlog 2

Las tareas descomponen el objetivo del incremento en actividades de **4 a 8 horas estimadas**, según la rúbrica. Los estados permitidos son **To Do, In Process, To Review y Done**. Se usa To Review cuando hay implementación o evidencia parcial pero falta validar todos los criterios; disponer de una pantalla no implica que la historia completa esté aceptada.

**Board del Sprint 2:** URL pública y captura no incorporadas en esta versión. La tabla siguiente no sustituye la evidencia de evolución de tarjetas en una herramienta ágil. No se reutiliza la captura del Sprint 1 como evidencia de este sprint.

La descomposición se revisó el 25/11/2026: se conservaron los identificadores originales y se añadieron subtareas para separar actividades que ya estaban agrupadas en sus descripciones. Las estimaciones revisadas son de 4–8 h por tarea; no representan horas reales ni tarjetas históricas adicionales. Los responsables y los estados proceden del registro existente. La aceptación de cada historia requiere el conjunto de sus tareas.

**Sprint #: Sprint 2**

| Story Id | Story Title | Task Id | Task Title | Task Description | Estimation (Hours) | Assigned To | Status |
|---|---|---|---|---|---:|---|---|
| US006 | Manage user access | S2-T01 | Implement user access | Implementar registro, inicio y cierre de sesión contra la Fake API. | 6 | DanielPM23 | Done |
| US006 | Manage user access | S2-T02 | Isolate account resources | Conservar sesión y restringir recursos por usuario en la API simulada. | 6 | DanielPM23 | Done |
| US007 | View plan usage | S2-T03 | Display plan usage | Mostrar consumo de vehículos, reportes y monitoreos con cuotas de demostración. | 4 | Harrison1024 | Done |
| US007 | View plan usage | S2-T04 | Simulate plan payment | Seleccionar frecuencia semanal/mensual, mostrar QR ficticio y guardar confirmación simulada. | 4 | Harrison1024 | Done |
| US008 | Register vehicle | S2-T05 | Register account vehicle | Validar placa y campos obligatorios y guardar el vehículo de la cuenta. | 4 | llegastian11 | Done |
| US008 | Register vehicle | S2-T18 | Assign registered vehicle to fleet | Crear la flota y asignar el vehículo registrado desde la vista de vehículos. | 4 | llegastian11 | Done |
| US009 | Import vehicles | S2-T06 | Parse fleet CSV | Leer el archivo CSV, validar cabeceras y clasificar filas válidas e inválidas. | 4 | llegastian11 | Done |
| US009 | Import vehicles | S2-T19 | Persist CSV results and display errors | Incorporar las filas válidas y mostrar los errores por fila sin descartar los registros aceptados. | 4 | llegastian11 | Done |
| US010 | Search and filter fleet | S2-T07 | Apply fleet filters | Aplicar búsqueda por texto y filtros de tipo, sede y riesgo. | 4 | llegastian11 | Done |
| US010 | Search and filter fleet | S2-T20 | Display empty search results | Verificar la combinación de filtros y presentar el escenario sin coincidencias. | 4 | llegastian11 | Done |
| US011 | Request vehicle report | S2-T08 | Request individual report | Capturar placa válida sin exigir registro previo en una flota. | 4 | llegastian11 | Done |
| US011 | Request vehicle report | S2-T09 | Simulate individual payment | Mostrar diálogo de pago y QR ficticio; crear reporte con tres fuentes simuladas después de confirmar. | 4 | llegastian11 | Done |
| US015 | Download vehicle report | S2-T10 | Build report PDF document | Generar el documento con diseño FleetProof, placa, fecha y resultados simulados de las tres fuentes. | 4 | llegastian11 | Done |
| US015 | Download vehicle report | S2-T21 | Download generated report PDF | Integrar la descarga desde el reporte y comprobar el documento obtenido. Evidencia: figura 5.2.2-4. | 4 | llegastian11 | Done |
| US017 | Prioritize critical vehicles | S2-T11 | Compute fleet risk indicators | Obtener los indicadores y la distribución de riesgo con datos simulados de la cuenta. | 4 | llegastian11 | Done |
| US017 | Prioritize critical vehicles | S2-T22 | Display risk summary and vehicle list | Mostrar el resumen de riesgo y la tabla de vehículos del panel. | 4 | llegastian11 | Done |
| US020 | Provide vehicle report API | S2-T12 | Configure mock report resources | Configurar los recursos de reportes y de los demás contextos en JSON Server. | 4 | sebasdev28 | To Review |
| US020 | Provide vehicle report API | S2-T23 | Protect mock API resources | Configurar la autenticación de demostración y comprobar el acceso a los recursos protegidos. | 4 | sebasdev28 | To Review |
| General | Sprint constraint | S2-T13 | Deploy frontend and Fake API | Configurar Netlify y Render gratuitos, URL HTTPS de API, redirección SPA y comprobar la versión publicada. | 4 | llegastian11 | Done |
| General | Sprint constraint | S2-T14 | Validate responsive experience | Revisar escritorio y móvil, navegación, diálogos y errores; incorporar evidencias. | 6 | DanielPM23 / rod670 | Done |
| General | Sprint constraint | S2-T15 | Align automatic report workflow | Retirar revisión/publicación manual, revisar Casos y consolidar Monitoreo en Flota conforme al flujo aclarado. | 6 | llegastian11 / rod670 | Done |
| General | Sprint constraint | S2-T16 | Complete sprint evidence | Confirmar reunión y matriz; adjuntar tablero, video, analíticos y aceptación por historia. | 4 | rod670 | In Process |
| General | Sprint constraint | S2-T17 | Update product backlog | Revisar US012-US015, US018-US019 y criterios de pago y frecuencia sin atribuir integraciones reales a la simulación. Evidencia: criterios y Product Backlog del Capítulo III. | 4 | Harrison1024 | Done |

**Trazabilidad de la descomposición:** S2-T18 deriva de S2-T05; S2-T19 de S2-T06; S2-T20 de S2-T07; S2-T21 de S2-T10; S2-T22 de S2-T11; S2-T23 de S2-T12. Se conserva la evidencia de cada actividad original.

**Esfuerzo estimado revisado: 100 horas (23 tareas).** No corresponde a tiempo consumido ni disponibilidad confirmada. Los estados Done de tareas técnicas no declaran terminada la historia cuando existen otros criterios sin validación de aceptación.

**Balance documentado:** 20 tareas Done, 2 To Review (S2-T12 y S2-T23) y 1 In Process (S2-T16). Se completó la revisión documental S2-T17. Las comprobaciones locales del 11 de noviembre de 2026 no implican un nuevo despliegue ni cambian la fecha del Sprint 2.

#### 5.2.2.4 Development Evidence for Sprint Review

Se implementó el frontend por bounded context, una Fake API separada, aislamiento de recursos por cuenta, mejoras adaptables, perfil, PDF de demostración y pagos simulados. Los mensajes y fechas siguientes se obtienen del historial Git; los commits listados no tienen cuerpo adicional, por lo que se registra esa ausencia sin inventar descripciones.

Organización: [upc-pre-202620-1asi0730-8088-blip](https://github.com/upc-pre-202620-1asi0730-8088-blip). Los repositorios de implementación son [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) y [fleetproof-mock-platform](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-mock-platform).

| Repository | Branch | Commit Id | Commit Message | Commit Message Body | Committed on (Date) |
|---|---|---|---|---|---|
| fleetproof-webapp | feature/sprint2-frontend-foundation | [59a5cb3](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/59a5cb3) | feat: initialize FleetProof frontend from course guide | Sin cuerpo adicional | 2026-10-06 |
| fleetproof-webapp | feature/sprint2-frontend-foundation | [a48a0f4](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/a48a0f4) | feat: align frontend with report bounded contexts | Sin cuerpo adicional | 2026-10-06 |
| fleetproof-webapp | feature/sprint2-frontend-foundation | [c90e0d3](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/c90e0d3) | build: prepare frontend and mock API for free hosting | Sin cuerpo adicional | 2026-10-07 |
| fleetproof-webapp | feature/sprint2-frontend-foundation | [964d25c](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/964d25c) | fix: persist sessions and isolate user data with mobile navigation | Sin cuerpo adicional | 2026-10-08 |
| fleetproof-webapp | feature/sprint2-frontend-foundation | [4453b5a](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/4453b5a) | feat: align workspace design and add account settings and demo report PDF | Sin cuerpo adicional | 2026-10-08 |
| fleetproof-webapp | feature/sprint2-frontend-foundation | [c5cd5ee](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/c5cd5ee) | feat: add simulated payments for individual reports and fleet plans | Sin cuerpo adicional | 2026-10-08 |
| fleetproof-mock-platform | feature/sprint2-mock-api | [3dc8f9a](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-mock-platform/commit/3dc8f9a) | feat: initialize FleetProof fake REST API | Sin cuerpo adicional | 2026-10-07 |
| fleetproof-mock-platform | feature/sprint2-mock-api | [9ce8c74](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-mock-platform/commit/9ce8c74) | fix: isolate mock data by authenticated user | Sin cuerpo adicional | 2026-10-08 |
| fleetproof-mock-platform | feature/sprint2-mock-api | [a2526f2](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-mock-platform/commit/a2526f2) | feat: support account settings and demo resource limits | Sin cuerpo adicional | 2026-10-08 |

La tabla evidencia implementación, no aprobación de Pull Requests ni evolución completa de GitFlow. Falta adjuntar capturas de commits y analíticos de GitHub, así como aportes de los demás integrantes en cada producto que corresponda. La nueva versión del Landing Page exigida por TB1 requiere su propia evidencia y no se declara completada por publicar el frontend.

#### 5.2.2.5 Execution Evidence for Sprint Review

Las capturas documentan vistas reales del incremento y pruebas realizadas durante su desarrollo. Se distingue evidencia local de versión pública y no se afirma una cobertura completa de aceptación.

![Dashboard del frontend publicado](assets/chapter-5/sprint-2/frontend-published-design.png)

Figura 5.2.2-1. Dashboard publicado: indicadores y vehículos con datos ficticios de demostración.

![Detalle del reporte con tres fuentes ficticias](assets/chapter-5/sprint-2/frontend-report-design.png)

Figura 5.2.2-2. Captura histórica del detalle de reporte, con los controles manuales que se retiraron en la corrección local de S2-T15.

![Flota en vista móvil durante las pruebas locales](assets/chapter-5/sprint-2/frontend-fleet-mobile-design.png)

Figura 5.2.2-3. Vista móvil de Flota durante pruebas locales; no sustituye validación de todas las vistas en producción.

![PDF de demostración FleetProof](assets/chapter-5/sprint-2/fleetproof-report-pdf-preview.png)

Figura 5.2.2-4. Documento PDF de demostración generado desde un reporte.

![Diálogo de pago simulado publicado](assets/chapter-5/sprint-2/frontend-demo-payment-published.png)

Figura 5.2.2-5. Suscripción publicada: QR ficticio, advertencia de no transferir dinero y confirmación simulada.

| Escenario | Resultado observado | Alcance de la comprobación |
|---|---|---|
| Inicio de sesión y recursos de cuenta | La aplicación consume autenticación y recursos de la Fake API; se implementó aislamiento de datos por usuario. | Confirmar todos los criterios de US006 en revisión de aceptación. |
| Solicitud individual DEM-123 | Tras confirmar pago simulado en pruebas locales, se creó un reporte publicado y se habilitó Descargar PDF. | Datos ficticios; no acredita existencia real de la placa ni disponibilidad de fuentes oficiales. |
| Plan semanal | La confirmación guardó el plan en la API local; la tabla mantuvo Semanal después de recargar. | No prueba ejecución periódica del servidor. |
| Pago en producción | Se visualizó el diálogo y el QR ficticio en Netlify sin efectuar pago real. | No se modificó la suscripción de producción durante esta comprobación. |
| PDF | Se generó un PDF de demostración con identificación y resultados de las fuentes. | Falta validación grupal del contenido y criterios actualizados de US015. |

**Video de navegación:** evidencia audiovisual no incorporada en esta versión. Debe demostrar acceso, reporte individual, pago ficticio, PDF, Flota y suscripción, incluyendo escritorio y móvil. No se inventa URL, duración ni participantes.

##### Verificación local de las correcciones de Sprint 2

El 11 de noviembre de 2026 se ejecutó en Chrome una prueba reproducible (`scripts/sprint2-smoke.mjs`, en el frontend local) contra JSON Server en un puerto local, con un archivo de datos de prueba separado. No se usaron datos de producción.

| Tareas | Comprobación |
|---|---|
| S2-T01, S2-T02 | Registro, login, sesión conservada tras recargar, cierre de sesión y segunda cuenta sin acceso a los recursos de la primera. |
| S2-T03 | Cuotas mostradas con los datos de la prueba: 2 de 50 vehículos, 1 de 100 reportes y 1 de 25 monitoreos activos. |
| S2-T05, S2-T06, S2-T07 | Alta de vehículo, creación de flota y asignación; CSV con una fila válida y dos inválidas procesado sin descartar la válida; filtros de tipo, sede y riesgo y búsqueda sin coincidencias. |
| S2-T11, S2-T12 | Distribución de riesgo visible en el panel; health check del mock, autenticación y consultas a los ocho recursos protegidos; reportes persistidos por la Mock API. |
| S2-T14 | Navegación en escritorio y vista móvil de 390 px; diálogo de alta, error visible de placa inválida y pantalla de flotas sin desborde horizontal de página. |
| S2-T15 | Reporte de flota publicado automáticamente con PDF descargable, sin controles de publicación manual. Creación de caso desde un hallazgo y activación de monitoreo desde Flota. Pagos y fuentes siguen siendo simulados. |

La prueba no acredita horarios de reunión, aprobación grupal de historias ni publicación de videos. La revisión de criterios consta por separado en el Capítulo III.

##### Matriz de verificación por historia

Esta matriz registra ejecución técnica, no una firma de aceptación. El tablero histórico y la aceptación del equipo no se deducen de estos resultados.

| Historia | Resultado comprobado | Fuente |
|---|---|---|
| US006 | Registro, inicio, persistencia y cierre de sesión; aislamiento entre cuentas. | Prueba local, S2-T01 y S2-T02. |
| US007 | Consumo de los tres recursos y activación simulada; persistencia del plan registrada en la prueba previa. | Tabla de escenarios y prueba local, S2-T03 y S2-T04. |
| US008 | Registro de vehículo, alta de flota y asignación con responsable. | Prueba local, S2-T05. |
| US009 | Una fila válida persistida y dos inválidas rechazadas en el mismo CSV. | Prueba local, S2-T06. |
| US010 | Filtros de tipo, sede y riesgo; búsqueda sin coincidencias. | Prueba local, S2-T07. |
| US011 | Solicitud individual DEM-123 y publicación después del pago simulado. | Tabla de escenarios, S2-T08 y S2-T09. |
| US015 | Generación y descarga de PDF con fuentes de demostración. | Figura 5.2.2-4 y prueba local. |
| US017 | Panel con distribución de vehículos por nivel de riesgo. | Figura 5.2.2-1 y prueba local, S2-T11. |
| US020 | Health check, autenticación, creación y consulta de reportes en Mock API. La prueba documentada no certifica todos los códigos de error del contrato. | Prueba local, S2-T12, y contrato en 5.2.2.6. |

#### 5.2.2.6 Services Documentation Evidence for Sprint Review

El servicio de esta entrega es una **Fake RESTful API basada en JSON Server**, utilizada para integración del frontend. No se presenta como backend definitivo en ASP.NET Core ni como integración real con fuentes externas. Base pública: [https://fleetproof-mock-api.onrender.com/api/v1](https://fleetproof-mock-api.onrender.com/api/v1).

La descripción de ejecución y limitaciones se encuentra en el [README del mock](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-mock-platform). Los commits de esta API están registrados en 5.2.2.4. **OpenAPI y documentación interactiva: no implementados en este incremento**; la tabla siguiente describe el contrato implementado y no sustituye ese artefacto exigido por la guía.

| Endpoint | Acciones implementadas | Parámetros y ejemplo | Response y significado |
|---|---|---|---|
| /health | GET | GET /api/v1/health; sin autenticación. | 200, objeto con status: ok y time en formato ISO. Verifica disponibilidad del servicio. |
| /authentication/sign-up | POST | JSON con username y password ficticios. | Creación de cuenta de demostración; conflictos de usuario deben manejarse como errores. |
| /authentication/sign-in | POST | JSON con username y password ficticios. | 200 con token y datos de usuario; credenciales inválidas no generan sesión. |
| /account | GET, PATCH, DELETE | Authorization: Bearer token; modificaciones del perfil requieren los campos definidos por el middleware. | Cuenta propia, actualización o eliminación; no es un catálogo público de usuarios. |
| /vehicles | GET, POST | Token; registro con plate, type, site y owner. | Lista de vehículos propios o recurso creado. |
| /fleets y /assignments | GET, POST, PUT, DELETE | Token; identificador del recurso en operaciones individuales. | Flotas y asignaciones de la cuenta autenticada. |
| /reports y /reports/{id} | GET, POST, PUT, DELETE | Token; id para detalle. Ejemplo: GET /api/v1/reports/1. | Lista o reporte con plate, requestedAt, status y findings; 404 si el recurso no existe o no está disponible para esa cuenta. |
| /subscriptions | GET, POST, PUT | Token; service, plan, status y paymentStatus de demostración. | Plan almacenado y estado simulado; no verifica cobro en una pasarela. |
| /monitorings, /alerts y /cases | GET, POST, PUT, DELETE | Token; id para operaciones individuales. | Recursos simulados propios; no implica correos enviados ni tareas ejecutadas en segundo plano. |

![Evidencia de consumo de la API desde el frontend](assets/chapter-5/sprint-2/frontend-api-network-verified.png)

Figura 5.2.2-6. Comprobación de solicitudes de la Web Application hacia la Fake API. Debe complementarse con ejemplos de errores y documentación interactiva cuando se implementen Web Services reales.

**Limitaciones:** contraseñas ficticias almacenadas sin protección de producción, tokens temporales y almacenamiento efímero. No introducir datos personales, contraseñas reutilizadas ni información de pago.

#### 5.2.2.7 Software Deployment Evidence for Sprint Review

Se desplegó el frontend en Netlify y el mock en Render para disponer de una versión pública sin depender del servidor local. Azure no se utilizó en este incremento.

| Producto | Rama / commit | Configuración aplicada | URL | Evidencia |
|---|---|---|---|---|
| Frontend Web Application | feature/sprint2-frontend-foundation / c5cd5ee | npm run build; salida dist; redirección SPA hacia index.html; VITE_FLEETPROOF_API_URL con base HTTPS del mock. | [FleetProof Web Application](https://zesty-sorbet-f6d433.netlify.app) | Figura 5.2.2-5; versión de pagos verificada el 2026-10-08. |
| Fake RESTful API | feature/sprint2-mock-api / a2526f2 | Render Web Service Free; npm ci; npm start; HOST=0.0.0.0; PORT proporcionado por Render; health check /api/v1/health. | [Health de la Fake API](https://fleetproof-mock-api.onrender.com/api/v1/health) | Figura 5.2.2-6 y configuración versionada en el repositorio. |
| Landing Page | Nueva versión TB1 sin evidencia de publicación | Mantener el despliegue existente y documentar los cambios del sprint, versión, commit y CTA hacia Web Application. | URL actual no verificada tras cambio de nomenclatura. | No se usa la evidencia AV1 para afirmar nueva versión TB1. |

Variables del frontend por nombre, sin valores secretos: VITE_FLEETPROOF_API_URL, VITE_AUTH_MODE y VITE_PRIME_UI_LICENSE_KEY. La clave de licencia no se incluye en el informe. No se creó un tag de release para estos commits.

Render Free puede suspender la instancia por inactividad y demorar la primera solicitud; reinicios o despliegues pueden perder datos escritos en el almacenamiento efímero. Persistir temporalmente registros en JSON Server no equivale a disponer de una base de datos de producción. Falta adjuntar capturas de configuración y logs de despliegue de ambos proveedores para completar la evidencia procedimental exigida.

#### 5.2.2.8 Team Collaboration Insights during Sprint

El historial permite comprobar implementación del frontend y mock por Sebastian Reyes, además de correcciones de diseño realizadas por otros integrantes en el informe. No se atribuyen commits del frontend a compañeros que no figuran en ese repositorio ni se declara participación completa del equipo sin evidencias.

| Integrante | Aporte verificable de Sprint 2 | Evidencia | Actividad de cierre |
|---|---|---|---|
| Reyes Limo, Sebastian Eduardo | Frontend, Fake API, aislamiento de cuentas, PDF, pagos simulados y actualización de imágenes Event Storming. | Commits de 5.2.2.4; [38db5f3 del informe](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/commit/38db5f3). | Incorporar analíticos, tablero y aceptación grupal. |
| Palomino Murga, Daniel Stalin | Reemplazo de diagramas por imágenes y adición de componentes backend al Capítulo IV. | [dbcfa37](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/commit/dbcfa37), [6909446](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/commit/6909446). | Confirmar tareas adicionales de implementación y revisión para TB1. |
| Becerra Durand, Sebastian Uriel | Actualización de diagramas de clases del Capítulo IV. | [2a22184](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/commit/2a22184). | Confirmar tareas adicionales de implementación y revisión para TB1. |
| Gómez De La Torre Huertas, Rodrigo Fernando | Correcciones de diagramas en 4.6.3 y 4.6.4. | [d50ed57](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/commit/d50ed57). | Confirmar tareas adicionales de documentación e implementación para TB1. |
| Payesa Torres, Harrison Hubert | Implementación de la vista, store y recursos de Subscription Management. | Historial de frontend: `ff97dd4`, `70d9f09`, `0b8d0a5`, `520f70c`, visibles en la captura completa. | La revisión posterior de criterios se registra por separado en S2-T17. |

![Historial de integración del frontend en develop](assets/chapter-5/sprint-2/sprint2-team-collaboration.jpg)

Figura 5.2.2-7. Historial de commits del frontend durante TB1. La [captura completa](assets/chapter-5/sprint-2/sprint2-team-commits-completo.jpg) muestra aportes de los cinco integrantes; no equivale a la pantalla de analíticos de GitHub. El gráfico del repositorio del informe está en [Project Report Collaboration Insights](00-report-control.md#estadísticas-de-github-al-30112026).

**S2-T16:** se adjuntaron la matriz de responsabilidades, la matriz de verificación técnica y la captura del historial. Para cerrar la tarea según su alcance faltan URL y captura del tablero original, video de navegación, capturas nativas de analíticos y constancia de horarios y aceptación del equipo. No se presentan reconstrucciones como evidencia histórica.

### 5.2.3 Sprint 3

El incremento de AV2 conecta la Web Application Vue con los Web Services de FleetProof en ASP.NET Core, EF Core y PostgreSQL. El alcance verificado es local: suscripción, vehículos y flotas; además, el panel muestra reportes y sus detalles. Los cobros y las fuentes vehiculares externas no forman parte de la integración real de este incremento.

#### 5.2.3.1 Sprint Planning 3

**Calendario presencial comunicado por la coordinación para esta entrega:** 2026-11-11, 07:00 PM–10:00 PM (UTC−5). Este calendario organiza la documentación del equipo y se distingue de las fechas de commits y de los registros históricos de trabajo.


| Sprint # | Sprint 3 |
|---|---|
| **Sprint Planning Background** | Sprint 2 permitió demostrar Vue sobre una Fake RESTful API. Sprint 3 incorpora servicios con persistencia relacional y conserva el contrato de los recorridos principales. La validación ayuda a distinguir consulta puntual, gestión de flota y seguimiento. |
| Date | 2026-11-08 — registro histórico del Planning |
| Time | 08:00 PM–10:00 PM — registro histórico |
| Location | Via Discord |
| Prepared By | Equipo BLIP; registro consolidado a partir del código y pruebas disponibles. |
| Attendees (to planning meeting) | Todos los integrantes atendieron a la reunión |
| Sprint 2 Review Summary | Quedaron verificados los recorridos del frontend y de la Mock API en escritorio y móvil. |
| Sprint 2 Retrospective Summary | El historial del informe permite identificar oportunidades: registrar pruebas con su versión y ambiente, y distinguir evidencia de ejecución de evidencia de publicación. No se presenta como acta de retrospectiva. |
| **Sprint Goal & User Stories** |• US006: Manage user access (3 SP) <br> • US007: View plan usage (2 SP) <br> •US008: Register vehicle (3 SP) <br> •US020: Provide vehicle report API (5 SP) <br> •T-ACL: Fleet Entitlement ACL & Persistence Integration (5 SP) |
| **Sprint Goal & User Stories** | |
| Sprint 3 Goal | Nuestro objetivo es habilitar en FleetProof la activación de planes, el registro de vehículos y su asignación a una flota. Creemos que esto ofrece una gestión de flotas segura, privada para cada cuenta y con información que se guarda de forma permanente para los usuarios que cuentan con una suscripción activa. <br> Sabremos que lo logramos cuando una asignación siga visible después de actualizar la página, no pueda ser vista ni modificada por otras cuentas, y la plataforma impida registrar cambios en las flotas si el usuario no tiene un plan activo. |
| Sprint 3 Velocity | 21 Story Points de capacidad consignada en el registro de planificación. |
| Sum of Story Points | 18 Story Points comprometidos: 13 de historias de usuario y 5 del trabajo técnico identificado en el cuadro. La capacidad disponible no implica aceptación ni velocidad lograda. |

Historias seleccionadas para el Sprint 3, con los mismos Story Id de la tabla de 5.2.3.3:

| Story Id | Story Title | Story Points | Evidencia del Sprint 3 | Aceptación |
|---|---|---:|---|---|
| US006 | Manage user access | 3 | Registro, inicio de sesión y aislamiento de recursos entre cuentas con PostgreSQL (5.2.3.5). | Sin constancia de aceptación del equipo. |
| US007 | View plan usage | 2 | Catálogo de tres frecuencias, activación del plan y estado persistente tras recargar (5.2.3.5). | Sin constancia de aceptación del equipo. |
| US008 | Register vehicle | 3 | Alta de vehículo, creación de flota y asignación visible tras recargar (5.2.3.5). | Sin constancia de aceptación del equipo. |
| US020 | Provide vehicle report API | 5 | Documento OpenAPI y respuesta de salud con HTTP 200 (5.2.3.6); reportes de la cuenta de prueba consultados desde el panel (5.2.3.5). | Sin constancia de aceptación del equipo. |
| T-ACL | Fleet Entitlement ACL & Persistence Integration | 5 | Verificación de permisos de flota y persistencia (S3-T04). | Tarea técnica; no es una historia de usuario. |
| **Total planificado** | | **18** | 13 de historias y 5 de la tarea técnica. | |

#### 5.2.3.2 Aspect Leaders and Collaborators

Los aspectos del Sprint 3 son los cinco frentes del incremento de AV2: los Web Services en C#, la Web Application en Vue, la arquitectura y el dominio, la validación con usuarios y el Landing Page con los videos. L = líder; C = colaborador. La matriz sigue la responsabilidad de cada integrante en las tareas del Sprint Backlog 3 (5.2.3.3) y se contrasta con los aportes que se pueden comprobar en GitHub, enlazados en 5.2.3.8.

| Team Member | GitHub Username | Web Services | Web Application | Arquitectura | Validación | Landing y audiovisual |
|---|---|---|---|---|---|---|
| Reyes Limo, Sebastian Eduardo | llegastian11 | L | C | C | | C |
| Palomino Murga, Daniel Stalin | DanielPM23 | C | L | C | C | |
| Becerra Durand, Sebastian Uriel | sebasdev28 | C | | L | | |
| Gómez De La Torre Huertas, Rodrigo Fernando | rod670 | C | C | | L | C |
| Payesa Torres, Harrison Hubert | Harrison1024 | | | | C | L |

Relación con las tareas: Web Services (S3-T01, T04, T05 y T09), Web Application (S3-T02, T03 y T10), Arquitectura (S3-T06), Validación (S3-T07 y T08) y Landing y audiovisual (S3-T11 y T12). Los aportes de Reyes Limo en el Landing Page y de Palomino Murga en Arquitectura se añadieron por los commits y PR de 5.2.3.8. Los integrantes que no figuran con commits en esa sección aún no tienen un aporte verificable en GitHub para este Sprint; su marca corresponde a las tareas que tienen asignadas.

#### 5.2.3.3 Sprint Backlog 3

El Sprint 3 busca que un usuario active un plan, registre un vehículo y lo asigne a una flota desde la Web Application conectada a los Web Services. Las tareas se vinculan a historias existentes cuando corresponde; los ítems transversales se registran como técnicos. Las horas son estimaciones propuestas, no horas reales. El estado Done corresponde al alcance verificado de cada tarea: S3-T01 a S3-T05 cuentan con pruebas locales, S3-T09, S3-T10 y S3-T11 con evidencia de publicación, y S3-T07 con el video y el registro de 5.3. S3-T08 sigue en revisión: el registro publicado aún no acredita la muestra ni las pruebas autónomas. Las tareas de arquitectura S3-T06 y S3-T18 permanecen To Review, a cargo del integrante responsable; esta revisión del backlog no modifica los diagramas. Las referencias de publicación y videos de S3-T12 y S3-T19 se contrastan con las secciones del informe. La aceptación de las historias se registra por separado.

El tablero del Sprint 3 está en Trello y es público: [FleetProof – Sprint 3 Backlog](https://trello.com/b/2TKnLvwr/fleetproof-sprint-3-backlog). Sus columnas son To Do, In Process, To Review y Done, y cada tarjeta indica la historia, la tarea, las horas, el responsable y la evidencia.

![Tablero de Trello del Sprint 3 con las tareas S3-T01 a S3-T12](assets/chapter-5/sprint-3/sprint-backlog-3-tablero.png)

Figura 5.2.3.3-1. Captura histórica del tablero público de Trello del Sprint 3, realizada el 14 de noviembre de 2026, con las 12 tarjetas originales en Done. No refleja la descomposición documental ni los estados revisados el 25/11/2026; no acredita la aceptación de las tareas de arquitectura o de la muestra de validación.

La descomposición se revisó el 25/11/2026: se conservaron los identificadores originales y se añadieron subtareas para separar actividades que ya estaban agrupadas en sus descripciones. Las estimaciones revisadas son de 4–8 h por tarea; no representan horas reales ni tarjetas históricas adicionales. Los responsables y los estados proceden del registro existente. La aceptación de cada historia requiere el conjunto de sus tareas.

**Sprint #: Sprint 3**

| Story Id | Story Title | Task Id | Task Title | Task Description | Estimation (Hours) | Assigned To | Status |
|---|---|---|---|---|---:|---|---|
| US006 | Manage user access | S3-T01 | Verify account persistence | Probar registro e inicio de sesión con las cuentas persistidas en PostgreSQL. | 4 | llegastian11 | Done |
| US006 | Manage user access | S3-T13 | Verify account resource isolation | Comprobar que una segunda cuenta no pueda acceder a los recursos de la primera. | 4 | llegastian11 | Done |
| US007 | View plan usage | S3-T02 | Verify subscription selection | Validar las tres frecuencias y los precios por segmento en Vue. | 4 | DanielPM23 / llegastian11 | Done |
| US007 | View plan usage | S3-T14 | Verify simulated subscription activation | Comprobar la confirmación QR simulada y la persistencia de la suscripción activada. | 4 | DanielPM23 / llegastian11 | Done |
| US008 | Register vehicle | S3-T03 | Verify vehicle registration | Registrar el vehículo desde Vue conectado a la API real y comprobar su persistencia. | 4 | DanielPM23 / llegastian11 | Done |
| US008 | Register vehicle | S3-T15 | Verify fleet assignment persistence | Crear la flota, asignar el vehículo y comprobar el resultado después de recargar. | 4 | DanielPM23 / llegastian11 | Done |
| Técnico | Comunicación entre contextos | S3-T04 | Verify context boundary through ACL | Verificar que Flotas consulte los permisos mediante el ACL y no lea directamente el contexto de Suscripciones. | 4 | llegastian11 | Done |
| Técnico | Comunicación entre contextos | S3-T16 | Verify denied fleet writes | Probar que la API rechace las escrituras de flota cuando la cuenta carece del permiso requerido. | 4 | llegastian11 | Done |
| US020 | Provide vehicle report API | S3-T05 | Verify published API contract | Verificar la disponibilidad y las operaciones del documento OpenAPI de los servicios. | 4 | llegastian11 | Done |
| US020 | Provide vehicle report API | S3-T17 | Verify service health | Comprobar la respuesta del endpoint de salud y la conexión a PostgreSQL. | 4 | llegastian11 | Done |
| Técnico | Arquitectura y dominio | S3-T06 | Review architecture diagrams | Revisar Big Picture, Context Map y C4 contra el alcance implementado. Corrección a cargo del integrante responsable. | 4 | sebasdev28 | To Review |
| Técnico | Arquitectura y dominio | S3-T18 | Review domain and integration boundaries | Contrastar los contextos y distinguir integraciones externas de comportamiento local. Corrección a cargo del integrante responsable. | 4 | sebasdev28 | To Review |
| Técnico | Validación | S3-T07 | Analyze validation sessions | Registrar las dos sesiones disponibles y sus hallazgos; no atribuir ejecución autónoma. | 4 | rod670 / Harrison1024 | Done |
| Técnico | Validación | S3-T08 | Validate missing scenarios | Completar muestra por segmento, interacción con Landing y prueba autónoma del flujo empresarial. | 8 | rod670 / Harrison1024 | To Review |
| Técnico | Publicación | S3-T09 | Deploy Web Services | Publicar C# con PostgreSQL persistente y verificar URL, commit y salud. El release se registra en S3-T12. | 8 | llegastian11 | Done |
| Técnico | Publicación | S3-T10 | Deploy integrated Web App | Configurar la API pública, verificar Vue desde la URL de producción y conservar la evidencia. | 6 | DanielPM23 | Done |
| Técnico | Publicación | S3-T11 | Update Landing Page | Publicar la versión AV2 y enlazar los videos cuando estén disponibles. | 6 | Harrison1024 | Done |
| Técnico | Entrega | S3-T12 | Consolidate release and board evidence | Adjuntar analíticos, tablero y enlaces verificables de las releases. | 4 | rod670 / Harrison1024 | Done |
| Técnico | Entrega | S3-T19 | Consolidate audiovisual references | Relacionar los videos del equipo, del producto y de validación con las secciones y anexos correspondientes. | 4 | rod670 / Harrison1024 | Done |

**Esfuerzo estimado revisado: 88 horas (19 tareas).** No corresponde a tiempo consumido.

**Trazabilidad de la descomposición:** S3-T13 deriva de S3-T01; S3-T14 de S3-T02; S3-T15 de S3-T03; S3-T16 de S3-T04; S3-T17 de S3-T05; S3-T18 de S3-T06; S3-T19 de S3-T12. Comparten la evidencia citada para la actividad original, sin atribuir commits nuevos a sus responsables.

**Evidencia de los estados**

- **S3-T01 a S3-T05:** pruebas locales de 5.2.3.5 y 5.2.3.6.
- **S3-T09 y S3-T10:** publicación en Render y Netlify de 5.2.3.7.
- **S3-T11:** el PR #7 del Landing Page (`c8fb901`) se integró, el release v3.0.0 se publicó en `main` y la página de GitHub Pages incrusta el video About the Product y enlaza la aplicación publicada (5.2.3.7 y 5.4).
- **S3-T07:** el video consolidado de las dos sesiones de validación está en Microsoft Stream y su registro está en 5.3.2, 5.3.3 y el Anexo D.
- **S3-T12:** están el video About the Product (5.4 y Anexo E), el video de validación (5.3 y Anexo D), este tablero y las capturas de analíticos de 5.2.3.8.
- **S3-T06:** la revisión de arquitectura queda a cargo del integrante responsable. **S3-T12:** el About-the-Team de AV2 figura en Conclusiones y Anexo F, y las releases se enlazan en 5.2.3.7; las grabaciones o evidencias que no estén incorporadas no se consideran verificadas. Las secciones 5.3 y el Anexo D registran solo las dos sesiones de validación publicadas.


![Figura 5.2.3-B1. Tablero público de Sprint 3 consultado el 01/12/2026: 12 tarjetas en Done.](assets/chapter-5/sprint-4/cierre-2026-12-01/tablero-sprint-3-publico.jpg)

Figura 5.2.3-B1. Tablero público de Sprint 3 consultado el 01/12/2026: 12 tarjetas en Done.

La tabla de este informe conserva las 19 tareas tras el desglose documental del 25/11. El tablero mantiene las 12 tarjetas originales; esa captura no acredita movimientos históricos de las siete subtareas añadidas posteriormente. Los estados de la tabla se contrastan con la ejecución citada, no se deducen de la captura por equivalencia automática.
#### 5.2.3.4 Development Evidence for Sprint Review

El [repositorio del informe](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/branches) contiene correcciones por capítulo. Los commits de documentación no acreditan implementación ni despliegue. Los commits de código del backend y de Vue se vinculan con las publicaciones verificadas en 5.2.3.7.

| Repository | Branch | Commit Id | Commit Message | Commit Message Body | Committed on (Date) |
|---|---|---|---|---|---|
| fleetproof-report | feature/sprint3/capitulo-1 | `8e6a379` | docs: update cover and report control for AV2 | Sin cuerpo adicional. | 2026-11-11 |
| fleetproof-report | feature/sprint3/capitulo-3 | `1c11ff3` | docs: align product backlog with verified demo scope | Sin cuerpo adicional. | 2026-11-11 |
| fleetproof-report | feature/sprint3/capitulo-5 | `e43805e` | docs: document sprint evidence and validation interviews | Sin cuerpo adicional. | 2026-11-11 |
| fleetproof-platform | main | [c1177eb](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-platform/commit/c1177ebcd33140b9e48ba34f6b4f2daeb639f93e) | feat: implement FleetProof platform and Docker deployment | Backend C# y configuración Docker. | 2026-11-14 |
| fleetproof-webapp | develop | [2f5234e](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/2f5234eeae0ef4c1eedf2869cb84ad08ebfe34ca) | Configure Netlify to use real authentication | Autenticación contra el backend de Render. | 2026-11-14 |
| fleetproof-webapp | develop | [48f27d9](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/48f27d9c02bd05accbc12c3eee00b987c3e5412f) | Adapt FleetProof frontend to the validation video design | Navegación lateral, panel y catálogo de planes. | 2026-11-14 |
| fleetproof-platform | main | [b80cdde](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-platform/commit/b80cdde) | feat: add complete class diagram for FleetProof backend | Sin cuerpo adicional. | 2026-11-14 |
| fleetproof-website | feature/landing-av2-update | [c8fb901](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website/commit/c8fb901) | feat: embed the About the Product video and point calls to action to the AV2 web application | Sin cuerpo adicional. Integrado por el PR #7 y publicado con el release v3.0.0. | 2026-11-14 |
| fleetproof-report | feature/sprint3/about-the-product | [c204778](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/commit/c204778) | docs: add the About the Product video to section 5.4 and annex E | Sin cuerpo adicional. Integrado por el PR #10. | 2026-11-14 |

#### 5.2.3.5 Execution Evidence for Sprint Review

| Recorrido | Resultado verificado en local |
|---|---|
| Vue, C# y PostgreSQL | Registro y login; visualización de tres planes por segmento; cancelación del diálogo sin activar; confirmación del plan anual y estado activo tras recargar. |
| Flotas y ACL | Alta de vehículo, creación de flota y asignación con responsable. La asignación persiste. Sin plan activo, la API rechaza las escrituras de flota; las consultas existentes siguen disponibles. |
| Reportes y panel | La cuenta de prueba tiene 30 reportes por placa; el panel mostró tres páginas de diez y el acceso al detalle correspondiente. |
| Aislamiento de cuentas | La prueba de API valida que otra cuenta no pueda consultar ni modificar recursos ajenos. |

![Flota y asignación verificadas en Vue](assets/chapter-5/sprint-3/vue-flota.png)

Figura 5.2.3-1. Asignación de un vehículo a una flota en la aplicación Vue durante la prueba local.

![Planes de suscripción en la aplicación](assets/chapter-5/sprint-3/vue-planes.png)

Figura 5.2.3-2. Catálogo de tres frecuencias en Vue.

El 14 de noviembre de 2026, desde la [aplicación pública](https://zesty-sorbet-f6d433.netlify.app/login), se registró una cuenta de prueba, se inició sesión y se guardó el vehículo ficticio `TST-483`. El vehículo continuó visible al recargar. También se comprobó que el catálogo mostraba las tres frecuencias.

<figure style="margin: 12pt 0; break-inside: avoid">
  <img src="assets/chapter-5/sprint-3/frontend-panel-produccion.png" alt="Panel rediseñado en Netlify" style="display:block; max-height:120mm; margin:auto">
  <figcaption>Figura 5.2.3-3. Panel autenticado del frontend publicado, con navegación lateral y reportes recientes.</figcaption>
</figure>

<figure style="margin: 12pt 0; break-inside: avoid">
  <img src="assets/chapter-5/sprint-3/frontend-flota-produccion.png" alt="Vehículo de prueba visible tras recargar" style="display:block; max-height:120mm; margin:auto">
  <figcaption>Figura 5.2.3-4. El vehículo de prueba permanece visible tras recargar la vista Flota.</figcaption>
</figure>

<figure style="margin: 12pt 0; break-inside: avoid">
  <img src="assets/chapter-5/sprint-3/frontend-planes-produccion.png" alt="Planes del frontend publicado" style="display:block; max-height:120mm; margin:auto">
  <figcaption>Figura 5.2.3-5. Catálogo de planes semanal, mensual y anual en la aplicación pública.</figcaption>
</figure>


**Video de navegación disponible:** [About the Product, 00:29–01:28](https://youtu.be/zLoyj8Rw4oA?t=29) muestra consulta individual, PDF, flotas y vistas desktop/móvil del corte Sprint 3. Se conserva como evidencia de ese incremento; no muestra el catálogo vPIC ni las correcciones añadidas posteriormente en Sprint 4.
#### 5.2.3.6 Services Documentation Evidence for Sprint Review

El backend publica el [documento OpenAPI](https://fleetproof-platform.onrender.com/openapi/v1.json) y el [endpoint de salud](https://fleetproof-platform.onrender.com/api/v1/health). Ambos respondieron HTTP 200. La Web App consume la base `https://fleetproof-platform.onrender.com/api/v1`; el servidor autentica con Bearer y limita los recursos a la cuenta correspondiente. Subscription Management decide la elegibilidad y el ACL traduce esa decisión al permiso que consume Fleet Management. No se requiere HTTP entre esos dos módulos.

| Recurso | Operaciones de referencia | Resultado |
|---|---|---|
| `/health` | GET | Comprueba la conexión de la API con PostgreSQL. |
| `/authentication/sign-up`, `/authentication/sign-in` | POST | Registro y autenticación; el inicio exitoso devuelve el token de sesión. |
| `/subscriptions` | GET, POST; PUT por identificador | Consulta, alta y actualización de frecuencia, segmento y estado del plan. |
| `/vehicles`, `/fleets`, `/assignments` | GET y POST | Recursos de la cuenta. Sin plan activo, crear flota o asignación devuelve 403. |
| `/reports` | GET, POST; PUT por identificador | Consulta y gestión de reportes de demostración de la cuenta. |

![Documento OpenAPI del backend C# en local](assets/chapter-5/sprint-3/openapi-local.jpg)

Figura 5.2.3-6. Especificación OpenAPI del backend FleetProof v1 consultada en el entorno local.

![Respuesta exitosa del health check local](assets/chapter-5/sprint-3/health-local.jpg)

Figura 5.2.3-7. Respuesta `{"status":"ok"}` a `GET /api/v1/health` en local. La comprobación confirma que el backend pudo conectarse a PostgreSQL en ese entorno.

#### 5.2.3.7 Software Deployment Evidence for Sprint Review

El 12 de noviembre de 2026 se aprovisionó PostgreSQL 17 en Render, en la región Oregon. Desde la terminal local se ejecutó `dotnet ef database update` contra la base remota para aplicar el esquema antes de publicar el servicio C#.

| Producto | Publicación verificada | Evidencia |
|---|---|---|
| Landing Page | [GitHub Pages](https://upc-pre-202620-1asi0730-8088-blip.github.io/fleetproof-website/), rama `main`, commit `6bd737c`. La página incrusta el video About the Product de YouTube y sus llamadas a la acción abren la aplicación publicada en Netlify. | PR #7 (`c8fb901`) integrado en `develop`, release v3.0.0 (PR #8) y corrección de recursos (PR #9) en `main`. La compilación de GitHub Pages figura como `built` para `6bd737c`. |
| Web Application | [Netlify](https://zesty-sorbet-f6d433.netlify.app/login), rama `develop`, commit `48f27d9`. Vue se compiló con la URL pública de Render y autenticación real. | [Publicación del frontend](https://app.netlify.com/projects/zesty-sorbet-f6d433/deploys/6af88a0a514969ab8779f55e), figura 5.2.3-11 y pruebas en 5.2.3.5. |
| Web Services | [Render](https://fleetproof-platform.onrender.com/api/v1/health), rama `main`, commit `c1177eb`. ASP.NET Core en Docker con PostgreSQL 17. | [Despliegue del backend](https://dashboard.render.com/web/srv-dbs7g7ei0phs73cbg380/deploys/dep-dbs7ooj0pb7s739o1te0), figura 5.2.3-10 y OpenAPI en 5.2.3.6. |

![Instancia PostgreSQL 17 disponible en Render](assets/chapter-5/sprint-3/postgresql-render.jpg)

Figura 5.2.3-8. Instancia `fleetproof-postgres-av2` disponible en Oregon en el plan Free de Render.

![Migraciones de EF Core aplicadas a PostgreSQL en Render](assets/chapter-5/sprint-3/migraciones-render.png)

Figura 5.2.3-9. Aplicación de la migración `AddSubscriptionAudience` a la base remota. La salida final `Done.` confirma que el comando terminó.

<figure style="margin: 12pt 0; break-inside: avoid">
  <img src="assets/chapter-5/sprint-3/render-live.png" alt="Despliegue exitoso en Render" style="display:block; max-height:120mm; margin:auto">
  <figcaption>Figura 5.2.3-10. Servicio Docker activo en Render. Las comprobaciones de salud registran HTTP 200.</figcaption>
</figure>

<figure style="margin: 12pt 0; break-inside: avoid">
  <img src="assets/chapter-5/sprint-3/netlify-produccion.png" alt="Deploy de producción en Netlify" style="display:block; max-height:120mm; margin:auto">
  <figcaption>Figura 5.2.3-11. Netlify registra como publicado el commit 48f27d9 de develop.</figcaption>
</figure>

**Releases en GitHub**

| Producto | Versión publicada | Alcance |
|---|---|---|
| Landing Page | [v3.0.0](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website/releases/tag/v3.0.0) | Landing de AV2 con el video About the Product incrustado y los enlaces a la aplicación publicada. La versión [v2.0.0](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website/releases/tag/v2.0.0) es la anterior a AV2. |
| Web Application | [v2.0.0](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/releases/tag/v2.0.0) | Integra en `main` y `develop` el frontend de AV2 y su conexión con Render; cierre de versión del 25/11/2026, commit `5ee5c6b`. Las capturas originales de AV2 conservan su commit de referencia `48f27d9`. |
| Web Services | [v1.1.0](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-platform/releases/tag/v1.1.0) | Backend publicado en Render desde `34a2e70`, con historial de revisiones del PR #1 y migración aplicada el 25/11/2026. La v1.0.0 corresponde al corte original de AV2. |
| Informe | [v4.0.0](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/releases/tag/v4.0.0) | Normalización del versionado solicitada el 25/11/2026. Las versiones v1.0.0 a v4.0.0 se distinguen por metadatos de versión; no representan cuatro entregas históricas reconstruidas. La prerelease anterior `av2-capitulo-5` se conserva como referencia de revisión. |

#### 5.2.3.8 Team Collaboration Insights during Sprint

Se separaron las correcciones por capítulo para facilitar su revisión e integración. La evidencia son las [ramas de Sprint 3](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/branches), los commits de 5.2.3.4, los PR del Landing Page y las capturas de analíticos de GitHub. La matriz LACX de 5.2.3.2 se contrasta con la tabla siguiente.

| Integrante | Aporte verificable del Sprint 3 | Evidencia | Revisión o colaboración |
|---|---|---|---|
| Reyes Limo, Sebastian Eduardo (llegastian11) | Backend C# con PostgreSQL y configuración Docker para su despliegue; frontend conectado a la autenticación real y adaptado al diseño de la validación; integración del Landing Page y publicación de su release v3.0.0; documentación del Sprint en el informe. | [c1177eb](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-platform/commit/c1177eb), [2f5234e](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/2f5234e), [48f27d9](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/48f27d9), PR #8 y #9 del Landing Page, [638906f](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/commit/638906f) del informe. | Integró el PR #7 del Landing Page y el PR #10 del informe, ambos de Harrison1024. |
| Palomino Murga, Daniel Stalin (DanielPM23) | Diagrama de clases completo del backend; Capítulo IV del informe: diagramas de componentes y estructura relacional de PostgreSQL. | [b80cdde](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-platform/commit/b80cdde) en el backend; [0ddc1dd](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/commit/0ddc1dd), [2477b49](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/commit/2477b49) y [315f0be](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/commit/315f0be) en la rama `feature/sprint3/capitulo-4`. | La rama se integró a `develop` por el PR #14. La revisión actual no modifica sus diagramas. |
| Becerra Durand, Sebastian Uriel (sebasdev28) | No registra commits en los repositorios de FleetProof entre el 2026-10-11 y el 2026-11-15. | Capturas 5.2.3.8-1 a 5.2.3.8-4. | Sin revisiones registradas. |
| Gómez De La Torre Huertas, Rodrigo Fernando (rod670) | Actualizó fecha, horario, modalidad y asistentes de la planificación, y registró historias y puntos del Sprint 3. | [c410aeb](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/commit/c410aeb) y [2b59bb7](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/commit/2b59bb7). | Sin revisiones registradas. |
| Payesa Torres, Harrison Hubert (Harrison1024) | Landing Page de AV2 con el video About the Product incrustado y las llamadas a la acción hacia la aplicación publicada; video About the Product; video de las entrevistas de validación; secciones 5.3, 5.4 y los anexos D y E del informe. | [c8fb901](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-website/commit/c8fb901), [c204778](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-report/commit/c204778), PR #12 del informe, [video en YouTube](https://youtu.be/zLoyj8Rw4oA). | Sus PR #7 y #10 fueron revisados e integrados por llegastian11. |

Las capturas siguientes son páginas públicas de GitHub. Cada una muestra el repositorio, la rama y el período consultado.

![Colaboradores del repositorio del informe en la rama develop](assets/chapter-5/sprint-3/analiticos-report-contributors.png)

Figura 5.2.3.8-1. Analíticos de colaboración de `fleetproof-report`, rama `develop`, del 10 de octubre al 14 de noviembre de 2026, sin commits de fusión: llegastian11 con 5 commits y Harrison1024 con 1.

![Colaboradores del repositorio del backend en la rama main](assets/chapter-5/sprint-3/analiticos-platform-contributors.png)

Figura 5.2.3.8-2. Analíticos de colaboración de `fleetproof-platform`, rama `main`, del 10 de octubre al 14 de noviembre de 2026, sin commits de fusión: llegastian11 con 1 commit y DanielPM23 con 1.

![Commits del frontend en la rama develop](assets/chapter-5/sprint-3/analiticos-webapp-commits-develop.png)

Figura 5.2.3.8-3. Commits de `fleetproof-webapp`, rama `develop`, del 11 de octubre al 15 de noviembre de 2026: los dos commits son de llegastian11.

![Commits del Landing Page en la rama main](assets/chapter-5/sprint-3/analiticos-website-commits-main.png)

Figura 5.2.3.8-4. Commits de `fleetproof-website`, rama `main`, del 11 de octubre al 15 de noviembre de 2026: incluye el commit `c8fb901` de Harrison1024 y los PR #7, #8 y #9 integrados por llegastian11.

La tabla registra aportes verificables de cuatro integrantes. La tarea de Becerra Durand consta en el backlog; queda por vincular su evidencia individual.

### 5.2.4 Sprint 4

Durante el Sprint 4 se trabaja en la versión final de FleetProof para TB2. Las actividades incluyen probar los recorridos de ambos segmentos, completar la documentación de la API y reunir las evidencias de validación y colaboración del equipo.

#### 5.2.4.1 Sprint Planning 4

**Calendario presencial comunicado por la coordinación para esta entrega:** 2026-11-25, 07:00 PM–10:00 PM (UTC−5). Este calendario organiza la documentación del equipo y se distingue de las fechas de commits y de los registros históricos de trabajo.


La preparación técnica prioriza que los dos segmentos puedan completar sus recorridos con información comprensible y permisos coherentes. El registro de las tres reuniones presenciales y sus horarios se encuentra en el Anexo F. La tabla siguiente distingue los datos de planificación que el equipo debe acordar de los resultados técnicos ya comprobados.

| Sprint # | Sprint 4 |
|---|---|
| **Sprint Planning Background** | |
| Date | 2026-11-25 — calendario de coordinación |
| Time | 07:00 PM–10:00 PM (UTC−5) |
| Location | Presencial; sala de trabajo con computadoras. |
| Prepared By | Reyes Limo, Sebastian Eduardo |
| Attendees (to planning meeting) | Reyes Limo, Sebastian Eduardo; Palomino Murga, Daniel Stalin; Becerra Durand, Sebastian Uriel; Gómez De La Torre Huertas, Rodrigo Fernando; Payesa Torres, Harrison Hubert. |
| Sprint 3 Review Summary | Aplicación Vue y API en Render integradas; dos validaciones documentadas, insuficientes para cubrir la muestra por segmento; arquitectura y evidencia audiovisual requieren cierre. |
| Sprint 3 Retrospective Summary | Las observaciones del docente evidenciaron fallas en trazabilidad, formato y sincronización de ramas. El cierre separa ejecución técnica, aceptación por usuarios y publicación. |
| **Sprint Goal & User Stories** | |
| Sprint 4 Goal | Nuestro objetivo es permitir que los propietarios de vehículos y gestores de flotas consulten el catálogo, entiendan los reportes en su propio idioma y revisen los cambios registrados en sus vehículos. Creemos que esto brinda información más clara y una operación con total trazabilidad para ambos perfiles de usuarios. <br> Sabremos que lo logramos cuando todos los recorridos y pruebas de funcionamiento se completen con éxito, las guías de uso coincidan exactamente con las funciones disponibles y las versiones finales aprobadas estén activas y accesibles en los productos publicados. |
| Sprint 4 Velocity | 43 Story Points de capacidad de organización para este corte. No es velocidad lograda. |
| Sum of Story Points | 43 Story Points en la selección de trabajo siguiente. |

La selección organiza el trabajo restante del corte local. No se deriva de horas del backlog ni acredita una aceptación histórica del Planning. Las actividades y pruebas se registran por separado de su publicación.


| Story Id | Story Title | Story Points | Responsable del frente |
|---|---|---:|---|
| US006 | Manage user access | 3 | Reyes Limo, Sebastian Eduardo |
| US009 | Import vehicles | 5 | Gómez De La Torre Huertas, Rodrigo Fernando |
| US015 | Download vehicle report | 2 | Palomino Murga, Daniel Stalin |
| US018 | Monitor vehicle changes | 5 | Payesa Torres, Harrison Hubert |
| TS-EXT | Integrate vehicle catalog | 5 | Reyes Limo, Sebastian Eduardo |
| TS-UX | Verify responsive navigation | 3 | Becerra Durand, Sebastian Uriel |
| TS-DOC | Maintain release documentation | 3 | Reyes Limo, Sebastian Eduardo |
| TS-ARCH | Align architecture artifacts | 3 | Palomino Murga, Daniel Stalin |
| TS-VIDEO | Publish product communication | 3 | Payesa Torres, Harrison Hubert |
| TS-DEPLOY | Verify final publication | 3 | Reyes Limo, Sebastian Eduardo |
| US020 | Provide vehicle report API | 5 | Reyes Limo, Sebastian Eduardo |
| T-ACL | Fleet entitlement ACL | 3 | Reyes Limo, Sebastian Eduardo |
| **Total** | | **43** | |
#### 5.2.4.2 Aspect Leaders and Collaborators

La distribución se corresponde con los cinco paquetes de implementación y con los frentes documentales del cierre. L identifica al responsable de coordinar el aspecto; C identifica apoyo y revisión. Esta matriz asigna trabajo, no declara terminadas las tareas.

| Team Member | GitHub Username | Integración y permisos | Pruebas y documentación | Comunicación audiovisual | Informe y publicación |
|---|---|---|---|---|---|
| Reyes Limo, Sebastian Eduardo | llegastian11 | **L** | C | C | C |
| Payesa Torres, Harrison Hubert | Harrison1024 | C | C | **L** | C |
| Palomino Murga, Daniel Stalin | DanielPM23 | C | C | C | **L** |
| Becerra Durand, Sebastian Uriel | sebasdev28 | C | **L** | C | C |
| Gómez De La Torre Huertas, Rodrigo Fernando | rod670 | C | C | C | C |

#### 5.2.4.3 Sprint Backlog 4

Se descompone el cierre en tareas de 4–8 horas por historia. Las horas corresponden a planificación, no a duración medida. Las asignaciones nominales distinguen el frente de trabajo de la aceptación del incremento. Los estados Done recogen los resultados verificados de integración, pruebas, documentación y publicación. Las evidencias del despliegue final en main se incluyen en las secciones 5.2.4.7 y Anexo H. No se dispone de una captura de un tablero público de Sprint 4; el tablero de Sprint 3 se conserva en su propia sección y no se presenta como evidencia de este sprint.

**Sprint #: Sprint 4**

| Story Id | Story Title | Task Id | Task Title | Task Description | Estimation (Hours) | Assigned To | Status |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| US006 | Manage user access | S4-T01 | Set default language and preference | Configurar inglés inicial, códigos en-US/es-419 y conservación de la selección de idioma. | 4 | Reyes Limo, Sebastian Eduardo | Done |
| US006 | Manage user access | S4-T02 | Verify access and language | Probar acceso local con cuentas separadas, títulos, mensajes y catálogos ES/EN. | 4 | Reyes Limo, Sebastian Eduardo | Done |
| US020 | Provide vehicle report API | S4-T03 | Document API operations | Documentar verbo, ruta, parámetros y respuestas de las 29 operaciones y habilitar Swagger. | 6 | Reyes Limo, Sebastian Eduardo | Done |
| US020 | Provide vehicle report API | S4-T04 | Verify API behavior | Ejecutar unitarias y pruebas HTTP de integración sobre PostgreSQL local desechable. | 6 | Reyes Limo, Sebastian Eduardo | Done |
| T-ACL | Context integration | S4-T05 | Isolate subscription access in Vue | Traducir la cobertura publicada por Suscripciones al permiso de Flotas mediante un adaptador. | 4 | Reyes Limo, Sebastian Eduardo | Done |
| T-ACL | Context integration | S4-T06 | Verify the context boundary | Probar denegación, actualización de cobertura y creación de flota con plan autorizado. | 4 | Reyes Limo, Sebastian Eduardo | Done |
| TS-UX | Responsive and accessibility | S4-T07 | Correct mobile overflow | Contener el desplazamiento horizontal de las tablas y revisar navegación móvil. | 4 | Becerra Durand, Sebastian Uriel | Done |
| TS-UX | Responsive and accessibility | S4-T08 | Verify keyboard and UI language | Revisar teclado y foco del paquete móvil y la feature ES/EN de Daniel; 13 pruebas y build de esa rama superados. | 6 | Palomino Murga, Daniel Stalin / Becerra Durand, Sebastian Uriel | Done |
| T-VALID | User validation | S4-T09 | Complete validation sessions | Obtener entre 3 y 5 sesiones válidas por segmento sobre landing y Vue. | 8 | Equipo | To Do |
| T-VALID | User validation | S4-T10 | Evaluate findings and improve | Completar Anexo D, vincular problemas con evidencias, severidad, corrección y nueva comprobación. | 8 | Equipo | To Do |
| TS-VIDEO | Product and team videos | S4-T11 | Prepare final video material | Preparar guion y fotografías de reuniones para la edición final, conservando testimonios auténticos. | 4 | Payesa Torres, Harrison Hubert | Done |
| TS-VIDEO | Product and team videos | S4-T12 | Publish final videos | Publicar las versiones finales en Stream/YouTube e incrustarlas en landing con enlaces verificados. | 6 | Payesa Torres, Harrison Hubert | Done |
| TS-DOC | Final report | S4-T13 | Integrate TB2 evidence | Incorporar Sprint 4, pruebas, reuniones, acceso local de demostración y datos verificados. | 6 | Reyes Limo, Sebastian Eduardo | Done |
| TS-DOC | Final report | S4-T14 | Audit final deliverables | Revisar PDF, Outcome de los cinco miembros, presentación, Performance y exposición antes de cerrar. | 6 | Reyes Limo, Sebastian Eduardo | To Do |
| TS-EXT | Third-party service | S4-T15 | Research a free service | Investigar vPIC, comprobar consultas públicas y documentar cobertura y limitaciones. | 4 | Reyes Limo, Sebastian Eduardo | Done |
| TS-EXT | Third-party service | S4-T16 | Integrate approved external service | Integrar el catálogo vPIC mediante ACL; pruebas de contrato, errores y caché superadas. Merge frontend PR #1 y backend PR #2; no equivale a publicación. | 8 | Reyes Limo, Sebastian Eduardo | Done |
| TS-ARCH | Architecture alignment | S4-T17 | Review C4 and SPA | Corrección A14 delegada al integrante responsable, conservando el formato original. | 6 | Palomino Murga, Daniel Stalin | To Do |
| TS-ARCH | Architecture alignment | S4-T18 | Review implementation alignment | Corrección A15 delegada: coherencia de fuentes, persistencia, componentes y comportamiento. | 6 | Palomino Murga, Daniel Stalin | To Do |
| TS-DEPLOY | Final publication | S4-T19 | Prepare release evidence | Acordar versión de cierre y reunir hashes, pruebas y artefactos consistentes. | 4 | Reyes Limo, Sebastian Eduardo | Done |
| TS-DEPLOY | Final publication | S4-T20 | Publish and verify final products | Integrar a main y desplegar únicamente después de aprobación; verificar el incremento público. | 6 | Reyes Limo, Sebastian Eduardo | Done |
| US009 | Import vehicles | S4-T21 | Validate CSV preview | Validar estructura, placas, duplicados y errores por registro antes de guardar; paquete local probado. | 4 | Gómez De La Torre Huertas, Rodrigo Fernando | Done |
| US009 | Import vehicles | S4-T22 | Persist accepted CSV rows | Guardar solo filas aceptadas, detener fallos de sesión/red y presentar resumen de resultados. | 4 | Gómez De La Torre Huertas, Rodrigo Fernando | Done |
| US015 | Download vehicle report | S4-T23 | Localize report data | Aplicar el idioma activo a las frases simuladas conocidas sin alterar fuentes externas. Feature publicada de Daniel. | 4 | Palomino Murga, Daniel Stalin | Done |
| US015 | Download vehicle report | S4-T24 | Verify PDF language | Generar y comprobar PDF ES/EN; pruebas de la feature de Daniel superadas. | 4 | Palomino Murga, Daniel Stalin | Done |
| US018 | Monitor vehicle changes | S4-T25 | Consume persistent history | Consultar el historial público del monitoreo de la cuenta y ordenar las revisiones. | 4 | Payesa Torres, Harrison Hubert | Done |
| US018 | Monitor vehicle changes | S4-T26 | Verify monitoring states | Mostrar vacío, error, sin cambios y cambio detectado; paquete local con evidencia. | 4 | Payesa Torres, Harrison Hubert | Done |

**Esfuerzo de planificación: 134 horas, 26 tareas; 118 horas corresponden a las 24 tareas fuera de validaciones.**

**Paquetes funcionales del cierre:** US009 se concreta en la importación CSV de Rodrigo; US015 en los reportes ES/EN de Daniel; US018 en la consulta de historial de Harrison; TS-UX en las correcciones móviles de Becerra; TS-EXT en el catálogo y ACL de Reyes. Sus ramas feature se revisan hacia develop antes de publicar. La integración se acredita mediante los PR #2–#5 y el código final de develop, no por la existencia de los ZIP. La tabla no reemplaza la aprobación de capacidad ni el historial de un tablero.

#### 5.2.4.4 Development Evidence for Sprint Review

El incremento integrado en develop incorpora el catálogo vPIC mediante ACL, idioma persistente, permisos de flota y documentación de API. Los PR #2–#5 integraron historial, CSV, accesibilidad y reportes ES/EN en develop. La base de catálogo corresponde al PR #1. Fechas del historial Git en UTC−5.

| Repository | Branch | Commit Id | Commit Message | Commit Message Body | Committed on (Date) |
|---|---|---|---|---|---|
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `develop` | [3e4c5fc](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/3e4c5fc77d369454804bf9ebdb37d9a671af5397) | Merge pull request #1 from upc-pre-202620-1asi0730-8088-blip/feature/tb2/servicio-externo | feat: integrar catálogo de vehículos y base compartida TB2 | 2026-11-30 22:21 UTC−5 |
| [fleetproof-platform](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-platform) | `develop` | [9b6bbe0](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-platform/commit/9b6bbe053a0f1afe1daefe616df78c6733d5caaf) | Merge pull request #2 from upc-pre-202620-1asi0730-8088-blip/feature/tb2/servicio-externo | feat: integrar catálogo vPIC mediante ACL | 2026-11-30 22:21 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/reportes-es-en` | [3d23278](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/3d23278df6dde192a22a62fb1bc96962ca50b809) | fix: mark missing report sources explicitly and hide their actions | Missing sources were flagged as simulated to hide their links, which mislabelled them and still allowed opening a case on absent data. Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com> | 2026-12-01 10:49 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/reportes-es-en` | [2682fdb](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/2682fdb755be7618d38c23ff0e3afc14c593d10b) | fix: translate full demo vehicle summary in English reports | The store builds summaries as 'Placa X. Marca ..., modelo ..., año ....', which the previous plate-only pattern left untranslated. Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com> | 2026-12-01 10:49 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/reportes-es-en` | [7d08321](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/7d08321a4236505d79c628fedeb08d9153bc4f38) | test: cover report localization, missing sources and PDF language | Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com> | 2026-12-01 10:49 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/reportes-es-en` | [6e4ede0](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/6e4ede0453f68c5d7761b62498505b0f669340f2) | feat: pass active locale to report detail and PDF download | Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com> | 2026-12-01 10:49 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/reportes-es-en` | [0384a46](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/0384a46b570d686aad7e2b7dc2bfc8df70420ce3) | feat: generate report PDF in the selected language | Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com> | 2026-12-01 10:49 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/reportes-es-en` | [6a49b37](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/6a49b37031dfe1cc6e2afc9488973385a6bfc17d) | feat: localize report findings and flag missing sources as unavailable | Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com> | 2026-12-01 10:49 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/reportes-es-en` | [f21ccee](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/f21ccee7498920ee4d570ff93e48888325a50baa) | feat: add bilingual report copy and known demo translations | Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com> | 2026-12-01 10:49 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/responsive-accesibilidad` | [782b9b5](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/782b9b552f61725ce3afd81dbc373c8a3f7a7070) | feat(accessibility): improve dashboard labels and responsive layout | Sin cuerpo adicional. | 2026-12-01 17:58 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/responsive-accesibilidad` | [f0d7411](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/f0d7411290b3d11fc7c7f5f7b434de660c1e3afb) | feat(accessibility): improve mobile keyboard navigation | Sin cuerpo adicional. | 2026-12-01 17:58 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/historial-monitoring` | [f826cc4](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/f826cc4a94daa561f6e5e182ff288f56d4714955) | fix(monitoring): keep check history table inside the dialog on small screens | Sin cuerpo adicional. | 2026-12-01 17:40 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/importacion-csv` | [be5eb7b](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/be5eb7b514b3cf6c683700a059b3f48531bdbf8c) | feat(tests): add vehicle-csv.test | Sin cuerpo adicional. | 2026-12-01 16:10 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/historial-monitoring` | [6815585](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/6815585b41f28732a0ad2dc1757c3e4ad7c8cac1) | feat(monitoring): open check history from each monitoring row | Sin cuerpo adicional. | 2026-12-01 16:10 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/historial-monitoring` | [384c9bb](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/384c9bbb5b229cea56d74bbf6467674db41f8e2e) | feat(monitoring): add check history dialog with loading, empty and error states | Sin cuerpo adicional. | 2026-12-01 16:10 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/historial-monitoring` | [2aeccb0](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/2aeccb0d7bc3db0fae3ab3b38afcfabce73c0732) | feat(monitoring): add check history api client | Sin cuerpo adicional. | 2026-12-01 16:10 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/historial-monitoring` | [ede888f](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/ede888f418d434ca9669f22a3f787a740ea7376b) | feat(monitoring): add check history domain model and tests | Sin cuerpo adicional. | 2026-12-01 16:09 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/importacion-csv` | [5ede3a8](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/5ede3a870faab24a34a285e5d912645fc0379ee9) | feat(presentation): add vehicle-list | Sin cuerpo adicional. | 2026-12-01 16:09 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/importacion-csv` | [c4667a4](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/c4667a4a835afe36932e2649507b9fc92480051a) | feat(presentation): add vehicle-csv-import | Sin cuerpo adicional. | 2026-12-01 16:08 UTC−5 |
| [fleetproof-webapp](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp) | `feature/sprint4/importacion-csv` | [adf8895](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-webapp/commit/adf88951450ca8f0e463468ba5830db9893400f3) | feat(infrastructure): add vehicle-csv | Sin cuerpo adicional. | 2026-12-01 16:06 UTC−5 |

![Figura 5.2.4-DEV1. Historial de develop del frontend consultado el 01/12/2026.](assets/chapter-5/sprint-4/cierre-2026-12-01/frontend-commits-develop.jpg)

Figura 5.2.4-DEV1. Historial de develop del frontend consultado el 01/12/2026.

![Figura 5.2.4-DEV2. Feature de Daniel con la localización del reporte; su PR #5 se integró en develop; no equivale a despliegue.](assets/chapter-5/sprint-4/cierre-2026-12-01/daniel-feature-reportes.jpg)

Figura 5.2.4-DEV2. Feature de Daniel con la localización del reporte; su PR #5 se integró en develop; no equivale a despliegue.

El ACL de Flotas consume la cobertura publicada por Suscripciones. Una respuesta desconocida no concede permiso. El servidor vuelve a comprobar la cuenta y elegibilidad; el control del navegador no sustituye esa autorización. El catálogo vPIC traduce campos de un tercero a identificadores y nombres propios, con caché, tiempo límite y respuesta 503 cuando el proveedor no está disponible.


**Corte integrado:** frontend develop `1eea823`; PR #2 (Harrison), #3 (Rodrigo), #4 (Becerra) y #5 (Daniel), además del PR #1 de Reyes. Las ramas actuales usan feature/sprint4/; los PR conservan en su historial el nombre anterior feature/tb2/ con el que se abrieron.

![PR #2 integrado — Harrison: historial](assets/chapter-5/sprint-4/cierre-2026-12-01/frontend-pr-2-integrado.jpg)

Figura 5.2.4-PR2. Harrison: historial; PR #2 integrado en develop.

![PR #3 integrado — Rodrigo: CSV](assets/chapter-5/sprint-4/cierre-2026-12-01/frontend-pr-3-integrado.jpg)

Figura 5.2.4-PR3. Rodrigo: CSV; PR #3 integrado en develop.

![PR #4 integrado — Becerra: accesibilidad y responsive](assets/chapter-5/sprint-4/cierre-2026-12-01/frontend-pr-4-integrado.jpg)

Figura 5.2.4-PR4. Becerra: accesibilidad y responsive; PR #4 integrado en develop.

![PR #5 integrado — Daniel: reportes ES/EN](assets/chapter-5/sprint-4/cierre-2026-12-01/frontend-pr-5-integrado.jpg)

Figura 5.2.4-PR5. Daniel: reportes ES/EN; PR #5 integrado en develop.
#### 5.2.4.5 Execution Evidence for Sprint Review

| Comprobación local | Resultado |
|---|---|
| Unitarias C# | 17 casos superados: elegibilidad, aislamiento y ACL; traducción, entradas inválidas, caché y fallos del proveedor vPIC. |
| Pruebas de frontend | 19 casos superados en el código integrado en develop, incluida la prueba adicional de Daniel sobre el resumen de demostración. Las 13 pruebas de su feature fueron una comprobación previa y no se suman al total. |
| Smoke relacional | Superado contra PostgreSQL 17 desechable: seis contextos, pagos simulados, reportes, casos, monitoreo/historial, aislamiento y ciclo de cuenta. |
| Contrato HTTP | 29 operaciones con una respuesta exitosa capturada; 36 ejemplos HTTP incluyendo errores y revocación. Datos sintéticos; tokens y contraseñas retirados de la captura. |
| Build | API compilada sin advertencias ni errores. Frontend compilado; conserva la advertencia de tamaño de un bundle superior a 500 kB. |

Estas pruebas son técnicas y locales. No equivalen a sesiones autónomas de usuarios ni acreditan todos los escenarios responsive o inclusivos.

![ACL y flota guardada en el entorno local](assets/chapter-5/sprint-4/frontend-acl-local.jpg)

Figura 5.2.4-1. Flota de demostración creada con el permiso obtenido mediante el ACL de Vue y persistida en PostgreSQL local.

**Comprobación de escritorio y móvil — 30/11/2026.** En Brave se registró el vehículo ficticio TB2-301 y se comprobó que continuara visible después de recargar. Se probó la flota a 390 × 844 px: el ancho del documento fue de 390 px, con desplazamiento interno en la tabla. El menú abrió y cerró con Escape, y el idioma inglés se mantuvo al recargar. Se generó un reporte mediante la confirmación de pago de demostración y se descargó su PDF, de una página. Estas pruebas corresponden al entorno local conectado a PostgreSQL local.

![Vehículo de demostración guardado, escritorio](assets/chapter-5/sprint-4/webapp-local-desktop-fleet.jpg)

Figura 5.2.4-2. Vehículo TB2-301 visible después de recargar la aplicación local.

<table><tr><td style="text-align:center"><img src="assets/chapter-5/sprint-4/webapp-local-mobile-fleet.jpg" alt="Flota local a 390 por 844 píxeles" style="max-height:115mm;width:auto"></td><td style="text-align:center"><img src="assets/chapter-5/sprint-4/webapp-local-mobile-en.jpg" alt="Flota local en inglés después de recargar" style="max-height:115mm;width:auto"></td></tr></table>

Figura 5.2.4-3. Vista móvil de la flota en español e inglés, a 390 × 844 px. El desplazamiento horizontal queda dentro de la tabla.

![Reporte local generado desde el formulario y pago de demostración](assets/chapter-5/sprint-4/webapp-local-desktop-report.jpg)

Figura 5.2.4-4. Reporte generado para TB2-301. La prueba identificó textos de las fuentes en español al seleccionar inglés; la corrección ES/EN fue implementada y probada en la feature de Daniel (S4-T08). La captura conserva el estado previo para mostrar el problema corregido.

La pantalla de acceso publicada en Netlify también se comprobó en escritorio y a 390 × 844 px. Esta revisión del acceso público no acredita los recorridos autenticados del incremento local ni su despliegue.

<table><tr><td style="text-align:center"><img src="assets/chapter-5/sprint-4/webapp-local-mobile-menu.jpg" alt="Navegación móvil local abierta" style="max-height:110mm;width:auto"></td><td style="text-align:center"><img src="assets/chapter-5/sprint-4/webapp-local-mobile-report.jpg" alt="Detalle del reporte local en móvil" style="max-height:110mm;width:auto"></td></tr></table>

Figura 5.2.4-4a. Menú y detalle de reporte en la aplicación local a 390 × 844 px.

![Acceso público de Netlify en escritorio](assets/chapter-5/sprint-4/webapp-public-desktop-login.jpg)

Figura 5.2.4-4b. Pantalla de inicio de sesión de la aplicación publicada en Netlify, comprobada el 30/11/2026.

<figure style="text-align:center;break-inside:avoid"><img src="assets/chapter-5/sprint-4/webapp-public-mobile-login.jpg" alt="Acceso público de Netlify en móvil a 390 por 844 píxeles" style="max-height:110mm;width:auto"><figcaption>Figura 5.2.4-4c. Acceso público en vista móvil a 390 × 844 px.</figcaption></figure>




**Catálogo externo comprobado en local.** GET makes devolvió 195 marcas y GET models con Honda devolvió 362 modelos. Se comprobó la reutilización de la fecha de recuperación en caché, 401 sin sesión y 400 ante marca inválida. El catálogo es de referencia: puede incluir varias clases de vehículos y no consulta multas, propietarios ni registros de placas peruanas.

![Figura 5.2.4-E1. Catálogo vPIC consumido a través de la API FleetProof, en escritorio local.](assets/chapter-5/sprint-4/cierre-2026-12-01/sebastian-catalog-desktop.jpg)

Figura 5.2.4-E1. Catálogo vPIC consumido a través de la API FleetProof, en escritorio local.

![Figura 5.2.4-E2. Reporte de demostración en inglés, en el entorno local.](assets/chapter-5/sprint-4/cierre-2026-12-01/daniel-report-en.jpg)

Figura 5.2.4-E2. Reporte de demostración en inglés, en el entorno local.

![Figura 5.2.4-E3. El mismo flujo de reporte en español, en el entorno local.](assets/chapter-5/sprint-4/cierre-2026-12-01/daniel-report-es.jpg)

Figura 5.2.4-E3. El mismo flujo de reporte en español, en el entorno local.

![Figura 5.2.4-E4. Vista previa CSV local con filas válidas y rechazos por registro.](assets/chapter-5/sprint-4/cierre-2026-12-01/rodrigo-csv-preview.jpg)

Figura 5.2.4-E4. Vista previa CSV local con filas válidas y rechazos por registro.

![Figura 5.2.4-E5. Resultado local de importación: dos altas y tres rechazos.](assets/chapter-5/sprint-4/cierre-2026-12-01/rodrigo-csv-result.jpg)

Figura 5.2.4-E5. Resultado local de importación: dos altas y tres rechazos.

![Figura 5.2.4-E6. Historial local con resultado sin cambios y cambio detectado.](assets/chapter-5/sprint-4/cierre-2026-12-01/harrison-history-change.jpg)

Figura 5.2.4-E6. Historial local con resultado sin cambios y cambio detectado.

![Figura 5.2.4-E7. Dashboard local a 320 px, con navegación adaptable.](assets/chapter-5/sprint-4/cierre-2026-12-01/becerra-dashboard-320.jpg)

Figura 5.2.4-E7. Dashboard local a 320 px, con navegación adaptable.


Las capturas locales acreditan el comportamiento probado, no la integración de todos los aportes en develop ni su publicación en Netlify.

**Video de navegación disponible:** [About the Product, 00:29–01:28](https://youtu.be/zLoyj8Rw4oA?t=29) muestra consulta individual, PDF, flotas y vistas desktop/móvil del corte Sprint 3. Se conserva como evidencia de ese incremento; no muestra el catálogo vPIC ni las correcciones añadidas posteriormente en Sprint 4.
#### 5.2.4.6 Services Documentation Evidence for Sprint Review

La interfaz Swagger local está en `http://127.0.0.1:5081/swagger/index.html`, con el documento `http://127.0.0.1:5081/openapi/v1.json`. Incluye las 29 operaciones capturadas inicialmente y las dos consultas del catálogo añadidas al incremento. El código integrado anuncia 1.1.0; las capturas históricas de Swagger con 1.0.0 pertenecen al corte anterior. Incluye resumen y descripción de las 29 operaciones y esquema de autenticación Bearer. Las 28 operaciones con cuerpo de respuesta tienen un ejemplo; DELETE account responde 204 sin cuerpo. Los ejemplos completos reproducibles están en `docs/api-contract-tb2.md` y `docs/api-contract-examples.json` del backend.

En la tabla, los ejemplos muestran campos principales de respuestas reales de prueba. Los identificadores se reemplazan por `<id>` para facilitar lectura; no son identificadores para reutilizar en producción. Las rutas con `{id}` requieren un UUID de recurso de la cuenta actual.

| Operación | Parámetros / entrada | Ejemplo de respuesta | Explicación |
|---|---|---|---|
| `GET /api/v1/health` | Sin cuerpo. | 200: `{"status":"ok"}` | Check API and database availability. |
| `POST /api/v1/authentication/sign-up` | JSON: `username`, `password` | 201: `{"message":"Account created"}` | Register an account. |
| `POST /api/v1/authentication/sign-in` | JSON: `username`, `password` | 200: `{"id":"<id>","username":"contract_9991fc53","role":"user","token":"<test-value>"}` | Sign in and obtain a Bearer token. |
| `GET /api/v1/account` | Sin cuerpo. | 200: `{"id":"<id>","username":"contract_9991fc53","role":"user"}` | Read the current account. |
| `POST /api/v1/vehicles` | JSON: `plate`, `type`, `site`, `owner`, `risk`, `monitored` | 201: `{"id":"<id>","plate":"TB2-999"}` | Create vehicles. |
| `GET /api/v1/vehicles` | Sin cuerpo. | 200: `[{"id":"<id>","plate":"TB2-999"}]` | Read vehicles. |
| `GET /api/v1/vehicles/{id}` | `id`: UUID propio. Sin cuerpo. | 200: `{"id":"<id>","plate":"TB2-999"}` | Read vehicles. |
| `PUT /api/v1/vehicles/{id}` | `id`: UUID propio. JSON: `id`, `plate`, `type`, `site`, `owner`, `risk`, `monitored` | 200: `{"id":"<id>","plate":"TB2-999"}` | Update vehicles. |
| `GET /api/v1/subscriptions` | Sin cuerpo. | 200: `[]` | Read subscriptions. |
| `POST /api/v1/subscriptions` | JSON: `service`, `plan`, `audience`, `status`, `paymentStatus` | 201: `{"id":"<id>","status":"active","service":"fleet","plan":"monthly","audience":"business","paymentStatus":"completed"}` | Create subscriptions. |
| `PUT /api/v1/subscriptions/{id}` | `id`: UUID propio. JSON: `id`, `service`, `plan`, `status`, `paymentStatus`, `audience` | 200: `{"id":"<id>","status":"active","service":"fleet","plan":"annual","audience":"business","paymentStatus":"completed"}` | Update subscriptions. |
| `POST /api/v1/fleets` | JSON: `name` | 201: `{"id":"<id>","name":"Fleet demo"}` | Create fleets. |
| `GET /api/v1/fleets` | Sin cuerpo. | 200: `[{"id":"<id>","name":"Fleet demo"}]` | Read fleets. |
| `POST /api/v1/assignments` | JSON: `fleetId`, `vehicleId`, `responsible` | 201: `{"id":"<id>","fleetId":"<id>","vehicleId":"<id>","responsible":"Demo responsible"}` | Create assignments. |
| `GET /api/v1/assignments` | Sin cuerpo. | 200: `[{"id":"<id>","fleetId":"<id>","vehicleId":"<id>","responsible":"Demo responsible"}]` | Read assignments. |
| `POST /api/v1/reports` | JSON: `vehicleId`, `plate`, `status`, `serviceType`, `paymentStatus`, `findings` | 201: `{"id":"<id>","status":"published","plate":"TB2-999","vehicleId":"<id>","paymentStatus":"none","findings":[{"result":"Vehiculo registrado"}]}` | Create reports. |
| `GET /api/v1/reports` | Sin cuerpo. | 200: `[{"id":"<id>","status":"published","plate":"TB2-999","vehicleId":"<id>","paymentStatus":"none","findings":[{"result":"Vehiculo registrado"}]}]` | Read reports. |
| `PUT /api/v1/reports/{id}` | `id`: UUID propio. JSON: `id`, `vehicleId`, `plate`, `status`, `requestedAt`, `findings`, `paymentStatus`, `serviceType`, `make`, `model` | 200: `{"id":"<id>","status":"published","plate":"TB2-999","vehicleId":"<id>","paymentStatus":"none","findings":[{"result":"Vehiculo registrado"}]}` | Update reports. |
| `POST /api/v1/cases` | JSON: `reportId`, `plate`, `title`, `status`, `severity`, `responsible`, `note`, `evidence`, `dueDate` | 201: `{"id":"<id>","status":"open","plate":"TB2-999","responsible":"Demo responsible"}` | Create cases. |
| `GET /api/v1/cases` | Sin cuerpo. | 200: `[{"id":"<id>","status":"open","plate":"TB2-999","responsible":"Demo responsible"}]` | Read cases. |
| `PUT /api/v1/cases/{id}` | `id`: UUID propio. JSON: `id`, `reportId`, `plate`, `title`, `severity`, `status`, `responsible`, `dueDate`, `evidence`, `note` | 200: `{"id":"<id>","status":"resolved","plate":"TB2-999","responsible":"Demo responsible"}` | Update cases. |
| `POST /api/v1/monitorings` | JSON: `vehicleId`, `intervalMinutes`, `status` | 201: `{"id":"<id>","status":"active","vehicleId":"<id>","intervalMinutes":5,"lastCheckedAt":""}` | Create monitorings. |
| `GET /api/v1/monitorings` | Sin cuerpo. | 200: `[{"id":"<id>","status":"active","vehicleId":"<id>","intervalMinutes":5,"lastCheckedAt":""}]` | Read monitorings. |
| `POST /api/v1/alerts` | JSON: `monitoringId`, `vehicleId` | 201: `{"id":"<id>","vehicleId":"<id>","monitoringId":"<id>","changes":[{"field":"risk","before":"low","after":"high"}]}` | Create alerts. |
| `GET /api/v1/alerts` | Sin cuerpo. | 200: `[{"id":"<id>","vehicleId":"<id>","monitoringId":"<id>","changes":[{"field":"risk","before":"low","after":"high"}]}]` | Read alerts. |
| `PUT /api/v1/monitorings/{id}` | `id`: UUID propio. JSON: `id`, `vehicleId`, `intervalMinutes`, `status`, `snapshot`, `lastCheckedAt`, `nextCheckAt` | 200: `{"id":"<id>","status":"active","vehicleId":"<id>","intervalMinutes":5,"lastCheckedAt":"2026-12-01T00:01:33.406Z"}` | Update monitorings. |
| `GET /api/v1/monitorings/{id}/checks` | `id`: UUID propio. Sin cuerpo. | 200: `[{"id":"<id>","checkedAt":"2026-12-01T00:01:33.406Z","result":"change_detected"}]` | Read monitoring check history. |
| `PATCH /api/v1/account` | JSON: `username`, `currentPassword` | 200: `{"id":"<id>","username":"contract_9991fc53_updated","role":"user"}` | Update username or password. |
| `DELETE /api/v1/account` | JSON: `currentPassword` | 204: Sin cuerpo. | Delete the current account and its data. |

Se comprobaron respuestas 400 para entrada inválida, 401 sin sesión o después de eliminar la cuenta, 403 para escrituras de flota sin plan, 404 para recurso inexistente y 409 para placa duplicada. El smoke también verifica separación entre cuentas, reintentos de monitoreo y conflictos de revisión. Las fuentes vehiculares y pagos siguen siendo simulados.

![Documentación interactiva de la API local](assets/chapter-5/sprint-4/api-swagger-local.jpg)

Figura 5.2.4-5. Swagger UI local con autenticación Bearer y descripciones por operación. El encabezado 1.0.0 corresponde al corte inicial. El incremento integrado en develop actualiza la versión de la documentación; la publicación final actualiza también el contrato público.


**Contrato del catálogo añadido en TB2.** Repositorio: [fleetproof-platform](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-platform), commits `5b51fc2` y `7b50497`. Ambas operaciones requieren Bearer.

| Operación | Parámetros | Respuesta y explicación | Errores |
|---|---|---|---|
| `GET /api/v1/vehicle-catalog/makes` | Sin cuerpo. | 200: objeto con proveedor, fecha de recuperación y elementos con identificador y nombre; traduce el catálogo del tercero. | 401 sin sesión; 503 ante fallo del proveedor. |
| `GET /api/v1/vehicle-catalog/models?make=Honda` | `make`: nombre de marca. Sin cuerpo. | 200: mismo contrato de proveedor/fecha/elementos para los modelos de la marca. No identifica vehículos por placa. | 400 marca inválida; 401 sin sesión; 503 ante fallo del proveedor. |

La URL pública de [OpenAPI](https://fleetproof-platform.onrender.com/openapi/v1.json) respondió 200 el 01/12/2026, y, después del despliegue de main, contiene estas rutas. La publicación posterior en main incorporó esas rutas: Swagger responde 200 y el catálogo requiere autenticación (401 sin sesión). El resultado 404 pertenece a la comprobación anterior al despliegue. Los resultados funcionales con sesión citados corresponden a la prueba local. Los errores 401 y 400 citados arriba se comprobaron en ese entorno.
#### 5.2.4.7 Software Deployment Evidence for Sprint Review

El 01/12/2026 se integró el corte probado de develop a main mediante los PR #3 de API, #6 de frontend y #19 del informe. Netlify y Render publicaron automáticamente el nuevo código. La actualización de la documentación de Swagger conserva las solicitudes en el origen HTTPS mediante un servidor relativo.

| Producto | Publicación y resultado | Código / evidencia |
|---|---|---|
| Landing Page | [GitHub Pages](https://upc-pre-202620-1asi0730-8088-blip.github.io/fleetproof-website/), HTTP 200. | Main y develop en `6bd737c`; no había cambios nuevos por integrar. About the Product está incrustado; About the Team aún requiere su enlace YouTube. |
| Web Application | [Netlify](https://zesty-sorbet-f6d433.netlify.app/login), HTTP 200. | Producción `main @44a8bcd`, deploy [6b0f5958176ff3c7b8683583](https://app.netlify.com/projects/zesty-sorbet-f6d433/deploys/6b0f5958176ff3c7b8683583). El bundle contiene la ruta del catálogo y la base real de Render. |
| Web Services | [Health](https://fleetproof-platform.onrender.com/api/v1/health), HTTP 200; [Swagger](https://fleetproof-platform.onrender.com/swagger/index.html), HTTP 200. | OpenAPI anuncia 1.1.0 e incluye las rutas del catálogo. Una solicitud anónima a makes responde 401; no 404. Publicación inicial del corte main `a199f8e`, seguida de corrección documental HTTPS. |
| Informe | PDF y fuentes en main. | PR #18 integra la revisión de Sprint 4 en develop y PR #19 publica ese corte en main. Este apartado añade las capturas de cierre por una feature de capítulo 5. |
| Mock histórico | Main y develop normalizados mediante PR #1 y #2. | Conserva la simulación del Sprint 2. No es el backend que consume la Web App actual. |

La disponibilidad pública y la publicación del código no equivalen a una prueba autenticada completa de ambos segmentos. Las cuentas del Anexo G se documentan todavía como locales; no se declaran públicas por el despliegue.

![Producción de Netlify desde main, commit 44a8bcd.](assets/chapter-5/sprint-4/cierre-2026-12-01/netlify-main-publicado.jpg)

Producción de Netlify desde main, commit 44a8bcd.

![Pantalla pública del frontend actualizado.](assets/chapter-5/sprint-4/cierre-2026-12-01/frontend-main-publicado.jpg)

Pantalla pública del frontend actualizado.

![Swagger público de la API actualizada, versión 1.1.0.](assets/chapter-5/sprint-4/cierre-2026-12-01/render-swagger-main-final.jpg)

Swagger público de la API actualizada, versión 1.1.0.

#### 5.2.4.8 Team Collaboration Insights during Sprint

Las reuniones presenciales se documentan con sus fotografías en el Anexo F. El informe y las capturas se incorporan en develop. La base de idioma, permisos, catálogo y documentación ya está integrada en develop. Los cambios de historial, CSV, accesibilidad y reportes ES/EN también están integrados mediante los PR #2–#5. Se conserva la matriz L/C publicada por Rodrigo.

| Repositorio | Rama consultada el 30/11/2026, antes de publicar este avance | Commits públicos |
|---|---|---:|
| fleetproof-report | develop y main en fc66844, al tomar las capturas | 121 |
| fleetproof-webapp | main | 55 |
| fleetproof-platform | main | 6 |
| fleetproof-website | main | 31 |
| fleetproof-mock-platform | feature/sprint2-mock-api | 5 |

La rama main del informe tenía un commit antes de integrar develop; la API tenía dos. Esa situación de sincronización fue corregida. Los números anteriores provienen del historial completo consultado en GitHub e incluyen merges: no se usan como equivalente de esfuerzo, calidad o participación individual.

### Auditoría de colaboración y publicaciones

Se revisaron los cinco repositorios en la sesión de GitHub del Team Leader el 30/11/2026. Las capturas de Insights, commits, pull requests y releases se encuentran en el [Anexo H](09-annexes.md#anexo-h-auditoría-de-github). El período seleccionado en Contributors fue «Last 3 months»; los gráficos muestran semanas entre agosto y noviembre y excluyen commits de fusión. Por ello sus cantidades no coinciden con el historial completo de la tabla anterior.

| Repositorio | Rama de Contributors | Aportes mostrados por GitHub, sin merges | PR abiertos / cerrados | Última release visible |
|---|---|---|---|---|
| Informe | develop | llegastian11: 29; Harrison1024: 21; sebasdev28: 16; DanielPM23: 16; rod670: 16. | 0 / 16 | v4.0.0 |
| Frontend | main | rod670: 5; sebasdev28: 5; DanielPM23: 5; Harrison1024: 4; llegastian11: 4. | 0 / 0 | v2.0.0 |
| Backend | main | llegastian11: 2; DanielPM23: 1; Harrison1024: 1. | 0 / 1 | v1.1.0 |
| Landing | main | rod670: 5; DanielPM23: 4; Harrison1024: 4; sebasdev28: 3; llegastian11: 3. | 0 / 9 | v3.0.0 |
| Mock API | feature/sprint2-mock-api | DanielPM23: 2. | 0 / 0 | Sin releases |

El corte de Contributors del mock muestra DanielPM23; los autores del historial y los usuarios vinculados al gráfico no son necesariamente equivalentes. Las cifras son acumuladas: no se atribuyen íntegramente al Sprint 4. Tampoco se interpreta «Closed» como sinónimo de «Merged»; por ejemplo, el PR #8 del informe fue cerrado sin integrarse. El corte histórico no mostraba PR del frontend; el cierre añade los PR #1–#5. El mock conserva su registro histórico.

El [PR #1 del backend](https://github.com/upc-pre-202620-1asi0730-8088-blip/fleetproof-platform/pull/1), de Harrison1024, aparece integrado en develop con el commit `57652db`. La página no registra una revisión formal de GitHub («No reviews»). Las pruebas técnicas del historial se documentan por separado. En el informe, los PR #12–#16 figuran integrados; #13 conserva la planificación y los aportes anteriores del equipo.


**Actualización al 01/12/2026.** El frontend PR #1 y backend PR #2 están integrados en develop. La rama `feature/sprint4/reportes-es-en` de Daniel contiene siete commits de la mejora de reportes y su PR #5 se integró en develop. No se registró una revisión formal de GitHub en esos dos PR de la base; el merge no equivale por sí mismo a una aprobación independiente. Las capturas nuevas están en el Anexo H.

![Figura 5.2.4-C1. Merge del frontend hacia develop.](assets/chapter-5/sprint-4/cierre-2026-12-01/frontend-pr-1-integrado.jpg)

Figura 5.2.4-C1. Merge del frontend hacia develop.

![Figura 5.2.4-C2. Merge de la API hacia develop.](assets/chapter-5/sprint-4/cierre-2026-12-01/backend-pr-2-integrado.jpg)

Figura 5.2.4-C2. Merge de la API hacia develop.

**Cierre de ramas y actividad.** Los avances de develop se publicaron en main por PR. Las capturas nuevas de Contributors y commits de los cinco repositorios están en el Anexo H, apartado Corte de publicación en main. La landing no tuvo cambios nuevos; el mock recibió una aclaración documental real y conserva el comportamiento histórico.
## 5.3 Validation Interviews

Se registran las entrevistas de validación de AV2, separadas de las entrevistas de levantamiento del Capítulo II. Las dos sesiones se editaron en un único video consolidado, publicado en Microsoft Stream, en el que cada sesión aparece completa y precedida por una tarjeta de título con los datos de la persona, su segmento objetivo y la fecha de la entrevista.

Los flujos de navegación que recorre el video son los siguientes. En la sesión de Roxana Limo se muestra el panel con los reportes recientes y la columna de riesgo, el detalle de un reporte con hallazgos, los planes de suscripción, la activación del plan y la creación de una flota. En la sesión de Cristhian Amaya se muestra la consulta de un vehículo por placa, el reporte con la cobertura de sus fuentes, el monitoreo con alertas y los planes de suscripción. Las sesiones pueden consultarse en YouTube mediante los enlaces del registro de cada participante.

### 5.3.1 Diseño de entrevistas

**Objetivo.** Identificar si los segmentos reconocen el punto de entrada del producto y entienden el alcance de un reporte puntual frente al seguimiento de vehículos. Se reconstruyó la pauta a partir de los dos archivos MOV de FleetProof y su transcripción; las preguntas surgieron durante la conversación y no se presentan como un cuestionario aplicado textualmente a todos.

| Segmento | Escenario y elemento mostrado | Recorrido de la Web Application | Preguntas reconstruidas a partir de la sesión |
|---|---|---|---|
| Consulta individual | Cristhian evalúa cómo investigar un vehículo usado. Se muestra la consulta por placa y sus resultados. | Plantear la consulta → mostrar reporte y fuentes → conversar sobre vigencia y alertas posteriores. | ¿Dónde buscarías información antes de comprar? ¿Qué datos del historial consultarías? ¿Cómo distinguirías una consulta puntual del seguimiento? |
| Gestión empresarial | Roxana evalúa qué priorizaría al supervisar vehículos en distintas sedes. Se muestra el panel y se explica el flujo de flotas. | Abrir el panel → localizar el riesgo → abrir el detalle → mostrar la activación y el registro de una flota. | ¿Qué mirarías primero? ¿Qué información reúnes hoy y cuánto trabajo implica? ¿En qué escenario usarías esta herramienta? |

**Moderación y registro.** El moderador mostró el flujo, hizo preguntas abiertas y solicitó comentarios. Se registraron el tramo, la observación y su implicación. No se midieron tiempo por tarea, tasa de éxito ni uso autónomo. Los fotogramas muestran la interfaz de referencia del curso paralelo de Open Source: las sesiones aportan evidencia sobre la propuesta y los flujos compartidos, pero no acreditan una prueba de usabilidad de la aplicación Vue de Aplicaciones Web. El recorrido mostrado a Roxana no valida el plan Empresa con los cerca de 25 vehículos que administra. Para una ronda posterior se debe probar la Landing Page y pedir a participantes que ejecuten los flujos sin asistencia en Vue.

### 5.3.2 Registro de entrevistas

Las horas de sesión se estimaron dentro de la franja aproximada de 11:00 a. m. a 4:00 p. m. recordada por el entrevistador; no se registró la hora exacta de cada sesión. El inicio y fin dentro del video consolidado se consignan por separado.

Después de las entrevistas, se adaptó la navegación de la aplicación Vue al diseño de referencia. La barra lateral, la cabecera y la paleta conservan los patrones visuales del recorrido mostrado. Se verificaron en Vue los flujos de registro, inicio de sesión, activación de plan, registro de vehículo y asignación a flota con el backend local. Las grabaciones corresponden a las sesiones originales y documentan las observaciones que motivaron la adaptación.

**Publicación en YouTube.** El [video consolidado de 08:07](https://youtu.be/Rl5lxHJrn0I), publicado con el título «Validacion Roxana Limo», contiene ambas sesiones: Roxana en 00:04–04:13 y Cristhian en 04:17–08:07. La [grabación individual de Cristhian, de 03:50](https://youtu.be/-ZoxXsdgvMo), también está disponible. Se comprobó su reproducción el 30/11/2026.

**Video consolidado en Stream.** Las dos sesiones se editaron en el archivo `upc-pre-202620-1asi0730-8088-blip-validation-sprint-3.mp4`, de 08:07 de duración, publicado en Microsoft Stream con enlace privado: [Video de entrevistas de validación en Microsoft Stream](https://upcedupe-my.sharepoint.com/:v:/g/personal/u202221024_upc_edu_pe/IQAG4NFGE1HEQ6XwkP07ms7fAWlyrtJJ2IVlb1Q-tNMH5p8?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=5fJd2z). Cada sesión va precedida por una tarjeta de título de cuatro segundos con el nombre, la edad, el distrito, el segmento objetivo, la fecha y la duración, y durante la sesión se mantiene un rótulo con esos datos.

![Tarjeta de título de la primera entrevista en el video consolidado](assets/chapter-5/sprint-3/validacion-video-tarjeta.png)

Figura 5.3-1. Tarjeta de título de la entrevista 1, en 00:00:02 del video consolidado.

#### Entrevista 1: Roxana Limo

| Campo | Detalle |
|---|---|
| Segmento | Responsables comerciales, logísticos y flotas pequeñas |
| Nombres y apellidos | Roxana Limo |
| Edad | 43 años |
| Distrito | Trujillo |
| Fecha | 11/11/2026 |
| Hora de inicio (estimada, UTC−5) | 11:00 |
| Hora de fin (estimada, UTC−5) | 11:04 |
| Video | [Validación de Roxana Limo en YouTube](https://youtu.be/Rl5lxHJrn0I?t=4) |
| Inicio en el video consolidado | 00:00:04 (tarjeta de título en 00:00:00) |
| Fin en el video consolidado | 00:04:13 |
| Duración | 04:09 |
| YouTube: sesión de Roxana en el consolidado | [Validación con Roxana](https://youtu.be/Rl5lxHJrn0I?t=4) |
| Screenshot | Figura 5.3-2 |
| Resumen | Roxana recorrió el panel con los reportes recientes y, al preguntarle qué le llamaba la atención, señaló la columna de riesgo (00:50–00:54). Vio el detalle de un reporte con hallazgos de riesgo alto, los planes de suscripción semanal, mensual y anual, y el registro de una flota. Calificó la solución como «súper interesante» por reunir «toda la información en un clic» (02:00–02:05). Explicó que, como jefa de marca automotriz, supervisa alrededor de 25 vehículos de prueba de manejo en tres ciudades y que obtener su kilometraje, movimientos y papeletas la obliga a consultar a varias personas de distintas áreas, lo que le toma bastante tiempo (02:17–02:55). Consideró la plataforma muy amigable, indicó que sí la usaría y que se la recomendaría a clientes corporativos que compran flotas, como empresas de taxis y de transporte (03:32–03:59). |

![Roxana y la columna de riesgo en la interfaz de referencia](assets/chapter-5/sprint-3/validacion-video-roxana.png)

Figura 5.3-2. Roxana, en 00:01:02 del video consolidado (00:58 de su sesión): listado de vehículos con el riesgo destacado.

![Validación de Roxana reproducida en YouTube](assets/chapter-5/sprint-4/youtube-validacion-roxana.jpg)

Figura 5.3-2a. Publicación de YouTube comprobada el 30/11/2026. La captura muestra a Roxana en el primer tramo del video consolidado, de 08:07.

#### Entrevista 2: Cristhian Amaya

| Campo | Detalle |
|---|---|
| Segmento | Propietarios, compradores y asesores automotores |
| Nombres y apellidos | Cristhian Amaya |
| Edad | 39 años |
| Distrito | Chiclayo |
| Fecha | 11/11/2026 |
| Hora de inicio (estimada, UTC−5) | 15:56 |
| Hora de fin (estimada, UTC−5) | 16:00 |
| Video | [Validación de Cristhian Amaya en YouTube](https://youtu.be/-ZoxXsdgvMo) |
| Inicio en el video consolidado | 00:04:17 (tarjeta de título en 00:04:13) |
| Fin en el video consolidado | 00:08:07 |
| Duración | 03:50 |
| YouTube: grabación individual | [Validación con Cristhian](https://youtu.be/-ZoxXsdgvMo) |
| Screenshot | Figura 5.3-3 |
| Resumen | Ante el escenario de comprar un vehículo usado, Cristhian indicó que buscaría por placa en las distintas fuentes, una por una (00:18–00:36). Al ver el reporte por placa con la cobertura de sus fuentes, preguntó qué información podría mostrar la fuente registral; al conocer que incluiría asientos registrales, deudas o garantías, cantidad de dueños, modificaciones y embargos, comentó que es la información que se busca para decidir una compra (01:21–01:41). Preguntó si los datos se obtienen en el momento de la consulta o desde una base guardada (02:37–02:49) y qué ocurre si aparece una papeleta una semana después (02:57–03:02); el moderador respondió que depende de si se elige el reporte individual o una suscripción, una explicación que corresponde a una propuesta del producto y no a una prestación verificada de la demo local. Sobre su intención de uso, dijo que le interesa una opción para comprar el vehículo y otra para su monitoreo (03:24–03:34). |

![Cristhian y el detalle de cobertura de fuentes en la interfaz de referencia](assets/chapter-5/sprint-3/validacion-video-cristhian.png)

Figura 5.3-3. Cristhian, en 00:05:59 del video consolidado (01:42 de su sesión): revisión guiada de las fuentes en la interfaz de referencia.

![Validación individual de Cristhian reproducida en YouTube](assets/chapter-5/sprint-4/youtube-validacion-cristhian.jpg)

Figura 5.3-3a. Publicación individual de Cristhian en YouTube, de 03:50, comprobada el 30/11/2026.

La edad y el distrito de cada persona coinciden con los registrados en el [Capítulo II](03-chapter-2-requirements-elicitation-analysis.md), donde ambas participaron antes en una entrevista de levantamiento (14/09/2026). La fecha de las sesiones se tomó de los metadatos de las grabaciones originales y de la fecha visible en la pantalla compartida. Las duraciones se redondean al segundo, y los tiempos entre paréntesis en cada resumen corresponden a la grabación original de la persona.

### 5.3.3 Evaluaciones según heurísticas

**Ficha de evaluación.** Aplicaciones Web, NRC 8088; equipo evaluador: BLIP; participantes: Cristhian Amaya y Roxana Limo; producto: interfaz de referencia FleetProof. Se analizan consulta, comprensión de resultados y descubrimiento del riesgo; quedan fuera la interacción con Landing, accesibilidad, tareas autónomas y funcionamiento de integraciones.

**Escala del Anexo D:** 1 superficial, 2 menor, 3 mayor y 4 muy grave. La severidad consignada es editorial y preliminar; en estas sesiones no se midió frecuencia ni se observó un bloqueo autónomo.

**Tiempos.** Los tiempos de esta sección corresponden a la grabación original de cada persona. Para ubicarlos en el video consolidado se suman 00:00:04 en el caso de Roxana y 00:04:17 en el de Cristhian.

| # | Problema | Severidad preliminar | Heurística o principio |
|---|---|---:|---|
| H01 | No se entiende cuándo se consultan o actualizan los datos. | 2 | Usabilidad: visibilidad del estado del sistema. |
| H02 | La cobertura de fuentes necesita explicación adicional. | 2 | Arquitectura de información: comprensibilidad de etiquetas y cobertura. |
| H03 | El alcance del seguimiento posterior no se distingue claramente de la consulta puntual. | 2 | Usabilidad: visibilidad del estado y control del seguimiento. |

**Descripción y recomendaciones**

- **H01.** Cristhian, 02:37–02:56: pregunta si el dato se obtiene al momento o desde una base previa. Mostrar la fecha de consulta por fuente y explicar cuándo se actualiza.
- **H02.** Cristhian, 01:21–01:59 (figura 5.3-3): pregunta qué información registral y de revisiones técnicas puede ver. Describir en lenguaje cotidiano qué cubre cada fuente y qué no incluye el reporte.
- **H03.** Cristhian, 02:56–03:17: pregunta qué ocurre si se registra una infracción después de generar el reporte. Distinguir consulta puntual de seguimiento e indicar frecuencia y canal realmente disponibles.
- **Fortaleza observada.** Roxana, 00:50–00:54, reconoce el riesgo como punto de entrada (figura 5.3-2). Entre 02:08 y 02:55 explica el valor de centralizar datos. Mantener el indicador visible y probar filtros por flota o sede con un escenario empresarial representativo.

No se observó una prueba controlada de recuperación de errores. Las menciones de correo, fuentes externas o planes adicionales durante la explicación son propuestas del producto, no prestaciones verificadas de la demo local.

Con una entrevista por segmento, la evidencia disponible no alcanza las **3 a 5 entrevistas por segmento** de la guía. Faltan al menos dos entrevistas por segmento, y las sesiones no incluyeron la interacción con el Landing Page ni con la aplicación Vue. El análisis de diseño inclusivo queda sin resultado hasta realizar pruebas específicas.

## 5.4 Video About-the-Product

El video About-the-Product presenta FleetProof a dos públicos: los visitantes del Landing Page, que quieren conocer el modelo de negocio y las características del producto, y los usuarios de la Web Application, que quieren ver las tareas que pueden realizar con ella. Tiene una orientación promocional, usa el tono del producto (claro, profesional y orientado a la prevención) y está narrado en español, con subtítulos en español y en inglés.

El video recorre el flujo desde el Landing Page hacia la Web Application conectada a los Web Services. El segmento de propietarios y compradores crea su cuenta, solicita un reporte por placa con pago de demostración y descarga el PDF. El segmento empresarial activa un plan, importa vehículos mediante un archivo CSV, crea una flota, asigna un responsable y activa el seguimiento, y revisa el panel de control en escritorio y en móvil. Incluye una opinión de cada segmento, tomada de las sesiones de validación de 5.3: Roxana Limo (empresas con flota) y Cristhian Amaya (propietarios y compradores), quienes autorizaron el uso de sus sesiones en este trabajo. Las escenas de la aplicación indican en pantalla que los datos y los pagos son de demostración.

Las tomas de la aplicación se grabaron con la Web Application (rama `develop`, commit `48f27d9`) y los Web Services (repositorio `fleetproof-platform`, base `c1177eb`) ejecutados en local con PostgreSQL. La rama del backend usada incluía además el historial de revisiones de monitoreo, que no aparece en el video. Las sesiones de validación se realizaron con una interfaz de referencia, por lo que el video muestra solo el recuadro de la videollamada y la frase de cada participante.

| Elemento | Detalle |
|---|---|
| Archivo | `upc-pre-202620-1asi0730-8088-blip-about-the-product-sprint-3.mp4` |
| Duración | 2 min 10 s (00:02:10) |
| URL en Microsoft Stream | [Video About-the-Product en Microsoft Stream](https://upcedupe-my.sharepoint.com/:v:/g/personal/u202221024_upc_edu_pe/IQCQ6V5wfx5fQrCdjl89rGCsARuOrdOL1O6iodVaMBtRpBs?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=kdfgch) |
| URL en YouTube (incrustado en el Landing Page) | [https://youtu.be/zLoyj8Rw4oA](https://youtu.be/zLoyj8Rw4oA) |

![Cuadro del video About-the-Product: panel de control en escritorio y en móvil](assets/chapter-5/sprint-3/about-the-product-captura.png)

**Figura 5.4-1.** Cuadro del video About-the-Product (00:01:25).
*Fuente: Elaboración propia.*

### Pauta de secuencias

| Momento | Contenido |
|---|---|
| 00:00:00 | El problema: consultas en varios portales, hojas de cálculo y mensajes. |
| 00:00:10 | Presentación de FleetProof, de BLIP, y su propuesta de valor. |
| 00:00:19 | Los dos segmentos en el Landing Page: empresas con flota y propietarios o compradores; selector de idioma ES/EN. |
| 00:00:29 | Segmento de propietarios y compradores: del Landing Page a la aplicación, registro, reporte por placa con pago de demostración y descarga del PDF. |
| 00:00:53 | Segmento empresarial: activación del plan, importación CSV, flotas, responsable y seguimiento. |
| 00:01:21 | Panel de control con la distribución de riesgo y diseño adaptable (escritorio y móvil). |
| 00:01:29 | Presentación de los testimonios de las sesiones de validación. |
| 00:01:36 | Testimonio de Roxana Limo (empresas con flota). |
| 00:01:45 | Testimonio de Cristhian Amaya (propietarios y compradores). |
| 00:01:55 | Modelo de suscripción y cierre. |

### Testimonios incluidos

| Participante | Segmento | Fragmento de la sesión de validación | Frase que aparece en el video |
|---|---|---|---|
| Roxana Limo | Empresas con flota | [Validación con Roxana](https://youtu.be/Rl5lxHJrn0I?t=224), 03:44–03:53 del consolidado | «Claro que sí, sí, me parece súper interesante. Es más, se lo recomendaría a los clientes corporativos que tenemos que compren flotas.» |
| Cristhian Amaya | Propietarios y compradores | [Validación con Cristhian](https://youtu.be/-ZoxXsdgvMo), 03:24–03:34 | «Sí, sí, me interesa: uno para comprar el carro y otro para el monitoreo del carro, pero todo con el tema de las fotopapeletas.» |

Los dos testimonios expresan interés en usar la solución. El de Roxana incluye además la intención de recomendarla a clientes corporativos. Los subtítulos en español y en inglés se entregan junto con el video en el archivo .zip de complementarios.
