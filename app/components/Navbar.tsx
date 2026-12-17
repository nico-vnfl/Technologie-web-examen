// barre de navigation (dans le <header> de layout.tsx)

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
          <Link href="/listings/new" className="hover:text-gray-400">
            Nouvelle annonce
          </Link>
        </li>
      </ul>
    </nav>
  );
}
