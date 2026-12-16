// "/blog/<id>" : fiche complète + lien Modifier + bouton Supprimer
// EXAM: afficher toutes les colonnes demandées
import Link from "next/link";
import BookEntry from "@/app/components/BookEntry";
import Button from "@/app/components/Button";
import { deletebook, getbook } from "@/app/lib/books";

export const instant = false; // obligatoire car on lit params

export default async function bookPage(props: PageProps<"/bibliotheque/[id]">) {
  const id = Number((await props.params).id); // l'id vient de l'URL (texte -> nombre)
  const book = await getbook(id);

  if (!book) {
    return <p className="p-4">livre introuvable.</p>;
  }

  return (
    <section className="mx-auto w-full max-w-4xl p-4">
      <h1 className="mb-4 text-3xl font-bold">Détail du livre</h1>

      <BookEntry title={book.title} author={book.author}>
        <p className= "text-area text-slate-900 break-all">
          {book.summary}
        </p>
        <p className="text-sm text-slate-500">
          Ajouté le {book.createdAt.toLocaleDateString("fr-BE")}
        </p>
      
      </BookEntry>

      <div className="mt-4 flex gap-2">
        {/* Link pour naviguer (pas de <button> dans un lien) */}
        <Link
          href={"/bibliotheque/" + book.id + "/edit"}
          className="inline-block rounded border bg-blue-900 px-4 py-2 text-white hover:bg-gray-800"
        >
          Modifier
        </Link>
        {/* .bind(null, id) : donne l'id à deletebook ; <form> => POST, jamais un lien (GET) */}
        <form action={deletebook.bind(null, book.id)}>
          <Button type="submit">Supprimer</Button>
        </form>
      </div>
    </section>
  );
}
