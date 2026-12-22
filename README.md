# WebConsulta · PEC 6

WebConsulta es un prototipo de una red de consultas profesionales. Permite explorar especialidades, consultar perfiles y simular el intercambio de preguntas por tokens. Esta es la versión desarrollada con ayuda de IA para la PEC 6.

## Abrir el proyecto

Abre la carpeta en VS Code y ejecuta `index.html` con Live Server. También puedes iniciar un servidor local desde esta carpeta con `python3 -m http.server 8000` y abrir `http://localhost:8000`. Usar el mismo servidor para todas las páginas permite compartir los datos de la demo entre ellas.

## Páginas

| Archivo | Contenido |
| --- | --- |
| `index.html` | Inicio, guía desplegable, categorías y perfiles destacados |
| `catalogo.html` | Categorías, búsqueda, filtro y orden por valoración |
| `profesional.html` | Perfil público, consulta y correo de contacto |
| `consulta.html` | Envío de una pregunta por un token |
| `crear-cuenta.html` | Registro con edad, profesión, habilidades y foto |
| `tokens.html` | Recarga simulada de 10, 50 o 100 tokens |
| `sobre-mi.html` | Currículo editable, consultas, respuestas y valoraciones |

Todas las páginas comparten un menú desplegable y un pie de página. Los estilos están en `assets/estilos.css`, los datos de ejemplo en `assets/datos.js` y las interacciones en `assets/app.js`. La composición se adapta a pantallas estrechas mediante consultas de medios.

## Recorrido de la demo

1. Explora el catálogo y abre un perfil profesional.
2. Crea una cuenta local con una foto o abre un perfil ficticio desde «Sobre mí».
3. Envía una pregunta a otro perfil. Se descuenta un token.
4. En «Sobre mí», cierra la sesión de demo y abre el perfil destinatario para responder desde sus consultas recibidas.
5. Vuelve al perfil que envió la pregunta para leer la respuesta y asignar una valoración.
6. La respuesta suma 0,05 € al saldo simulado del profesional. Una pregunta pendiente caduca a las 10 horas y devuelve el token al remitente al volver a abrir o actualizar la aplicación.

Un token equivale a 0,10 €. Una cuenta nueva recibe 10 tokens. Los paquetes simulados son 10 por 1 €, 50 por 5 € y 100 por 10 €. La parte de la plataforma sería de 0,05 € por respuesta completada.

Los perfiles iniciales y sus valoraciones son ficticios. El almacenamiento es local al navegador. No hay servidor de cuentas, cobros, transferencias ni sincronización entre dispositivos. La recarga es una simulación y no solicita datos bancarios. La selección de perfiles de demo sirve para recorrer el flujo académico.

## Proceso con IA

**Herramienta utilizada:** Codex con GPT-6 para interpretar el encargo, proponer la estructura, escribir los archivos y revisar el código. Los wireframes aportados sirvieron como referencia visual.

**Prompts principales del encargo**

- Crear una segunda versión completa y navegable del proyecto con HTML, CSS y JavaScript a partir de la idea de consultas profesionales.
- Mantener fondo blanco y un máximo de tres colores, con un cuarto si fuera necesario.
- Incluir inicio, catálogo, perfil público, registro, tokens y perfil editable.
- Añadir un menú desplegable funcional en todas las páginas, filtros, valoraciones y caducidad de consultas a las 10 horas.
- Simular paquetes de tokens y cuentas en el navegador.

**Partes generadas con IA:** las páginas HTML, los estilos, la ilustración del plano, los datos ficticios y las interacciones JavaScript. La estructura visual recoge la jerarquía, los bordes rectos y las etiquetas técnicas de los wireframes.

**Decisiones y correcciones durante la revisión asistida:** se unificó la navegación en un menú desplegable, se limitaron los colores, se expresaron los importes en euros y se modeló la recompensa en céntimos. La caducidad devuelve el token una sola vez. Las valoraciones se añaden después de una respuesta. La recarga indica expresamente que es una simulación.

## Cambios realizados manualmente por el alumno

Pendiente de completar después de revisar el proyecto. Anota aquí los cambios que hayas hecho personalmente, con el archivo, el motivo y el resultado. Puedes revisar el texto de inicio, ajustar una regla responsive y modificar la descripción de una categoría. Registra únicamente los cambios que realmente realices.

## Comparación con el proyecto manual

Esta comparación es un borrador para completar con la experiencia de las PEC 4 y 5. El ZIP recibido contiene los wireframes y la guía visual. No incluye el código de la web manual terminada.

| Pregunta | Borrador para revisar |
| --- | --- |
| ¿Qué fue más rápido con IA? | La creación inicial de las páginas y los estilos compartidos pudo acelerarse al generar una base común. Añade tu comparación real de tiempos. |
| ¿Qué fue más difícil de controlar? | Mantener coherentes los estados de la cuenta, los tokens y la caducidad requirió definir cada paso del flujo. Añade tu experiencia. |
| ¿Qué código hubo que corregir? | Durante la revisión asistida se concretaron los importes, el menú común y el tratamiento de consultas caducadas. Añade las correcciones que hiciste tú. |
| ¿Qué versión se parece más a la PEC 3? | La versión con IA conserva la estructura del wireframe recibido y añade azul sobre fondo blanco. Compara ambas versiones con tu diseño original y escribe cuál resulta más fiel. |
| ¿Qué aprendiste? | Este prototipo muestra la utilidad de revisar juntas la estructura visual y las reglas de interacción. Completa con lo que aprendiste al trabajar en ambas versiones. |

## Referencia visual de la PEC 3

El alumno indicó que no dispone del enlace de Figma. Como referencia se incluyen las capturas del ZIP aportado y su guía de diseño en `referencias/`. Son los wireframes de inicio, catálogo, consulta y billetera. Si recuperas el enlace de Figma, añádelo aquí.

## Entrega

Repositorio de GitHub: [WebConsulta-PEC6](https://github.com/CesarChica16/WebConsulta-PEC6). El repositorio es privado y requiere acceso autorizado.

Web publicada en Vercel: [Abrir WebConsulta](https://webconsulta-pec6-cesar-cei.vercel.app).

Antes de entregar, recorre la demo, revisa el código, realiza tus ajustes y completa la comparación y el registro de cambios con tu experiencia real.
