// tables de la base de données

import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const annoncesTable = pgTable("annonces", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(), // entier auto-incrémenté
  title: text().notNull(),
  price: integer().notNull(),
  description: text().notNull(),
  createdAt: timestamp().defaultNow().notNull(), // rempli automatiquement à la création
});
