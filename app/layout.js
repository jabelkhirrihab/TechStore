import "./globals.css";
import { Poppins } from "next/font/google";
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata = {
  title: "TechStore – High-Tech & Innovation",
  description:
    "Découvrez les meilleurs produits technologiques au meilleur prix.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${poppins.className} flex flex-col min-h-screen`}>
        
        <Header />

        <NavBar />

        <main className="flex-grow container mx-auto p-6">
          {children}
        </main>

        <Footer />

      </body>
    </html>
  );
}
