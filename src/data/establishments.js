import realMap from './mellita-real-map.json';

const CATALOG_TEMPLATES = [
  // 8 Vrais POIs OSM en priorité
  {
    id: 'est-1',
    name: 'École Primaire de Mellita',
    category: 'Éducation',
    color: 0x075b67,
    x: -299.4,
    z: 32.9,
    description: 'École primaire officielle de Mellita (المدرسة الابتدائية مليتة) sur l’île El Gharbi.',
    services: ['Inscription scolaire', 'Bibliothèque jeunesse', 'Activités éducatives'],
    products: [
      { name: 'Kit fournitures scolaires', price: 35 },
      { name: 'Livre Histoire de Kerkennah', price: 25 },
      { name: 'Don soutien éducatif', price: 100 }
    ]
  },
  {
    id: 'est-2',
    name: 'Hôpital / Dispensaire de Mellita',
    category: 'Santé',
    color: 0x16a34a,
    x: -287.4,
    z: -44.0,
    description: 'Centre de Santé de Base (مستوصف مليتة) assurant les soins et urgences de proximité.',
    services: ['Soins infirmiers', 'Urgences légères', 'Vaccinations & suivi'],
    products: [
      { name: 'Consultation générale', price: 30 },
      { name: 'Trousse premiers secours', price: 50 },
      { name: 'Bilan tension & vitamines', price: 45 }
    ]
  },
  {
    id: 'est-3',
    name: 'La Poste de Mellita (3015)',
    category: 'Services Publics',
    color: 0xfacc15,
    x: 137.1,
    z: -10.3,
    description: 'Bureau de Poste officiel de Mellita (مكتب بريد مليتة 3015) : mandats, colis et e-DINAR.',
    services: ['Envoi de colis', 'Cartes postales & timbres', 'Transferts & e-DINAR'],
    products: [
      { name: 'Carnet 5 cartes postales Kerkennah', price: 12 },
      { name: 'Envoi colis express Sfax', price: 25 },
      { name: 'Recharge carte e-DINAR', price: 50 }
    ]
  },
  {
    id: 'est-4',
    name: 'Épicerie & Commerce du Centre',
    category: 'Épicerie',
    color: 0xd97757,
    x: -143.1,
    z: -11.7,
    description: 'Épicerie centrale de Mellita avec produits frais, pain chaud et articles du quotidien.',
    services: ['Alimentation générale', 'Produits locaux', 'Livraison village'],
    products: [
      { name: 'Pain tabouna chaud', price: 5 },
      { name: 'Huile d’olive de Kerkennah (1L)', price: 28 },
      { name: 'Pack eau & jus frais', price: 12 }
    ]
  },
  {
    id: 'est-5',
    name: 'Magasin Le Bon Prix — Mellita',
    category: 'Épicerie',
    color: 0xf59e0b,
    x: 217.8,
    z: 140.5,
    description: 'Supérette complète du sud-est de Mellita : alimentation, légumes et produits ménagers.',
    services: ['Supermarché', 'Fruits & légumes', 'Épicerie fine'],
    products: [
      { name: 'Panier courses complet', price: 75 },
      { name: 'Dattes Rotbi (1 kg)', price: 22 },
      { name: 'Épices couscous kerkennien', price: 18 }
    ]
  },
  {
    id: 'est-6',
    name: 'Café Salah — Mellita',
    category: 'Café & Resto',
    color: 0x20a6a0,
    x: 42.2,
    z: -56.6,
    description: 'Café traditionnel emblématique de Mellita (مقهي صلاح), point de rencontre des habitants.',
    services: ['Terrasse ombragée', 'Thé & café turc', 'Wi-Fi visiteur'],
    products: [
      { name: 'Thé à la menthe aux pignons', price: 8 },
      { name: 'Café turc & eau fraîche', price: 6 },
      { name: 'Citronnade maison', price: 7 }
    ]
  },
  {
    id: 'est-7',
    name: 'Café Wajdi Brayek',
    category: 'Café & Resto',
    color: 0x20a6a0,
    x: -213.0,
    z: -46.8,
    description: 'Café convivial à proximité du centre-ouest de Mellita.',
    services: ['Boissons chaudes & froides', 'Petit-déjeuner', 'Espace détente'],
    products: [
      { name: 'Petit-déjeuner kerkennien', price: 18 },
      { name: 'Cappuccino & croissant', price: 10 },
      { name: 'Jus d’orange pressé', price: 8 }
    ]
  },
  {
    id: 'est-8',
    name: 'Banque UIB Mellita',
    category: 'Banque & Services',
    color: 0x1d4ed8,
    x: 273.6,
    z: -92.4,
    description: 'Agence bancaire et distributeur automatique (الاتحاد الدولي للبنوك) à Mellita.',
    services: ['Retrait DAB 24/7', 'Change de devises', 'Conseil financier'],
    products: [
      { name: 'Carnet chèques voyageur', price: 15 },
      { name: 'Assurance séjour île', price: 40 },
      { name: 'Frais ouverture dossier pro', price: 60 }
    ]
  },
  {
    id: 'est-9',
    name: 'Grande Mosquée de Mellita',
    category: 'Patrimoine',
    color: 0x075b67,
    x: -214.5,
    z: -263.3,
    description: 'Lieu de prière et monument architectural au minaret carré blanc de Mellita.',
    services: ['Visite cour extérieure', 'Patrimoine religieux', 'Point d’eau'],
    products: [
      { name: 'Don entretien mosquée', price: 50 },
      { name: 'Livret architecture Kerkennah', price: 15 }
    ]
  }
];

