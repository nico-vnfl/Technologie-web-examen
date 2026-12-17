// "/listings/<id>" : fiche complète + lien Modifier + bouton Supprimer
import Link from "next/link";
import AnnonceEntry from "@/app/components/AnnonceEntry";
import Button from "@/app/components/Button";
import { deleteannonce, getannonce } from "@/app/lib/listings";

export const instant = false; // obligatoire car on lit params

export default async function annoncePage(props: PageProps<"/listings/[id]">) {
  const id = Number((await props.params).id); // l'id vient de l'URL (texte -> nombre)
  const annonce = await getannonce(id);

  if (!annonce) {
    return <p className="p-4">annonce introuvable.</p>;
  }

  return (
    <section className="mx-auto w-full max-w-4xl p-4">
      <h1 className="mb-4 text-3xl font-bold">Détails cette annonce</h1>

      <AnnonceEntry title={annonce.title} price={annonce.price}>
        <p className="text-area text-slate-900 break-all">
          {annonce.description}
        </p>
        <p className="text-sm text-slate-500">
          Ajouté le {annonce.createdAt.toLocaleDateString("fr-BE")}
        </p>
      </AnnonceEntry>

      <div className="mt-4 flex gap-2">
        {/* Link pour naviguer (pas de <button> dans un lien) */}
        <Link
          href={"/listings/" + annonce.id + "/edit"}
          className="inline-block rounded border bg-blue-900 px-4 py-2 text-white hover:bg-gray-800"
        >
          Modifier
        </Link>
        {/* .bind(null, id) : donne l'id à deleteannonce ; <form> => POST, jamais un lien (GET) */}
        <form action={deleteannonce.bind(null, annonce.id)}>
          <Button type="submit">Supprimer</Button>
        </form>
      </div>
    </section>
  );
}
