import { generatedQuestions } from "./generated-questions.js";
import { expertQuestions } from "./expert-questions.js";

export const quizId = "trivial-general";

export const categories = [
    { id: "geography", name: "Geografía", icon: "🌍" },
    { id: "history", name: "Historia", icon: "🏛️" },
    { id: "science", name: "Ciencia", icon: "🔬" },
    { id: "nature", name: "Naturaleza", icon: "🌿" },
    { id: "arts", name: "Arte y literatura", icon: "🎨" },
    { id: "sports", name: "Deportes", icon: "🏅" },
    { id: "entertainment", name: "Cine y música", icon: "🎬" },
    { id: "culture", name: "Cultura general", icon: "💡" },
    { id: "technology", name: "Tecnología", icon: "💻" }
];

export const questions = [
    {
        id: "geo-01", category: "geography", difficulty: "easy",
        question: "¿Cuál es la capital de Australia?",
        answers: ["Sídney", "Canberra", "Melbourne", "Perth"], correct: 1,
        explanation: "Canberra es la capital desde 1913; se eligió como solución a la rivalidad entre Sídney y Melbourne."
    },
    {
        id: "geo-02", category: "geography", difficulty: "easy",
        question: "¿Qué río atraviesa la ciudad de París?",
        answers: ["El Rin", "El Loira", "El Sena", "El Ródano"], correct: 2,
        explanation: "El Sena cruza París de este a oeste y pasa junto a lugares como la Torre Eiffel y Notre-Dame."
    },
    {
        id: "geo-03", category: "geography", difficulty: "medium",
        question: "¿Cuál es el país más grande de África por superficie?",
        answers: ["República Democrática del Congo", "Sudán", "Libia", "Argelia"], correct: 3,
        explanation: "Argelia es el país más extenso de África y el décimo más grande del mundo."
    },
    {
        id: "geo-04", category: "geography", difficulty: "medium",
        question: "¿En qué cordillera se encuentra el Aconcagua?",
        answers: ["Los Alpes", "Los Andes", "El Himalaya", "Las Montañas Rocosas"], correct: 1,
        explanation: "El Aconcagua, en Argentina, es el pico más alto de América y de los Andes."
    },
    {
        id: "geo-05", category: "geography", difficulty: "hard",
        question: "¿Qué estrecho separa Asia de América del Norte?",
        answers: ["Estrecho de Bering", "Estrecho de Magallanes", "Estrecho de Gibraltar", "Estrecho de Torres"], correct: 0,
        explanation: "El estrecho de Bering separa Siberia y Alaska; en su punto más estrecho mide unos 82 kilómetros."
    },
    {
        id: "hist-01", category: "history", difficulty: "easy",
        question: "¿En qué año llegó Cristóbal Colón a América?",
        answers: ["1492", "1453", "1519", "1588"], correct: 0,
        explanation: "La expedición de Colón llegó al Caribe el 12 de octubre de 1492."
    },
    {
        id: "hist-02", category: "history", difficulty: "easy",
        question: "¿Qué civilización construyó las pirámides de Guiza?",
        answers: ["Los romanos", "Los egipcios", "Los mayas", "Los persas"], correct: 1,
        explanation: "Las grandes pirámides de Guiza se construyeron en el antiguo Egipto hace más de 4.500 años."
    },
    {
        id: "hist-03", category: "history", difficulty: "medium",
        question: "¿Qué ciudad quedó sepultada por la erupción del Vesubio en el año 79?",
        answers: ["Atenas", "Cartago", "Pompeya", "Esparta"], correct: 2,
        explanation: "La erupción del Vesubio sepultó Pompeya y otras poblaciones romanas bajo ceniza y piedra pómez."
    },
    {
        id: "hist-04", category: "history", difficulty: "medium",
        question: "¿Quién fue la primera mujer en recibir un Premio Nobel?",
        answers: ["Ada Lovelace", "Florence Nightingale", "Lise Meitner", "Marie Curie"], correct: 3,
        explanation: "Marie Curie recibió el Nobel de Física en 1903 y, más tarde, el de Química en 1911."
    },
    {
        id: "hist-05", category: "history", difficulty: "hard",
        question: "¿Qué tratado puso fin oficialmente a la Primera Guerra Mundial entre Alemania y los Aliados?",
        answers: ["Tratado de Utrecht", "Tratado de Versalles", "Tratado de Tordesillas", "Tratado de París"], correct: 1,
        explanation: "El Tratado de Versalles se firmó en 1919 y estableció las condiciones de paz con Alemania."
    },
    {
        id: "sci-01", category: "science", difficulty: "easy",
        question: "¿Qué planeta es conocido como el planeta rojo?",
        answers: ["Venus", "Júpiter", "Marte", "Mercurio"], correct: 2,
        explanation: "El óxido de hierro de su superficie le da a Marte su característico tono rojizo."
    },
    {
        id: "sci-02", category: "science", difficulty: "easy",
        question: "¿Qué gas absorben principalmente las plantas durante la fotosíntesis?",
        answers: ["Dióxido de carbono", "Oxígeno", "Nitrógeno", "Hidrógeno"], correct: 0,
        explanation: "Las plantas usan dióxido de carbono, agua y luz para producir azúcares y liberar oxígeno."
    },
    {
        id: "sci-03", category: "science", difficulty: "medium",
        question: "¿Cuál es el símbolo químico del oro?",
        answers: ["Ag", "Au", "Fe", "Or"], correct: 1,
        explanation: "Au proviene del nombre latino del oro, aurum."
    },
    {
        id: "sci-04", category: "science", difficulty: "medium",
        question: "¿Qué órgano del cuerpo humano produce insulina?",
        answers: ["El hígado", "El riñón", "El páncreas", "El bazo"], correct: 2,
        explanation: "El páncreas produce insulina, una hormona que ayuda a regular la glucosa en la sangre."
    },
    {
        id: "sci-05", category: "science", difficulty: "hard",
        question: "¿Qué partícula subatómica tiene carga eléctrica negativa?",
        answers: ["El protón", "El neutrón", "El positrón", "El electrón"], correct: 3,
        explanation: "Los electrones tienen carga negativa; los protones, positiva, y los neutrones, neutra."
    },
    {
        id: "nat-01", category: "nature", difficulty: "easy",
        question: "¿Cuál es el animal terrestre más grande del mundo?",
        answers: ["El elefante africano", "La jirafa", "El rinoceronte blanco", "El hipopótamo"], correct: 0,
        explanation: "El elefante africano de sabana es el animal terrestre más grande que vive actualmente."
    },
    {
        id: "nat-02", category: "nature", difficulty: "easy",
        question: "¿Cuántas patas tiene una araña?",
        answers: ["Seis", "Ocho", "Diez", "Doce"], correct: 1,
        explanation: "Las arañas son arácnidos y tienen ocho patas, a diferencia de los insectos, que tienen seis."
    },
    {
        id: "nat-03", category: "nature", difficulty: "medium",
        question: "¿Cuál es el único mamífero capaz de volar de forma sostenida?",
        answers: ["La ardilla voladora", "El lémur volador", "El murciélago", "El colugo"], correct: 2,
        explanation: "Los murciélagos son los únicos mamíferos que realizan vuelo activo y sostenido."
    },
    {
        id: "nat-04", category: "nature", difficulty: "medium",
        question: "¿Qué árbol produce bellotas?",
        answers: ["El abedul", "El olmo", "El arce", "El roble"], correct: 3,
        explanation: "Las bellotas son los frutos de los robles y constituyen alimento para numerosos animales."
    },
    {
        id: "nat-05", category: "nature", difficulty: "hard",
        question: "¿Cómo se llama el proceso por el que una oruga se transforma en mariposa?",
        answers: ["Metamorfosis", "Fotosíntesis", "Polinización", "Mimetismo"], correct: 0,
        explanation: "La metamorfosis completa incluye las etapas de huevo, larva, pupa y adulto."
    },
    {
        id: "art-01", category: "arts", difficulty: "easy",
        question: "¿Quién pintó la Mona Lisa?",
        answers: ["Miguel Ángel", "Leonardo da Vinci", "Rafael", "Sandro Botticelli"], correct: 1,
        explanation: "Leonardo da Vinci pintó el retrato, también conocido como La Gioconda, a comienzos del siglo XVI."
    },
    {
        id: "art-02", category: "arts", difficulty: "easy",
        question: "¿Quién escribió 'Don Quijote de la Mancha'?",
        answers: ["Lope de Vega", "Francisco de Quevedo", "Miguel de Cervantes", "Benito Pérez Galdós"], correct: 2,
        explanation: "La novela de Miguel de Cervantes se publicó en dos partes, en 1605 y 1615."
    },
    {
        id: "art-03", category: "arts", difficulty: "medium",
        question: "¿En qué museo se encuentra la escultura 'El pensador' de Rodin, en su versión más conocida?",
        answers: ["Museo del Prado", "Museo Británico", "Museo Metropolitano de Arte", "Museo Rodin de París"], correct: 3,
        explanation: "El Museo Rodin de París alberga una de las versiones más famosas de esta escultura."
    },
    {
        id: "art-04", category: "arts", difficulty: "medium",
        question: "¿Qué escritora creó al personaje de Harry Potter?",
        answers: ["J. K. Rowling", "Suzanne Collins", "Ursula K. Le Guin", "Diana Wynne Jones"], correct: 0,
        explanation: "La autora británica J. K. Rowling publicó la primera novela de la saga en 1997."
    },
    {
        id: "art-05", category: "arts", difficulty: "hard",
        question: "¿Qué arquitecto diseñó la Casa Batlló de Barcelona?",
        answers: ["Lluís Domènech i Montaner", "Antoni Gaudí", "Josep Puig i Cadafalch", "Santiago Calatrava"], correct: 1,
        explanation: "Antoni Gaudí reformó la Casa Batlló entre 1904 y 1906, con su característica fachada inspirada en formas naturales."
    },
    {
        id: "sport-01", category: "sports", difficulty: "easy",
        question: "¿Cuántos jugadores de cada equipo hay en el campo durante un partido de fútbol?",
        answers: ["Nueve", "Diez", "Once", "Doce"], correct: 2,
        explanation: "Cada equipo comienza un partido con once jugadores en el campo, incluido el portero."
    },
    {
        id: "sport-02", category: "sports", difficulty: "easy",
        question: "¿En qué deporte se utiliza un volante?",
        answers: ["Tenis", "Squash", "Tenis de mesa", "Bádminton"], correct: 3,
        explanation: "En bádminton se golpea un volante, también llamado pluma, por encima de una red."
    },
    {
        id: "sport-03", category: "sports", difficulty: "medium",
        question: "¿Cada cuántos años se celebran normalmente los Juegos Olímpicos de verano?",
        answers: ["Cuatro", "Dos", "Tres", "Cinco"], correct: 0,
        explanation: "Los Juegos Olímpicos de verano se celebran cada cuatro años, aunque el calendario se alteró durante las guerras mundiales y la pandemia."
    },
    {
        id: "sport-04", category: "sports", difficulty: "medium",
        question: "¿En qué deporte se disputa el torneo de Wimbledon?",
        answers: ["Golf", "Tenis", "Críquet", "Rugby"], correct: 1,
        explanation: "Wimbledon es uno de los cuatro torneos de Grand Slam de tenis y se juega sobre hierba."
    },
    {
        id: "sport-05", category: "sports", difficulty: "hard",
        question: "¿Qué país ganó la primera Copa Mundial de Fútbol masculina, celebrada en 1930?",
        answers: ["Brasil", "Italia", "Uruguay", "Argentina"], correct: 2,
        explanation: "Uruguay fue el país anfitrión y ganó la final de la primera Copa Mundial, en 1930."
    },
    {
        id: "ent-01", category: "entertainment", difficulty: "easy",
        question: "¿Cómo se llama el vaquero de juguete de 'Toy Story'?",
        answers: ["Buzz", "Rex", "Slinky", "Woody"], correct: 3,
        explanation: "Woody es el vaquero de juguete protagonista de la película de Pixar estrenada en 1995."
    },
    {
        id: "ent-02", category: "entertainment", difficulty: "easy",
        question: "¿Cuántas teclas tiene normalmente un piano moderno estándar?",
        answers: ["88", "76", "61", "72"], correct: 0,
        explanation: "Un piano estándar tiene 88 teclas: 52 blancas y 36 negras."
    },
    {
        id: "ent-03", category: "entertainment", difficulty: "medium",
        question: "¿Qué banda publicó el álbum 'Abbey Road'?",
        answers: ["The Rolling Stones", "The Beatles", "Queen", "Pink Floyd"], correct: 1,
        explanation: "The Beatles publicaron Abbey Road en 1969; la fotografía de su portada se tomó en Londres."
    },
    {
        id: "ent-04", category: "entertainment", difficulty: "medium",
        question: "¿Qué actriz interpretó a Hermione Granger en las películas de Harry Potter?",
        answers: ["Keira Knightley", "Emma Stone", "Emma Watson", "Natalie Portman"], correct: 2,
        explanation: "Emma Watson interpretó a Hermione en las ocho películas de la saga principal."
    },
    {
        id: "ent-05", category: "entertainment", difficulty: "hard",
        question: "¿Qué compositor creó la música de ballet 'El lago de los cisnes'?",
        answers: ["Igor Stravinsky", "Sergei Rachmaninoff", "Frédéric Chopin", "Piotr Ilich Chaikovski"], correct: 3,
        explanation: "Chaikovski compuso El lago de los cisnes entre 1875 y 1876."
    },
    {
        id: "cult-01", category: "culture", difficulty: "easy",
        question: "¿Cuántos lados tiene un hexágono?",
        answers: ["Seis", "Cinco", "Siete", "Ocho"], correct: 0,
        explanation: "El prefijo griego hexa- significa seis; por eso un hexágono tiene seis lados."
    },
    {
        id: "cult-02", category: "culture", difficulty: "easy",
        question: "¿Qué instrumento se utiliza para medir la temperatura?",
        answers: ["Barómetro", "Termómetro", "Higrómetro", "Anemómetro"], correct: 1,
        explanation: "El termómetro mide la temperatura; los otros instrumentos miden presión, humedad y velocidad del viento."
    },
    {
        id: "cult-03", category: "culture", difficulty: "medium",
        question: "¿Qué significa la sigla 'www' en una dirección de internet?",
        answers: ["Wide Web Window", "World Web Wire", "World Wide Web", "Web World Width"], correct: 2,
        explanation: "World Wide Web es el sistema de páginas y recursos interconectados que se consulta a través de internet."
    },
    {
        id: "cult-04", category: "culture", difficulty: "medium",
        question: "¿Cuál es la moneda oficial de Japón?",
        answers: ["El yuan", "El won", "El dólar", "El yen"], correct: 3,
        explanation: "La moneda de Japón es el yen, cuyo símbolo es ¥."
    },
    {
        id: "cult-05", category: "culture", difficulty: "hard",
        question: "¿Qué idioma tiene más hablantes nativos en el mundo?",
        answers: ["Chino mandarín", "Inglés", "Hindi", "Español"], correct: 0,
        explanation: "El chino mandarín es el idioma con más hablantes nativos; el inglés lidera al contar también hablantes no nativos."
    }
];

const knownPrompts = new Set(questions.map(question => question.question));
questions.push(...[...generatedQuestions, ...expertQuestions].filter(question => {
    if (knownPrompts.has(question.question)) {
        return false;
    }

    knownPrompts.add(question.question);
    return true;
}));
