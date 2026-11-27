import { categories, questions } from "./questions.js";
import { firebaseProjectId, getRanking, saveScore } from "./firebase.js";
import { chooseBalancedRound, getAvailableRoundSizes } from "./round.js";

const STORAGE_NAME = "trivialQuizPlayerName";
const DIFFICULTY_NAMES = { easy: "Fácil", medium: "Media", hard: "Difícil" };
const CATEGORY_BY_ID = new Map(categories.map(category => [category.id, category]));

const elements = {
    setupScreen: document.getElementById("setupScreen"),
    gameScreen: document.getElementById("gameScreen"),
    resultsScreen: document.getElementById("resultsScreen"),
    playerName: document.getElementById("playerName"),
    categoryList: document.getElementById("categoryList"),
    toggleCategories: document.getElementById("toggleCategories"),
    difficulty: document.getElementById("difficulty"),
    questionCount: document.getElementById("questionCount"),
    questionAvailability: document.getElementById("questionAvailability"),
    startButton: document.getElementById("startButton"),
    quitButton: document.getElementById("quitButton"),
    gamePlayerName: document.getElementById("gamePlayerName"),
    questionProgress: document.getElementById("questionProgress"),
    scoreProgress: document.getElementById("scoreProgress"),
    progressBar: document.getElementById("progressBar"),
    questionCategory: document.getElementById("questionCategory"),
    questionDifficulty: document.getElementById("questionDifficulty"),
    questionText: document.getElementById("questionText"),
    answerList: document.getElementById("answerList"),
    answerFeedback: document.getElementById("answerFeedback"),
    feedbackTitle: document.getElementById("feedbackTitle"),
    feedbackExplanation: document.getElementById("feedbackExplanation"),
    nextButton: document.getElementById("nextButton"),
    resultTitle: document.getElementById("resultTitle"),
    resultSubtitle: document.getElementById("resultSubtitle"),
    finalScore: document.getElementById("finalScore"),
    resultAccuracy: document.getElementById("resultAccuracy"),
    rankingStatus: document.getElementById("rankingStatus"),
    rankingList: document.getElementById("rankingList"),
    retrySaveButton: document.getElementById("retrySaveButton"),
    refreshRanking: document.getElementById("refreshRanking"),
    playAgainButton: document.getElementById("playAgainButton")
};

const state = {
    playerName: "",
    round: [],
    currentIndex: 0,
    score: 0,
    correctAnswers: 0,
    answered: false,
    playerId: null
};

elements.playerName.value = localStorage.getItem(STORAGE_NAME) || "";

function renderCategories() {
    elements.categoryList.replaceChildren();

    for (const category of categories) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "category-chip";
        button.dataset.category = category.id;
        button.setAttribute("aria-pressed", "true");
        button.textContent = `${category.icon} ${category.name}`;
        button.addEventListener("click", () => {
            button.setAttribute("aria-pressed", button.getAttribute("aria-pressed") !== "true" ? "true" : "false");
            updateAvailability();
        });
        elements.categoryList.append(button);
    }
}

function getSelectedCategories() {
    return [...elements.categoryList.querySelectorAll('[aria-pressed="true"]')]
        .map(button => button.dataset.category);
}

function getAvailableQuestions() {
    const selectedCategories = new Set(getSelectedCategories());
    const difficulty = elements.difficulty.value;

    return questions.filter(question =>
        selectedCategories.has(question.category)
        && (difficulty === "all" || question.difficulty === difficulty)
    );
}

function updateAvailability() {
    const availableCount = getAvailableQuestions().length;
    const countChoices = getAvailableRoundSizes(availableCount);
    const currentCount = Number(elements.questionCount.value);
    elements.questionCount.replaceChildren();

    for (const count of countChoices) {
        const option = document.createElement("option");
        option.value = String(count);
        option.textContent = `${count} preguntas`;
        elements.questionCount.append(option);
    }

    if (countChoices.length) {
        elements.questionCount.value = String(
            countChoices.includes(currentCount) ? currentCount : countChoices[0]
        );
    }

    elements.startButton.disabled = countChoices.length === 0;
    elements.questionCount.disabled = countChoices.length === 0;
    elements.questionAvailability.textContent = availableCount
        ? countChoices.length
            ? `${availableCount} preguntas disponibles para esta selección.`
            : `Solo hay ${availableCount} preguntas. Elige más categorías o una dificultad distinta para jugar al menos 10.`
        : "No hay preguntas para esta combinación. Prueba otras categorías o dificultad.";

    const allSelected = getSelectedCategories().length === categories.length;
    const noneSelected = getSelectedCategories().length === 0;
    elements.toggleCategories.textContent = allSelected || (!noneSelected && elements.toggleCategories.textContent === "Quitar todas")
        ? "Quitar todas"
        : "Elegir todas";
}

