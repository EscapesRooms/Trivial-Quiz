import assert from "node:assert/strict";
import { test } from "node:test";
import { categories, questions } from "../js/questions.js";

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
