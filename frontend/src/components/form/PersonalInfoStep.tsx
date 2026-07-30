import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Input from "../ui/Input";
import Select from "../ui/Select";
import RadioGroup from "../ui/RadioGroup";

import { nurseSchema } from "../../validation/nurseSchema";
import { useFormData } from "../../context/FormContext";

import type { z } from "zod";

type FormValues = z.infer<typeof nurseSchema>;

function PersonalInfoStep() {

    const { form, setForm } = useFormData();

    const {

        register,
        watch,
        setValue,
        formState: { errors },

    } = useForm<FormValues>({

        resolver: zodResolver(nurseSchema),

        defaultValues: {

        nama: form.nama,

        jenis_kelamin: form.jenis_kelamin,

        usia: form.usia,

        pendidikan: form.pendidikan,

        lama_bekerja: form.lama_bekerja,

    },

    });

    const values = watch();

    useEffect(() => {

    const subscription = watch((value) => {

        setForm(prev => ({

            ...prev,

            nama: value.nama ?? prev.nama,

            usia: value.usia,

            jenis_kelamin: value.jenis_kelamin,

            pendidikan: value.pendidikan,

            lama_bekerja: value.lama_bekerja,

        }));

    });

    return () => subscription.unsubscribe();

}, [watch, setForm]);

    return (

        <div>

            <h2 className="page-title">
                Informasi Perawat
            </h2>

            <Input
                label="Nama Lengkap"
                {...register("nama")}
                error={errors.nama?.message}
            />

            <RadioGroup
                label="Jenis Kelamin"
                value={values.jenis_kelamin}
                onChange={(v) =>
                    setValue("jenis_kelamin", v)
                }
            />

            <div className="form-row">

                <div className="small-input">

                    <Input
                        label="Usia"
                        type="number"
                        min={20}
                        max={60}
                        step={1}
                        {...register("usia", {
                                setValueAs: (v) => {

                                    if (
                                        v === "" ||
                                        v === null ||
                                        v === undefined
                                    ) {

                                        return undefined;

                                    }

                                    const value = Number(v);

                                    if (Number.isNaN(value)) {

                                        return undefined;

                                    }

                                    if (value < 20) {

                                        return 20;

                                    }

                                    if (value > 60) {

                                        return 60;

                                    }

                                    return value;

                                },
                            })}
                        error={errors.usia?.message}
                    />

                </div>

                <div className="small-input">

                    <Select
                    label="Lama Bekerja"
                    {...register("lama_bekerja", {
                        setValueAs: (v) =>
                            v === "" ? undefined : Number(v),
                    })}
                >

                        <option value="">
                            Pilih Lama Bekerja
                        </option>

                        <option value={1}>
                            1–2 Tahun
                        </option>

                        <option value={2}>
                            3–5 Tahun
                        </option>

                        <option value={3}>
                            6–10 Tahun
                        </option>

                        <option value={4}>
                            &gt;10 Tahun
                        </option>

                    </Select>

                </div>

            </div>

            <Select
                label="Pendidikan Terakhir"
                {...register("pendidikan", {
                    setValueAs: (v) =>
                        v === "" ? undefined : Number(v),
                })}
            >

                <option value="">
                    Pilih Pendidikan
                </option>

                <option value={0}>
                    D3 Keperawatan
                </option>

                <option value={1}>
                    S1 Keperawatan
                </option>

                <option value={2}>
                    Ners
                </option>

            </Select>

        </div>

    );

}

export default PersonalInfoStep;