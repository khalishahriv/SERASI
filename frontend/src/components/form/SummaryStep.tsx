import { useFormData } from "../../context/FormContext";

function SummaryStep() {

    const { form } = useFormData();

    const jumlahSertifikasi = form.sertifikasi.length;

    const gender = [
        "Laki-laki",
        "Perempuan"
    ];

    const pendidikan = [
        "D3 Keperawatan",
        "S1 Keperawatan",
        "Ners"
    ];

    const lamaKerja = [
        "",
        "1–2 Tahun",
        "3–5 Tahun",
        "6–10 Tahun",
        ">10 Tahun"
    ];

    return (

        <div>

            <h2 className="page-title">

                Ringkasan Data

            </h2>

            <p className="page-description">

                Periksa kembali seluruh data sebelum diproses oleh sistem.

                <br />

                Pastikan seluruh data telah benar.

            </p>

            <div className="summary-card">

                <div className="summary-row">

                    <span>Nama</span>

                    <strong>{form.nama}</strong>

                </div>

                <div className="summary-row">

                    <span>Usia</span>

                    <strong>

                        {form.usia} Tahun

                    </strong>

                </div>

                <div className="summary-row">

                    <span>Jenis Kelamin</span>

                    <strong>

                        {form.jenis_kelamin !== undefined
                            ? gender[form.jenis_kelamin]
                            : "-"}

                    </strong>

                </div>

                <div className="summary-row">

                    <span>Pendidikan</span>

                    <strong>

                        {form.pendidikan !== undefined
                            ? pendidikan[form.pendidikan]
                            : "-"}

                    </strong>

                </div>

                <div className="summary-row">

                    <span>Lama Bekerja</span>

                    <strong>

                        {form.lama_bekerja !== undefined
                            ? lamaKerja[form.lama_bekerja]
                            : "-"}

                    </strong>

                </div>

                <div className="summary-row">

                    <span>Jumlah Sertifikasi</span>

                    <strong>

                        {jumlahSertifikasi}

                    </strong>

                </div>

                <div className="summary-row">

                    <span>Skor Kinerja</span>

                    <strong>

                        {form.skor_kinerja.toFixed(2)}

                    </strong>

                </div>

                <div className="summary-row">

                    <span>Skor Kompetensi</span>

                    <strong>

                        {form.skor_kompetensi.toFixed(2)}

                    </strong>

                </div>

            </div>

        </div>

    );

}

export default SummaryStep;