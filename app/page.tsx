// "/" : liste de tous les books (titre = lien vers le détail, date, extrait)
// EXAM: renommer + afficher les colonnes demandées
import Link from "next/link";
import { connection } from "next/server";
import BookEntry from "@/app/components/BookEntry";
import { getbooks } from "@/app/lib/books";

export const instant = false; // page qui attend la DB => autorisée à bloquer

export default async function HomePage() {
  // NE PAS SUPPRIMER : la page est faite à chaque visite et PAS au build
  // sans ça, le build Docker plante (pas de DB pendant le build)
  await connection();
  const books = await getbooks();

  return (
    <section className="mx-auto w-full max-w-4xl p-4">
      <h1 className="mb-4 text-2xl font-bold">Livres</h1>

      <Link
        href="/bibliotheque/new"
        className="mb-4 inline-block rounded border bg-blue-900 px-4 py-2 text-white hover:bg-gray-800"
      >
        Ajouter un livre
      </Link>

      {books.length === 0 && <p>Aucun livre.</p>}

      <ul className="flex list-none flex-col gap-4">
        {/* .map : une <li> par élément, key = id unique obligatoire */}
        {books.map((book) => (
          <li key={book.id}>
            <BookEntry title={book.title} author={book.author}>
               {/* extrait : 100 premiers caractères */}
              <p className="mt-2 wrap-break-word">
                {book.summary.length > 100
                  ? book.summary.slice(0, 100) + "…"
                  : book.summary}
              </p>     
              <p className="text-sm text-slate-500">
                Ajouté le {book.createdAt.toLocaleDateString("fr-BE")}
              </p>
              
              <Link
                href={"/bibliotheque/" + book.id}
                className="mt-2 inline-block underline"
              >
                Voir le livre
              </Link>
            </BookEntry>
          </li>
        ))}
      </ul>
    </section>
  );
}
