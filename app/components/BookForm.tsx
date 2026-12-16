// formulaire UNIQUE : création (sans book) et modification (avec book)
// EXAM: un champ par colonne ; name="..." = clé de form.get("...") dans app/lib/blog.ts
import Field from "@/app/components/Field";
import Button from "@/app/components/Button";

type bookFormProps = {
  action: (form: FormData) => Promise<void>;
  submitLabel: string;
  book?: { id: number; title: string; summary: string; author: string };
};

export default function bookForm(props: bookFormProps) {
  const book = props.book;

  return (
    <form action={props.action} className="flex flex-col gap-4">
      {/* modification : champ caché pour que editbook sache QUEL élément modifier */}
      {book && <input type="hidden" name="id" value={book.id} />}

      <Field label="Titre" name="title" defaultValue={book?.title} required />
      {/* EXAM: nombre -> <Field label="Prix" type="number" name="price" defaultValue={book?.price} required /> */}
      <Field
        label="Auteur"
        name="author"
        defaultValue={book?.author}
        required
      />

      {/* texte long => textarea (Field = input sur une ligne) */}
      <label className="flex flex-col gap-2">
        <span>Résumé</span>
        <textarea
          name="summary"
          defaultValue={book?.summary}
          rows={6}
          required
          className="w-full min-w-0 rounded border border-slate-400 bg-white p-2 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />
      </label>

      <Button type="submit">{props.submitLabel}</Button>
    </form>
  );
}
