// carte d'un élément : utilisée dans la liste (app/page.tsx) ET dans le détail (app/blog/[id])
// EXAM: renommer (bookEntry -> LivreEntry...) + ajouter des props si besoin
import type { ReactNode } from "react";

type bookEntryProps = {
  title: string;
  author: string;
  children?: ReactNode; // ce qu'on met entre <bookEntry> et </bookEntry>
};

export default function bookEntry(props: bookEntryProps) {
  return (
    <article className="rounded-lg border border-slate-300 bg-slate-100 p-4 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
      <h2 className="text-xl font-bold wrap-break-word">{props.title}</h2>
      <h2 className="text-xl wrap-break-word">{props.author}</h2>
      {props.children}
    </article>
  );
}
