import os
import joblib
import numpy as np
import pandas as pd

from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.feature_selection import RFECV
from sklearn.model_selection import GridSearchCV

from imblearn.pipeline import Pipeline
from imblearn.over_sampling import SMOTE

# ======================================================
# PATH
# ======================================================

BASE_DIR = os.path.dirname(
    os.path.dirname(__file__)
)

DATASET_PATH = os.path.join(
    BASE_DIR,
    "dataset",
    "dataset_perawat.csv"
)

MODEL_DIR = os.path.join(
    BASE_DIR,
    "models"
)

os.makedirs(
    MODEL_DIR,
    exist_ok=True
)

# ======================================================
# LOAD DATASET
# ======================================================

df = pd.read_csv(DATASET_PATH)

# ======================================================
# PREPROCESS NILAI DESIMAL
# ======================================================

df["Skor_Kinerja"] = (
    df["Skor_Kinerja"]
    .astype(str)
    .str.replace(",", ".")
    .astype(float)
)

df["Skor_Kompetensi"] = (
    df["Skor_Kompetensi"]
    .astype(str)
    .str.replace(",", ".")
    .astype(float)
)

# ======================================================
# LABEL ENCODER
# ======================================================

label_encoder = LabelEncoder()

y_multi = label_encoder.fit_transform(
    df["Unit"]
)

# ======================================================
# FITUR
# ======================================================

FEATURE_COLUMNS = [

    "Usia",
    "Jenis_Kelamin",
    "Pendidikan_Terakhir",
    "Lama_Bekerja",

    "BTCLS",
    "ACLS",
    "PPGD",
    "ATLS",
    "Patient_Safety",
    "Komunikasi_Terapeutik",
    "Pelatihan_ICU",
    "Pelatihan_NICU",
    "PALS",
    "Pelatihan_Hemodialisa",
    "Pelatihan_Keperawatan_Gawat_Darurat",
    "Sertifikasi_Lain",

    "Skor_Kinerja",
    "Skor_Kompetensi"

]

X = df[FEATURE_COLUMNS]

print("\n")
print("=" * 90)
print("MULAI TRAINING MODEL")
print("=" * 90)

# ======================================================
# ONE VS REST
# ======================================================

for idx, unit in enumerate(label_encoder.classes_):

    print("\n")
    print("=" * 80)
    print(f"Training Unit : {unit}")
    print("=" * 80)

    y = (
        y_multi == idx
    ).astype(int)

    # ==================================================
    # PIPELINE
    # ==================================================

    pipeline = Pipeline([

        (
            "smote",

            SMOTE(
                random_state=42
            )
        ),

        (
            "rfecv",

            RFECV(

                estimator=RandomForestClassifier(

                    n_estimators=50,

                    random_state=42,

                    n_jobs=-1

                ),

                cv=3,

                scoring="f1",

                step=2,

                n_jobs=-1

            )

        ),

        (

            "model",

            RandomForestClassifier(

                random_state=42,

                n_jobs=-1

            )

        )

    ])

    # ==================================================
    # GRID SEARCH
    # ==================================================

    param_grid = {

        "model__n_estimators": [50, 100],

        "model__max_depth": [5, None],

        "model__min_samples_split": [2],

        "model__min_samples_leaf": [1]

    }

    grid = GridSearchCV(

        estimator=pipeline,

        param_grid=param_grid,

        scoring="f1",

        cv=3,

        n_jobs=-1

    )

    grid.fit(X, y)

    best_model = grid.best_estimator_

    print("\nBest Parameter")
    print(grid.best_params_)

    print(
        "Best CV F1 :",
        round(grid.best_score_, 4)
    )

    # ==================================================
    # FEATURE TERPILIH
    # ==================================================

    selected = np.array(
        FEATURE_COLUMNS
    )[
        best_model.named_steps[
            "rfecv"
        ].support_
    ]

    print("\nFeature Terpilih")

    for f in selected:
        print("-", f)

    # ==================================================
    # FEATURE IMPORTANCE
    # ==================================================

    importance = pd.DataFrame({

        "Feature": selected,

        "Importance":
        best_model.named_steps[
            "model"
        ].feature_importances_

    }).sort_values(

        by="Importance",

        ascending=False

    )

    print("\nFeature Importance")

    print(importance)

    # ==================================================
    # CONTOH PROBABILITAS
    # ==================================================

    sample = X.iloc[[0]]

    probability = best_model.predict_proba(
        sample
    )[0][1]

    print(
        f"\nProbabilitas contoh data = {probability:.4f}"
    )

    # ==================================================
    # SIMPAN MODEL
    # ==================================================

    joblib.dump(

        best_model,

        os.path.join(

            MODEL_DIR,

            f"model_{unit}.pkl"

        )

    )

    print(
        f"Model {unit} berhasil disimpan."
    )

# ======================================================
# SIMPAN LABEL ENCODER
# ======================================================

joblib.dump(

    label_encoder,

    os.path.join(

        MODEL_DIR,

        "label_encoder.pkl"

    )

)

# ======================================================
# SIMPAN FEATURE
# ======================================================

joblib.dump(

    FEATURE_COLUMNS,

    os.path.join(

        MODEL_DIR,

        "feature_columns.pkl"

    )

)

# ======================================================
# SELESAI
# ======================================================

print("\n")
print("=" * 90)
print("SEMUA MODEL BERHASIL DISIMPAN")
print("=" * 90)

print("\nLabel Encoder")
print(label_encoder.classes_)

print("\nFeature Columns")
print(FEATURE_COLUMNS)

print("\nFolder Model :")
print(MODEL_DIR)