import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-10 py-6 border-t text-center font-body bg-gray-900 text-gray-300">
      
      <p className="mb-3">TechStore © 2025</p>

      <div className="mb-3">
        <Link
          href="/contact"
          className="text-blue-600 hover:text-blue-400 transition px-2"
        >
          Contactez-nous
        </Link>
      </div>

      <div className="flex justify-center gap-6 text-2xl">
        <a
          href="https://www.facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-400 transition"
          aria-label="Facebook"
        >
          <FaFacebookF />
        </a>
        <a
          href="https://www.instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-pink-500 hover:text-pink-400 transition"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
        <a
          href="https://www.twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-400 hover:text-sky-300 transition"
          aria-label="Twitter"
        >
          <FaTwitter />
        </a>
        <a
          href="https://www.linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 hover:text-blue-500 transition"
          aria-label="LinkedIn"
        >
          <FaLinkedinIn />
        </a>
      </div>
    </footer>
  );
}
