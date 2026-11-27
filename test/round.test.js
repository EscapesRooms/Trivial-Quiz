import assert from "node:assert/strict";
import { test } from "node:test";
import { chooseBalancedRound, getAvailableRoundSizes, ROUND_SIZES } from "../js/round.js";

test("available round sizes are limited to 10, 20, 30, and 50 questions", () => {
    assert.deepEqual(ROUND_SIZES, [10, 20, 30, 50]);
    assert.deepEqual(getAvailableRoundSizes(8), []);
    assert.deepEqual(getAvailableRoundSizes(19), [10]);
    assert.deepEqual(getAvailableRoundSizes(49), [10, 20, 30]);
    assert.deepEqual(getAvailableRoundSizes(50), [10, 20, 30, 50]);
});

test("rounds distribute questions evenly across selected categories", () => {
    const questions = ["geography", "history", "science"].flatMap(category =>
        Array.from({ length: 5 }, (_, index) => ({ id: `${category}-${index}`, category }))
    );

    const round = chooseBalancedRound(questions, 8);
    const categoryCounts = [...round.reduce((counts, question) => {
        counts.set(question.category, (counts.get(question.category) || 0) + 1);
        return counts;
    }, new Map()).values()];

    assert.equal(round.length, 8);
    assert.ok(Math.max(...categoryCounts) - Math.min(...categoryCounts) <= 1);
    assert.equal(new Set(round.map(question => question.id)).size, round.length);
});

test("a round never asks both directions of the same fact", () => {
    const questions = [
        { id: "geo-a", category: "geography", factGroup: "capital-1" },
        { id: "geo-b", category: "geography", factGroup: "capital-1" },
        { id: "geo-c", category: "geography", factGroup: "capital-2" },
        { id: "hist-a", category: "history", factGroup: "event-1" },
        { id: "hist-b", category: "history", factGroup: "event-1" },
        { id: "hist-c", category: "history", factGroup: "event-2" }
    ];

    const round = chooseBalancedRound(questions, 4);

    assert.equal(round.length, 4);
    assert.equal(new Set(round.map(question => question.factGroup)).size, round.length);
});

test("rounds use all available questions when fewer are available than requested", () => {
    const questions = [
        { id: "geo-1", category: "geography" },
        { id: "history-1", category: "history" }
    ];

    assert.equal(chooseBalancedRound(questions, 10).length, 2);
});
