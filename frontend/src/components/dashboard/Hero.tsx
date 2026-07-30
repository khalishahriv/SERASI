import Button from "../ui/Button";

function Hero() {
    return (
        <section className="hero">

            <h1>

                Sistem Rekomendasi Penempatan Unit Kerja Perawat

            </h1>

            <p>

                Sistem pendukung keputusan berbasis Machine Learning
                untuk membantu manajemen rumah sakit menentukan
                rekomendasi unit kerja perawat berdasarkan kompetensi,
                kinerja, pengalaman kerja, dan sertifikasi.

            </p>

            <Button>

                Mulai Penilaian

            </Button>

        </section>
    );
}

export default Hero;