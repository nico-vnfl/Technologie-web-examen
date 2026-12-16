// tables de la base de données
// EXAM: adapter articlesTable à l'énoncé (nom de la table + colonnes)
// EXAM: types utiles : text(), integer(), real(), boolean().default(false), timestamp().defaultNow()
// EXAM: clé étrangère : userId: integer().references(() => usersTable.id)
// EXAM: après chaque changement : npx drizzle-kit push (en local)
// EXAM: schéma final : supprimer le dossier drizzle/ puis npm run db:generate (utilisé par Docker)

import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

// EXAM: utilisateurs (auth) -> supprimer si l'énoncé ne demande pas de connexion
export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  login: text().notNull().unique(),
  password: text().notNull(), // hash bcrypt, jamais le mot de passe en clair
});

export const booksTable = pgTable("livres", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(), // entier auto-incrémenté
  title: text().notNull(),
  author: text().notNull(),
  summary: text().notNull(),
  createdAt: timestamp().defaultNow().notNull(), // rempli automatiquement à la création
});
