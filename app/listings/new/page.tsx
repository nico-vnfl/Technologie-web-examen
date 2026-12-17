// "/listings/new" : formulaire de création (formulaire partagé AnnonceForm)
import AnnonceForm from "@/app/components/AnnonceForm";
import { createannonce } from "@/app/lib/listings";

export default function NewAnnoncePage() {
  return (
    <section className="mx-auto w-full max-w-2xl p-4">
      <h1 className="mb-6 text-3xl font-bold">Nouvelle annonce</h1>
      <AnnonceForm action={createannonce} submitLabel="Publier" />
    </section>
  );
}
