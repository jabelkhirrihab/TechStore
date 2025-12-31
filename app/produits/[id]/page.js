import DetailsProduitCard from "../../components/DetailsProduitCard";
import produits from "../../data/produits";
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const produit = produits.find(p => p.id === parseInt(id));
  
  if (!produit) {
    return {
      title: "Produit non trouvé",
      description: "Le produit demandé n'existe pas.",
    };
  }
  
  return {
    title: produit.nom,
    description: produit.description,
  };
}

export default async function ProduitDetail({ params }) {
  const { id } = await params;
  const produit = produits.find(p => p.id === parseInt(id));

  if (!produit) {
    notFound();
  }

  return (
    <div className="font-body py-10">
      <DetailsProduitCard produit={produit} />
    </div>
  );
}