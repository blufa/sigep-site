/** Photos de démonstration reprises telles quelles des maquettes (projet-document-sniesm/*.dc.html)
 * — à remplacer par de vraies photos de l'institution une fois disponibles (via les champs image
 * des pages/entités concernées dans l'admin). Jamais utilisées pour le portrait d'une personne
 * nommée (ex. message du directeur) — uniquement pour des illustrations génériques (bâtiments,
 * chantiers, équipes au travail). */
export function unsplash(id: string, width = 1200): string {
  return `https://images.unsplash.com/photo-${id}?w=${width}&q=80&auto=format&fit=crop`;
}

export const STOCK_IMAGES = {
  heroHome: unsplash("1497375638960-ca368c7231e4", 2000),
  quiSommesNous: unsplash("1541888946425-d81bb19240f5"),
  domainInfrastructures: unsplash("1504307651254-35680f356dfd"),
  domainEquipements: unsplash("1580582932707-520aed937b7b"),
  domainMaintenance: unsplash("1621905252507-b35492cc74b4"),
  aProposBatiment: unsplash("1613896527026-f195d5c818ed"),
};
