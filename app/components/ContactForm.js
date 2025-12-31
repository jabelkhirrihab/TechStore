"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup.string().required("Nom requis").min(4, "Minimum 4 caractères"),
  email: yup.string().required("Email requis").email("Email invalide"),
  telephone: yup
    .string()
    .required("Téléphone requis")
    .matches(/^\d{8}$/, "Doit contenir exactement 8 chiffres"),
  message: yup.string().required("Message requis").max(30, "Maximum 30 caractères"),
});

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Formulaire soumis:", data);
    alert("Message envoyé !");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      
      <div>
        <label className="block font-semibold mb-1">Nom</label>
        <input
          type="text"
          {...register("name")}
          className="w-full border rounded px-3 py-2"
        />
        <p className="text-red-500 text-sm">{errors.name?.message}</p>
      </div>

      <div>
        <label className="block font-semibold mb-1">Email</label>
        <input
          type="email"
          {...register("email")}
          className="w-full border rounded px-3 py-2"
        />
        <p className="text-red-500 text-sm">{errors.email?.message}</p>
      </div>

      <div>
        <label className="block font-semibold mb-1">Téléphone</label>
        <input
          type="text"
          {...register("telephone")}
          className="w-full border rounded px-3 py-2"
        />
        <p className="text-red-500 text-sm">{errors.telephone?.message}</p>
      </div>

      <div>
        <label className="block font-semibold mb-1">Message</label>
        <textarea
          {...register("message")}
          className="w-full border rounded px-3 py-2"
        ></textarea>
        <p className="text-red-500 text-sm">{errors.message?.message}</p>
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition"
      >
        Envoyer
      </button>
    </form>
  );
}
