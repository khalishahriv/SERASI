from fastapi import APIRouter

from schemas.request import PredictionRequest
from schemas.response import PredictionResponse

from services.preprocessing import preprocess
from services.predictor import predict
from services.analysis import generate_analysis

from fastapi import Depends

from sqlalchemy.orm import Session

from database import get_db

from services.assessment_service import save_assessment

from services.prediction_service import save_predictions


router = APIRouter(
    prefix="/prediction",
    tags=["Prediction"]
)


@router.post(
    "/",
    response_model=PredictionResponse
)

def prediction(

    request: PredictionRequest,

    db: Session = Depends(get_db)

):

    request_data = request.model_dump()

    assessment = save_assessment(
        db=db,
        data=request_data
    )

    df = preprocess(request_data)

    ranking = predict(df)

    analysis = generate_analysis(ranking)

    save_predictions(
        db=db,
        assessment_id=assessment.id,
        ranking=ranking
    )
    return {
        "ranking": ranking,
        "analysis": analysis
    }