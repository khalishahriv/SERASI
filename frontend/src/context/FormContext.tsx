import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

import type { NurseForm } from "../types/form";
import type { PredictionResponse } from "../types/prediction";

const initialForm: NurseForm = {

    nama: "",

    jenis_kelamin: undefined,

    usia: undefined,

    pendidikan: undefined,

    lama_bekerja: undefined,

    sertifikasi: [],

    jawaban: {},

    skor_kinerja: 0,

    skor_kompetensi: 0,

};

interface FormContextType {

    form: NurseForm;

    setForm: React.Dispatch<
        React.SetStateAction<NurseForm>
    >;

    result: PredictionResponse | null;

    setResult: React.Dispatch<
        React.SetStateAction<PredictionResponse | null>
    >;

    resetForm: () => void;

}

const FormContext =
    createContext<FormContextType | null>(null);

export function FormProvider({

    children,

}: {

    children: ReactNode;

}) {

    const [form, setForm] =
        useState<NurseForm>(initialForm);

    const [result, setResult] =
        useState<PredictionResponse | null>(null);

    function resetForm() {

        setForm(initialForm);

        setResult(null);

    }

    return (

        <FormContext.Provider

            value={{

                form,

                setForm,

                result,

                setResult,

                resetForm,

            }}

        >

            {children}

        </FormContext.Provider>

    );

}

export function useFormData() {

    const context =
        useContext(FormContext);

    if (!context) {

        throw new Error(

            "useFormData harus berada di FormProvider"

        );

    }

    return context;

}