// lire / créer / modifier / supprimer dans la table annonces

"use server"; // tourne sur le serveur => les formulaires peuvent appeler ces fonctions

import { db } from "@/db";
import { annoncesTable } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// LIRE tout -> app/page.tsx (du plus récent au plus ancien)
export async function getannonces() {
  return await db
    .select()
    .from(annoncesTable)
    .orderBy(desc(annoncesTable.createdAt));
}

// LIRE un seul -> app/listings/[id] et app/listings/[id]/edit
export async function getannonce(id: number) {
  if (!Number.isInteger(id)) return undefined; // /listings/abc -> pas d'erreur 500
  const results = await db
    .select()
    .from(annoncesTable)
    .where(eq(annoncesTable.id, id))
    .limit(1);
  return results[0]; // undefined si pas trouvé
}

// CRÉER -> formulaire de app/listings/new
export async function createannonce(form: FormData) {
  const title = String(form.get("title"));
  const description = String(form.get("description"));
  const price = Number(form.get("price"));

  await db.insert(annoncesTable).values({ title, price, description }); // createdAt : rempli par la DB

  revalidatePath("/"); // sinon la liste n'affiche pas le nouvel élément
  redirect("/");
}

// MODIFIER -> formulaire de app/blog/[id]/edit (id dans l'input caché)
export async function editannonce(form: FormData) {
  const id = Number(form.get("id"));
  await db
    .update(annoncesTable)
    .set({
      title: String(form.get("title")),
      description: String(form.get("description")),
      price: Number(form.get("price")),
    })
    .where(eq(annoncesTable.id, id));

  revalidatePath("/");
  revalidatePath("/listings/" + id);
  redirect("/listings/" + id);
}

// SUPPRIMER -> bouton de app/blog/[id] (id passé avec .bind), dans un <form> donc POST
export async function deleteannonce(id: number) {
  await db.delete(annoncesTable).where(eq(annoncesTable.id, id));
  revalidatePath("/");
  redirect("/");
}
