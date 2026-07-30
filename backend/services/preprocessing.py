import os
import joblib
import pandas as pd

BASE_DIR = os.path.dirname(
    os.path.dirname(__file__)
)

MODEL_DIR = os.path.join(
    BASE_DIR,
    "models"
)

FEATURE_COLUMNS = joblib.load(
    os.path.join(
        MODEL_DIR,
        "feature_columns.pkl"
    )
)


def to_float(value):

    """
    Mengubah 4,35 menjadi 4.35
    """

    if isinstance(value, str):
        value = value.replace(",", ".")

    return float(value)


def preprocess(data: dict):

    row = {

        # =================================
        # DEMOGRAFI
        # =================================

        "Usia":
            int(data["usia"]),

        "Jenis_Kelamin":
            int(data["jenis_kelamin"]),

        "Pendidikan_Terakhir":
            int(data["pendidikan"]),

        "Lama_Bekerja":
            int(data["lama_bekerja"]),

        # =================================
        # SERTIFIKASI
        # =================================

        "BTCLS":
            int(data["BTCLS"]),

        "ACLS":
            int(data["ACLS"]),

        "PPGD":
            int(data["PPGD"]),

        "ATLS":
            int(data["ATLS"]),

        "Patient_Safety":
            int(data["Patient_Safety"]),

        "Komunikasi_Terapeutik":
            int(data["Komunikasi_Terapeutik"]),

        "Pelatihan_ICU":
            int(data["Pelatihan_ICU"]),

        "Pelatihan_NICU":
            int(data["Pelatihan_NICU"]),

        "PALS":
            int(data["PALS"]),

        "Pelatihan_Hemodialisa":
            int(data["Pelatihan_Hemodialisa"]),

        "Pelatihan_Keperawatan_Gawat_Darurat":
            int(data["Pelatihan_Keperawatan_Gawat_Darurat"]),

        "Sertifikasi_Lain":
            int(data["Sertifikasi_Lain"]),

        # =================================
        # HASIL PENILAIAN
        # =================================

        "Skor_Kinerja":
            to_float(data["skor_kinerja"]),

        "Skor_Kompetensi":
            to_float(data["skor_kompetensi"])
    }

    df = pd.DataFrame([row])

    df = df[FEATURE_COLUMNS]

    return df