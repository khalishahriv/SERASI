from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import Float
from sqlalchemy import String
from sqlalchemy import DateTime

from datetime import datetime

from database import Base


class Assessment(Base):

    __tablename__ = "assessments"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    # ==================================
    # IDENTITAS
    # ==================================

    nama = Column(String)

    # ==================================
    # DEMOGRAFI
    # ==================================

    usia = Column(Integer)

    jenis_kelamin = Column(Integer)

    pendidikan = Column(Integer)

    lama_bekerja = Column(Integer)

    # ==================================
    # SERTIFIKASI
    # ==================================

    BTCLS = Column(Integer)

    ACLS = Column(Integer)

    PPGD = Column(Integer)

    ATLS = Column(Integer)

    Patient_Safety = Column(Integer)

    Komunikasi_Terapeutik = Column(Integer)

    Pelatihan_ICU = Column(Integer)

    Pelatihan_NICU = Column(Integer)

    PALS = Column(Integer)

    Pelatihan_Hemodialisa = Column(Integer)

    Pelatihan_Keperawatan_Gawat_Darurat = Column(Integer)

    Sertifikasi_Lain = Column(Integer)

    # ==================================
    # HASIL PENILAIAN
    # ==================================

    skor_kinerja = Column(Float)

    skor_kompetensi = Column(Float)

    # ==================================
    # WAKTU
    # ==================================

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )