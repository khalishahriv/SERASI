import { questions } from "../data/questions";

const fixedOrder = [
  60,37,36,41,70,
  54,105,46,88,73,
  65,44,84,102,38,
  56,90,40,81,98,
  71,51,95,42,77,
  68,103,62,87,48,
  80,52,91,76,108,
  57,97,64,89,45,
  85,69,101,49,74,
  55,82,94,39,63,
  106,47,72,100,53,
  109,58,96,43,79,
  110,50,93,75,59,
  83,66,99,61,86,
  78,104,67,107,92
];

export const generalQuestions =
    questions.filter(q => q.section==="general");

export const advancedQuestions =
    fixedOrder.map(id =>
        questions.find(q=>q.id===id)!
    );