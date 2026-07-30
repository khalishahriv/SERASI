import { useNavigate } from "react-router-dom";

import RankingCard from "../components/result/RankingCard";
import AnalysisCard from "../components/result/AnalysisCard";
import Button from "../components/ui/Button";

import { useFormData } from "../context/FormContext";

export default function Result() {

    const navigate = useNavigate();

    const {

        result,

        resetForm,

    } = useFormData();

    function handleNewAssessment() {

        resetForm();

        navigate("/penilaian");

    }

    function handleBackHome() {

        navigate("/");

    }

    return (

        <div className="space-y-8">

            <div>

                <h1 className="page-title">

                    Hasil Rekomendasi

                </h1>

                <p className="page-description">

                    Hasil rekomendasi penempatan unit kerja
                    berdasarkan algoritma Random Forest.

                </p>

            </div>

            {

                !result ||

                result.ranking.length === 0 ?

                (

                    <div className="empty-result">

                        <h3>

                            Belum ada hasil rekomendasi

                        </h3>

                        <p>

                            Silakan lakukan assessment
                            terlebih dahulu.

                        </p>

                    </div>

                )

                :

                (

                    <>

                        {

                            result.ranking.map(

                                (item, index) => (

                                    <RankingCard

                                        key={item.unit}

                                        rank={index + 1}

                                        unit={item.unit}

                                        suitability_score={item.suitability_score}

                                        recommendation={item.recommendation}

                                    />

                                )

                            )

                        }

                        <AnalysisCard

                            analysis={result.analysis}

                        />

                        <div

                            style={{

                                display: "flex",

                                justifyContent: "center",

                                gap: "12px",

                                marginTop: "32px",

                            }}

                        >

                            <Button

                                onClick={handleNewAssessment}

                            >

                                Assessment Baru

                            </Button>

                            <Button

                                variant="secondary"

                                onClick={handleBackHome}

                            >

                                Kembali ke Beranda

                            </Button>

                        </div>

                    </>

                )

            }

        </div>

    );

}