export interface Ranking {

    unit: string;

    probability: number;

    suitability_score: number;

    recommendation: string;

}

export interface PredictionResponse {

    ranking: Ranking[];

    analysis: string;

}