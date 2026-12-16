// lire / créer / modifier / supprimer dans la table articles
// EXAM: renommer le fichier (blog.ts -> livres.ts) + adapter les champs à db/schema.ts
// EXAM: uniquement db.select / insert / update / delete (jamais db.query)

"use server"; // tourne sur le serveur => les formulaires peuvent appeler ces fonctions

import { db } from "@/db";
import { articlesTable } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// LIRE tout -> app/page.tsx (du plus récent au plus ancien)
export async function getArticles() {
  return await db
    .select()
    .from(articlesTable)
    .orderBy(desc(articlesTable.createdAt));
}

// LIRE un seul -> app/blog/[id] et app/blog/[id]/edit
export async function getArticle(id: number) {
  if (!Number.isInteger(id)) return undefined; // /blog/abc -> pas d'erreur 500
  const results = await db
    .select()
    .from(articlesTable)
    .where(eq(articlesTable.id, id))
    .limit(1);
  return results[0]; // undefined si pas trouvé
}

// CRÉER -> formulaire de app/blog/new
export async function createArticle(form: FormData) {
  const title = String(form.get("title"));
  const content = String(form.get("content"));
  // EXAM: nombre -> Number(form.get("price")) ; case à cocher -> form.get("done") === "on"

  await db.insert(articlesTable).values({ title, content }); // createdAt : rempli par la DB

  revalidatePath("/"); // sinon la liste n'affiche pas le nouvel élément
  redirect("/");
}

// MODIFIER -> formulaire de app/blog/[id]/edit (id dans l'input caché)
export async function editArticle(form: FormData) {
  const id = Number(form.get("id"));
  await db
    .update(articlesTable)
    .set({
      title: String(form.get("title")),
      content: String(form.get("content")),
    })
    .where(eq(articlesTable.id, id));

  revalidatePath("/");
  revalidatePath("/blog/" + id);
  redirect("/blog/" + id);
}

// SUPPRIMER -> bouton de app/blog/[id] (id passé avec .bind), dans un <form> donc POST
export async function deleteArticle(id: number) {
  await db.delete(articlesTable).where(eq(articlesTable.id, id));
  revalidatePath("/");
  redirect("/");
}
