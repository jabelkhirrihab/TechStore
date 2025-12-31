import InscriptionForm from "../components/InscriptionForm";

export default function InscriptionPage() {
  return (
    <div className="font-body py-10 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6">
        <h1 className="text-3xl font-bold text-center mb-8">Inscription</h1>
        <InscriptionForm />
      </div>
    </div>
  );
}
