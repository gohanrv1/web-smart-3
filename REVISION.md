GATE: FAIL 34 (ronda 2)

# Revisión del sitio

Playwright CLI: 75 comprobaciones aprobadas, más arrastre, enlace a ficha, filtros y detalle de servicios. Cinco páginas y cuatro anchos: 1440, 768, 390 y 320 px. Verificación adicional de foco del mapa: contorno visible de 3 px. Capturas inspeccionadas en escritorio y móvil. Prueba deliberada del receptor con HTTP 500 y 200; sin mensajes reales enviados.

La auditoría visual de design-taste-frontend no se presenta como aprobada. Sus recetas de una sección por pantalla, momento animado obligatorio y estructura de página única no reemplazan la petición del usuario de un sitio multipágina y animación moderada. No se aplicaron dispensas ni se modificó el verificador. Se corrigieron el foco explícito del mapa, tamaño táctil del detalle cartográfico y jerarquía de títulos. Quedan las observaciones completas a continuación.

## Observaciones abiertas del verificador

| Regla | Elemento | Observación original |
|---|---|---|
| hero-fill | section#mapa "Cada proyecto tiene un lugar." | the next section shows on the first screen: it starts at 96px on a 900px screen (the hero ends at 824px) |
| flush | section#mapa > div.map-layout > div.map-stage "+ − Vista completa OCÉANO PACÍFICO MAR C" | its last line sits 0px above the lower edge of section#mapa, where the ground changes to the footer |
| button-styles | main#contenido > div.home-stage > section.home-statement > a.button "Ver servicios" | one button style (square, fill #ffffff) in 2 heights: 44, 54px ("Ver servicios" 54px, "Vista completa" 44px) |
| focus-ring | [data-section]:focus | "[data-section]:focus" in interaction.css removes the focus outline and sets nothing in its place |
| moment-none | (the page) | a service page (--type) deals no moment: every kind carries one, two on a long page (moments.md) |
| hero-screen | main#contenido > div.home-stage "Ingeniería ytecnologíapara tuorganizació" | the hero ends at 824px on a 900px screen, 76px above the fold: it ends at the fold, 1px either way (SR-1) |
| hero-screen | main#contenido > nav.page-directory "La empresaPropósito, misión y valoresNue" | 76px of the next section shows on the first screen (from 824px on a 900px screen): nothing below the hero shows at load (SR-1) |
| section-height | main#contenido > nav.page-directory "La empresaPropósito, misión y valoresNue" | the section is 121px tall (0.1 screens), 779px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2) |
| section-height | footer.site-footer "Smart Technologies JR S.A.S.Conectamos t" | the section is 236px tall (0.3 screens), 664px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2) |
| one-section | footer.site-footer "Smart Technologies JR S.A.S.Conectamos t" | the screen at scroll 281px (the top of section 2) shows 236px of section 3 and the content of 3 sections, over 24px each beside section 1: a screen shows one section (another may peek 8px, 24px WARN) (SR-4) |
| one-section | main#contenido > nav.page-directory "La empresaPropósito, misión y valoresNue" | the screen at scroll 96px (the top of section 1) shows 121px of section 2 and the content of 2 sections, over 24px each beside section 1: a screen shows one section (another may peek 8px, 24px WARN) (SR-4) |
| one-heading | h2#map-heading "Cada proyecto tiene un lugar." | the hero holds an h2 (1): its heading is the h1, and an h2 opens the next section (SR-5) |
| container-edges | main#contenido > div.home-stage "Ingeniería ytecnologíapara tuorganizació" | the content of section 1 runs 0px from the left and 0px from the right (read from its outermost blocks: no .wrap): the page's container starts at 79px; the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (SR-6) |
| container-edges | a.skip "Saltar al contenido" | a <a> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (SR-6) |
| container-edges | header.site-header "MenúInicioEmpresaServiciosProyectosConta" | a <header> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (SR-6) |
| container-edges | footer.site-footer "Smart Technologies JR S.A.S.Conectamos t" | a <footer> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (and 3 more like it: "Ingeniería ytecnologíapa", "La empresaPropósito, mis", "Smart Technologies JR S.") (SR-6) |
| container-edges | p#map-region "Córdoba · 2024" | 4 text blocks start on a left line at x 1080, 1000px from the container's left: text starts on the container's left, or on one split line (x 623, 732, 841) (also "Educación para la Paz Total", "Herramientas tecnológicas y form", "La ubicación representa el munic") (SR-6) |
| container-edges | h2#map-heading "Cada proyecto tiene un lugar." | the h2 starts 520px right of the container's left: every h1 and h2 starts on it, 2px either way (SR-6) |
| container-edges | main#contenido > div.home-stage > section.home-statement > h1 "Ingeniería ytecnologíapara tuorganizació" | the h1 starts 78px right of the container's left: every h1 and h2 starts on it, 2px either way (SR-6) |
| container-edges | section#mapa "Cada proyecto tiene un lugar.Selecciona " | a box over half the container wide runs 490-1440px, not on the container's lines at 0-1440px (SR-6) |
| split-pair | section#mapa > div.map-layout "+−Vista completa100 %Proyectos educativo" | the two columns of the split start 28px apart at the top: a split's columns are top-aligned, 8px either way (SR-8) |
| no-visual | main#contenido > div.home-stage > section.home-statement "Ingeniería y tecnología para tu organiza" | no picture, effect or mock in this section; a feature section needs a visual |
| button-styles | (the page) | 3 button styles on the page: square, fill #ffffff, outline #005bb5 x1 ("Menú"); square, fill #ffffff x2 ("Ver servicios"); square, fill #a4ebcd x1 ("Ver el proyecto completo") |
| off-grid | div.map-layout > aside.map-sidebar > details.map-sources > summary "Acerca de este mapa" | left edge at 35px, 13px off the page margin at 22px (32 elements, like i) |
| section-gaps | main#contenido > div.home-stage > section.home-statement / section#mapa | 61px between these sections, -79% against the median 285px of gaps at a change of ground |
| section-gaps | section#mapa / footer.site-footer | 509px between these sections, +79% against the median 285px |
| edge-left | div.home-stage p.map-help "Usa + para acercar; después arra" | starts at x 516.4; the lines are 79.2 and the column starts |
| edge-left | div.home-stage p.map-scale "Colombia continental · Ubicacion" | starts at x 516.4; the lines are 79.2 and the column starts |
| spill | div.home-stage p "Córdoba · 2024" | x 1000.4 to 1416, the page runs 79.2 to 1360.8 |
| spill | div.home-stage h3 "Educación para la Paz Total" | x 1000.4 to 1416, the page runs 79.2 to 1360.8 |
| spill | div.home-stage p "Herramientas tecnológicas y form" | x 1000.4 to 1416, the page runs 79.2 to 1360.8 |
| spill | div.home-stage p "La ubicación representa el munic" | x 1000.4 to 1416, the page runs 79.2 to 1360.8 |
| edge-left | footer.site-footer nav "InicioEmpresaServiciosProyectosC" | starts at x 977.3; the lines are 79.2 and the column starts |
| edge-left | footer.site-footer span "Formulario de demostración · No " | starts at x 1102.1; the lines are 79.2 and the column starts |

## Datos pendientes

Contacto corporativo, receptor de formularios, dominio, fotografías autorizadas, alcances técnicos y departamento del proyecto de Mosquera/Olaya Herrera/Santa Bárbara. El contenido procede del brief; no se añadieron cifras, certificaciones ni resultados.

## Skills

Impeccable init actualizó el PRODUCT.md existente; design-taste-frontend guió la revisión de composición y texto; emil-design-eng y animate guiaron respuestas de interacción; playwright-cli ejecutó las pruebas reales. scroll-craft no se encontró en el proyecto ni en los directorios de skills del usuario. No se añadió el efecto opcional.

Actualización posterior: la auditoría visual anterior corresponde a la portada sustituida. La portada dinámica se comprobó con Playwright: cambio real entre fotogramas, pausa efectiva, modo reducido, activación explícita, rotación automática, CTA de energía, móvil sin desbordamiento y acceso al mapa con selección de Tumaco. No se atribuye el gate previo a esta nueva composición.
