// barre de navigation (dans le <header> de layout.tsx)
// EXAM: textes + href ; retirer Connexion / Inscription si pas d'auth
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 text-white">
      <ul className="flex flex-col gap-4 md:flex-row md:flex-wrap">
        <li>
          <Link href="/" className="hover:text-gray-400">
            Accueil
          </Link>
        </li>
        <li>
          <Link href="/bibliotheque/new" className="hover:text-gray-400">
            Nouveau livre
          </Link>
        </li>
        <li>
          <Link href="/login" className="hover:text-gray-400">
            Connexion
          </Link>
        </li>
        <li>
          <Link href="/register" className="hover:text-gray-400">
            Inscription
          </Link>
        </li>
      </ul>
    </nav>
  );
}
