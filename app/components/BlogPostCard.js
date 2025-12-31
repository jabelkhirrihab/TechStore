import Link from "next/link";
import Image from "next/image";

export default function BlogPostCard({ post }) {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition overflow-hidden bg-white flex flex-col">
      <div className="relative w-full h-48">
        <Image
          src={post.image}
          alt={post.titre}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-xl font-bold mb-2">{post.titre}</h2>
        <p className="text-gray-600 mb-4 flex-grow">{post.extrait}</p>
        <Link
          href={`/blog/${post.id}`}
          className="mt-auto bg-blue-600 hover:bg-blue-700 text-white text-center px-4 py-2 rounded transition"
        >
          Lire plus
        </Link>
      </div>
    </div>
  );
}
