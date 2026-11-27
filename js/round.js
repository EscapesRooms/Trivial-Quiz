export const ROUND_SIZES = [10, 20, 30, 50];

export function getAvailableRoundSizes(availableQuestionCount) {
    return ROUND_SIZES.filter(size => size <= availableQuestionCount);
}

function shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }
    return shuffled;
}

export function chooseBalancedRound(available, count, { preferExpert = false } = {}) {
    const byCategory = new Map();
    for (const question of shuffle(available)) {
        if (!byCategory.has(question.category)) {
            byCategory.set(question.category, []);
        }
        const categoryQuestions = byCategory.get(question.category);
        if (preferExpert && question.tier !== "expert") {
            categoryQuestions.unshift(question);
        } else {
            categoryQuestions.push(question);
        }
    }

    const categoryIds = shuffle([...byCategory.keys()]);
    const round = [];
    const usedFactGroups = new Set();
    while (round.length < count) {
        let addedQuestion = false;
        for (const categoryId of categoryIds) {
            const categoryQuestions = byCategory.get(categoryId);
            let question = categoryQuestions.pop();
            while (question?.factGroup && usedFactGroups.has(question.factGroup)) {
                question = categoryQuestions.pop();
            }

            if (question) {
                if (question.factGroup) {
                    usedFactGroups.add(question.factGroup);
                }
                round.push(question);
                addedQuestion = true;
                if (round.length === count) {
                    break;
                }
            }
        }
        if (!addedQuestion) {
            break;
        }
    }

    return shuffle(round);
}
