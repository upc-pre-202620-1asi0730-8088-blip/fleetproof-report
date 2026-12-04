# Diagramas del incremento local de FleetProof

El conjunto contiene C4, UML, ERD, wireflow, User Flows y refinamiento de Design-Level Event Storming, contrastados con el código local.

- C4 y Domain Overview: fuentes PlantUML `.puml`, imágenes PNG y SVG.
- Resto de diagramas: fuentes Mermaid `.mmd`, imágenes PNG y SVG.
- `manifest.json`: inventario y referencia al código.
- `../assets/diagrams-current/verification.json`: resultado de renderización.

## Regenerar

1. `python3 scripts/build-diagram-sources.py`
2. `REPORT_DEPENDENCIES=/ruta/a/dependencias node scripts/render-diagrams.mjs`
3. `PLANTUML_JAR=/ruta/a/plantuml.jar python3 scripts/render-c4.py`
4. `python3 scripts/update-design-diagrams.py`

Se requiere Mermaid, Playwright, Chrome, Java, PlantUML y Graphviz. La guía permite Mermaid y PlantUML como Diagram-as-Code. Los modelos de investigación y las imágenes históricas se conservan; no deben interpretarse como evidencias de un nuevo despliegue.

Los diagramas describen pagos y extracción simulados. El monitoreo vigente se inicia desde la SPA; un worker de servidor permanece pendiente. Las nuevas mejoras no se han publicado.
