const banks = [
    {
        category: "geography",
        leftAnswer: "right",
        rightAnswer: "left",
        leftPrompt: country => `¿Cuál es la capital de ${country}?`,
        rightPrompt: (country, capital) => `¿Qué país tiene por capital ${capital}?`,
        explanation: (country, capital) => `La capital de ${country} es ${capital}.`,
        facts: `
Afganistán|Kabul
Albania|Tirana
Alemania|Berlín
Andorra|Andorra la Vieja
Angola|Luanda
Arabia Saudí|Riad
Argelia|Argel
Argentina|Buenos Aires
Armenia|Ereván
Austria|Viena
Azerbaiyán|Bakú
Bangladés|Daca
Bélgica|Bruselas
Belice|Belmopán
Bolivia|Sucre
Brasil|Brasilia
Bulgaria|Sofía
Camboya|Nom Pen
Canadá|Ottawa
Chile|Santiago
China|Pekín
Chipre|Nicosia
Colombia|Bogotá
Corea del Sur|Seúl
Croacia|Zagreb
Cuba|La Habana
Dinamarca|Copenhague
Ecuador|Quito
Egipto|El Cairo
El Salvador|San Salvador
Eslovaquia|Bratislava
Eslovenia|Liubliana
España|Madrid
Estonia|Tallin
Etiopía|Adís Abeba
Filipinas|Manila
Finlandia|Helsinki
Grecia|Atenas
Guatemala|Ciudad de Guatemala
Honduras|Tegucigalpa
Hungría|Budapest
India|Nueva Delhi
Uzbekistán|Taskent
Irak|Bagdad
Irán|Teherán
Irlanda|Dublín
Islandia|Reikiavik
Kazajistán|Astaná
Jamaica|Kingston
Japón|Tokio
Jordania|Amán
Kenia|Nairobi
Laos|Vientián
Letonia|Riga
Líbano|Beirut
Lituania|Vilna
Madagascar|Antananarivo
Malasia|Kuala Lumpur
Marruecos|Rabat
México|Ciudad de México
Mongolia|Ulán Bator
Nepal|Katmandú
Nicaragua|Managua
Nigeria|Abuya
Noruega|Oslo
Nueva Zelanda|Wellington
Países Bajos|Ámsterdam
Pakistán|Islamabad
Panamá|Ciudad de Panamá
Paraguay|Asunción
Perú|Lima
Polonia|Varsovia
Portugal|Lisboa
Qatar|Doha
Reino Unido|Londres
República Checa|Praga
República Dominicana|Santo Domingo
Rumanía|Bucarest
Rusia|Moscú
Senegal|Dakar
Serbia|Belgrado
Singapur|Singapur
Sri Lanka|Sri Jayawardenepura Kotte
Zimbabue|Harare
Suecia|Estocolmo
Suiza|Berna
Tailandia|Bangkok
Túnez|Túnez
Turquía|Ankara
Ucrania|Kyiv
Uruguay|Montevideo
Venezuela|Caracas
Vietnam|Hanói
`,
    },
    {
        category: "history",
        leftAnswer: "right",
        rightAnswer: "left",
        leftPrompt: event => `¿En qué año ocurrió ${event}?`,
        rightPrompt: (event, year) => `¿Qué acontecimiento histórico se asocia con el año ${year}?`,
        explanation: (event, year) => `${event} ocurrió en ${year}.`,
        facts: `
Caída del Imperio romano de Occidente|476
Hégira de Mahoma a Medina|622
Conquista normanda de Inglaterra|1066
Primera Cruzada|1096
Firma de la Carta Magna|1215
Inicio de la peste negra en Europa|1347
Invención de la imprenta de Gutenberg|1440
Caída de Constantinopla|1453
Llegada de Colón al Caribe|1492
Inicio de la Reforma protestante|1517
Primera vuelta al mundo|1522
Fundación de Jamestown|1607
Inicio de la Guerra de los Treinta Años|1618
Ejecución de Carlos I de Inglaterra|1649
Publicación de los Principia de Newton|1687
Declaración de Independencia de Estados Unidos|1776
Inicio de la Revolución francesa|1789
Coronación de Napoleón como emperador|1804
Batalla de Waterloo|1815
Publicación del Manifiesto Comunista|1848
Inicio de la guerra civil estadounidense|1861
Abolición de la esclavitud en Estados Unidos|1865
Primera Exposición Universal de París|1889
Inicio de la Primera Guerra Mundial|1914
Revolución rusa de octubre|1917
Fin de la Primera Guerra Mundial|1918
Inicio de la Gran Depresión|1929
Fin de la Segunda Guerra Mundial|1945
Independencia de India|1947
Fundación de la República Popular China|1949
Inicio de la guerra de Corea|1950
Lanzamiento del Sputnik 1|1957
Primer alunizaje tripulado|1969
Caída del Muro de Berlín|1989
Disolución de la Unión Soviética|1991
Creación de la Unión Europea mediante el Tratado de Maastricht|1993
Fin del apartheid y elecciones democráticas en Sudáfrica|1994
Inauguración del Euro como moneda contable|1999
Atentados del 11 de septiembre en Estados Unidos|2001
Primera detección directa de ondas gravitacionales|2015
Primera imagen de un agujero negro (M87)|2019
Primer vuelo tripulado de prueba de la nave Crew Dragon hacia la Estación Espacial Internacional|2020
Aterrizaje del rover Perseverance en Marte|2021
Publicación de las primeras imágenes científicas del telescopio James Webb|2022
Aterrizaje de la misión Chandrayaan-3 cerca del polo sur lunar|2023
Celebración de los Juegos Olímpicos de verano en París|2024
`,
    },
    {
        category: "science",
        leftAnswer: "right",
        rightAnswer: "left",
        leftPrompt: element => `¿Cuál es el símbolo químico del ${element}?`,
        rightPrompt: (element, symbol) => `¿Qué elemento químico representa el símbolo ${symbol}?`,
        explanation: (element, symbol) => `El símbolo químico del ${element} es ${symbol}.`,
        facts: `
hidrógeno|H
helio|He
litio|Li
berilio|Be
boro|B
carbono|C
nitrógeno|N
oxígeno|O
flúor|F
neón|Ne
sodio|Na
magnesio|Mg
aluminio|Al
silicio|Si
fósforo|P
azufre|S
cloro|Cl
argón|Ar
potasio|K
calcio|Ca
escandio|Sc
vanadio|V
cromo|Cr
manganeso|Mn
hierro|Fe
cobalto|Co
níquel|Ni
cobre|Cu
zinc|Zn
galio|Ga
germanio|Ge
arsénico|As
selenio|Se
bromo|Br
kriptón|Kr
rubidio|Rb
estroncio|Sr
itrio|Y
circonio|Zr
niobio|Nb
molibdeno|Mo
tecnecio|Tc
rutenio|Ru
rodio|Rh
paladio|Pd
plata|Ag
cadmio|Cd
indio|In
estaño|Sn
antimonio|Sb
telurio|Te
yodo|I
xenón|Xe
cesio|Cs
bario|Ba
lantano|La
cerio|Ce
praseodimio|Pr
neodimio|Nd
samario|Sm
europio|Eu
gadolinio|Gd
terbio|Tb
disprosio|Dy
holmio|Ho
erbio|Er
iterbio|Yb
hafnio|Hf
tantalio|Ta
wolframio|W
osmio|Os
iridio|Ir
platino|Pt
oro|Au
mercurio|Hg
plomo|Pb
`,
    },
    {
        category: "nature",
        leftAnswer: "left",
        rightAnswer: "right",
        leftPrompt: (animal, trait) => `¿Qué animal se caracteriza por ${trait}?`,
        rightPrompt: (animal, trait) => `¿Qué rasgo o adaptación se asocia con ${animal}?`,
        explanation: (animal, trait) => `${animal} se caracteriza por ${trait}.`,
        facts: `
el camello|almacenar grasa en sus jorobas
el dromedario|tener una sola joroba
el koala|alimentarse principalmente de hojas de eucalipto
el panda gigante|alimentarse principalmente de bambú
el oso polar|tener piel negra bajo su pelaje claro
el guepardo|ser el animal terrestre más veloz en distancias cortas
la jirafa|tener el cuello excepcionalmente largo
el ornitorrinco|ser un mamífero que pone huevos
el ajolote|conservar rasgos larvarios al llegar a adulto
el colibrí|poder mantenerse suspendido en el aire
el pulpo|tener tres corazones
la estrella de mar|poder regenerar algunos de sus brazos
el delfín|usar la ecolocalización para orientarse
el murciélago|ser el único mamífero con vuelo activo
el pingüino emperador|ser la especie de pingüino más alta
el oso hormiguero|tener una lengua larga para capturar insectos
el camaleón|tener una lengua extensible para atrapar presas
el tapir|tener un hocico prensil y alargado
el castor|construir diques con ramas y barro
el erizo|tener púas como defensa
la mofeta|expulsar una secreción de olor intenso como defensa
el perezoso|moverse lentamente y pasar mucho tiempo en los árboles
el flamenco|filtrar alimento del agua con su pico especializado
el kiwi|ser un ave nocturna incapaz de volar
la rana dardo|tener especies con toxinas en la piel
el narval|tener un colmillo largo en espiral
el armadillo|poseer placas óseas protectoras
el lince ibérico|tener pinceles de pelo en las puntas de las orejas
la abeja|comunicarse mediante movimientos conocidos como danza
el salmón|migrar desde el mar hacia ríos para reproducirse
`,
    },
    {
        category: "arts",
        leftAnswer: "right",
        rightAnswer: "left",
        leftPrompt: (work, creator, verb) => `¿Quién ${verb} «${work}»?`,
        rightPrompt: (work, creator, verb) => `¿Cuál de estas obras ${verb} ${creator}?`,
        explanation: (work, creator) => `«${work}» es una obra de ${creator}.`,
        facts: `
La Odisea|Homero|escribió
La Eneida|Virgilio|escribió
La Divina comedia|Dante Alighieri|escribió
Hamlet|William Shakespeare|escribió
Orgullo y prejuicio|Jane Austen|escribió
Frankenstein|Mary Shelley|escribió
Los miserables|Victor Hugo|escribió
Moby-Dick|Herman Melville|escribió
Crimen y castigo|Fiódor Dostoyevski|escribió
La metamorfosis|Franz Kafka|escribió
Cien años de soledad|Gabriel García Márquez|escribió
La casa de los espíritus|Isabel Allende|escribió
El principito|Antoine de Saint-Exupéry|escribió
La noche estrellada|Vincent van Gogh|pintó
Guernica|Pablo Picasso|pintó
Las meninas|Diego Velázquez|pintó
El nacimiento de Venus|Sandro Botticelli|pintó
La persistencia de la memoria|Salvador Dalí|pintó
El jardín de las delicias|El Bosco|pintó
La joven de la perla|Johannes Vermeer|pintó
Impresión, sol naciente|Claude Monet|pintó
El grito|Edvard Munch|pintó
La creación de Adán|Miguel Ángel|pintó
El beso|Gustav Klimt|pintó
La ronda de noche|Rembrandt|pintó
El pensador|Auguste Rodin|esculpió
David|Donatello|esculpió
El caminante sobre el mar de nubes|Caspar David Friedrich|pintó
La libertad guiando al pueblo|Eugène Delacroix|pintó
La gran ola de Kanagawa|Katsushika Hokusai|diseñó
`,
    },
    {
        category: "sports",
        leftAnswer: "left",
        rightAnswer: "right",
        leftPrompt: (sport, event) => `¿En qué deporte se disputa ${event}?`,
        rightPrompt: (sport, event) => `¿Cuál de estas competiciones destacadas se disputa en ${sport}?`,
        explanation: (sport, event) => `${event} es una competición de ${sport}.`,
        facts: `
tenis|Wimbledon
golf|el Masters de Augusta
ciclismo en ruta|el Tour de Francia
baloncesto|la Euroliga
críquet|The Ashes
fútbol americano|la Super Bowl
rugby|el Torneo de las Seis Naciones
automovilismo|el Gran Premio de Mónaco
motociclismo|el Gran Premio de Italia
atletismo|la Maratón de Boston
esquí alpino|el descenso de Kitzbühel
snooker|el Campeonato Mundial de Snooker
bádminton|el All England Open
voleibol|la Liga de Naciones de Voleibol
natación|el Campeonato Mundial de Natación
boxeo|el torneo olímpico de boxeo
surf|el Billabong Pipe Masters
balonmano|la Liga de Campeones de la EHF
fútbol|la Copa Libertadores
beisbol|la Serie Mundial
tenis de mesa|el Singapore Smash
esgrima|el Campeonato Mundial de Esgrima
remo|la Regata Oxford-Cambridge
equitación|el concurso de salto de Hickstead
lucha sumo|el torneo de Tokio
`,
    },
    {
        category: "entertainment",
        leftAnswer: "right",
        rightAnswer: "left",
        leftPrompt: (film, director) => `¿Quién dirigió la película «${film}»?`,
        rightPrompt: (film, director) => `¿Cuál de estas películas dirigió ${director}?`,
        explanation: (film, director) => `«${film}» fue dirigida por ${director}.`,
        facts: `
Ciudadano Kane|Orson Welles
Psicosis|Alfred Hitchcock
2001: Una odisea del espacio|Stanley Kubrick
El padrino|Francis Ford Coppola
Tiburón|Steven Spielberg
Alien|Ridley Scott
Mad Max: Fury Road|George Miller
El gran hotel Budapest|Wes Anderson
Regreso al futuro|Robert Zemeckis
El viaje de Chihiro|Hayao Miyazaki
Parásitos|Bong Joon-ho
Pulp Fiction|Quentin Tarantino
Titanic|James Cameron
El pianista|Roman Polanski
Amélie|Jean-Pierre Jeunet
El laberinto del fauno|Guillermo del Toro
Roma|Alfonso Cuarón
Moonlight|Barry Jenkins
Casablanca|Michael Curtiz
El espíritu de la colmena|Víctor Erice
Doce hombres sin piedad|Sidney Lumet
La dolce vita|Federico Fellini
Rashomon|Akira Kurosawa
El séptimo sello|Ingmar Bergman
La La Land|Damien Chazelle
`,
    },
    {
        category: "culture",
        leftAnswer: "right",
        rightAnswer: "left",
        leftPrompt: (country, currency) => `¿Cuál es la moneda oficial de ${country}?`,
        rightPrompt: (country, currency) => `¿Qué país tiene como moneda oficial propia ${currency}?`,
        explanation: (country, currency) => `La moneda oficial de ${country} es ${currency}.`,
        facts: `
Afganistán|el afgani
Albania|el lek
Armenia|el dram
Azerbaiyán|el manat azerbaiyano
Bangladés|el taka
Brasil|el real brasileño
Canadá|el dólar canadiense
Chile|el peso chileno
China|el yuan
Colombia|el peso colombiano
Corea del Sur|el won surcoreano
Dinamarca|la corona danesa
Egipto|la libra egipcia
Estados Unidos|el dólar estadounidense
Georgia|el lari
Guatemala|el quetzal
India|la rupia india
Indonesia|la rupia indonesia
Israel|el nuevo séquel
Japón|el yen
Kenia|el chelín keniano
México|el peso mexicano
Mongolia|el tugrik
Nepal|la rupia nepalí
Nigeria|la naira
Noruega|la corona noruega
Pakistán|la rupia pakistaní
Perú|el sol
Reino Unido|la libra esterlina
Sudáfrica|el rand
`,
    },
    {
        category: "technology",
        leftAnswer: "right",
        rightAnswer: "left",
        leftPrompt: abbreviation => `¿Qué significan las siglas «${abbreviation}»?`,
        rightPrompt: (abbreviation, expansion) => `¿Qué siglas corresponden a «${expansion}»?`,
        explanation: (abbreviation, expansion) => `«${abbreviation}» significa ${expansion}.`,
        facts: `
HTML|HyperText Markup Language
HTTP|HyperText Transfer Protocol
CPU|Central Processing Unit
RAM|Random Access Memory
SSD|Solid-State Drive
GPS|Global Positioning System
USB|Universal Serial Bus
URL|Uniform Resource Locator
PDF|Portable Document Format
LAN|Local Area Network
DNS|Domain Name System
API|Application Programming Interface
AI|Artificial Intelligence
VR|Virtual Reality
QR|Quick Response
NFC|Near-Field Communication
OLED|Organic Light-Emitting Diode
LED|Light-Emitting Diode
CD|Compact Disc
DVD|Digital Versatile Disc
PNG|Portable Network Graphics
SMS|Short Message Service
MMS|Multimedia Messaging Service
ASCII|American Standard Code for Information Interchange
JSON|JavaScript Object Notation
SQL|Structured Query Language
GPU|Graphics Processing Unit
BIOS|Basic Input/Output System
VPN|Virtual Private Network
IoT|Internet of Things
CMOS|Complementary Metal-Oxide-Semiconductor
DDoS|Distributed Denial-of-Service
RSS|Really Simple Syndication
`,
    }
];

