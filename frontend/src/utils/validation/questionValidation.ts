export function answeredQuestions(
    jawaban: Record<number, number>
) {

    return Object.keys(jawaban).length;

}

export function isQuestionnaireComplete(
    jawaban: Record<number, number>
) {

    return answeredQuestions(jawaban) === 110;

}