import assert from "node:assert/strict";
import { test } from "node:test";
import { categories, questions } from "../js/questions.js";
import { chooseBalancedRound } from "../js/round.js";

test("the bank contains at least 500 unique questions", () => {
    assert.ok(questions.length >= 500, `Expected at least 500 questions, received ${questions.length}`);
    assert.equal(new Set(questions.map(question => question.id)).size, questions.length);
    assert.equal(new Set(questions.map(question => question.question)).size, questions.length);
});

test("every question has a valid category, difficulty, and four distinct answers", () => {
    const categoryIds = new Set(categories.map(category => category.id));
    const difficulties = new Set(["easy", "medium", "hard"]);

    for (const question of questions) {
        assert.ok(categoryIds.has(question.category), `Unknown category for ${question.id}`);
        assert.ok(difficulties.has(question.difficulty), `Unknown difficulty for ${question.id}`);
        assert.equal(question.answers.length, 4, `Expected four answers for ${question.id}`);
        assert.equal(new Set(question.answers).size, 4, `Duplicate answer choice for ${question.id}`);
        assert.ok(question.correct >= 0 && question.correct < 4, `Invalid answer index for ${question.id}`);
        assert.ok(question.explanation, `Missing explanation for ${question.id}`);
    }
});

test("the correct answer is not repeated verbatim in its question", () => {
    for (const question of questions) {
        const correctAnswer = question.answers[question.correct]
            .trim()
            .replace(/^(el|la|los|las|un|una)\s+/i, "")
            .toLocaleLowerCase("es");
        const prompt = question.question.toLocaleLowerCase("es");
        assert.ok(
            !prompt.includes(correctAnswer),
            `Correct answer is revealed in question ${question.id}: "${question.question}" -> "${question.answers[question.correct]}"`
        );
    }
});

test("sports questions ask for the sport when the competition is in the prompt", () => {
    const tableTennisQuestion = questions.find(question =>
        question.question === "¿En qué deporte se disputa el Singapore Smash?"
    );

    assert.ok(tableTennisQuestion, "Expected the table tennis competition question");
    assert.equal(tableTennisQuestion.answers[tableTennisQuestion.correct], "tenis de mesa");
});

test("every category offers questions in all three difficulties", () => {
    for (const category of categories) {
        const categoryQuestions = questions.filter(question => question.category === category.id);
        for (const difficulty of ["easy", "medium", "hard"]) {
            assert.ok(
                categoryQuestions.some(question => question.difficulty === difficulty),
                `No ${difficulty} questions in ${category.name}`
            );
        }
    }
});

test("the difficult mode includes advanced questions in every category", () => {
    for (const category of categories) {
        assert.ok(
            questions.some(question =>
                question.category === category.id
                && question.difficulty === "hard"
                && question.tier === "expert"
            ),
            `No advanced question in ${category.name}`
        );
    }
});

test("difficult games prioritize advanced questions while preserving category balance", () => {
    const difficultQuestions = questions.filter(question => question.difficulty === "hard");
    const round = chooseBalancedRound(difficultQuestions, 18, { preferExpert: true });

    assert.equal(round.length, 18);
    assert.ok(round.filter(question => question.tier === "expert").length >= 9);
    const categoryCounts = [...round.reduce((counts, question) => {
        counts.set(question.category, (counts.get(question.category) || 0) + 1);
        return counts;
    }, new Map()).values()];
    assert.ok(Math.max(...categoryCounts) - Math.min(...categoryCounts) <= 1);
});
