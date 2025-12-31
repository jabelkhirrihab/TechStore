import produits from "../data/produits";
import ProduitList from "../components/ProduitList";

export default function ProduitsPage() {
  return (
    <div className="font-body container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Nos Produits</h1>
      <ProduitList produits={produits} />
    </div>
  );
}