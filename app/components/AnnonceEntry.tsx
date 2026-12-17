// carte d'un élément : utilisée dans la liste (app/page.tsx) ET dans le détail (app/annonces/[id])
import type { ReactNode } from "react";

type annonceEntryProps = {
  title: string;
  price: number;
  children?: ReactNode; // ce qu'on met entre <AnnonceEntry> et </AnnonceEntry>
};

export default function annonceEntry(props: annonceEntryProps) {
  return (
    <article className="rounded-lg border border-slate-300 bg-slate-100 p-4 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
      <h2 className="text-xl font-bold wrap-break-word">{props.title}</h2>
      <h2 className="text-xl wrap-break-word">{props.price}</h2>
      {props.children}
    </article>
  );
}
