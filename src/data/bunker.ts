/* =====================================================================
   DONNÉES DU RESTAURANT : modifiez ce fichier pour changer les textes,
   le menu, les événements et les photos. Tout le reste s'adapte.
   ===================================================================== */

/** Lien de réservation WhatsApp utilisé par tous les boutons « Réserver ». */
export const WHATSAPP_URL =
  "https://wa.me/2250141808556?text=Bonjour%20Bunker%2C%20je%20souhaite%20r%C3%A9server%20une%20table";

export const SOCIALS = {
  tiktok: "https://www.tiktok.com/@bunkerfitness.abidjan",
  instagram: "https://www.instagram.com/bunker_fitness_spa/",
};

/** Miniature Wikimedia Commons (photos temporaires, à remplacer). */
const wm = (path: string, file: string, w: 500 | 960 | 1920 = 960) =>
  `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${file}/${w}px-${file}`;

/** À REMPLACER : mettez ici les vraies photos du restaurant (ex. "/img/salle.jpg"). */
export const PHOTOS = {
  /** En-tête : stade illuminé (temporaire). À remplacer par une vraie soirée match au Bunker. */
  heroMatch: wm("8/82", "Olympic_Stadium_%287724386874%29.jpg"),
  cocktailEvening: wm("f/fe", "Cafe_noah%27s%2C_Cocktail_am_Abend_%2810584430763%29.jpg"),
  lounge: wm("f/f7", "Hard_Days_Night_Hotel%2C_Lounge_Bar_2%2C_Liverpool_2009.jpg"),
  grillAvocado: wm("e/ee", "Dinner_plate_with_grilled_meat_avocado_and_red_wine.jpg"),
  attiekeThon: wm("3/32", "Atti%C3%A9k%C3%A9_poisson_thon_01.jpg"),
  dj: wm("5/5d", "Tresor_Nightclub_Berlin_DJ_Beatmatching.jpg"),
  stadium: wm("8/82", "Olympic_Stadium_%287724386874%29.jpg"),
};

export type Dish = {
  nom: string;
  categorie: "Grillades" | "Ivoirien" | "Burgers" | "Cocktails";
  description: string;
  prix: number;
  img: string;
};

/** MENU : prix indicatifs – exemple à confirmer avec le restaurant. */
export const MENU: Dish[] = [
  { nom: "Grillade mixte Bunker", categorie: "Grillades", description: "Bœuf et poulet grillés, frites maison, crudités fraîches.", prix: 9500,
    img: wm("a/a8", "Delicious_plate_of_grilled_meat_served_with_crispy_fries_and_fresh_vegetables_on_a_wooden_table.jpg", 500) },
  { nom: "Attiéké poisson braisé", categorie: "Ivoirien", description: "Poisson braisé entier, attiéké, alloco et piment frais.", prix: 7000,
    img: wm("c/c6", "Attiek%C3%A9_Poisson_alloko.jpg", 500) },
  { nom: "Riz sauté, alloco & bœuf", categorie: "Ivoirien", description: "Riz sauté aux légumes, alloco doré, bœuf mijoté.", prix: 6000,
    img: wm("9/9a", "African_Fried_Rice_with_Fried_Plantain_and_Beef.jpg", 500) },
  { nom: "Burger Bunker", categorie: "Burgers", description: "Steak haché, cheddar fondu, oignons caramélisés, frites.", prix: 6500,
    img: wm("7/7f", "Hamburger_club_with_French_fries_-_Massachusetts.jpg", 500) },
  { nom: "Brochettes de bœuf pimentées", categorie: "Grillades", description: "Bœuf mariné, piments verts et rouges, sauce maison.", prix: 5000,
    img: wm("0/09", "Grilled_meat_served_on_a_black_plate_with_green_and_red_chilies.jpg", 500) },
  { nom: "Cocktail signature Golgotha", categorie: "Cocktails", description: "Recette du bar, servie sur glace avec zeste d'orange.", prix: 5500,
    img: wm("a/a0", "Old_Fashioned_Cocktail_Hilton_London_Syon_Park_%2855775610%29.jpeg", 500) },
];

/** Événements : exemples, à remplacer par le vrai programme. */
export const EVENTS = [
  { titre: "Ligue des champions", quand: "Mardi & mercredi · 21h00", texte: "Les soirées européennes sur grand écran, menu grillades et boissons fraîches à la table." },
  { titre: "CAN : allez les Éléphants", quand: "Chaque match des Éléphants", texte: "Maillots orange, vert et blanc bienvenus. Ambiance de stade et attiéké poisson pour célébrer." },
  { titre: "Soirée DJ lounge", quand: "Samedi · dès 22h00", texte: "Après les matchs du week-end, le DJ prend le relais : afro, coupé-décalé et cocktails signature." },
];

export const PHOTO_CREDITS =
  "Photos temporaires (Wikimedia Commons) à remplacer par celles du restaurant : Ben Sutherland, Dirk Vorderstraße, 37Hz, Shixart1985, Globalgab, The Department for Culture, Media and Sport, Angie Linder (CC BY 2.0 / CC BY-SA 2.0) ; Aboukam, Mognissan (CC BY-SA 4.0) ; Jack Oughton (CC BY-SA 3.0) ; Daderot (CC0).";

export const formatFcfa = (n: number) => `${n.toLocaleString("fr-FR").replace(/[  ]/g, " ")} FCFA`;
