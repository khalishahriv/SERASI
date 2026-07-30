export interface NurseForm {

    nama: string;

    jenis_kelamin: number | undefined;

    usia: number | undefined;

    pendidikan: number | undefined;

    lama_bekerja: number | undefined;

    sertifikasi: string[];

    jawaban: Record<number, number>;

    skor_kinerja: number;

    skor_kompetensi: number;

}