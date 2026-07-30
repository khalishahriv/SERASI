import { z } from "zod";

export const nurseSchema = z.object({

  nama: z
    .string()
    .trim()
    .min(1, "Nama wajib diisi"),

  jenis_kelamin: z
    .number({
        error: "Pilih jenis kelamin",
    }),

  usia: z
    .number({
      error: "Usia wajib diisi",
    })
    .min(20, "Usia tidak valid")
    .max(60, "Usia tidak valid"),

  pendidikan: z
    .number({
        error: "Pilih pendidikan",
    }),

  lama_bekerja: z
    .number({
        error: "Pilih lama bekerja",
    }),

});

export type NurseForm = z.infer<typeof nurseSchema>;