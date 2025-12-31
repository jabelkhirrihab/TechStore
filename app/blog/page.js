import { blogPosts } from "../data/blogPosts";
import BlogList from "../components/BlogList";

export default function BlogPage() {
  return (
    <div className="font-body py-10 container mx-auto px-6">
      <h1 className="text-3xl font-bold mb-8 text-center">Blog TechStore</h1>
      <BlogList posts={blogPosts} />
    </div>
  );
}
