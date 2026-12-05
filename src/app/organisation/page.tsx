import { PageHero } from "@/components/layout/page-hero";
import { contentAssetUrl, listOrgUnits, listTeamMembers } from "@/lib/api/public";
import { OrgUnit } from "@/lib/types/content";

interface OrgUnitTreeNode extends OrgUnit {
  children: OrgUnitTreeNode[];
}

function buildTree(units: OrgUnit[], parentId: number | null): OrgUnitTreeNode[] {
  return units
    .filter((u) => u.parentId === parentId)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((u) => ({ ...u, children: buildTree(units, u.id) }));
}

function OrgUnitNode({ unit, depth }: { unit: OrgUnitTreeNode; depth: number }) {
  return (
    <div style={{ marginLeft: depth * 28 }} className="border-l-2 border-surface-border py-3 pl-5">
      <div className="flex flex-wrap items-baseline gap-2.5">
        <span className="font-semibold text-primary-500">{unit.name}</span>
        {unit.type ? <span className="text-[13px] text-ink-800">{unit.type}</span> : null}
      </div>
      {unit.attributions ? <p className="mt-1.5 max-w-[640px] text-[15px] leading-relaxed text-ink-700">{unit.attributions}</p> : null}
      {unit.children.map((child) => (
        <OrgUnitNode key={child.id} unit={child} depth={depth + 1} />
      ))}
    </div>
  );
}

export default async function OrganisationPage() {
  const [orgUnits, teamMembers] = await Promise.all([listOrgUnits(), listTeamMembers()]);
  const tree = buildTree(orgUnits, null);

  return (
    <div>
      <PageHero
        eyebrow="Le SNIESM"
        title="Organisation"
        intro="L'organigramme et les responsables du Service National des Infrastructures, Équipements Scolaires et Maintenance."
        trail={[{ label: "Le SNIESM" }, { label: "Organisation" }]}
      />

      {tree.length > 0 ? (
        <section className="mx-auto max-w-7xl px-6 py-[clamp(48px,6vw,80px)]">
          <h2 className="m-0 font-serif text-[clamp(26px,3vw,36px)] font-semibold text-primary-500">Organigramme général</h2>
          <div className="mt-8">
            {tree.map((unit) => (
              <OrgUnitNode key={unit.id} unit={unit} depth={0} />
            ))}
          </div>
        </section>
      ) : null}

      {teamMembers.length > 0 ? (
        <section className="bg-surface-50">
          <div className="mx-auto max-w-7xl px-6 py-[clamp(48px,6vw,80px)]">
            <h2 className="m-0 font-serif text-[clamp(26px,3vw,36px)] font-semibold text-primary-500">Les responsables</h2>
            <div className="mt-8 grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))" }}>
              {teamMembers.map((member) => (
                <div key={member.id} className="flex flex-col items-center gap-3 rounded-xl bg-white p-6 text-center">
                  <div className="h-24 w-24 overflow-hidden rounded-full bg-surface-border">
                    {member.photoAssetId ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={contentAssetUrl(member.photoAssetId)} alt={member.name} className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <div>
                    <div className="font-bold text-primary-500">{member.name}</div>
                    {member.role ? <div className="mt-1 text-[14.5px] text-ink-800">{member.role}</div> : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
