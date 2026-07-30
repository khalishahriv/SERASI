interface Props{

    label:string;

    value: number | undefined;

    onChange:(value:number)=>void;

}

function RadioGroup({

    label,
    value,
    onChange,

}:Props){

return(

<div className="form-group">

<label>{label}</label>

<div className="radio-group">

<label>

<input

type="radio"

checked={value===0}

onChange={()=>onChange(0)}

/>

Laki-laki

</label>

<label>

<input

type="radio"

checked={value===1}

onChange={()=>onChange(1)}

/>

Perempuan

</label>

</div>

</div>

);

}

export default RadioGroup;