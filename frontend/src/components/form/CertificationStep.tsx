import { useEffect } from "react";

import { useFormData } from "../../context/FormContext";

import {
  generalCertifications,
  specialCertifications,
} from "../../utils/certificationOptions";

function CertificationStep() {

  const { form, setForm } = useFormData();

  function toggleCertification(item: string) {

    if (form.sertifikasi.includes(item)) {

      setForm({
        ...form,
        sertifikasi: form.sertifikasi.filter(
          (x) => x !== item
        ),
      });

    } else {

      setForm({
        ...form,
        sertifikasi: [
          ...form.sertifikasi,
          item,
        ],
      });

    }

  }

  useEffect(() => {}, [form]);

  return (

    <div>

      <h2 className="page-title">
        Sertifikasi
      </h2>

      <p className="page-description">
        Bersifat opsional. Boleh dikosongkan jika belum memiliki sertifikasi.
      </p>

      <h3 className="section-title">
        Sertifikasi Umum
      </h3>

      <div className="checkbox-grid">

        {generalCertifications.map((item) => (

          <label
            key={item}
            className="checkbox-card"
          >

            <input
              type="checkbox"
              checked={form.sertifikasi.includes(item)}
              onChange={() =>
                toggleCertification(item)
              }
            />

            <span>{item}</span>

          </label>

        ))}

      </div>

      <h3 className="section-title">
        Sertifikasi Khusus
      </h3>

      <div className="checkbox-grid">

        {specialCertifications.map((item) => (

          <label
            key={item}
            className="checkbox-card"
          >

            <input
              type="checkbox"
              checked={form.sertifikasi.includes(item)}
              onChange={() =>
                toggleCertification(item)
              }
            />

            <span>{item}</span>

          </label>

        ))}

      </div>

    </div>

  );

}

export default CertificationStep;