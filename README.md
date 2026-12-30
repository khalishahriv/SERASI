# SERASI — Nurse Work Unit Placement Recommendation System

> **S**istem **Re**komendasi Penempatan Unit Kerja Pe**ra**wat — a web-based decision support system that
> predicts how well a nurse's competency and performance profile matches each hospital work unit,
> using Random Forest with a One-versus-Rest approach.

![Python](https://img.shields.io/badge/Python-3.13-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.140-009688?logo=fastapi&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-1.9-F7931E?logo=scikitlearn&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-4169E1?logo=postgresql&logoColor=white)

**Live demo:** [serasiunit.vercel.app](https://serasiunit.vercel.app)

---

## Overview

Assigning nursing staff to the right work unit is critical to hospital service quality, but in practice
the decision is often made subjectively. SERASI supports that decision with data: a nurse fills in a
structured assessment covering demographics, certifications, competency, and performance, and the system
returns the **top three most suitable work units** — each with a suitability score, a recommendation
category, and an automatically generated narrative explaining the result.

Five work units are modelled:

| Unit | Description |
| :--- | :--- |
| `ICU` | Intensive Care Unit |
| `NICU` | Neonatal Intensive Care Unit |
| `IGD` | Emergency Department |
| `Rawat Inap` | Inpatient Ward |
| `Hemodialisa` | Hemodialysis |

This repository contains the research implementation built for an undergraduate thesis at
Universitas Pembangunan Nasional "Veteran" Jakarta, in collaboration with RSUD Tarakan.

---

## Features

- **Multi-step assessment form** — identity, demographics, certifications, and a 50-item Likert
  questionnaire, with per-step validation.
- **Top-3 unit ranking** — each unit scored and sorted, not just a single hard prediction.
- **Suitability score** — raw model probability mapped onto an interpretable 0–100 scale.
- **Automated narrative analysis** — a plain-language explanation of why each unit was recommended,
  so managers without a data background can act on the output.
- **Statistics dashboard** — aggregate view of assessments and predictions stored in the database.
- **Persistent storage** — every assessment and its predictions are written to the database.

---

## How It Works

### 1. One-versus-Rest decomposition

Rather than training a single five-class classifier, the problem is decomposed into **five independent
binary classification tasks** — one per work unit, each asking *"does this nurse fit this unit, or not?"*

This matters because it lets class balancing, feature selection, and hyperparameter tuning run
**separately for each unit**, so every model can specialise in the characteristics of its own unit
instead of compromising across all five at once.

### 2. Modelling pipeline

All preprocessing steps live inside a single `imblearn` pipeline, so resampling is fitted on training
folds only and never leaks into evaluation:

```
SMOTE  ->  RFECV  ->  RandomForestClassifier
```

| Stage | Purpose |
| :--- | :--- |
| **SMOTE** | Balances the minority class created by the OvR split |
| **RFECV** | Recursively eliminates weak features, choosing the best subset by cross-validation |
| **RandomForestClassifier** | Final estimator — handles mixed numerical and binary features without normalisation |
| **GridSearchCV** | Tunes `n_estimators`, `max_depth`, `min_samples_split`, `min_samples_leaf` |

Random Forest was selected after benchmarking against Decision Tree and Naive Bayes under identical
pipeline conditions, chosen for its ensemble stability and its ability to handle the mix of numerical
features (age, competency score, performance score) and binary certification flags.

### 3. From probability to suitability score

Each binary model outputs a probability. Because OvR probabilities cluster in a narrow band, they are
spread across a usable range with a sigmoid transform:

```python
suitability_score = 100 / (1 + exp(-8 * (probability - 0.30)))
```

The score then maps to a recommendation category:

| Score | Category |
| :--- | :--- |
| ≥ 80 | Sangat Direkomendasikan (Highly Recommended) |
| 65 – 79 | Direkomendasikan (Recommended) |
| 50 – 64 | Cukup Direkomendasikan (Moderately Recommended) |
| < 50 | Kurang Direkomendasikan (Not Recommended) |

### 4. Feature set

18 features are fed to the models:

- **Demographics** — `Usia`, `Jenis_Kelamin`, `Pendidikan_Terakhir`, `Lama_Bekerja`
- **Certifications** (binary) — `BTCLS`, `ACLS`, `PPGD`, `ATLS`, `Patient_Safety`,
  `Komunikasi_Terapeutik`, `Pelatihan_ICU`, `Pelatihan_NICU`, `PALS`, `Pelatihan_Hemodialisa`,
  `Pelatihan_Keperawatan_Gawat_Darurat`, `Sertifikasi_Lain`
- **Summary scores** — `Skor_Kinerja` (mean of Q1–Q35), `Skor_Kompetensi` (mean of Q36–Q50)

---

## Tech Stack

**Backend** — FastAPI, SQLAlchemy, Pydantic, scikit-learn, imbalanced-learn, pandas, NumPy, joblib
**Frontend** — React 19, TypeScript, Vite, Tailwind CSS, React Hook Form + Zod, Recharts, Axios
**Database** — PostgreSQL (Supabase), with SQLite fallback for local development
**Deployment** — Vercel (frontend and backend)

---

## Project Structure

```
SERASI/
├── backend/
│   ├── app.py                  # FastAPI entrypoint and CORS setup
│   ├── database.py             # SQLAlchemy engine and session
│   ├── routes/
│   │   ├── prediction.py       # POST /prediction
│   │   └── dashboard.py        # GET  /dashboard/summary
│   ├── services/
│   │   ├── preprocessing.py    # Request payload -> model input frame
│   │   ├── predictor.py        # Loads the 5 OvR models, scores and ranks units
│   │   ├── analysis.py         # Builds the narrative explanation
│   │   └── dashboard_service.py
│   ├── models/                 # Trained .pkl artefacts + ORM models
│   ├── schemas/                # Pydantic request/response contracts
│   └── training/
│       └── export_models.py    # Training script -> exports .pkl artefacts
└── frontend/
    └── src/
        ├── components/
        │   ├── form/           # Multi-step assessment wizard
        │   ├── result/         # Ranking, chart, narrative cards
        │   └── dashboard/
        ├── pages/
        └── api/                # Axios client
```

---

## Getting Started

### Prerequisites

- Python 3.13+
- Node.js 18+

### Backend

Create and activate a virtual environment, then install dependencies:

```bash
cd backend && python3 -m venv venv && source venv/bin/activate && pip install -r requirements.txt
```

Create a `backend/.env` file. If you omit `DATABASE_URL`, the app falls back to a local SQLite file:

```bash
DATABASE_URL=postgresql://user:password@host:5432/dbname
```

Run the API:

```bash
uvicorn app:app --reload
```

The API is served at `http://127.0.0.1:8000`, with interactive docs at `http://127.0.0.1:8000/docs`.

### Frontend

```bash
cd frontend && npm install && npm run dev
```

The app runs at `http://localhost:5173` and is already allowed by the backend's CORS configuration.

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Health check |
| `POST` | `/prediction/` | Submits an assessment, returns the top-3 ranking and narrative analysis |
| `GET` | `/dashboard/summary` | Aggregate statistics for the dashboard |

<details>
<summary><strong>Example response — <code>POST /prediction/</code></strong></summary>

```json
{
  "ranking": [
    {
      "unit": "ICU",
      "probability": 87.5,
      "suitability_score": 92.14,
      "recommendation": "Sangat Direkomendasikan"
    },
    {
      "unit": "IGD",
      "probability": 61.2,
      "suitability_score": 77.43,
      "recommendation": "Direkomendasikan"
    },
    {
      "unit": "NICU",
      "probability": 44.8,
      "suitability_score": 59.12,
      "recommendation": "Cukup Direkomendasikan"
    }
  ],
  "analysis": "..."
}
```

</details>

---

## Retraining the Models

The training script reads a CSV, builds one OvR pipeline per unit, and exports the artefacts into
`backend/models/`:

```bash
cd backend && python training/export_models.py
```

It writes `model_<unit>.pkl` for each of the five units, plus `label_encoder.pkl` and
`feature_columns.pkl`, which `services/predictor.py` loads at startup.

### Dataset

**The research dataset is not published in this repository.** It consists of primary questionnaire
responses collected from nursing staff at RSUD Tarakan under a research permit, and publishing it
would go beyond the scope of that permit — even though it contains no names or staff identifiers.

To retrain, provide your own `backend/dataset/dataset_perawat.csv` with these columns:

| Column | Type | Notes |
| :--- | :--- | :--- |
| `Usia` | int | Age in years |
| `Jenis_Kelamin` | int | Binary encoded |
| `Pendidikan_Terakhir` | int | Ordinal encoded |
| `Lama_Bekerja` | int | Ordinal encoded tenure band |
| 12 certification columns | int | `0` or `1` |
| `Q1`–`Q50` | int | Likert 1–5 |
| `Skor_Kinerja` | float | Mean of Q1–Q35 |
| `Skor_Kompetensi` | float | Mean of Q36–Q50 |
| `Unit` | str | One of the five unit labels — the target |

---

## Research Context

Developed as an undergraduate thesis in Informatics at Universitas Pembangunan Nasional "Veteran"
Jakarta:

> *Implementasi Machine Learning untuk Prediksi Kecocokan Unit Kerja Perawat Berdasarkan Data
> Kompetensi dan Kinerja Berbasis Website*

Methodology: primary data collection via a hospital-validated questionnaire using proportional
stratified random sampling, modelling with OvR Random Forest, evaluation with Stratified K-Fold
Cross-Validation, and system development following an Agile cycle with Black Box testing and
User Acceptance Testing.

### Known Limitations

- **Limited sample size**, which constrains how well the models generalise.
- **Uneven performance across units** — generalist units overlap heavily with the others in competency
  profile, so their class boundaries are harder to separate than the specialised units'.
- **Internal validation only** — evaluated with Stratified K-Fold Cross-Validation rather than an
  independent external test set.

Expanding the dataset across multiple hospitals and validating externally would be the natural next
step.

---

## Author

**Siti Khalishah Rivanda**
Informatics, Universitas Pembangunan Nasional "Veteran" Jakarta
[GitHub @khalishahriv](https://github.com/khalishahriv)
