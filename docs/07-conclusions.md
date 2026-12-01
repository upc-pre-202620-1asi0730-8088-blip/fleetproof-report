# Conclusiones

## Conclusiones y recomendaciones

### Conclusiones de AV1

El desarrollo de la primera entrega permitió establecer y delimitar el problema que FleetProof busca abordar: la verificación de información documentaria y administrativa de vehículos se realiza actualmente mediante consultas distribuidas entre diferentes fuentes, lo que dificulta consolidar resultados, conservar evidencias, comparar estados y realizar seguimiento de observaciones. Esta problemática se encuentra especialmente relacionada con empresas que administran flotas pequeñas y medianas, aunque también se identificó su presencia en propietarios, compradores y conductores independientes.

Los resultados obtenidos durante el Needfinding brindan evidencia inicial que respalda varios de los *User Assumptions* planteados. Las entrevistas muestran que los usuarios consultan diferentes fuentes, utilizan documentos, hojas de cálculo, capturas y mensajería para conservar o compartir información, y presentan dificultades para interpretar resultados dispersos o determinar quién debe atender una observación. En particular, las entrevistas de los segmentos empresarial y particular refuerzan la necesidad de centralizar información, conservar evidencia y facilitar el seguimiento de pendientes. 

A partir de estos hallazgos, se mantiene como hipótesis de trabajo que FleetProof puede aportar valor al extender la consulta vehicular hacia un proceso de monitoreo recurrente. Sin embargo, en esta etapa todavía no es posible afirmar que los *Business Assumptions*, *Business Outcome Assumptions* y *Feature Assumptions* hayan sido validados. Por ejemplo, aún se requiere comprobar mediante pruebas controladas si funcionalidades como la importación mediante CSV, el checklist por fuente, la comparación de estados, el dashboard de riesgo, el seguimiento de observaciones y las alertas permiten mejorar las métricas planteadas. 

En relación con los *Hypothesis Statements*, se establecieron criterios de contraste cuantificables para orientar las siguientes etapas del proyecto. Estos incluyen comparar el tiempo de registro de una flota mediante CSV frente al registro manual, medir las omisiones durante la recopilación de información, evaluar el tiempo y precisión para identificar cambios y unidades prioritarias, y observar la proporción de observaciones que cuentan con responsable y evidencia de resolución. Asimismo, se plantea medir la oportunidad con la que los usuarios detectan situaciones relevantes mediante alertas.

Por tanto, los criterios de éxito definidos para FleetProof permanecen como objetivos de validación para las siguientes entregas: lograr un uso recurrente del monitoreo, reducir el tiempo requerido para preparar y revisar información vehicular, facilitar la identificación temprana de cambios relevantes y aumentar la proporción de observaciones que cuentan con seguimiento documentado. En AV1 estos criterios se consideran referencias de medición y no resultados concluyentes, debido a que todavía no se han realizado las pruebas de validación funcional necesarias para contrastarlos.

### Recomendaciones

Como siguiente paso, se recomienda profundizar el Needfinding y utilizar sus resultados para ajustar los *User Personas*, *User Journey Maps*, *Empathy Maps* y demás artefactos de UX. Posteriormente, las hipótesis deberán ser contrastadas mediante pruebas de tareas y validaciones con usuarios de los segmentos objetivo, registrando métricas comparables con el proceso actual.

En el desarrollo del producto se recomienda priorizar las funcionalidades relacionadas directamente con la propuesta de valor identificada: consolidación de información, trazabilidad de fuentes, generación de reportes, comparación de estados, identificación de unidades críticas y seguimiento de observaciones. Estas capacidades mantienen correspondencia con las User Stories y el Product Backlog definidos para FleetProof.

Finalmente, se recomienda mantener el carácter iterativo del proceso Lean UX. Los *Assumptions* y *Hypothesis Statements* deben actualizarse conforme se obtenga nueva evidencia, evitando considerar como validadas aquellas afirmaciones que todavía no hayan sido contrastadas con métricas o pruebas de usuarios. Para las siguientes entregas, el roadmap deberá orientarse progresivamente desde la validación del problema hacia la validación de la propuesta de valor, las funcionalidades principales y posteriormente la implementación completa de la solución.

### Conclusiones de TB1

El Sprint 2 incorporó la aplicación web por contextos y su integración con una Fake RESTful API. Se documentaron acceso de usuarios, información vehicular, reportes PDF, suscripciones y pagos simulados, flotas y monitoreo. Este incremento permitió comprobar navegación y persistencia de demostración; no acredita conexión con fuentes oficiales ni cobros reales. Los resultados se relacionan con la centralización y trazabilidad planteadas en Lean UX, pero no bastan para afirmar las reducciones de tiempo previstas en las hipótesis.

