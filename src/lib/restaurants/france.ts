// France: the big cities with their guide, and the towns that only have Asian buffets in it.
import type { City } from "./regions";

/** Towns where the guide only knows the Asian buffets. Their restaurants are in fr/towns.json. */
const TOWNS = "Achicourt|Agen|Alès|Angoulême|Angoulins|Annecy|Anthy-sur-Léman|Aubenas|Augny|Auxerre|Bastia|Beaucaire|Beauvais|Belfort|Besançon|Boé|Bondy|Bourg-en-Bresse|Carcassonne|Carquefou|Castres|Cernay|Chalezeule|Chalon-sur-Saône|Champs-sur-Marne|Château-Thierry|Chavelot|Chenôve|Clichy|Denain|Draguignan|Dunkerque|Épinal|Épinay-sur-Seine|Esmans|Essey-lès-Nancy|Évreux|Feurs|Flers|Fougères|Gaillard|Geispolsheim|Hauconcourt|Heillecourt|Hérouville-Saint-Clair|La Courneuve|La Gorgue|Lanester|Le Pian-Médoc|Les Mureaux|Lisses|Loison-sous-Lens|Louvroil|Malemort|Marmande|Marsannay-la-Côte|Mauguio|Mayenne|Menton|Montauban|Montigny-le-Bretonneux|Mouilleron-le-Captif|Nîmes|Nogent-sur-Marne|Noisy-le-Grand|Onet-le-Château|Peipin|Perpignan|Perrusson|Petite-Forêt|Rillieux-la-Pape|Rivery|Rochefort|Saint-Avertin|Saint-Bonnet-de-Mure|Saint-Cyr-l'École|Saint-Étienne-du-Rouvray|Saint-Georges-des-Coteaux|Saint-Jean-d'Angély|Saint-Julien-en-Genevois|Saint-Louis|Saint-Martin-d'Hères|Saint-Pierre-des-Corps|Saint-Pierre-du-Mont|Saint-Priest|Saint-Rémy|Saint-Vigor-le-Grand|Saintes|Sallanches|Saran|Thionville|Tours|Valenciennes|Vannes|Vénissieux|Vernouillet|Vezin-le-Coquet|Vierzon|Villefranche-sur-Saône|Villeneuve-la-Garenne|Viry-Châtillon|Wattignies|Wittenheim|Yzeure".split("|");
export const frSlug = (name: string) => name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/[^a-z0-9]+/g, "-");
/** "à Lyon", "au Mans", "aux Mureaux" */
const at = (name: string) => (/^Le /.test(name) ? `au ${name.slice(3)}` : /^Les /.test(name) ? `aux ${name.slice(4)}` : `à ${name}`);

/** The arrondissements of Paris, "13e-arrondissement". */
const PARIS: NonNullable<City["districts"]> = Object.fromEntries(
  Array.from({ length: 20 }, (_, i) => {
    const n = i + 1;
    const fr = `${n === 1 ? "1er" : `${n}e`} arrondissement`;
    const en = `${n}${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"} arrondissement`;
    return [frSlug(fr), { name: { fr, en, vi: `Quận ${n}` }, in: { fr: `dans le ${fr} de Paris`, en: `in the ${en} of Paris`, vi: `ở quận ${n}, Paris` } }];
  }),
);

export const FR_CITIES: Record<string, City> = {
  paris: { name: "Paris", in: { fr: "à Paris" }, districts: PARIS },
  ...Object.fromEntries(["Lyon", "Toulouse", "Bordeaux", "Nice", "Lille", "Marseille", "Nantes", "Strasbourg", "Montpellier", "Grenoble"].map((name) => [frSlug(name), { name, in: { fr: at(name) } }])),
  ...Object.fromEntries(TOWNS.map((name) => [frSlug(name), { name, in: { fr: at(name) }, town: true }])),
};
