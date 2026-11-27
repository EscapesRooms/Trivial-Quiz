# Trivial Quiz

Juego independiente de cultura general, con preguntas aleatorias por categorías, tres dificultades y ranking en Firebase.

## Jugar en local

Abre la carpeta con un servidor estático. Por ejemplo, desde esta carpeta:

```sh
npx serve .
```

Después abre la dirección local indicada por el servidor. No abras `index.html` directamente como archivo: los módulos ES y Firebase necesitan un origen HTTP.

## Cómo funciona

- El banco contiene más de 800 preguntas en nueve categorías, con temas que abarcan desde historia antigua hasta ciencia, deporte y tecnología actual.
- Se puede elegir una o varias categorías y dificultad fácil, media, difícil o mezclada.
- Cada partida selecciona preguntas al azar sin repetir datos y reparte los turnos de forma equilibrada entre las categorías escogidas.
- Cada acierto suma 10 puntos; las partidas ofrecen entre 1 y 10 preguntas, según las preguntas disponibles.
- La clasificación conserva la mejor puntuación de cada jugador en `quiz/trivial-general/players`.

El banco incluye una colección de preguntas redactadas para el juego y preguntas construidas desde pares de datos factuales en `js/generated-questions.js`. Cada dato produce preguntas en ambas direcciones con distractores de su categoría; así se pueden añadir muchas preguntas sin que una categoría con más entradas pese más en una partida. Para añadir una pregunta individual, usa `js/questions.js`: cada elemento necesita un `id` único, una categoría existente, dificultad (`easy`, `medium` o `hard`), cuatro respuestas, el índice de la respuesta correcta y una explicación.

## Firebase

El proyecto está conectado inicialmente al Firebase usado por el Quiz actual, pero se inicializa con una aplicación de Firebase distinta y escribe el ranking en el identificador `trivial-general`. Las puntuaciones quedan en una ruta independiente y no modifican las del Quiz actual. Las reglas actuales permiten esta ruta y limitan la puntuación a 100, el máximo de una partida de 10 preguntas; si se amplía el máximo de preguntas, habrá que actualizar la regla de Firestore antes de guardar puntuaciones superiores.

Para que el juego y sus puntuaciones queden también aislados a nivel de infraestructura, crea un proyecto Firebase propio y sustituye los valores de `firebaseConfig` en `js/firebase.js`. Activa Authentication > Sign-in method > Anonymous y Firestore; después publica reglas equivalentes a las del proyecto original, que permitan al usuario autenticado leer la clasificación y escribir únicamente su propio documento. Añade el dominio de publicación en Authentication > Settings > Authorized domains.

## Publicar como repositorio independiente en GitHub

1. Crea un repositorio vacío en GitHub, por ejemplo `trivial-quiz` (sin README inicial).
2. Desde esta carpeta, inicializa Git y publica el contenido:

```sh
git init
git add .
git commit -m "Create standalone Trivial Quiz"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/trivial-quiz.git
git push -u origin main
```

3. Para publicarlo con GitHub Pages, abre **Settings > Pages**, selecciona `Deploy from a branch`, elige `main` y la carpeta `/ (root)`, y guarda. La aplicación estará en `https://TU-USUARIO.github.io/trivial-quiz/`.
4. Si usas un Firebase propio, añade ese dominio a los dominios autorizados y verifica que las reglas publicadas incluyen la ruta del ranking.

Comprueba el código y ejecuta las pruebas antes de publicar con `npm run check` y `npm test`.