function showScreen(screen) {
    elements.setupScreen.hidden = screen !== "setup";
    elements.gameScreen.hidden = screen !== "game";
    elements.resultsScreen.hidden = screen !== "results";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function startGame() {
    const playerName = elements.playerName.value.trim();
    if (!playerName) {
        elements.playerName.focus();
        elements.playerName.setCustomValidity("Escribe tu nombre para empezar.");
        elements.playerName.reportValidity();
        return;
    }

    elements.playerName.setCustomValidity("");
    localStorage.setItem(STORAGE_NAME, playerName);
    state.playerName = playerName;
    state.round = chooseBalancedRound(
        getAvailableQuestions(),
        Number(elements.questionCount.value),
        { preferExpert: elements.difficulty.value === "hard" }
    );
    state.currentIndex = 0;
    state.score = 0;
    state.correctAnswers = 0;
    state.answered = false;
    state.playerId = null;
    elements.gamePlayerName.textContent = playerName;
    showScreen("game");
    renderQuestion();
}

function renderQuestion() {
    const question = state.round[state.currentIndex];
    const category = CATEGORY_BY_ID.get(question.category);
    const progress = (state.currentIndex / state.round.length) * 100;

    state.answered = false;
    elements.questionProgress.textContent = `Pregunta ${state.currentIndex + 1} de ${state.round.length}`;
    elements.scoreProgress.textContent = `${state.score} puntos`;
    elements.progressBar.style.width = `${progress}%`;
    elements.progressBar.parentElement.setAttribute("aria-valuenow", String(Math.round(progress)));
    elements.questionCategory.textContent = `${category.icon} ${category.name}`;
    elements.questionDifficulty.textContent = DIFFICULTY_NAMES[question.difficulty];
    elements.questionText.textContent = question.question;
    elements.answerFeedback.hidden = true;
    elements.nextButton.hidden = true;
    elements.nextButton.textContent = state.currentIndex === state.round.length - 1
        ? "Ver resultados"
        : "Continuar →";
    elements.answerList.replaceChildren();

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer-option";
        button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span></span>`;
        button.lastElementChild.textContent = answer;
        button.addEventListener("click", () => submitAnswer(index));
        elements.answerList.append(button);
    });
}

function submitAnswer(selectedIndex) {
    if (state.answered) {
        return;
    }

    state.answered = true;
    const question = state.round[state.currentIndex];
    const buttons = [...elements.answerList.querySelectorAll(".answer-option")];
    const wasCorrect = selectedIndex === question.correct;

    for (const [index, button] of buttons.entries()) {
        button.disabled = true;
        if (index === question.correct) {
            button.classList.add("is-correct");
        } else if (index === selectedIndex) {
            button.classList.add("is-wrong");
        }
    }

    if (wasCorrect) {
        state.correctAnswers++;
        state.score += 10;
    }

    elements.scoreProgress.textContent = `${state.score} puntos`;
    elements.feedbackTitle.textContent = wasCorrect ? "¡Correcto! +10 puntos" : "Esta vez no. ¡A por la siguiente!";
    elements.feedbackExplanation.textContent = question.explanation;
    elements.answerFeedback.hidden = false;
    elements.nextButton.hidden = false;
}

async function finishGame() {
    showScreen("results");
    const total = state.round.length;
    const percent = Math.round((state.correctAnswers / total) * 100);
    elements.resultTitle.textContent = percent === 100 ? "¡Impecable!" : percent >= 70 ? "¡Gran partida!" : percent >= 40 ? "¡Bien jugado!" : "¡A seguir aprendiendo!";
    elements.resultSubtitle.textContent = `${state.playerName}, has completado ${total} preguntas.`;
    elements.finalScore.textContent = String(state.score);
    elements.resultAccuracy.textContent = `${state.correctAnswers} de ${total} respuestas correctas · ${percent}% de acierto`;
    elements.rankingList.replaceChildren();
    elements.rankingStatus.textContent = "Guardando tu puntuación…";
    elements.retrySaveButton.hidden = true;

    await saveFinalScore();
}

async function saveFinalScore() {
    elements.retrySaveButton.disabled = true;
    elements.rankingStatus.textContent = "Guardando tu puntuación…";
    try {
        state.playerId = await saveScore(state.playerName, state.score);
        elements.retrySaveButton.hidden = true;
        await refreshRanking();
    } catch (error) {
        console.error("No se pudo guardar la puntuación del Trivial:", {
            projectId: firebaseProjectId,
            collection: "Trivial-Quiz",
            error
        });
        elements.rankingStatus.textContent = getRankingErrorMessage(error);
        elements.retrySaveButton.hidden = false;
    } finally {
        elements.retrySaveButton.disabled = false;
    }
}

function getRankingErrorMessage(error) {
    if (error.code === "auth/unauthorized-domain") {
        return "Firebase no autoriza este dominio. Añádelo en Authentication > Settings > Authorized domains.";
    }
    if (error.code === "auth/operation-not-allowed") {
        return "El ranking no está disponible: activa el inicio de sesión anónimo en Firebase.";
    }
    if (error.code === "permission-denied" || error.code === "firestore/permission-denied") {
        return `Firestore ha rechazado la escritura en ${firebaseProjectId}/Trivial-Quiz. Publica las reglas actualizadas y vuelve a intentarlo.`;
    }
    if (error.code === "unavailable" || error.code === "network-request-failed") {
        return "No se pudo conectar con Firebase. Comprueba tu conexión e inténtalo de nuevo.";
    }
    return `No se pudo guardar la puntuación en ${firebaseProjectId}/Trivial-Quiz (${error.code || error.message || "error de conexión"}).`;
}

async function refreshRanking() {
    elements.refreshRanking.disabled = true;
    elements.rankingStatus.textContent = "Cargando clasificación…";
    elements.rankingList.replaceChildren();

    try {
        const ranking = await getRanking();
        if (!ranking.length) {
            elements.rankingStatus.textContent = "Aún no hay puntuaciones. ¡Sé el primero!";
            return;
        }

        elements.rankingStatus.textContent = "Mejores puntuaciones de todas las partidas.";
        for (const [index, player] of ranking.entries()) {
            const item = document.createElement("li");
            item.className = `ranking-row${player.id === state.playerId ? " is-current" : ""}`;
            const position = document.createElement("span");
            position.className = "rank-number";
            position.textContent = `#${index + 1}`;
            const name = document.createElement("span");
            name.textContent = player.playerName;
            const points = document.createElement("span");
            points.className = "rank-points";
            points.textContent = `${player.score} pts`;
            item.append(position, name, points);
            elements.rankingList.append(item);
        }
    } catch (error) {
        console.error("No se pudo cargar el ranking del Trivial:", error);
        elements.rankingStatus.textContent = getRankingErrorMessage(error);
    } finally {
        elements.refreshRanking.disabled = false;
    }
}

elements.toggleCategories.addEventListener("click", () => {
    const shouldSelectAll = getSelectedCategories().length !== categories.length;
    for (const button of elements.categoryList.querySelectorAll(".category-chip")) {
        button.setAttribute("aria-pressed", String(shouldSelectAll));
    }
    updateAvailability();
});

elements.difficulty.addEventListener("change", updateAvailability);
elements.startButton.addEventListener("click", startGame);
elements.playerName.addEventListener("input", () => elements.playerName.setCustomValidity(""));
elements.quitButton.addEventListener("click", () => showScreen("setup"));
elements.nextButton.addEventListener("click", () => {
    if (state.currentIndex === state.round.length - 1) {
        finishGame();
        return;
    }
    state.currentIndex++;
    renderQuestion();
});
elements.refreshRanking.addEventListener("click", refreshRanking);
elements.retrySaveButton.addEventListener("click", saveFinalScore);
elements.playAgainButton.addEventListener("click", () => showScreen("setup"));

renderCategories();
updateAvailability();
