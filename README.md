<img src="docs/branding/compass.png" alt="Brújula de Task Compass" width="80" height="80">

# Task Compass

Power-Up gratuito y de código público para explorar las tarjetas de Trello por **prioridad**, **urgencia** y **esfuerzo**. Puedes usar etiquetas de Trello o coordenadas decimales en el título. La interfaz está disponible en español e inglés.

[Demo en español](https://jmonrealt.github.io/trello-task-compass/matrix.html?demo=1&lang=es) · [Demo en inglés](https://jmonrealt.github.io/trello-task-compass/matrix.html?demo=1&lang=en) · [Guía de contribución](CONTRIBUTING.md) · [Licencia](LICENSE)

Las demos usan tarjetas ficticias y funcionan sin cuenta de Trello. En un tablero que tenga disponible el Power-Up, busca **Task Compass** en **Power-Ups → Añadir Power-Ups**. [Política de privacidad · Privacy policy](https://jmonrealt.github.io/trello-task-compass/privacy.html)

## Capturas

Las tres vistas muestran la demo en español con tarjetas ficticias. Abre cualquiera de las demos de arriba para probar los controles.

### Etiquetas · Urgencia

La cuadrícula cruza prioridad y vencimiento, con recuentos por fila, columna y celda.

![Cuadrícula de prioridad y urgencia con recuentos, puntos de distinto tamaño y una tarjeta con chincheta.](docs/capturas/matriz-etiquetas.webp)

### Código · Urgencia

El eje vertical usa la prioridad del título. Las franjas agrupan los puntos por vencimiento, con los recuadros activados y los colores de lista en la leyenda.

![Gráfico de urgencia con recuadros visibles, leyenda por listas y una tarea con fecha límite fija marcada con chincheta.](docs/capturas/codigo-urgencia.webp)

### Código · Esfuerzo

El eje horizontal muestra el esfuerzo en escala logarítmica. Al pulsar un punto se abre su ficha, que en este ejemplo muestra una fecha límite fija.

![Gráfico de esfuerzo con la ficha de Preparar entrega técnica abierta y el estado Fecha límite fija · No posponer.](docs/capturas/codigo-esfuerzo.webp)

## Uso en el tablero

1. Abre **Task Compass** en la barra superior del tablero. En el primer uso pulsa **Autorizar solo lectura** y confirma el permiso en Trello.
2. Elige **Etiquetas** o **Código**. La prioridad va en el eje vertical. Usa **Urgencia** o **Esfuerzo** para el eje horizontal.
3. Usa **Todas las listas** para seleccionar varias listas y **Buscar tarjeta** para filtrar por título. Los recuentos se ajustan a las tarjetas visibles.
4. Pasa el puntero sobre un punto para ver su ficha. Pulsa el punto o su etiqueta para fijar la ficha y acceder al editor de Trello en otra pestaña. Pulsa **Actualizar** en Task Compass para volver a consultar las tarjetas tras editar.

Task Compass guarda la última vista en los datos privados de Trello para cada usuario y tablero. El texto de búsqueda solo dura mientras la matriz está abierta. La vista recuerda el modo, el eje, el filtro de listas, la agrupación, la visibilidad de los recuadros, el ajuste de escala y la posición de la leyenda. El idioma, las etiquetas personalizadas, las exclusiones adicionales y los colores se guardan desde **Configuración** como datos privados del Power-Up para ese usuario y tablero.

### Modo Etiquetas

La matriz agrupa las tarjetas en celdas y muestra recuentos por celda, fila y columna. Pasa el puntero sobre una tarjeta para ampliar el detalle o pulsa un grupo cuando varias tarjetas compartan un espacio reducido.

| Dato | Etiquetas predeterminadas en español | Equivalentes en inglés |
| --- | --- | --- |
| Prioridad, de mayor a menor | `PRIORITARIO`, `Importante`, `Conveniente`, `Opcional` | `High priority`, `Important`, `Convenient`, `Optional` |
| Esfuerzo, de menor a mayor | `Tarea (<1h)`, `Trabajo (1-2h)`, `Proyecto (2-6h)`, `Gran proyecto (>6h)` | `Task (<1h)`, `Work (1-2h)`, `Project (2-6h)`, `Large project (>6h)` |

Si falta una etiqueta reconocida o coinciden varias categorías del mismo eje, la tarjeta aparece en una fila o columna de revisión. Puedes asignar tus etiquetas en **Configuración → Etiquetas de Trello**.

En la vista **Urgencia**, los puntos crecen con el esfuerzo y las tareas más ligeras aparecen primero dentro de su celda. En **Esfuerzo**, los puntos crecen con la urgencia y las tareas más urgentes aparecen primero. **Agrupar por lista** reúne las tarjetas de la celda con el nombre y color de su lista.

### Modo Código

Escribe `(prioridad,esfuerzo)` al comienzo del título. La prioridad admite valores de **0 a 9** y el esfuerzo de **0 a 999**. Usa una coma entre valores y un punto para los decimales.

| Título de ejemplo | Resultado |
| --- | --- |
| `(8.5,120.25) Preparar informe` | Prioridad 8.5 y esfuerzo 120.25 |
| `(8.5,120.25,B) Preparar informe` | Mismas coordenadas, con estado **Bloqueada** |
| `(8.5,120.25,P) Preparar informe` | Fecha límite fija, señalada con 📌 |
| `(8.5,120.25,B,P) Preparar informe` | Tarea bloqueada con fecha límite fija |
| `Preparar informe` | Disponible en **Sin código válido** |

El sufijo opcional `,B` hace que el punto y su recuadro se vean atenuados. La ficha muestra el estado **Bloqueada**. Quita `,B` del título para desbloquear la tarjeta. Añade `,P` si el vencimiento de Trello es una fecha límite que no debe posponerse. La chincheta indica la prioridad de respetar esa fecha y la ficha muestra **Fecha límite fija · No posponer**.

- **Urgencia** mantiene la prioridad en un eje vertical continuo. Cada tarjeta ocupa la franja de su vencimiento y se ordena de izquierda a derecha por fecha límite dentro de ella. El área del punto aumenta con el esfuerzo indicado en el título. Después de **Próxima semana**, los tramos abarcan sucesivamente una semana, dos semanas, un mes, dos meses y el doble de meses en adelante hasta el último vencimiento visible. Arrastra los divisores de la cabecera o enfócalos y usa las flechas para ajustar el ancho visual de dos tramos vecinos. Las fechas que abarca cada tramo se muestran debajo de su nombre.
- **Esfuerzo** usa una escala horizontal `log₁₀(1 + esfuerzo)`, que admite el cero, y un eje vertical lineal de prioridad. El tamaño del punto aumenta con la urgencia. Las tarjetas con coordenadas idénticas se muestran como puntos individuales alrededor de su posición compartida.
- **Ajustar a los datos** alterna entre el rango ocupado y la escala completa. **Mostrar tarjetas** activa o desactiva todos los recuadros, que muestran el título y el vencimiento. **Agrupar por lista** colorea los puntos por lista. Puedes arrastrar la leyenda o moverla con las flechas del teclado.

### Vencimientos, exclusiones y panel

La urgencia distingue **Vencidas**, **Hoy**, **Esta semana**, **Próxima semana**, **Más adelante** y **Sin fecha**. Las semanas van de lunes a domingo en `Europe/Madrid`. Una tarjeta cuenta como vencida en cuanto pasa su hora límite. Las franjas **Vencidas** y **Sin fecha** se ocultan si no contienen tarjetas visibles. **Vencidas** y **Hoy** tienen la mitad del ancho de una franja normal.

El Power-Up omite tarjetas archivadas o marcadas como completadas. Excluye las listas cerradas y, por nombre, **HECHO**, **CREDENCIALES**, **PANEL DE CONTROL**, **INFORMACIÓN**, **Done**, **Credentials** y **Control panel**. Puedes añadir más nombres en **Configuración**.

El botón opcional **Panel de control** abre una barra que resume vencidas, hoy, esta semana, prioritarias y sin fecha. Los recuentos se actualizan cada 90 segundos mientras la barra está visible y también se pueden actualizar manualmente. El parámetro `?panel=hidden` en la URL del conector oculta este botón.

## Registro de una instalación personalizada

Estos pasos son para quien mantiene una instalación propia. Los usuarios de un Power-Up ya configurado solo necesitan activarlo en su tablero y autorizar la lectura.

1. Publica el repositorio o un fork mediante GitHub Pages desde la rama principal y la carpeta raíz. Comprueba que `index.html` se sirve por HTTPS.
2. Crea un Power-Up en el [administrador de Trello](https://trello.com/apps/admin), selecciona el espacio de trabajo y usa la URL HTTPS completa de `index.html` como **Iframe Connector URL**. Para usar el alojamiento de este repositorio, la dirección es `https://jmonrealt.github.io/trello-task-compass/index.html`.
3. Habilita **board-buttons**, **authorization-status**, **show-authorization** y **show-settings**. En **Trello Auth**, registra como origen permitido el protocolo y dominio de tu alojamiento. Añade el identificador público del Power-Up a la URL del conector, por ejemplo `index.html?appKey=CLAVE_PUBLICA&panel=hidden`. Usa exclusivamente la [clave pública de la aplicación](https://developer.atlassian.com/cloud/trello/guides/rest-api/authorization/). Nunca incluyas secretos ni tokens de usuario.
4. En un tablero de ese espacio, abre **Power-Ups → Añadir Power-Ups → Personalizar** (*Custom*) y activa el Power-Up con el nombre que le diste al registrarlo. Abre **Task Compass** y pulsa **Autorizar solo lectura**. Las instalaciones anteriores sin identificador en el conector conservan el formulario manual de clave pública.
5. Comprueba el cambio de eje, el filtro por listas y la apertura de una tarjeta. Si Trello vuelve a solicitar autorización, abre el apartado de acceso y revisa que la clave corresponda a esa instalación.

El registro habilita el Power-Up en los tableros del espacio elegido. Para aparecer en el directorio público hay que [solicitar la revisión de Trello](https://developer.atlassian.com/cloud/trello/guides/power-ups/submitting-your-power-up/). El campo **Author** de [Basic Information](https://developer.atlassian.com/cloud/trello/guides/power-ups/managing-apps/) determina la autoría que Trello muestra en la ficha y al autorizar el acceso.

## Privacidad y almacenamiento

- El SDK de Trello proporciona los nombres e identificadores de las listas. El Power-Up aplica las exclusiones a esos metadatos antes de pedir tarjetas. Luego hace consultas `GET` por lista permitida con los campos que necesita. La búsqueda y el selector de listas filtran la vista en el navegador.
- Las tarjetas y la búsqueda se procesan en memoria. Al abrir cada tablero, se migra la vista local antigua del usuario a los datos privados del Power-Up sin enviar el texto buscado. Si Trello rechaza la migración se conserva la copia anterior. El navegador puede conservar la clave pública de una instalación anterior y los colores de la demo.
- **Configuración → Desconectar Task Compass** elimina el token guardado por el SDK. Para revocar el permiso en Trello, abre [Aplicaciones en tu cuenta](https://trello.com/u/my/account) y revoca Task Compass. [Más información sobre privacidad](https://jmonrealt.github.io/trello-task-compass/privacy.html#es).
- El SDK guarda el token de lectura como dato privado del Power-Up. Se solicita sin caducidad y puedes revocarlo desde Trello. El token viaja en la cabecera de autorización al llamar a la API de Trello. El permiso de lectura que concede Trello tiene un alcance más amplio que las consultas por lista que realiza Matriz.
- Matriz y la barra de recuentos consultan las tarjetas en modo de solo lectura. Las ediciones se realizan desde el editor de Trello que abre el usuario.

## Desarrollo y contribuciones

El proyecto se sirve como HTML, CSS y JavaScript estáticos. El conector registra los botones de tablero, el modelo clasifica las tarjetas y el módulo de dispersión calcula las posiciones. El módulo de datos concentra las consultas de lectura a Trello. La [guía de contribución](CONTRIBUTING.md) incluye el arranque local, las pruebas y cómo proponer cambios.

**Autor y mantenedor del repositorio** · Javier Monreal-Trigo ([`@JMonrealT`](https://github.com/JMonrealT)). El historial público recoge los créditos de las aportaciones. [Ver contribuidores](https://github.com/JMonrealT/trello-task-compass/graphs/contributors)

## Licencia y atribución

El material del proyecto se publica bajo **Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional (CC BY-NC-SA 4.0)**. La licencia permite compartir y adaptar el material con atribución y para fines no comerciales. Si distribuyes una adaptación, indica los cambios y aplícale la misma licencia. Consulta sus términos completos. [Archivo LICENSE](LICENSE) · [Resumen oficial de Creative Commons](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)

> Task Compass · Matriz de tareas, por Javier Monreal-Trigo (JMonrealT) y sus colaboradores. CC BY-NC-SA 4.0. Fuente: https://github.com/JMonrealT/trello-task-compass

El código es público y la licencia restringe los usos comerciales. Para distinguirlo de las licencias de software de código abierto en sentido estricto, consulta los criterios de la Open Source Initiative. El SDK de Trello y los demás elementos de terceros se rigen por sus propios términos. [Definición de código abierto de la OSI](https://opensource.org/osd)
