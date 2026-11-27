# Trivial Quiz

Juego independiente de cultura general, con preguntas aleatorias por categorías, tres dificultades y ranking en Firebase.

## Jugar en local

Abre la carpeta con un servidor estático. Por ejemplo, desde esta carpeta:

```sh
npx serve .
```

Después abre la dirección local indicada por el servidor. No abras `index.html` directamente como archivo: los módulos ES y Firebase necesitan un origen HTTP.

## Cómo funciona

- El banco contiene más de 700 preguntas en nueve categorías, con temas que abarcan desde historia antigua hasta ciencia, deporte y tecnología actual.
- Se puede elegir una o varias categorías y dificultad fácil, media, difícil o mezclada.
- El modo difícil incorpora preguntas avanzadas adicionales y las prioriza, sin eliminar las preguntas difíciles que ya existían.
- Cada partida selecciona preguntas al azar sin repetir datos y reparte los turnos de forma equilibrada entre las categorías escogidas.
- Cada acierto suma 10 puntos; las partidas ofrecen 10, 20, 30 o 50 preguntas, según las preguntas disponibles.
- La clasificación conserva la mejor puntuación de cada jugador en la colección raíz `Trivial-Quiz`.

El banco incluye una colección de preguntas redactadas para el juego y preguntas construidas desde pares de datos factuales en `js/generated-questions.js`. Cada dato produce preguntas en ambas direcciones con distractores de su categoría; así se pueden añadir muchas preguntas sin que una categoría con más entradas pese más en una partida. Para añadir una pregunta individual, usa `js/questions.js`: cada elemento necesita un `id` único, una categoría existente, dificultad (`easy`, `medium` o `hard`), cuatro respuestas, el índice de la respuesta correcta y una explicación.

## Firebase

El Trivial reutiliza el proyecto Firebase actual, pero guarda y consulta sus puntuaciones en la colección raíz `Trivial-Quiz`, al mismo nivel que `players` y `quiz`. Cada documento usa como ID el UID de autenticación del jugador, por lo que la colección no se encuentra dentro de `quiz`.

Las reglas de Firestore incluyen acceso autenticado de lectura del ranking y escritura solo en el documento propio del jugador, con puntuación máxima de 500. Se han añadido a los archivos compartidos de reglas en `Quiz`, `Template` y los juegos para mantenerlos sincronizados. Las reglas se aplican al proyecto Firebase entero; publica el juego junto a las reglas completas usando `firebase deploy --only firestore:rules` desde `Quiz`.

La autenticación anónima debe estar activada en Firebase Console > Authentication > Sign-in method. Firestore crea la colección raíz al guardar la primera puntuación; para verla, termina una partida y actualiza la consola de Firestore. El código de la web también debe estar publicado: si juegas en GitHub Pages, sube los últimos cambios del repositorio independiente y recarga la página con Ctrl+F5. La pantalla de resultados permite reintentar el guardado y muestra el proyecto, la colección y el tipo de error.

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
4. Añade el dominio de GitHub Pages a los dominios autorizados del proyecto Firebase actual.

Comprueba el código y ejecuta las pruebas antes de publicar con `npm run check` y `npm test`.
