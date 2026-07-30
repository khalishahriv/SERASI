from sqlalchemy.orm import Session

from models.assessment import Assessment


def save_assessment(db: Session, data: dict):

    assessment = Assessment(

        nama=data["nama"],

        usia=data["usia"],
        jenis_kelamin=data["jenis_kelamin"],
        pendidikan=data["pendidikan"],
        lama_bekerja=data["lama_bekerja"],

        BTCLS=data["BTCLS"],
        ACLS=data["ACLS"],
        PPGD=data["PPGD"],
        ATLS=data["ATLS"],
        Patient_Safety=data["Patient_Safety"],
        Komunikasi_Terapeutik=data["Komunikasi_Terapeutik"],
        Pelatihan_ICU=data["Pelatihan_ICU"],
        Pelatihan_NICU=data["Pelatihan_NICU"],
        PALS=data["PALS"],
        Pelatihan_Hemodialisa=data["Pelatihan_Hemodialisa"],
        Pelatihan_Keperawatan_Gawat_Darurat=data["Pelatihan_Keperawatan_Gawat_Darurat"],
        Sertifikasi_Lain=data["Sertifikasi_Lain"],

        skor_kinerja=data["skor_kinerja"],
        skor_kompetensi=data["skor_kompetensi"]

    )

    db.add(assessment)
    db.commit()
    db.refresh(assessment)

    return assessment