const difficulties = ["easy", "medium", "hard"];

function shuffledOptions(correctAnswer, possibleAnswers) {
    const candidates = [...new Set(possibleAnswers)]
        .filter(answer => answer !== correctAnswer);
    const distractors = [];
    while (candidates.length && distractors.length < 3) {
        const index = Math.floor(Math.random() * candidates.length);
        distractors.push(candidates.splice(index, 1)[0]);
    }

    const answers = [...distractors, correctAnswer];
    for (let index = answers.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [answers[index], answers[randomIndex]] = [answers[randomIndex], answers[index]];
    }

    return { answers, correct: answers.indexOf(correctAnswer) };
}

function parseFacts(facts) {
    return facts.trim().split("\n").map(line => line.split("|").map(value => value.trim()));
}

export const generatedQuestions = banks.flatMap(bank => {
    const facts = parseFacts(bank.facts);
    const leftAnswers = facts.map(([left]) => left);
    const rightAnswers = facts.map(([, right]) => right);

    return facts.flatMap((fact, index) => {
        const [left, right, detail] = fact;
        const difficulty = difficulties[index % difficulties.length];
        const leftCorrect = bank.leftAnswer === "left" ? left : right;
        const leftOptions = bank.leftAnswer === "left" ? leftAnswers : rightAnswers;
        const rightCorrect = bank.rightAnswer === "left" ? left : right;
        const rightOptions = bank.rightAnswer === "left" ? leftAnswers : rightAnswers;
        const leftOptionSet = shuffledOptions(leftCorrect, leftOptions);
        const rightOptionSet = shuffledOptions(rightCorrect, rightOptions);
        const firstExplanation = bank.explanation(left, right);

        return [
            {
                id: `bank-${bank.category}-${index + 1}-a`,
                factGroup: `bank-${bank.category}-${index + 1}`,
                category: bank.category,
                difficulty,
                question: bank.leftPrompt(left, right, detail),
                ...leftOptionSet,
                explanation: firstExplanation
            },
            {
                id: `bank-${bank.category}-${index + 1}-b`,
                factGroup: `bank-${bank.category}-${index + 1}`,
                category: bank.category,
                difficulty,
                question: bank.rightPrompt(left, right, detail),
                ...rightOptionSet,
                explanation: firstExplanation
            }
        ];
    }).filter(question => {
        const correctAnswer = question.answers[question.correct]
            .trim()
            .replace(/^(el|la|los|las|un|una)\s+/i, "")
            .toLocaleLowerCase("es");

        return !question.question.toLocaleLowerCase("es").includes(correctAnswer);
    });
});
