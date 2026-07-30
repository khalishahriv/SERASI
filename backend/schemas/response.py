from pydantic import BaseModel


class RankingItem(BaseModel):

    unit: str

    suitability_score: float

    recommendation: str


class PredictionResponse(BaseModel):

    ranking: list[RankingItem]

    analysis: str