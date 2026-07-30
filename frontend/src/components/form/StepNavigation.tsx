import Button from "../ui/Button";

interface Props{

    current:number;

    next:()=>void;

    previous:()=>void;

    submit:()=>void;

    loading:boolean;

}

function StepNavigation({

    current,

    next,

    previous,

    submit,

    loading,

}:Props) {
  return (
    <div className="wizard-nav">

      <Button
      onClick={previous}
      disabled={loading}
  >

      Kembali

  </Button>

      {current < 4 ? (

        <Button
        onClick={next}
        disabled={loading}
    >

        Selanjutnya

    </Button>

      ) : (

        <Button
        onClick={submit}
        disabled={loading}
    >

    {

        loading

        ? "Sedang Memproses..."

        : "Submit"

    }

    </Button>

      )}

    </div>
  );
}

export default StepNavigation;