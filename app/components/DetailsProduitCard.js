"use client";

import Image from "next/image";

export default function DetailsProduitCard({ produit }) {
  const handleAcheter = () => {
    alert("Commande confirmée !");
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6 flex flex-col md:flex-row gap-6">
      
      <div className="relative w-full md:w-1/2 h-96">
        <Image
          src={produit.image}
          alt={produit.nom}
          fill
          className="object-contain rounded"
        />
      </div>

      {/* Détails */}
      <div className="flex flex-col justify-between md:w-1/2">
        <div>
          <h1 className="text-3xl font-bold mb-4">{produit.nom}</h1>
          <p className="text-gray-500 mb-2"><strong>Catégorie :</strong> {produit.categorie}</p>
          <p className="text-blue-600 text-2xl font-semibold mb-4">{produit.prix} DT</p>
          <p className="text-gray-700">{produit.description}</p>
        </div>

        <button
          onClick={handleAcheter}
          className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md transition"
        >
          Acheter
        </button>
      </div>

    </div>
  );
}
