import Image from "next/image";
import Link from "next/link";

export default function ProduitCard({ produit }) {
  return (
    <Link href={`/produits/${produit.id}`} className="block">
      <div className="border rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col items-center bg-white">
        <div className="w-full h-48 relative mb-4">
          <Image
            src={produit.image}
            alt={produit.nom}
            fill
            className="object-contain"
          />
        </div>
        <h2 className="text-lg font-bold mb-2 text-center">{produit.nom}</h2>
        <p className="text-sm text-gray-500 mb-2">{produit.categorie}</p>
        <p className="text-blue-600 font-semibold text-lg">{produit.prix} DT</p>
      </div>
    </Link>
  );
}
