"use client";

import Link from "next/link";
import { Laptop } from "lucide-react";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();

  const menuItems = ["Accueil", "Produits", "Blog", "Contact"];

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Laptop className="w-7 h-7 text-blue-600" />
          <span className="text-xl font-bold text-gray-800">TechStore</span>
        </Link>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          {menuItems.map((item) => {
            const href = item === "Accueil" ? "/" : `/${item.toLowerCase()}`;
            const isActive = pathname === href;

            return (
              <li key={item}>
                <Link
                  href={href}
                  className={`relative group ${
                    isActive ? "text-blue-600 font-bold" : "text-gray-700"
                  }`}
                >
                  <span className="transition-colors duration-300 group-hover:text-blue-600">
                    {item}
                  </span>
                  <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
            );
          })}

          {/* Inscription (menu) */}
          <li>
            <Link
              href="/inscription"
              className={`relative group ${
                pathname === "/inscription" ? "text-blue-600 font-bold" : "text-gray-700"
              }`}
            >
              <span className="transition-colors duration-300 group-hover:text-blue-600">
                Inscription
              </span>
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>
        </ul>

        {/* Bouton Inscription */}
        <Link
          href="/inscription"
          className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition duration-300"
        >
          Inscription
        </Link>
      </div>
    </nav>
  );
}
