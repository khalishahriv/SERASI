import { useFormData } from "../../context/FormContext";

import {
    calculatePerformanceScore,
    calculateCompetencyScore
} from "../../utils/calculateScore";

interface Props {

    number: number;

    question: string;

}

function QuestionCard({

    number,

    question,

}: Props) {

    const { form, setForm } = useFormData();

    const value = form.jawaban[number];

    function handleClick(score: number) {

        setForm(prev => {

            const jawabanBaru = {

                ...prev.jawaban,

                [number]: score

            };

            return {

                ...prev,

                jawaban: jawabanBaru,

                skor_kinerja:
                    calculatePerformanceScore(
                        jawabanBaru
                    ),

                skor_kompetensi:
                    calculateCompetencyScore(
                        jawabanBaru
                    )

            };

        });

    }

    return (

        <div className="question-card">

            <p className="question-text">

                <strong>{number}.</strong>{" "}

                {question}

            </p>

            <div className="rating-group">

                {[1, 2, 3, 4, 5].map(item => (

                    <button

                        key={item}

                        type="button"

                        className={

                            value === item

                                ? "rating-btn active"

                                : "rating-btn"

                        }

                        onClick={() => handleClick(item)}

                    >

                        {item}

                    </button>

                ))}

            </div>

        </div>

    );

}

export default QuestionCard;