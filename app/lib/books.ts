// lire / créer / modifier / supprimer dans la table books
// EXAM: renommer le fichier (blog.ts -> livres.ts) + adapter les champs à db/schema.ts
// EXAM: uniquement db.select / insert / update / delete (jamais db.query)

"use server"; // tourne sur le serveur => les formulaires peuvent appeler ces fonctions

import { db } from "@/db";
import { booksTable } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// LIRE tout -> app/page.tsx (du plus récent au plus ancien)
export async function getbooks() {
  return await db.select().from(booksTable).orderBy(desc(booksTable.createdAt));
}

// LIRE un seul -> app/blog/[id] et app/blog/[id]/edit
export async function getbook(id: number) {
  if (!Number.isInteger(id)) return undefined; // /blog/abc -> pas d'erreur 500
  const results = await db
    .select()
    .from(booksTable)
    .where(eq(booksTable.id, id))
    .limit(1);
  return results[0]; // undefined si pas trouvé
}

// CRÉER -> formulaire de app/blog/new
export async function createbook(form: FormData) {
  const title = String(form.get("title"));
  const summary = String(form.get("summary"));
  const author = String(form.get("author"));
  // EXAM: nombre -> Number(form.get("price")) ; case à cocher -> form.get("done") === "on"

  await db.insert(booksTable).values({ title, author, summary }); // createdAt : rempli par la DB

  revalidatePath("/"); // sinon la liste n'affiche pas le nouvel élément
  redirect("/");
}

// MODIFIER -> formulaire de app/blog/[id]/edit (id dans l'input caché)
export async function editbook(form: FormData) {
  const id = Number(form.get("id"));
  await db
    .update(booksTable)
    .set({
      title: String(form.get("title")),
      summary: String(form.get("summary")),
      author: String(form.get("author")),
    })
    .where(eq(booksTable.id, id));

  revalidatePath("/");
  revalidatePath("/bibliotheque/" + id);
  redirect("/bibliotheque/" + id);
}

// SUPPRIMER -> bouton de app/blog/[id] (id passé avec .bind), dans un <form> donc POST
export async function deletebook(id: number) {
  await db.delete(booksTable).where(eq(booksTable.id, id));
  revalidatePath("/");
  redirect("/");
}
