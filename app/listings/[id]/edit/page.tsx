// "/listings/<id>/edit" : même formulaire que la création, prérempli (defaultValue)
import AnnonceForm from "@/app/components/AnnonceForm";
import { editannonce, getannonce } from "@/app/lib/listings";

export const instant = false; // obligatoire car on lit params

export default async function EditannoncePage(
  props: PageProps<"/listings/[id]/edit">,
) {
  const id = Number((await props.params).id);
  const annonce = await getannonce(id);

  if (!annonce) {
    return <p className="p-4">annonce introuvable.</p>;
  }

  return (
    <section className="mx-auto w-full max-w-2xl p-4">
      <h1 className="mb-6 text-2xl font-bold">Modifier cette annonce</h1>
      <AnnonceForm
        action={editannonce}
        annonce={annonce}
        submitLabel="Enregistrer"
      />
    </section>
  );
}