const EXTRA_ESTABLISHMENTS = [
  { name: 'Épicerie El Baraka', category: 'Épicerie', color: 0xd97757, services: ['Alimentation', 'Pain frais', 'Boissons'], products: [{ name: 'Sac provisions', price: 32 }, { name: 'Fromage & olives', price: 16 }, { name: 'Boisson fraîche', price: 4 }] },
  { name: 'Épicerie El Gharbi', category: 'Épicerie', color: 0xd97757, services: ['Produits du terroir', 'Légumes', 'Épices'], products: [{ name: 'Panier légumes bio', price: 25 }, { name: 'Harissa artisanale', price: 12 }, { name: 'Figues séchées', price: 20 }] },
  { name: 'Boulangerie Tabouna Mellita', category: 'Boulangerie', color: 0xf59e0b, services: ['Pain tabouna', 'Mlawi chaud', 'Pâtisserie'], products: [{ name: 'Lot 3 pains tabouna', price: 9 }, { name: 'Mlawi huile d’olive', price: 7 }, { name: 'Plateau makroudh', price: 24 }] },
  { name: 'Pharmacie de Mellita', category: 'Santé', color: 0x16a34a, services: ['Médicaments', 'Parapharmacie', 'Conseil santé'], products: [{ name: 'Crème solaire SPF50', price: 38 }, { name: 'Spray anti-moustiques', price: 18 }, { name: 'Vitamines C', price: 22 }] },
  { name: 'Poissonnerie du Port El Gharbi', category: 'Produits Mer', color: 0x0284c7, services: ['Poisson frais du jour', 'Poulpe de Kerkennah', 'Nettoyage'], products: [{ name: 'Poulpe frais (1 kg)', price: 42 }, { name: 'Daurades royales', price: 38 }, { name: 'Crevettes du golfe', price: 55 }] },
  { name: 'Restaurant Le Poulpe d’Or', category: 'Café & Resto', color: 0x20a6a0, services: ['Couscous au poulpe', 'Grillades mer', 'Sur place / Emporter'], products: [{ name: 'Couscous au poulpe', price: 34 }, { name: 'Poisson grillé complet', price: 30 }, { name: 'Salade poulpe & câpres', price: 18 }] },
  { name: 'Atelier Vannerie & Alfa', category: 'Artisanat', color: 0xb45309, services: ['Tressage main', 'Souvenirs', 'Ateliers découverte'], products: [{ name: 'Couffin de Mellita', price: 65 }, { name: 'Chapeau de paille', price: 35 }, { name: 'Nasse décorative', price: 48 }] },
  { name: 'Huilerie Traditionnelle El Gharbi', category: 'Terroir', color: 0x65a30d, services: ['Dégustation', 'Pressage à froid', 'Bidons 1L–5L'], products: [{ name: 'Bouteille Huile Bio 1L', price: 30 }, { name: 'Bidon Huile 5L', price: 135 }, { name: 'Savon à l’huile d’olive', price: 10 }] },
  { name: 'Location Vélos Électriques Mellita', category: 'Mobilité', color: 0x0ea5e9, services: ['Vélos électriques', 'Casques inclus', 'Carte pistes'], products: [{ name: 'Location vélo 2h', price: 25 }, { name: 'Location vélo journée', price: 55 }, { name: 'Circuit guidé El Gharbi', price: 75 }] },
  { name: 'Maison d’Hôtes Dar Mellita', category: 'Hébergement', color: 0x075b67, services: ['Chambres climatisées', 'Petit-déjeuner', 'Patio calme'], products: [{ name: 'Nuitée chambre double', price: 180 }, { name: 'Accès journée & déjeuner', price: 65 }, { name: 'Atelier cuisine locale', price: 55 }] },
  { name: 'Épicerie Sidi Youssef Route', category: 'Épicerie', color: 0xd97757, services: ['Dépannage 7j/7', 'Glaces', 'Snacking'], products: [{ name: 'Pack pique-nique plage', price: 28 }, { name: 'Glace artisanale', price: 6 }, { name: 'Eau minérale (pack 6)', price: 10 }] },
  { name: 'Épicerie El Amal', category: 'Épicerie', color: 0xd97757, services: ['Fruits frais', 'Produits laitiers', 'Épicerie'], products: [{ name: 'Pastèque de saison', price: 14 }, { name: 'Yaourts & lait frais', price: 11 }, { name: 'Confiture figues', price: 16 }] },
  { name: 'Boucherie & Volaille Mellita', category: 'Alimentation', color: 0xdc2626, services: ['Viande fraîche', 'Préparation grillades', 'Commande'], products: [{ name: 'Brochettes marinées', price: 36 }, { name: 'Poulet fermier', price: 28 }, { name: 'Merguez maison', price: 24 }] },
  { name: 'Pâtisserie Les Palmiers', category: 'Boulangerie', color: 0xf59e0b, services: ['Pâtisserie tunisienne', 'Gâteaux aux dattes', 'Coffrets'], products: [{ name: 'Coffret baklawa', price: 45 }, { name: 'Biscuits dattes & orge', price: 18 }, { name: 'Bambalouni chaud', price: 5 }] },
  { name: 'Coiffeur & Barbier du Centre', category: 'Services', color: 0x6366f1, services: ['Coupe homme', 'Barbe traditionnelle', 'Soins'], products: [{ name: 'Coupe + barbe', price: 20 }, { name: 'Coupe express', price: 12 }, { name: 'Soin visage', price: 25 }] },
  { name: 'Salon de Beauté Yasmine', category: 'Services', color: 0xec4899, services: ['Coiffure', 'Soins naturels', 'Henné'], products: [{ name: 'Soin huile figue de barbarie', price: 45 }, { name: 'Tatouage henné traditionnel', price: 25 }, { name: 'Brushing', price: 30 }] },
  { name: 'Quincaillerie & Bricolage Mellita', category: 'Commerce', color: 0x475569, services: ['Outillage', 'Plomberie', 'Matériel pêche'], products: [{ name: 'Kit hameçons & fil', price: 22 }, { name: 'Lampe solaire portable', price: 45 }, { name: 'Boîte à outils', price: 60 }] },
  { name: 'Librairie & Papeterie El Gharbi', category: 'Commerce', color: 0x8b5cf6, services: ['Livres', 'Fournitures', 'Photocopies'], products: [{ name: 'Carte papier de Kerkennah', price: 12 }, { name: 'Carnet de voyage', price: 18 }, { name: 'Stylo & bloc-notes', price: 8 }] },
  { name: 'Garage & Réparation Scooters', category: 'Mobilité', color: 0x334155, services: ['Mécanique', 'Pneus', 'Dépannage'], products: [{ name: 'Révision vélo/scooter', price: 35 }, { name: 'Réparation crevaison', price: 15 }, { name: 'Lavage écologique', price: 20 }] },
  { name: 'Station Carburant & Gaz Mellita', category: 'Mobilité', color: 0xea580c, services: ['Carburant', 'Bouteilles gaz', 'Pression pneus'], products: [{ name: 'Plein essence scooter', price: 25 }, { name: 'Plein voiture', price: 95 }, { name: 'Bouteille gaz domestique', price: 18 }] },
  { name: 'Boutique Télécom & Cartes SIM', category: 'Services', color: 0x2563eb, services: ['Cartes SIM 4G/5G', 'Recharges', 'Accessoires'], products: [{ name: 'Carte SIM Touriste 20 Go', price: 35 }, { name: 'Câble USB-C rapide', price: 18 }, { name: 'Batterie externe', price: 65 }] },
  { name: 'Pressing & Blanchisserie Mellita', category: 'Services', color: 0x06b6d4, services: ['Lavage express', 'Repassage', 'Linge maison'], products: [{ name: 'Panier linge 5 kg', price: 22 }, { name: 'Repassage 5 pièces', price: 15 }, { name: 'Nettoyage express 2h', price: 30 }] },
  { name: 'Gargote El Nakhla', category: 'Café & Resto', color: 0x20a6a0, services: ['Plats du jour', 'Kafteji', 'Sandwichs thon'], products: [{ name: 'Assiette kafteji', price: 12 }, { name: 'Sandwich thon & harissa', price: 8 }, { name: 'Brik à l’œuf', price: 5 }] },
  { name: 'Glacier & Jus Frais Kerkennah', category: 'Café & Resto', color: 0xec4899, services: ['Glaces maison', 'Jus de figue', 'Smoothies'], products: [{ name: 'Coupe 3 boules', price: 12 }, { name: 'Jus frais du jour', price: 9 }, { name: 'Crêpe miel & amandes', price: 14 }] },
  { name: 'Épicerie Nord Mellita', category: 'Épicerie', color: 0xd97757, services: ['Alimentation', 'Boissons', 'Épices'], products: [{ name: 'Panier petit-déjeuner', price: 22 }, { name: 'Thon en bocal local', price: 16 }, { name: 'Pain & fromage', price: 9 }] },
  { name: 'Épicerie Sud Plage', category: 'Épicerie', color: 0xd97757, services: ['Articles plage', 'Eau glacée', 'Snacks'], products: [{ name: 'Parasol de plage', price: 45 }, { name: 'Masque & tuba snorkeling', price: 55 }, { name: 'Pack boissons fraîches', price: 12 }] },
  { name: 'Miellerie & Plantes Aromatiques', category: 'Terroir', color: 0xca8a04, services: ['Miel de thym', 'Tisanes', 'Huiles essentielles'], products: [{ name: 'Pot miel de Kerkennah', price: 48 }, { name: 'Tisane romarin & thym', price: 14 }, { name: 'Huile essentielle romarin', price: 32 }] },
  { name: 'Coopérative Poulpe Séché', category: 'Produits Mer', color: 0x0284c7, services: ['Poulpe séché', 'Conserves marines', 'Emballage voyage'], products: [{ name: 'Poulpe séché traditionnel', price: 58 }, { name: 'Bocal poisson huile olive', price: 28 }, { name: 'Fleur de sel de Kerkennah', price: 12 }] },
  { name: 'Boutique Mode & Foutas', category: 'Artisanat', color: 0x0ea5e9, services: ['Foutas coton', 'Tenues été', 'Sacs plage'], products: [{ name: 'Fouta Kerkennah', price: 35 }, { name: 'Tote bag brodé', price: 22 }, { name: 'Tunique lin été', price: 75 }] },
  { name: 'Atelier Poterie & Gargoulettes', category: 'Artisanat', color: 0xb45309, services: ['Poterie argile', 'Gargoulettes poulpe', 'Initiation'], products: [{ name: 'Gargoulette décorative', price: 32 }, { name: 'Assiette céramique peinte', price: 28 }, { name: 'Atelier poterie 1h', price: 45 }] },
  { name: 'Agence Excursions Flouka', category: 'Tourisme', color: 0x075b67, services: ['Sorties en mer', 'Pêche Charfiya', 'Coucher soleil'], products: [{ name: 'Balade flouka 2h', price: 75 }, { name: 'Découverte Charfiya UNESCO', price: 65 }, { name: 'Sortie coucher de soleil', price: 85 }] },
  { name: 'Club Kayak & Paddle Mellita', category: 'Tourisme', color: 0x0284c7, services: ['Kayak mer', 'Stand-up paddle', 'Gilets fournis'], products: [{ name: 'Location kayak 1h', price: 35 }, { name: 'Location paddle 1h', price: 30 }, { name: 'Sortie guidée lagon', price: 60 }] },
  { name: 'Villa Vacances Les Oliviers', category: 'Hébergement', color: 0x075b67, services: ['Location semaine', 'Jardin', 'Barbecue'], products: [{ name: 'Nuitée villa famille', price: 260 }, { name: 'Forfait week-end 2 nuits', price: 480 }, { name: 'Panier accueil terroir', price: 40 }] },
  { name: 'Appartements Vue Mer El Gharbi', category: 'Hébergement', color: 0x075b67, services: ['Studios équipés', 'Wi-Fi fibre', 'Télétravail'], products: [{ name: 'Nuitée studio', price: 120 }, { name: 'Pass télétravail journée', price: 25 }, { name: 'Petit-déjeuner livré', price: 18 }] },
  { name: 'Espace Coworking Mellita Digital', category: 'Services', color: 0x4f46e5, services: ['Fibre optique', 'Bureaux climatisés', 'Salle réunion'], products: [{ name: 'Pass journée coworking', price: 25 }, { name: 'Pass semaine', price: 110 }, { name: 'Café illimité + impression', price: 12 }] },
  { name: 'Cabinet Vétérinaire & Animaux', category: 'Santé', color: 0x16a34a, services: ['Soins animaux', 'Aliments', 'Conseils'], products: [{ name: 'Croquettes sac 2 kg', price: 24 }, { name: 'Consultation animale', price: 35 }, { name: 'Collier antiparasitaire', price: 18 }] },
  { name: 'Marché Fruits & Légumes Mellita', category: 'Alimentation', color: 0x65a30d, services: ['Producteurs locaux', 'Herbes fraîches', 'Vrac'], products: [{ name: 'Panier fruits de saison', price: 22 }, { name: 'Botte fenouil & menthe', price: 6 }, { name: 'Caisse tomates & poivrons', price: 18 }] },
  { name: 'Atelier Couture & Retouches', category: 'Artisanat', color: 0xdb2777, services: ['Retouches rapides', 'Vêtements traditionnels', 'Broderie'], products: [{ name: 'Retouche express', price: 15 }, { name: 'Écharpe brodée main', price: 38 }, { name: 'Coussin artisanal', price: 30 }] },
  { name: 'Menuiserie Bois & Barques', category: 'Artisanat', color: 0x92400e, services: ['Entretien barques', 'Mobilier bois', 'Sur mesure'], products: [{ name: 'Maquette flouka en bois', price: 55 }, { name: 'Tabouret bois d’olivier', price: 70 }, { name: 'Planche à découper olivier', price: 32 }] },
  { name: 'Club Sportif & Fitness Mellita', category: 'Sport', color: 0xe11d48, services: ['Musculation', 'Yoga plage', 'Coaching'], products: [{ name: 'Séance fitness', price: 15 }, { name: 'Cours yoga coucher soleil', price: 25 }, { name: 'Abonnement mois', price: 90 }] },
  { name: 'Taxis & Navettes Port Sidi Youssef', category: 'Mobilité', color: 0xeab308, services: ['Transfert bac SONOTRAK', 'Tour de l’île', '24/7'], products: [{ name: 'Course Mellita ↔ Sidi Youssef', price: 18 }, { name: 'Course Mellita ↔ Remla', price: 22 }, { name: 'Tour complet 2 îles', price: 120 }] }
];

