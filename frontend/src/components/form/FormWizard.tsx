import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import PersonalInfoStep from "./PersonalInfoStep";
import CertificationStep from "./CertificationStep";
import QuestionnaireStep from "./QuestionnaireStep";
import SummaryStep from "./SummaryStep";

import StepIndicator from "./StepIndicator";
import StepNavigation from "./StepNavigation";

import { predict } from "../../services/predictionService";
import { useFormData } from "../../context/FormContext";

import {
    answeredQuestions,
    isQuestionnaireComplete
} from "../../utils/validation/questionValidation";

function FormWizard() {

    const navigate = useNavigate();

    const {
        form,
        setResult
    } = useFormData();

    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    // ==========================
    // AUTO SCROLL KE ATAS
    // ==========================

    useEffect(() => {

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth"
        });

    }, [step]);

    const totalAnswered = answeredQuestions(form.jawaban);

    const questionnaireComplete =
        isQuestionnaireComplete(form.jawaban);

    function next() {

        // ==========================
        // STEP 1
        // ==========================

        if (step === 1) {

            if (!form.nama.trim()) {

                alert("Nama belum diisi.");

                return;

            }

            if (form.usia === undefined) {

                alert("Usia belum diisi.");

                return;

            }

            if (form.jenis_kelamin === undefined) {

                alert("Jenis kelamin belum dipilih.");

                return;

            }

            if (form.pendidikan === undefined) {

                alert("Pendidikan terakhir belum dipilih.");

                return;

            }

            if (form.lama_bekerja === undefined) {

                alert("Lama bekerja belum dipilih.");

                return;

            }

        }

        // ==========================
        // STEP 3
        // ==========================

        if (

            step === 3 &&

            !questionnaireComplete

        ) {

            alert(

                `Masih ada ${110 - totalAnswered} pertanyaan yang belum diisi.`

            );

            return;

        }

        if (step < 4) {

            setStep(step + 1);

        }

    }

    function previous() {

        if (step > 1) {

            setStep(step - 1);

        }

    }

    async function submit() {

        if (!questionnaireComplete) {

            alert("Masih terdapat pertanyaan yang belum diisi.");

            return;

        }

        try {

            setLoading(true);

            const payload = {

                nama: form.nama,

                usia: form.usia,

                jenis_kelamin: form.jenis_kelamin,

                pendidikan: form.pendidikan,

                lama_bekerja: form.lama_bekerja,

                BTCLS:
                    form.sertifikasi.includes("BTCLS") ? 1 : 0,

                ACLS:
                    form.sertifikasi.includes("ACLS") ? 1 : 0,

                PPGD:
                    form.sertifikasi.includes("PPGD") ? 1 : 0,

                ATLS:
                    form.sertifikasi.includes("ATLS") ? 1 : 0,

                Patient_Safety:
                    form.sertifikasi.includes("Patient Safety") ? 1 : 0,

                Komunikasi_Terapeutik:
                    form.sertifikasi.includes("Komunikasi Terapeutik") ? 1 : 0,

                Pelatihan_ICU:
                    form.sertifikasi.includes("Pelatihan ICU") ? 1 : 0,

                Pelatihan_NICU:
                    form.sertifikasi.includes("Pelatihan NICU") ? 1 : 0,

                PALS:
                    form.sertifikasi.includes("PALS") ? 1 : 0,

                Pelatihan_Hemodialisa:
                    form.sertifikasi.includes("Pelatihan Hemodialisa") ? 1 : 0,

                Pelatihan_Keperawatan_Gawat_Darurat:
                    form.sertifikasi.includes("Pelatihan Keperawatan Gawat Darurat") ? 1 : 0,

                Sertifikasi_Lain:
                    form.sertifikasi.includes("Sertifikasi Lain") ? 1 : 0,

                skor_kinerja: form.skor_kinerja,

                skor_kompetensi: form.skor_kompetensi

            };

            const response = await predict(payload);

            setResult(response);

            navigate("/hasil");

        }

        catch (error) {

            console.error(error);

            alert("Prediksi gagal.");

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <>

            <StepIndicator current={step} />

            {step === 1 && <PersonalInfoStep />}

            {step === 2 && <CertificationStep />}

            {step === 3 && <QuestionnaireStep />}

            {step === 4 && <SummaryStep />}

            <StepNavigation
                current={step}
                next={next}
                previous={previous}
                submit={submit}
                loading={loading}
            />

        </>

    );

}

export default FormWizard;