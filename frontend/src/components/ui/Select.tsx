import type {
  SelectHTMLAttributes,
} from "react";

interface Props
  extends SelectHTMLAttributes<HTMLSelectElement> {

  label: string;

  error?: string;

}

function Select({

  label,

  children,

  error,

  ...props

}: Props) {

  return (

    <div className="form-group">

      <label>

        {label}

      </label>

      <select

        className="input"

        {...props}

      >

        {children}

      </select>

      {

        error &&

        <small className="error">

          {error}

        </small>

      }

    </div>

  );

}

export default Select;