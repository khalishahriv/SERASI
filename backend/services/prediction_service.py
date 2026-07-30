from sqlalchemy.orm import Session

from models.prediction import Prediction


def save_predictions(

    db: Session,

    assessment_id: int,

    ranking: list

):

    for item in ranking:

        prediction = Prediction(

            assessment_id=assessment_id,

            unit=item["unit"],

            probability=item["probability"],

            suitability_score=item["suitability_score"],

            recommendation=item["recommendation"]

        )

        db.add(prediction)

    db.commit()