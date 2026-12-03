# Implementación y configuración

Sitio estático en español: index.html, nosotros.html, servicios.html, proyectos.html y contacto.html. No requiere instalación para consultar las páginas. Para conectar el formulario se debe publicar bajo HTTPS y configurar un receptor.

## Contacto

Editar site-config.js con datos confirmados. contactEndpoint vacío mantiene una prueba local: no envía ni almacena datos. Un endpoint HTTPS habilita POST JSON con name, email, organization, service y message. Debe aceptar el origen del sitio mediante CORS y responder 2xx solamente cuando haya aceptado la solicitud. No colocar credenciales, tokens privados o claves de servidor en este archivo público. El receptor debe validar nuevamente los datos y gestionar abuso y recepción.

email, phone y address son opcionales y se muestran únicamente cuando se completan. domain se reserva para el dominio definitivo y sus metadatos. No hay contactos inventados.

## Contenido pendiente

- Teléfono, correo, dirección, horarios, dominio y canal receptor corporativos.
- Departamento y estado actualizado del proyecto de Mosquera, Olaya Herrera y Santa Bárbara.
- Alcances técnicos detallados por servicio y autorización de publicación de recursos y proyectos.
- Fotografías reales autorizadas. La ilustración existente está identificada como conceptual.

## Verificación

Playwright CLI: 75 comprobaciones sobre cinco páginas en 1440, 768, 390 y 320 px. Sin desbordamiento horizontal ni excepciones de JavaScript. Menú móvil, Escape, navegación entre archivos, proyecto seleccionado con teclado, zoom y restablecimiento, preferencia de movimiento reducido, servicio preseleccionado, errores por campo y confirmación local.

Receptor simulado en Playwright: respuesta 500 conserva texto y permite reintentar; respuesta 200 confirma recepción. No se envió información real. El error HTTP 500 de consola pertenece a esta prueba deliberada, no al sitio en navegación normal.

Las comprobaciones funcionales no sustituyen una prueba con usuarios ni certifican accesibilidad completa.

## Contexto de diseño

Se aplicaron Impeccable init sobre PRODUCT.md existente, design-taste-frontend como guía visual y emil-design-eng/animate para estados discretos. Se mantuvo la arquitectura multipágina solicitada por el usuario sobre las recetas de página única de las skills. No se inventó un correo .example para uso público. scroll-craft no se encontró instalado; no se añadió un efecto de desplazamiento opcional.
