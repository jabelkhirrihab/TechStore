import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[80vh] bg-gray-100 text-gray-800">
      
      {/* Bannière */}
      <section
        className="w-full h-96 bg-cover bg-center flex flex-col justify-center items-center text-white rounded-lg shadow-lg"
        style={{ backgroundImage: "url('/images/banner.jpg')" }}
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-2xl">
          Bienvenue sur TechStore
        </h1>
        <p className="text-lg md:text-xl mb-6 drop-shadow-xl">
          Découvrez les meilleurs produits high-tech et innovants
        </p>

        {/* Boutons */}
        <div className="flex flex-col md:flex-row gap-4">
          <Link
            href="/produits"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition shadow-lg"
          >
            Produits
          </Link>
          <Link
            href="/inscription"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md transition shadow-lg"
          >
            S'inscrire
          </Link>
        </div>
      </section>
      
    </main>
  );
}