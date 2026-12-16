// formulaire UNIQUE : création (sans article) et modification (avec article)
// EXAM: un champ par colonne ; name="..." = clé de form.get("...") dans app/lib/blog.ts
import Field from "@/app/components/Field";
import Button from "@/app/components/Button";

type ArticleFormProps = {
  action: (form: FormData) => Promise<void>;
  submitLabel: string;
  article?: { id: number; title: string; content: string };
};

export default function ArticleForm(props: ArticleFormProps) {
  const article = props.article;

  return (
    <form action={props.action} className="flex flex-col gap-4">
      {/* modification : champ caché pour que editArticle sache QUEL élément modifier */}
      {article && <input type="hidden" name="id" value={article.id} />}

      <Field
        label="Titre"
        name="title"
        defaultValue={article?.title}
        required
      />
      {/* EXAM: nombre -> <Field label="Prix" type="number" name="price" defaultValue={article?.price} required /> */}

      {/* texte long => textarea (Field = input sur une ligne) */}
      <label className="flex flex-col gap-2">
        <span>Contenu</span>
        <textarea
          name="content"
          defaultValue={article?.content}
          rows={6}
          required
          className="w-full min-w-0 rounded border border-slate-400 bg-white p-2 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />
      </label>

      <Button type="submit">{props.submitLabel}</Button>
    </form>
  );
}
