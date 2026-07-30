from database import Base
from database import engine

from models.assessment import Assessment
from models.prediction import Prediction

Base.metadata.create_all(bind=engine)

print("Database berhasil dibuat.")