export function calculatePerformanceScore(
    jawaban: Record<number, number>
) {

    let total = 0;

    for (let i = 1; i <= 35; i++) {
        total += jawaban[i] ?? 0;
    }

    return Number((total / 35).toFixed(2));
}

export function calculateCompetencyScore(
    jawaban: Record<number, number>
) {

    let total = 0;

    for (let i = 36; i <= 110; i++) {
        total += jawaban[i] ?? 0;
    }

    return Number((total / 75).toFixed(2));
}