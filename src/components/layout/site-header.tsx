"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";

interface NavChild {
  label: string;
  href: string;
  desc: string;
}

interface NavItem {
  label: string;
  href?: string;
  children?: NavChild[];
}

const NAV: NavItem[] = [
  { label: "Accueil", href: "/" },
  {
    label: "Le SNIESM",
    children: [
      { label: "À propos", href: "/a-propos", desc: "Présentation, vision, valeurs" },
      { label: "Missions et attributions", href: "/missions", desc: "Nos domaines de mission" },
      { label: "Organisation", href: "/organisation", desc: "Organigramme et services" },
    ],
  },
  {
    label: "Nos domaines",
    children: [
      { label: "Infrastructures scolaires", href: "/infrastructures", desc: "Écoles, collèges, lycées, centres" },
      { label: "Équipements scolaires", href: "/equipements", desc: "Mobilier, informatique, laboratoires" },
      { label: "Maintenance", href: "/maintenance", desc: "Préventive et corrective" },
    ],
  },
  { label: "Projets", href: "/projets" },
  { label: "Actualités", href: "/actualites" },
  {
    label: "Ressources",
    children: [
      { label: "Documentation", href: "/documentation", desc: "Rapports, guides, communiqués" },
      { label: "Galerie multimédia", href: "/galerie", desc: "Photos et vidéos" },
    ],
  },
];

export function SiteHeader({ ministryName }: { ministryName: string | null }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isItemActive = (item: NavItem) =>
    item.href === pathname || (item.children?.some((c) => c.href === pathname) ?? false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="hidden bg-primary-500 text-white text-[13px] lg:block">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-[7px]">
          <div className="flex min-w-0 items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/armoiries-guinee.png" alt="" className="h-8 w-auto flex-none" />
            <span className="font-semibold tracking-wide">République de Guinée</span>
            <span className="opacity-85">Travail · Justice · Solidarité</span>
          </div>
          {ministryName ? <span className="hidden opacity-85 lg:inline">{ministryName}</span> : null}
        </div>
      </div>

      <div className="border-b border-surface-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3.5">
          <Link href="/" className="flex min-w-0 flex-none items-center text-primary-500 no-underline">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sniesm-main.svg" alt="SNIESM — Service National des Infrastructures, Équipements Scolaires et Maintenance" className="h-12 w-auto" />
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => {
              const active = isItemActive(item);
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  {item.children ? (
                    <button
                      type="button"
                      className={`flex items-center gap-1.5 rounded-md px-3 py-2.5 text-[15px] font-semibold hover:bg-surface-50 ${
                        active ? "text-primary-500 shadow-[inset_0_-2px_0_var(--color-accent-yellow-500)]" : "text-ink-600"
                      }`}
                    >
                      {item.label} <ChevronDown className="h-3 w-3 opacity-70" />
                    </button>
                  ) : (
                    <Link
                      href={item.href!}
                      className={`block rounded-md px-3 py-2.5 text-[15px] font-semibold no-underline hover:bg-surface-50 ${
                        active ? "text-primary-500 shadow-[inset_0_-2px_0_var(--color-accent-yellow-500)]" : "text-ink-600"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                  {item.children && openMenu === item.label ? (
                    <div className="absolute left-0 top-full z-[60] pt-2">
                      <div className="min-w-[280px] rounded-xl border border-surface-border bg-white p-2 shadow-lg">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`block rounded-md px-3 py-2.5 no-underline hover:bg-surface-50 ${
                              child.href === pathname ? "bg-primary-50" : ""
                            }`}
                          >
                            <span className="block text-[15px] font-semibold text-primary-500">{child.label}</span>
                            <span className="mt-0.5 block text-[13px] text-ink-800">{child.desc}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
            <Link
              href="/contact"
              className="ml-3 rounded-md bg-secondary-500 px-5 py-2.5 text-[15px] font-semibold text-white no-underline hover:bg-primary-500"
            >
              Nous contacter
            </Link>
          </nav>

          <button
            type="button"
            aria-label="Ouvrir le menu"
            onClick={() => setMobileOpen(true)}
            className="flex h-12 w-12 flex-none items-center justify-center rounded-lg border border-surface-border-dark lg:hidden"
          >
            <Menu className="h-5 w-5 text-primary-500" />
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-primary-900/55" onClick={() => setMobileOpen(false)} />
          <div role="dialog" aria-label="Menu" className="relative flex h-full w-full max-w-[400px] flex-col overflow-y-auto bg-white">
            <div className="flex items-center justify-between border-b border-surface-border px-5 py-4">
              <span className="font-serif text-xl font-bold text-primary-500">Menu</span>
              <button
                type="button"
                aria-label="Fermer le menu"
                onClick={() => setMobileOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-surface-border-dark text-primary-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label="Navigation mobile" className="flex flex-col px-3 py-2">
              {NAV.map((item) =>
                item.children ? (
                  <div key={item.label}>
                    <span className="block px-3 pb-1.5 pt-4 text-xs font-bold uppercase tracking-wide text-accent-green-500">
                      {item.label}
                    </span>
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex min-h-12 items-center rounded-md px-3 text-[17px] font-semibold no-underline hover:bg-surface-50 ${
                          child.href === pathname ? "bg-primary-50 text-primary-500" : "text-ink-500"
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href!}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-12 items-center rounded-md px-3 text-[17px] font-semibold no-underline hover:bg-surface-50 ${
                      item.href === pathname ? "bg-primary-50 text-primary-500" : "text-ink-500"
                    }`}
                  >
                    {item.label}
                  </Link>
                ),
              )}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-5 rounded-md bg-secondary-500 p-3.5 text-center font-semibold text-white no-underline"
              >
                Nous contacter
              </Link>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
