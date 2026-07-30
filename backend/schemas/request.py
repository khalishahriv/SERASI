from pydantic import BaseModel, Field


class PredictionRequest(BaseModel):

    # ==========================
    # IDENTITAS
    # ==========================

    nama: str = Field(
        ...,
        min_length=1,
        max_length=100
    )

    # ==========================
    # DEMOGRAFI
    # ==========================

    usia: int = Field(
        ...,
        ge=20,
        le=60
    )

    jenis_kelamin: int = Field(
        ...,
        ge=0,
        le=1
    )

    pendidikan: int = Field(
        ...,
        ge=0,
        le=2
    )

    lama_bekerja: int = Field(
        ...,
        ge=1,
        le=4
    )

    # ==========================
    # SERTIFIKASI
    # ==========================

    BTCLS: int = Field(..., ge=0, le=1)

    ACLS: int = Field(..., ge=0, le=1)

    PPGD: int = Field(..., ge=0, le=1)

    ATLS: int = Field(..., ge=0, le=1)

    Patient_Safety: int = Field(..., ge=0, le=1)

    Komunikasi_Terapeutik: int = Field(..., ge=0, le=1)

    Pelatihan_ICU: int = Field(..., ge=0, le=1)

    Pelatihan_NICU: int = Field(..., ge=0, le=1)

    PALS: int = Field(..., ge=0, le=1)

    Pelatihan_Hemodialisa: int = Field(..., ge=0, le=1)

    Pelatihan_Keperawatan_Gawat_Darurat: int = Field(..., ge=0, le=1)

    Sertifikasi_Lain: int = Field(..., ge=0, le=1)

    # ==========================
    # HASIL PENILAIAN
    # ==========================

    skor_kinerja: float = Field(
        ...,
        ge=1,
        le=5
    )

    skor_kompetensi: float = Field(
        ...,
        ge=1,
        le=5
    )