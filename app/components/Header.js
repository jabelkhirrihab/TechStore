import { ShoppingCart } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-gray-900 text-white p-6 flex items-center justify-between">
      
      
      <div className="flex items-center gap-2">
        <ShoppingCart className="w-6 h-6 text-blue-400" />
        <span className="text-sm text-gray-300">Innovation au quotidien</span>
      </div>

      
      <h1 className="text-3xl font-bold text-center flex-1">
        TechStore
      </h1>

      <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-sm">
        Mon Panier
      </button>
    </header>
  );
}
