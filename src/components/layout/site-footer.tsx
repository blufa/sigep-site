"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";

const QUICK_LINKS = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Missions", href: "/missions" },
  { label: "Organisation", href: "/organisation" },
  { label: "Projets", href: "/projets" },
  { label: "Actualités", href: "/actualites" },
];

const DOMAIN_LINKS = [
  { label: "Infrastructures", href: "/infrastructures" },
  { label: "Équipements", href: "/equipements" },
  { label: "Maintenance", href: "/maintenance" },
  { label: "Réalisations", href: "/projets" },
];

export function SiteFooter({ ministryName }: { ministryName: string | null }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="bg-primary-800 text-surface-100">
      <div className="flex h-1">
        <span className="flex-[3] bg-secondary-500" />
        <span className="flex-1 bg-accent-yellow-500" />
        <span className="flex-1 bg-accent-green-500" />
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 pb-10" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <div className="flex flex-col gap-3.5">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-white font-serif text-sm font-bold text-primary-500">SN</span>
            <span className="font-serif text-xl font-bold text-white">SNIESM</span>
          </div>
          <p className="m-0 text-[14.5px] leading-relaxed text-white">
            Service National des Infrastructures, Équipements Scolaires et Maintenance
          </p>
          <p className="m-0 text-sm leading-relaxed">
            Construire, équiper et entretenir les infrastructures scolaires de la République de Guinée.
          </p>
          {ministryName ? <p className="m-0 text-[13px] leading-relaxed text-primary-200">Sous la tutelle {ministryName}.</p> : null}
        </div>
        <div>
          <h2 className="m-0 mb-4 text-[13px] font-bold uppercase tracking-wide text-accent-yellow-500">Liens rapides</h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[15px] text-surface-100 no-underline hover:text-white hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="m-0 mb-4 text-[13px] font-bold uppercase tracking-wide text-accent-yellow-500">Nos domaines</h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {DOMAIN_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[15px] text-surface-100 no-underline hover:text-white hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="m-0 mb-4 text-[13px] font-bold uppercase tracking-wide text-accent-yellow-500">Contact</h2>
          <Link
            href="/contact"
            className="mt-4 inline-block rounded-md border border-primary-400 px-4 py-2.5 text-[14.5px] font-semibold text-white no-underline hover:border-secondary-500 hover:bg-secondary-500"
          >
            Écrire au SNIESM
          </Link>
        </div>
      </div>
      <div className="border-t border-primary-700">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-6 py-5 text-[13.5px] text-primary-200">
          <span>© {new Date().getFullYear()} SNIESM — République de Guinée. Tous droits réservés.</span>
        </div>
      </div>
      {showTop ? (
        <button
          type="button"
          aria-label="Retour en haut de page"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-primary-500 text-white shadow-lg hover:bg-secondary-500"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      ) : null}
    </footer>
  );
}
