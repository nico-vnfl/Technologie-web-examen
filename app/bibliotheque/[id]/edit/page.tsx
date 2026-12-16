// "/blog/<id>/edit" : même formulaire que la création, prérempli (defaultValue)
import BookForm from "@/app/components/BookForm";
import { editbook, getbook } from "@/app/lib/books";

export const instant = false; // obligatoire car on lit params

export default async function EditbookPage(
  props: PageProps<"/bibliotheque/[id]/edit">,
) {
  const id = Number((await props.params).id);
  const book = await getbook(id);

  if (!book) {
    return <p className="p-4">livre introuvable.</p>;
  }

  return (
    <section className="mx-auto w-full max-w-2xl p-4">
      <h1 className="mb-6 text-2xl font-bold">Modifier le livre</h1>
      <BookForm action={editbook} book={book} submitLabel="Enregistrer" />
    </section>
  );
}
