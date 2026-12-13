# Biblioteca clínica Novik: primera ampliación ES/EN (en revisión)
 
**No fusionar ni desplegar las guías sin revisión clínica** de terminología, jurisdicción, fuentes y límites. No se atribuye autoría ni revisión a ninguna persona; no se certifica una revisión inexistente. No contiene regímenes, dosis, decisiones de suspender/reanudar, umbrales de procedimiento ni indicaciones individualizadas. Si se añaden esos elementos, requieren revisión clínica específica y separación por entorno aplicable.

## Registro de alcance y fuentes (comprobación documental: diciembre de 2026)

| Guía | Pregunta que responde | Fuente original y población/ámbito | Límite |
| --- | --- | --- | --- |
| ACOD y extracción | Qué datos identificar para contextualizar una extracción | SDCEP (2.ª edición, Escocia, 2022), pacientes dentales con anticoagulantes | No extrapolar un calendario de interrupción ni el INR de un AVK a un ACOD |
| AVK e INR | Diferenciar el fármaco y contextualizar un INR existente | SDCEP (2.ª edición, Escocia, 2022), pacientes dentales con AVK | No fija umbrales, vigencia de analíticas ni pautas; validar terminología Sintrom/acenocumarol |
| Bifosfonatos y osteonecrosis | Por qué distinguir indicación, vía e historial | Documento de posición AAOMS (EE. UU., 2022), pacientes con riesgo o diagnóstico de MRONJ | No diagnostica, estima riesgo individual ni indica descansos |
| Profilaxis y endocarditis | Identificar antecedentes y procedimiento aplicables | ESC (Europa, 2023) y AHA (EE. UU.), prevención en el contexto de riesgo cardiaco | No confundir prevención, tratamiento de infección y otras indicaciones; no contiene selección ni pauta |
| Diabetes y atención dental | Qué documentar y coordinar entre equipos | American Diabetes Association (EE. UU., 2026), estándares de diabetes §4 | No fija glucemia, HbA1c, ni cambios de medicación |

## Patrón para nuevas guías

1. Crear la pareja de HTML público en el idioma correspondiente, siguiendo una guía del repositorio. Reutilizar `/assets/clinical-library.css`. Una intención específica y distinta de la página general; incluir enlaces en ambos sentidos.
2. Mantener el título, descripción, canonical local y alternates ES/EN/x-default. Añadir ambas rutas a `vercel.json` y a `redesign/static/sitemap.xml` en la misma revisión.
3. Enlazar `MedicalWebPage` con su `BreadcrumbList` visible y con la entidad `#organization` ya existente. Solo usar `FAQPage` si las preguntas **y** respuestas aparecen completas en el HTML y coinciden literalmente. No implica elegibilidad de resultado enriquecido ni mejora en citas por IA.
4. Vincular citas a fuentes originales y declarar su jurisdicción. No añadir `reviewedBy`, avales, estatus regulatorio ni fechas de revisión si no se pueden acreditar.
5. Actualizar `scripts/check-clinical-library.mjs` y comprobar el build. Revisar visualmente, verificar fuentes/destinos y probar Schema Markup Validator, si está disponible, antes de publicar. Tras una publicación aprobada, comprobar HTTP y Search Console. El TXT es solo una guía opcional de enlaces públicos, no una dependencia de rastreo.
