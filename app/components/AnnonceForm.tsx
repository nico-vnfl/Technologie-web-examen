// formulaire UNIQUE : création (sans annonce) et modification (avec annonce)
import Field from "@/app/components/Field";
import Button from "@/app/components/Button";

type annonceFormProps = {
  action: (form: FormData) => Promise<void>;
  submitLabel: string;
  annonce?: { id: number; title: string; description: string; price: number };
};

export default function annonceForm(props: annonceFormProps) {
  const annonce = props.annonce;

  return (
    <form action={props.action} className="flex flex-col gap-4">
      {/* modification : champ caché pour que editannonce sache QUEL élément modifier */}
      {annonce && <input type="hidden" name="id" value={annonce.id} />}

      <Field
        label="Titre"
        name="title"
        defaultValue={annonce?.title}
        required
      />
      {/*  nombre -> <Field label="Prix" type="number" name="price" defaultValue={annonce?.price} required /> */}
      <Field
        label="Prix"
        type="number"
        name="price"
        defaultValue={annonce?.price}
        required
      />

      {/* texte long => textarea (Field = input sur une ligne) */}
      <label className="flex flex-col gap-2">
        <span>Desciption</span>
        <textarea
          name="description"
          defaultValue={annonce?.description}
          rows={6}
          required
          className="w-full min-w-0 rounded border border-slate-400 bg-white p-2 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />
      </label>

      <Button type="submit">{props.submitLabel}</Button>
    </form>
  );
}
