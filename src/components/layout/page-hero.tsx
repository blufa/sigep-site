import Link from "next/link";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro: string;
  trail?: Crumb[];
}

export function PageHero({ eyebrow, title, intro, trail = [] }: PageHeroProps) {
  return (
    <section className="border-b border-surface-border bg-surface-50">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-7">
        <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1.5 text-sm text-ink-800">
          <Link href="/" className="text-secondary-500 no-underline hover:underline">
            Accueil
          </Link>
          {trail.map((crumb, index) => (
            <span key={crumb.label} className="flex items-center gap-1.5">
              <span aria-hidden="true" className="text-ink-900">/</span>
              {index === trail.length - 1 || !crumb.href ? (
                <span aria-current="page" className="text-ink-500">
                  {crumb.label}
                </span>
              ) : (
                <Link href={crumb.href} className="text-secondary-500 no-underline hover:underline">
                  {crumb.label}
                </Link>
              )}
            </span>
          ))}
        </nav>
        <div className="mt-7 flex items-center gap-2.5">
          <span className="h-[3px] w-7 bg-accent-yellow-500" />
          <span className="text-[13px] font-bold uppercase tracking-wide text-accent-green-500">{eyebrow}</span>
        </div>
        <h1 className="mt-3 max-w-[900px] font-serif text-[clamp(32px,5vw,52px)] font-semibold leading-[1.1] text-primary-500">
          {title}
        </h1>
        <p className="mt-4 max-w-[760px] text-[clamp(17px,1.6vw,19px)] leading-relaxed text-ink-600">{intro}</p>
      </div>
    </section>
  );
}
