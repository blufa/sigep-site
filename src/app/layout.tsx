import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { Toaster } from "sonner";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { getOrganization } from "@/lib/api/public";
import "./globals.css";

const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans" });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif" });

export const metadata: Metadata = {
  title: "SNIESM — Service National des Infrastructures, Équipements Scolaires et Maintenance",
  description:
    "Le SNIESM planifie, réalise et suit les travaux d'infrastructures et d'équipements des établissements scolaires de la République de Guinée.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const organization = await getOrganization().catch(() => null);
  const ministryName = organization?.ministryName ?? null;

  return (
    <html lang="fr">
      <body className={`${sourceSans.variable} ${sourceSerif.variable} overflow-x-hidden`}>
        <SiteHeader ministryName={ministryName} />
        <main>{children}</main>
        <SiteFooter ministryName={ministryName} />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
