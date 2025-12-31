"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  nom: yup.string().required("Nom requis").min(5, "Minimum 5 caractères"),
  cin: yup
    .string()
    .required("CIN requis")
    .matches(/^\d{8}$/, "Le CIN doit contenir exactement 8 chiffres"),
  email: yup.string().required("Email requis").email("Email invalide"),
  motdepasse: yup
    .string()
    .required("Mot de passe requis")
    .min(6, "Minimum 6 caractères"),
  confirmation: yup
    .string()
    .oneOf([yup.ref("motdepasse"), null], "Les mots de passe doivent correspondre")
    .required("Confirmation requise"),
  conditions: yup
    .boolean()
    .oneOf([true], "Vous devez accepter les conditions"),
});

export default function InscriptionForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Formulaire soumis :", data);
    alert("Inscription réussie !");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded shadow max-w-md mx-auto">
      
      {/* Nom */}
      <div>
        <label className="block font-semibold mb-1">Nom</label>
        <input
          type="text"
          {...register("nom")}
          className="w-full border rounded px-3 py-2"
        />
        <p className="text-red-500 text-sm">{errors.nom?.message}</p>
      </div>

      {/* CIN */}
      <div>
        <label className="block font-semibold mb-1">CIN</label>
        <input
          type="text"
          {...register("cin")}
          className="w-full border rounded px-3 py-2"
        />
        <p className="text-red-500 text-sm">{errors.cin?.message}</p>
      </div>

      {/* Email */}
      <div>
        <label className="block font-semibold mb-1">Email</label>
        <input
          type="email"
          {...register("email")}
          className="w-full border rounded px-3 py-2"
        />
        <p className="text-red-500 text-sm">{errors.email?.message}</p>
      </div>

      {/* Mot de passe */}
      <div>
        <label className="block font-semibold mb-1">Mot de passe</label>
        <input
          type="password"
          {...register("motdepasse")}
          className="w-full border rounded px-3 py-2"
        />
        <p className="text-red-500 text-sm">{errors.motdepasse?.message}</p>
      </div>

      {/* Confirmation */}
      <div>
        <label className="block font-semibold mb-1">Confirmation</label>
        <input
          type="password"
          {...register("confirmation")}
          className="w-full border rounded px-3 py-2"
        />
        <p className="text-red-500 text-sm">{errors.confirmation?.message}</p>
      </div>

      {/* Conditions */}
      <div className="flex items-center gap-2">
        <input type="checkbox" {...register("conditions")} id="conditions" />
        <label htmlFor="conditions">J’accepte les conditions</label>
      </div>
      <p className="text-red-500 text-sm">{errors.conditions?.message}</p>

      {/* Bouton */}
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition"
      >
        S’inscrire
      </button>
    </form>
  );
}
