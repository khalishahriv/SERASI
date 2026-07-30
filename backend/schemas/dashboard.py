from pydantic import BaseModel


class DashboardSummary(BaseModel):

    total_assessment: int

    total_prediction: int

    jumlah_unit: int

    akurasi_model: float

