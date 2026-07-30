import {
  Activity,
  ClipboardList,
  Building2,
  Brain,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import StatCard from "../components/dashboard/StatCard";
import { useDashboard } from "../hooks/useDashboard";


function Home() {

    const navigate = useNavigate();

    const { dashboard, loading } = useDashboard();

    function startAssessment() {

        navigate("/penilaian");

  }

  return (
    <>
      {/* HERO */}

      <section className="hero">
        <h1>Sistem Rekomendasi Penempatan Unit Kerja Perawat</h1>

        <p>
          Sistem pendukung keputusan berbasis Machine Learning
          untuk membantu manajemen rumah sakit menentukan
          rekomendasi unit kerja perawat berdasarkan
          kompetensi, kinerja, pengalaman kerja,
          dan sertifikasi.
        </p>

        <br />

        <Button

        onClick={startAssessment}
        >
            Mulai Penilaian

        </Button>
      </section>

      {/* DASHBOARD */}

      <div className="grid-4">

        <StatCard
          title="Total Penilaian"
          value={
            loading
              ? "..."
              : dashboard?.total_assessment ?? 0
          }
          icon={<ClipboardList size={28} />}
        />

        <StatCard
          title="Total Prediksi"
          value={
            loading
              ? "..."
              : dashboard?.total_prediction ?? 0
          }
          icon={<Brain size={28} />}
        />

        <StatCard
          title="Jumlah Unit"
          value={
            loading
              ? "..."
              : dashboard?.jumlah_unit ?? 0
          }
          icon={<Building2 size={28} />}
        />

        <StatCard
          title="Akurasi Model"
          value={
            loading
              ? "..."
              : `${dashboard?.akurasi_model ?? 0}%`
          }
          icon={<Activity size={28} />}
        />

      </div>

      {/* PENELITIAN */}

      <Card>

        <h3
          style={{
            marginBottom: 12,
          }}
        >
          Tentang Penelitian
        </h3>

        <p
          style={{
            color: "#64748B",
            lineHeight: 1.8,
          }}
        >
          Penelitian ini dikembangkan oleh
          <strong> Siti Khalishah Rivanda </strong>
          Program Studi Informatika sebagai implementasi
          algoritma Random Forest dalam memberikan
          rekomendasi penempatan unit kerja perawat
          berdasarkan kompetensi dan kinerja.
        </p>

      </Card>
    </>
  );
}

export default Home;