### Conclusiones de AV2

En el Sprint 3 se integró la aplicación Vue con los servicios ASP.NET Core y PostgreSQL. Las pruebas de ejecución documentaron la activación del plan, el registro y la asignación de vehículos, y la persistencia de la asignación después de recargar. La landing publicada dirige a la aplicación de AV2.

Las sesiones guiadas aportaron dos prioridades: hacer visible la vigencia y cobertura de los datos por fuente, y distinguir el reporte puntual del seguimiento recurrente. Para la siguiente revisión se recomienda validar ambos recorridos en Vue sin asistencia, ampliar la muestra por segmento y medir si localizar el riesgo y revisar una placa requieren menos pasos.

### Resultados técnicos y cierre documental TB2

El incremento incorpora un ACL de Suscripciones a Flotas y un adaptador para el catálogo NHTSA vPIC. La API del tercero entrega marcas y modelos de referencia; no sustituye SUNARP, SAT, certificados ni consultas legales por placa. El contrato propio conserva proveedor y fecha de recuperación y presenta errores explícitos cuando el servicio externo falla.

La verificación C# supera 17 pruebas. El código integrado en develop supera 19 pruebas frontend y el smoke con PostgreSQL desechable; la feature de Daniel superó 13 pruebas específicas antes de integrarse. Estos resultados no se suman entre sí. El reporte/PDF respeta el idioma activo para las frases simuladas conocidas y conserva texto externo sin inventar traducciones. CSV e historial cuentan con evidencia local de errores y cambios detectados.

Los PR de los cinco integrantes se integraron en develop y el corte se publicó en main. Netlify registra producción desde 44a8bcd y Render publica el contrato con catálogo y Swagger 1.1.0. La comprobación de publicación se complementa con la ruta de catálogo en el bundle y su contrato OpenAPI; los recorridos autenticados completos deben verificarse con sus cuentas de demostración. La aceptación final debe contrastar las URLs públicas, cuentas por segmento, versiones y artefactos del mismo corte.

Las fotografías, Insights, commits y PR aportan trazabilidad al trabajo del equipo. La revisión final debe mantener coherentes reporte, diagramas a cargo de su responsable, evidencias audiovisuales y código. Se recomienda cerrar primero integración y publicación, verificar los recorridos públicos y conservar las pruebas reproducibles antes de ampliar funciones o afirmar mejoras de tiempo que no se midieron.

## Video About-the-Team

El equipo decidió reutilizar para TB2 la versión completa preparada en AV2/Sprint 3, de 06:09. Se conserva su archivo y enlace originales; no se presenta como una grabación nueva. Las evidencias fotográficas de colaboración se amplían en el Anexo F.


Esta versión reúne cinco testimonios sobre el trabajo en FleetProof. El equipo explica cómo coordinó la integración entre la aplicación y el backend, revisó la arquitectura, preparó material audiovisual y organizó las correcciones de la entrega. Los testimonios relacionan esas actividades con el Student Outcome ABET 5: distribución del liderazgo, colaboración y verificación de objetivos compartidos.

El registro fotográfico complementario de los encuentros presenciales se encuentra en el [Anexo F: Evidencias de reuniones presenciales](09-annexes.md#evidencias-de-reuniones-presenciales).

**Archivo:** `upc-pre-202620-1asi0730-8088-blip-about-the-team-sprint-3.mp4`. **Duración:** 00:06:09.

| Inicio | Secuencia |
|---|---|
| 00:00:00 | Portada de FleetProof: BLIP, Aplicaciones Web, NRC 8088, AV2. |
| 00:00:04 | Sebastián Eduardo Reyes Limo: coordinación, integración de flotas y reportes por placa, y verificación del flujo después de recargar. |
| 00:01:26 | Harrison Hubert Payesa Torres: trabajo audiovisual, validaciones, monitoreo y coordinación con GitFlow. |
| 00:02:21 | Daniel Stalin Palomino Murga: diseño, diagramas de arquitectura, implementación y revisión de artefactos. |
| 00:03:41 | Sebastián Uriel Becerra Durand: documentación de arquitectura, trazabilidad de cambios y aprendizaje técnico. |
| 00:05:04 | Rodrigo Fernando Gómez De La Torre Huertas: correcciones en equipo y retrospectiva sobre organización y tiempos. |

![Portada del video About the Team de AV2](assets/team/about-the-team-av2.png)

[Video About the Team AV2 en Microsoft Stream](https://upcedupe-my.sharepoint.com/:v:/g/personal/u202311656_upc_edu_pe/IQAbbm_PwsF9Sqe3-cD1YA9HAZaLuQEnaHpzU96VtGrvscY?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=IXcbKr)
