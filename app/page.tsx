// "/" : liste de tous les annonces (titre = lien vers le détail, date, extrait)
import Link from "next/link";
import { connection } from "next/server";
import AnnonceEntry from "@/app/components/AnnonceEntry";
import { getannonces } from "@/app/lib/listings";

export const instant = false; // page qui attend la DB => autorisée à bloquer

export default async function HomePage() {
  // NE PAS SUPPRIMER : la page est faite à chaque visite et PAS au build
  // sans ça, le build Docker plante (pas de DB pendant le build)
  await connection();
  const annonces = await getannonces();

  return (
    <section className="mx-auto w-full max-w-4xl p-4">
      <h1 className="mb-4 text-2xl font-bold">Petites annonces</h1>

      <Link
        href="/listings/new"
        className="mb-4 inline-block rounded border bg-blue-900 px-4 py-2 text-white hover:bg-gray-800"
      >
        Ajouter une annonce
      </Link>

      {annonces.length === 0 && <p>Aucune annonce.</p>}

      <ul className="flex list-none flex-col gap-4">
        {/* .map : une <li> par élément, key = id unique obligatoire */}
        {annonces.map((annonce) => (
          <li key={annonce.id}>
            <AnnonceEntry title={annonce.title} price={annonce.price}>
              {/* extrait : 100 premiers caractères */}
              <p className="mt-2 wrap-break-word">
                {annonce.description.length > 100
                  ? annonce.description.slice(0, 100) + "…"
                  : annonce.description}
              </p>
              <p className="text-sm text-slate-500">
                Ajouté le {annonce.createdAt.toLocaleDateString("fr-BE")}
              </p>

              <Link
                href={"/listings/" + annonce.id}
                className="mt-2 inline-block underline"
              >
                Voir cette annonce
              </Link>
            </AnnonceEntry>
          </li>
        ))}
      </ul>
    </section>
  );
}
