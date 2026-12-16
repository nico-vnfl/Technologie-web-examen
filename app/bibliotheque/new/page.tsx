// "/blog/new" : formulaire de création (formulaire partagé bookForm)
import BookForm from "@/app/components/BookForm";
import { createbook } from "@/app/lib/books";

export default function NewbookPage() {
  return (
    <section className="mx-auto w-full max-w-2xl p-4">
      <h1 className="mb-6 text-3xl font-bold">Nouveau livre</h1>
      <BookForm action={createbook} submitLabel="Publier" />
    </section>
  );
}
