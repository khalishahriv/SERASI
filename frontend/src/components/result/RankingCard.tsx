interface RankingCardProps {

    rank: number;

    unit: string;

    suitability_score: number;

    recommendation: string;

}

function RankingCard({

    rank,

    unit,

    suitability_score,

    recommendation,

}: RankingCardProps) {

    return (

        <div className="ranking-card">

            <div>

                <p className="ranking-title">

                    Prioritas {rank}

                </p>

                <h3>

                    {unit}

                </h3>

            </div>

            <div className="ranking-score">

                <h2>

                    {(suitability_score).toFixed(2)}%

                </h2>

                <span>

                    {recommendation}

                </span>

            </div>

        </div>

    );

}

export default RankingCard;