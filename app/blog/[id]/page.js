import { blogPosts } from "../../data/blogPosts";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function BlogDetail({ params }) {
  const { id } = await params;
  const post = blogPosts.find((p) => p.id === parseInt(id));

  if (!post) {
    notFound();
  }

  return (
    <div className="font-body py-10 container mx-auto px-6">
      {/* Titre */}
      <h1 className="text-3xl font-bold mb-4">{post.titre}</h1>

      {/* Date */}
      <p className="text-gray-400 mb-6">{post.date}</p>

      {/* Image */}
      <div className="relative w-full h-80 mb-6 rounded overflow-hidden">
        <Image
          src={post.image}
          alt={post.titre}
          fill
          className="object-cover"
        />
      </div>

      {/* Contenu */}
      <p className="text-gray-700 whitespace-pre-line">{post.contenu}</p>

      {/* Bouton Retour */}
      <div className="mt-8">
        <Link
          href="/blog"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition"
        >
          Retour au blog
        </Link>
      </div>
    </div>
  );
}
