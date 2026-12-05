import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "@/components/content/contact-form";
import { getSitePage } from "@/lib/api/public";

export default async function ContactPage() {
  const infos = await getSitePage("CONTACT_INFOS");

  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="Contacter le SNIESM"
        intro="Pour toute demande d'information, signalement de besoin ou proposition de partenariat, utilisez le formulaire ci-dessous."
        trail={[{ label: "Contact" }]}
      />

      <section
        className="mx-auto grid max-w-7xl gap-12 px-6 py-[clamp(48px,6vw,80px)]"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))" }}
      >
        {infos?.body ? (
          <div>
            <h2 className="m-0 font-serif text-[28px] font-semibold text-primary-500">Coordonnées</h2>
            <p className="mt-4 whitespace-pre-line text-[17px] leading-relaxed text-ink-600">{infos.body}</p>
          </div>
        ) : null}

        <div style={{ gridColumn: "span 2" }}>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
