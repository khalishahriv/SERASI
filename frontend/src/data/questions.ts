export interface Question {

    id:number;

    text:string;

    section:"general" | "advanced";

}

export const questions: Question[] = [
  {
    id: 1,
    section: "general",
    text: "Saya mampu melakukan pengkajian kondisi pasien secara sistematis."
  },
  {
    id: 2,
    section: "general",
    text: "Saya mampu menentukan prioritas tindakan keperawatan sesuai kondisi pasien."
  },
  {
    id: 3,
    section: "general",
    text: "Saya mampu mengenali kondisi pasien yang memerlukan tindakan segera."
  },
  {
    id: 4,
    section: "general",
    text: "Saya mampu mengambil keputusan cepat dalam kondisi pasien kritis."
  },
  {
    id: 5,
    section: "general",
    text: "Saya mampu melaksanakan tindakan keperawatan sesuai prosedur klinis."
  },

  {
    id: 6,
    section: "general",
    text: "Saya mampu berkomunikasi dengan pasien secara empatik dan profesional."
  },
  {
    id: 7,
    section: "general",
    text: "Saya mampu menjelaskan kondisi pasien kepada keluarga dengan jelas."
  },
  {
    id: 8,
    section: "general",
    text: "Saya mampu menyampaikan informasi pasien kepada tim kesehatan secara tepat."
  },
  {
    id: 9,
    section: "general",
    text: "Saya mampu melakukan serah terima pasien secara sistematis dan lengkap."
  },
  {
    id: 10,
    section: "general",
    text: "Saya mampu menyesuaikan cara komunikasi sesuai kondisi pasien."
  },

  {
    id: 11,
    section: "general",
    text: "Saya mencatat tindakan keperawatan secara lengkap dalam rekam medis."
  },
  {
    id: 12,
    section: "general",
    text: "Saya melakukan dokumentasi keperawatan tepat waktu."
  },
  {
    id: 13,
    section: "general",
    text: "Saya memastikan data yang dicatat sesuai kondisi pasien."
  },
  {
    id: 14,
    section: "general",
    text: "Saya memahami pentingnya dokumentasi dalam pelayanan keperawatan."
  },
  {
    id: 15,
    section: "general",
    text: "Saya teliti dalam mengisi data dokumentasi pasien."
  },

  {
    id: 16,
    section: "general",
    text: "Saya selalu bekerja sesuai standar operasional prosedur (SOP)."
  },
  {
    id: 17,
    section: "general",
    text: "Saya memastikan setiap tindakan dilakukan sesuai prosedur yang berlaku."
  },
  {
    id: 18,
    section: "general",
    text: "Saya mematuhi aturan kerja yang berlaku di rumah sakit."
  },
  {
    id: 19,
    section: "general",
    text: "Saya memperhatikan langkah-langkah sebelum melakukan tindakan keperawatan."
  },
  {
    id: 20,
    section: "general",
    text: "Saya konsisten menjalankan prosedur kerja dalam setiap kondisi."
  },

  {
    id: 21,
    section: "general",
    text: "Saya mampu bekerja sama dengan tenaga kesehatan lain."
  },
  {
    id: 22,
    section: "general",
    text: "Saya membantu rekan kerja saat dibutuhkan dalam pelayanan pasien."
  },
  {
    id: 23,
    section: "general",
    text: "Saya mampu berkoordinasi dalam tim saat menangani pasien."
  },
  {
    id: 24,
    section: "general",
    text: "Saya menjaga hubungan kerja yang baik dengan tim kesehatan."
  },
  {
    id: 25,
    section: "general",
    text: "Saya mampu bekerja dalam tim di situasi kerja yang padat."
  },

  {
    id: 26,
    section: "general",
    text: "Saya memastikan identitas pasien sebelum melakukan tindakan."
  },
  {
    id: 27,
    section: "general",
    text: "Saya memperhatikan keselamatan pasien dalam setiap tindakan."
  },
  {
    id: 28,
    section: "general",
    text: "Saya mampu mengidentifikasi risiko keselamatan pasien."
  },
  {
    id: 29,
    section: "general",
    text: "Saya mengikuti prosedur keselamatan kerja di rumah sakit."
  },
  {
    id: 30,
    section: "general",
    text: "Saya tetap teliti dalam bekerja meskipun dalam kondisi tekanan tinggi."
  },

  {
    id: 31,
    section: "general",
    text: "Saya menyelesaikan tugas sesuai tanggung jawab yang diberikan."
  },
  {
    id: 32,
    section: "general",
    text: "Saya datang dan bekerja sesuai jadwal yang ditentukan."
  },
  {
    id: 33,
    section: "general",
    text: "Saya bertanggung jawab terhadap tindakan keperawatan yang saya lakukan."
  },
  {
    id: 34,
    section: "general",
    text: "Saya menjaga kualitas kerja dalam kondisi apa pun."
  },
  {
    id: 35,
    section: "general",
    text: "Saya mampu menyesuaikan diri dengan tuntutan lingkungan kerja."
  },
{
    id: 36,
    section: "advanced",
    text: "Mampu mengoperasikan ventilator mekanik sesuai kondisi pasien."
},
{
    id: 37,
    section: "advanced",
    text: "Mampu melakukan monitoring hemodinamik invasif (CVP, arterial line)."
},
{
    id: 38,
    section: "advanced",
    text: "Mampu melakukan interpretasi tanda vital pasien kritis secara cepat."
},
{
    id: 39,
    section: "advanced",
    text: "Mampu menangani pasien dengan gangguan multi-organ."
},
{
    id: 40,
    section: "advanced",
    text: "Mampu melakukan suction jalan napas secara aseptik."
},
{
    id: 41,
    section: "advanced",
    text: "Mampu mengatur oksigenasi dan ventilasi pasien."
},
{
    id: 42,
    section: "advanced",
    text: "Mampu mengenali tanda penurunan kondisi secara dini."
},
{
    id: 43,
    section: "advanced",
    text: "Mampu menangani pasien dengan sedasi dan analgesia."
},
{
    id: 44,
    section: "advanced",
    text: "Mampu melakukan perawatan pasien dengan infus pump/syringe pump."
},
{
    id: 45,
    section: "advanced",
    text: "Mampu mengelola cairan dan elektrolit pasien kritis."
},
{
    id: 46,
    section: "advanced",
    text: "Mampu bekerja dalam tim resusitasi."
},
{
    id: 47,
    section: "advanced",
    text: "Mampu melakukan tindakan emergency (CPR)."
},
{
    id: 48,
    section: "advanced",
    text: "Mampu menjaga stabilitas pasien kritis."
},
{
    id: 49,
    section: "advanced",
    text: "Mampu mendokumentasikan kondisi pasien kritis secara detail."
},
{
    id: 50,
    section: "advanced",
    text: "Mampu menangani pasien dengan alat bantu hidup (life support)."
},
{
    id: 51,
    section: "advanced",
    text: "Mampu merawat bayi prematur."
},
{
    id: 52,
    section: "advanced",
    text: "Mampu menggunakan incubator dengan tepat."
},
{
    id: 53,
    section: "advanced",
    text: "Mampu melakukan resusitasi neonatus."
},
{
    id: 54,
    section: "advanced",
    text: "Mampu memonitor tanda vital bayi."
},
{
    id: 55,
    section: "advanced",
    text: "Mampu mengenali distress pernapasan neonatus."
},
{
    id: 56,
    section: "advanced",
    text: "Mampu memberikan nutrisi pada bayi prematur."
},
{
    id: 57,
    section: "advanced",
    text: "Mampu melakukan perawatan tali pusat."
},
{
    id: 58,
    section: "advanced",
    text: "Mampu menjaga suhu tubuh bayi."
},
{
    id: 59,
    section: "advanced",
    text: "Mampu mengenali infeksi pada neonatus."
},
{
    id: 60,
    section: "advanced",
    text: "Mampu melakukan suction pada bayi."
},
{
    id: 61,
    section: "advanced",
    text: "Mampu memantau perkembangan bayi."
},
{
    id: 62,
    section: "advanced",
    text: "Mampu bekerja dengan alat neonatal (CPAP bayi)."
},
{
    id: 63,
    section: "advanced",
    text: "Mampu edukasi ibu terkait perawatan bayi."
},
{
    id: 64,
    section: "advanced",
    text: "Mampu menangani bayi risiko tinggi."
},
{
    id: 65,
    section: "advanced",
    text: "Mampu melakukan dokumentasi neonatal."
},
{
    id: 66,
    section: "advanced",
    text: "Mampu melakukan triase pasien."
},
{
    id: 67,
    section: "advanced",
    text: "Mampu menangani pasien gawat darurat."
},
{
    id: 68,
    section: "advanced",
    text: "Mampu melakukan tindakan resusitasi."
},
{
    id: 69,
    section: "advanced",
    text: "Mampu menangani trauma."
},
{
    id: 70,
    section: "advanced",
    text: "Mampu melakukan tindakan cepat dalam kondisi kritis."
},
{
    id: 71,
    section: "advanced",
    text: "Mampu bekerja dalam tekanan tinggi."
},
{
    id: 72,
    section: "advanced",
    text: "Mampu menangani pasien dengan berbagai kondisi."
},
{
    id: 73,
    section: "advanced",
    text: "Mampu melakukan stabilisasi pasien."
},
{
    id: 74,
    section: "advanced",
    text: "Mampu komunikasi cepat dan tepat."
},
{
    id: 75,
    section: "advanced",
    text: "Mampu bekerja dalam tim emergency."
},
{
    id: 76,
    section: "advanced",
    text: "Mampu menggunakan alat emergensi."
},
{
    id: 77,
    section: "advanced",
    text: "Mampu menangani pasien mass casualty."
},
{
    id: 78,
    section: "advanced",
    text: "Mampu dokumentasi kasus darurat."
},
{
    id: 79,
    section: "advanced",
    text: "Mampu mengatur prioritas pasien."
},
{
    id: 80,
    section: "advanced",
    text: "Mampu bekerja dengan waktu terbatas."
},
{
    id: 81,
    section: "advanced",
    text: "Mampu merawat pasien kondisi stabil."
},
{
    id: 82,
    section: "advanced",
    text: "Mampu monitoring kondisi pasien harian."
},
{
    id: 83,
    section: "advanced",
    text: "Mampu memberikan edukasi kesehatan."
},
{
    id: 84,
    section: "advanced",
    text: "Mampu mengelola banyak pasien."
},
{
    id: 85,
    section: "advanced",
    text: "Mampu memberikan asuhan keperawatan menyeluruh."
},
{
    id: 86,
    section: "advanced",
    text: "Mampu melakukan tindakan rutin."
},
{
    id: 87,
    section: "advanced",
    text: "Mampu komunikasi dengan keluarga pasien."
},
{
    id: 88,
    section: "advanced",
    text: "Mampu bekerja sama dengan tim medis."
},
{
    id: 89,
    section: "advanced",
    text: "Mampu melakukan discharge planning."
},
{
    id: 90,
    section: "advanced",
    text: "Mampu dokumentasi harian pasien."
},
{
    id: 91,
    section: "advanced",
    text: "Mampu mengenali perubahan kondisi pasien."
},
{
    id: 92,
    section: "advanced",
    text: "Mampu memberikan terapi sesuai instruksi."
},
{
    id: 93,
    section: "advanced",
    text: "Mampu menjaga kenyamanan pasien."
},
{
    id: 94,
    section: "advanced",
    text: "Mampu mengatur jadwal tindakan."
},
{
    id: 95,
    section: "advanced",
    text: "Mampu melakukan evaluasi kondisi pasien."
},
{
    id: 96,
    section: "advanced",
    text: "Mampu mengoperasikan mesin dialisis."
},
{
    id: 97,
    section: "advanced",
    text: "Mampu memonitor proses hemodialisa."
},
{
    id: 98,
    section: "advanced",
    text: "Mampu menangani komplikasi dialisis."
},
{
    id: 99,
    section: "advanced",
    text: "Mampu melakukan akses vaskular."
},
{
    id: 100,
    section: "advanced",
    text: "Mampu menjaga sterilitas alat."
},
{
    id: 101,
    section: "advanced",
    text: "Mampu mengenali efek samping dialisis."
},
{
    id: 102,
    section: "advanced",
    text: "Mampu edukasi pasien HD."
},
{
    id: 103,
    section: "advanced",
    text: "Mampu mempersiapkan pasien sebelum HD."
},
{
    id: 104,
    section: "advanced",
    text: "Mampu evaluasi hasil dialisis."
},
{
    id: 105,
    section: "advanced",
    text: "Mampu mencatat proses HD."
},
{
    id: 106,
    section: "advanced",
    text: "Mampu bekerja sesuai prosedur HD."
},
{
    id: 107,
    section: "advanced",
    text: "Mampu menangani kondisi darurat saat HD."
},
{
    id: 108,
    section: "advanced",
    text: "Mampu menjaga keamanan pasien."
},
{
    id: 109,
    section: "advanced",
    text: "Mampu mengelola jadwal HD."
},
{
    id: 110,
    section: "advanced",
    text: "Mampu komunikasi dengan pasien kronis."
}
];