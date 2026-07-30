import type { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

function Input({
  label,
  error,
  ...props
}: Props) {
  return (
    <div className="form-group">

      <label>
        {label}
      </label>

      <input
        className="input"
        {...props}
        onKeyDown={(e) => {
        if (e.key === "-" || e.key === "e") {
            e.preventDefault();
        }
    }}
      />

      {error && (
        <small className="error">
          {error}
        </small>
      )}

    </div>
  );
}

export default Input;