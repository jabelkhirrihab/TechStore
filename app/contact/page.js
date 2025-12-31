import ContactForm from "../components/ContactForm";

export default function ContactPage() {
  return (
    <section className="container mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
      
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Contactez-nous</h2>
        <ContactForm />
      </div>

      <div className="bg-gray-100 p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Nos informations</h2>
        <p className="mb-2"><strong>Adresse :</strong> 123 Rue High-Tech, Tunis, Tunisie</p>
        <p className="mb-2"><strong>Email :</strong> contact@techstore.com</p>
        <p className="mb-2"><strong>Téléphone :</strong> 71 234 567</p>
        <p className="mb-2"><strong>Horaires :</strong> Lun-Ven 9h-18h</p>
      </div>

    </section>
  );
}