// Pick 41 well-spread real building positions from mellita-real-map.json avoiding duplicates
const usedPoints = CATALOG_TEMPLATES.map((e) => ({ x: e.x, z: e.z }));
const candidateBuildings = (realMap.buildings || []).filter(
  (b) => Math.abs(b.x) < 420 && Math.abs(b.z) < 340
);

const generatedExtra = [];
let step = Math.max(1, Math.floor(candidateBuildings.length / (EXTRA_ESTABLISHMENTS.length + 10)));
let idx = 0;

for (let i = 0; i < EXTRA_ESTABLISHMENTS.length; i++) {
  const tpl = EXTRA_ESTABLISHMENTS[i];
  let chosen = null;
  let tries = 0;
  while (tries < candidateBuildings.length) {
    const b = candidateBuildings[(idx * step + tries) % candidateBuildings.length];
    const tooClose = usedPoints.some((p) => Math.hypot(p.x - b.x, p.z - b.z) < 26);
    if (!tooClose) {
      chosen = b;
      break;
    }
    tries++;
  }
  idx++;
  if (!chosen) {
    chosen = candidateBuildings[(i * 19) % candidateBuildings.length] || { x: (i - 20) * 18, z: (i % 5) * 35 };
  }
  usedPoints.push({ x: chosen.x, z: chosen.z });
  generatedExtra.push({
    id: `est-${CATALOG_TEMPLATES.length + i + 1}`,
    name: tpl.name,
    category: tpl.category,
    color: tpl.color,
    x: chosen.x,
    z: chosen.z,
    description: `${tpl.name} à Mellita (Île El Gharbi, Kerkennah) — services et produits disponibles sur place.`,
    services: tpl.services,
    products: tpl.products
  });
}

export const ESTABLISHMENTS = [...CATALOG_TEMPLATES, ...generatedExtra];
