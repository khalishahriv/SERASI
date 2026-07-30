import QuestionCard from "./QuestionCard";

import {
    generalQuestions,
    advancedQuestions,
} from "../../utils/shuffleQuestions";

import { useFormData } from "../../context/FormContext";

import {
    answeredQuestions,
} from "../../utils/validation/questionValidation";

function QuestionnaireStep() {

    const { form } = useFormData();

    const totalAnswered = answeredQuestions(
        form.jawaban
    );

    return (

        <div>

            <h2 className="page-title">

                Kompetensi dan Kinerja

            </h2>

            <p className="page-description">

                Skala Penilaian

                <br />

                1 = Sangat Tidak Setuju

                <br />

                2 = Tidak Setuju

                <br />

                3 = Netral

                <br />

                4 = Setuju

                <br />

                5 = Sangat Setuju

            </p>

            <div className="question-progress">

                Pertanyaan terisi

                <strong>

                    {" "}

                    {totalAnswered}/110

                </strong>

            </div>

            <div className="question-header">

                <h2 className="section-title">

                    Kompetensi dan Kinerja Umum

                </h2>

            </div>

            {

                generalQuestions.map((item, index) => (

                    <QuestionCard

                        key={item.id}

                        number={index + 1}

                        question={item.text}

                    />

                ))

            }

            <div className="section-title">

                Kompetensi Klinis Lanjutan

            </div>

            {

                advancedQuestions.map((item, index) => (

                    <QuestionCard

                        key={item.id}

                        number={36 + index}

                        question={item.text}

                    />

                ))

            }

        </div>

    );

}

export default QuestionnaireStep;