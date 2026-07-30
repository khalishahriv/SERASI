interface Props {

    analysis: string;

}

function AnalysisCard({

    analysis,

}: Props) {

    return (

        <div className="analysis-card">

            <h2>

                Analisis Otomatis

            </h2>

            <p>

                {

                    analysis ||

                    "Belum terdapat hasil analisis. Analisis akan muncul setelah proses klasifikasi dilakukan oleh sistem."

                }

            </p>

        </div>

    );

}

export default AnalysisCard;