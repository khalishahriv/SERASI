from sqlalchemy.orm import Session
from sqlalchemy import func

from models.assessment import Assessment
from models.prediction import Prediction

MODEL_ACCURACY = 83.92


def get_dashboard_summary(db: Session):

    total_assessment = (
        db.query(Assessment)
        .count()
    )

    total_prediction = (
        db.query(Prediction)
        .count()
    )

    jumlah_unit = (
        db.query(func.count(func.distinct(Prediction.unit)))
        .scalar()
    )

    return {

        "total_assessment": total_assessment,

        "total_prediction": total_prediction,

        "jumlah_unit": jumlah_unit,

        "akurasi_model": MODEL_ACCURACY

    }