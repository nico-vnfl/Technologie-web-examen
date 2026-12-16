// "/blog/<id>" : fiche complète + lien Modifier + bouton Supprimer
// EXAM: afficher toutes les colonnes demandées
import Link from "next/link";
import ArticleEntry from "@/app/components/ArticleEntry";
import Button from "@/app/components/Button";
import { deleteArticle, getArticle } from "@/app/lib/blog";

export const instant = false; // obligatoire car on lit params

export default async function ArticlePage(props: PageProps<"/blog/[id]">) {
  const id = Number((await props.params).id); // l'id vient de l'URL (texte -> nombre)
  const article = await getArticle(id);

  if (!article) {
    return <p className="p-4">Article introuvable.</p>;
  }

  return (
    <section className="mx-auto w-full max-w-4xl p-4">
      <h1 className="mb-4 text-3xl font-bold">Détail de l’article</h1>

      <ArticleEntry title={article.title}>
        <p className="text-sm text-slate-500">
          Ajouté le {article.createdAt.toLocaleDateString("fr-BE")}
        </p>
        <p className="mt-3 whitespace-pre-wrap wrap-break-word">
          {article.content}
        </p>
      </ArticleEntry>

      <div className="mt-4 flex gap-2">
        {/* Link pour naviguer (pas de <button> dans un lien) */}
        <Link
          href={"/blog/" + article.id + "/edit"}
          className="inline-block rounded border bg-blue-900 px-4 py-2 text-white hover:bg-gray-800"
        >
          Modifier
        </Link>
        {/* .bind(null, id) : donne l'id à deleteArticle ; <form> => POST, jamais un lien (GET) */}
        <form action={deleteArticle.bind(null, article.id)}>
          <Button type="submit">Supprimer</Button>
        </form>
      </div>
    </section>
  );
}
