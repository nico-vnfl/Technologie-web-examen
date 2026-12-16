// "/" : liste de tous les articles (titre = lien vers le détail, date, extrait)
// EXAM: renommer + afficher les colonnes demandées
import Link from "next/link";
import { connection } from "next/server";
import ArticleEntry from "@/app/components/ArticleEntry";
import { getArticles } from "@/app/lib/blog";

export const instant = false; // page qui attend la DB => autorisée à bloquer

export default async function HomePage() {
  // NE PAS SUPPRIMER : la page est faite à chaque visite et PAS au build
  // sans ça, le build Docker plante (pas de DB pendant le build)
  await connection();
  const articles = await getArticles();

  return (
    <section className="mx-auto w-full max-w-4xl p-4">
      <h1 className="mb-4 text-2xl font-bold">Articles</h1>

      <Link
        href="/blog/new"
        className="mb-4 inline-block rounded border bg-blue-900 px-4 py-2 text-white hover:bg-gray-800"
      >
        Ajouter un article
      </Link>

      {articles.length === 0 && <p>Aucun article.</p>}

      <ul className="flex list-none flex-col gap-4">
        {/* .map : une <li> par élément, key = id unique obligatoire */}
        {articles.map((article) => (
          <li key={article.id}>
            <ArticleEntry title={article.title}>
              <p className="text-sm text-slate-500">
                Ajouté le {article.createdAt.toLocaleDateString("fr-BE")}
              </p>
              {/* extrait : 100 premiers caractères */}
              <p className="mt-2 wrap-break-word">
                {article.content.length > 100
                  ? article.content.slice(0, 100) + "…"
                  : article.content}
              </p>
              <Link
                href={"/blog/" + article.id}
                className="mt-2 inline-block underline"
              >
                Voir l’article
              </Link>
            </ArticleEntry>
          </li>
        ))}
      </ul>
    </section>
  );
}
