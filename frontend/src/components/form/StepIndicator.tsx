interface Props {
  current: number;
}

function StepIndicator({ current }: Props) {
  const steps = [
    "Informasi",
    "Sertifikasi",
    "Kuesioner",
    "Ringkasan",
  ];

  return (
    <div className="stepper">
      {steps.map((item, index) => (
        <div
          key={item}
          className={`step ${
            index + 1 <= current ? "active" : ""
          }`}
        >
          <div className="step-circle">
            {index + 1}
          </div>

          <span className="step-label">
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}

export default StepIndicator;