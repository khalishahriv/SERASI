def generate_analysis(ranking):

    if len(ranking) == 0:
        return (
            "Belum terdapat hasil rekomendasi."
        )

    terbaik = ranking[0]

    unit = terbaik["unit"]

    score = round(
        terbaik["suitability_score"],
        2
    )

    status = terbaik["recommendation"]

    return (
        f"Berdasarkan hasil klasifikasi menggunakan algoritma Random Forest "
        f"dengan pendekatan One-vs-Rest, perawat memperoleh skor kesesuaian "
        f"tertinggi pada unit {terbaik['unit']} sebesar "
        f"{terbaik['suitability_score']} dengan kategori "
        f"'{terbaik['recommendation']}'. "
        f"Hasil tersebut menunjukkan bahwa karakteristik demografi, "
        f"sertifikasi, kompetensi, dan kinerja perawat memiliki tingkat "
        f"kesesuaian paling tinggi terhadap pola data pelatihan pada unit tersebut. "
        f"Rekomendasi ini dapat dijadikan sebagai bahan pertimbangan "
        f"dalam proses penempatan unit kerja perawat."
    )