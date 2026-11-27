import assert from "node:assert/strict";
import { test } from "node:test";
import { chooseBalancedRound } from "../js/round.js";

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
