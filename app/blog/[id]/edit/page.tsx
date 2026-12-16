// "/blog/<id>/edit" : même formulaire que la création, prérempli (defaultValue)
import ArticleForm from "@/app/components/ArticleForm";
import { editArticle, getArticle } from "@/app/lib/blog";

export const instant = false; // obligatoire car on lit params

export default async function EditArticlePage(
  props: PageProps<"/blog/[id]/edit">,
) {
  const id = Number((await props.params).id);
  const article = await getArticle(id);

  if (!article) {
    return <p className="p-4">Article introuvable.</p>;
  }

  return (
    <section className="mx-auto w-full max-w-2xl p-4">
      <h1 className="mb-6 text-2xl font-bold">Modifier l’article</h1>
      <ArticleForm
        action={editArticle}
        article={article}
        submitLabel="Enregistrer"
      />
    </section>
  );
}
