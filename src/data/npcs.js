export const INITIAL_BALANCE = 10000;

export const DEFAULT_NPCS = [
  {
    id: 'peintre',
    name: 'Sami (Peintre)',
    role: 'Artiste Peintre — Centre de Mellita',
    position: { x: -143.1, z: -1.5 },
    shirtColor: 0xd97757,
    pantsColor: 0x334155,
    hatColor: 0xfef3c7,
    status: 'Ouvert',
    greeting:
      'Bonjour ! Je suis Sami, artiste peintre à Mellita. Je peins les couchers de soleil, les maisons blanches et la mer de Kerkennah.',
    offers: [
      { id: 'p1', name: 'Tableau Coucher de soleil Kerkennah', price: 120 },
      { id: 'p2', name: 'Portrait personnalisé', price: 85 },
      { id: 'p3', name: 'Atelier peinture (1h)', price: 45 }
    ]
  },
  {
    id: 'marin',
    name: 'Ammi Salah (Marin)',
    role: 'Marin-Pêcheur — Mellita / El Gharbi',
    position: { x: 42.2, z: -45.0 },
    shirtColor: 0x075b67,
    pantsColor: 0x1e293b,
    hatColor: 0xe7d6b5,
    status: 'Ouvert',
    greeting:
      'Marhaba ! Je suis Ammi Salah, marin de Kerkennah. Je propose des sorties en flouka, de la pêche traditionnelle et du poisson frais.',
    offers: [
      { id: 'm1', name: 'Excursion en barque flouka (2h)', price: 75 },
      { id: 'm2', name: 'Poulpe frais de Kerkennah (1 kg)', price: 42 },
      { id: 'm3', name: 'Initiation pêche à la Charfiya', price: 60 }
    ]
  },
  {
    id: 'medecin',
    name: 'Dr. Nadia (Médecin)',
    role: 'Médecin — Hôpital / Dispensaire de Mellita',
    position: { x: -287.4, z: -33.5 },
    shirtColor: 0xffffff,
    pantsColor: 0x16a34a,
    hatColor: 0xffffff,
    status: 'Ouvert',
    greeting:
      'Bonjour ! Je suis Dr. Nadia à l’Hôpital / Dispensaire de Mellita. Je veille sur la santé des habitants et des visiteurs.',
    offers: [
      { id: 'd1', name: 'Consultation médicale', price: 35 },
      { id: 'd2', name: 'Trousse de premiers secours', price: 50 },
      { id: 'd3', name: 'Bilan de santé complet', price: 90 }
    ]
  },
  {
    id: 'prof1',
    name: 'Prof. Ali (Professeur)',
    role: 'Professeur — École Primaire de Mellita',
    position: { x: -302.5, z: 42.5 },
    shirtColor: 0x0ea5e9,
    pantsColor: 0x1e293b,
    hatColor: 0xf8f6ef,
    status: 'Ouvert',
    greeting:
      'Bienvenue à l’École de Mellita ! Je suis Professeur Ali. Je donne des cours de langues, de soutien scolaire et je partage l’histoire de Kerkennah.',
    offers: [
      { id: 'a1', name: 'Cours d’arabe / français (1h)', price: 40 },
      { id: 'a2', name: 'Guide historique Cercina & Mellita', price: 25 },
      { id: 'a3', name: 'Soutien scolaire individuel', price: 35 }
    ]
  },
  {
    id: 'prof2',
    name: 'Prof. Sonia (Professeure)',
    role: 'Professeure — École Primaire de Mellita',
    position: { x: -295.5, z: 42.5 },
    shirtColor: 0x8b5cf6,
    pantsColor: 0x1e293b,
    hatColor: 0xf8f6ef,
    status: 'Ouvert',
    greeting:
      'Bonjour ! Je suis Professeure Sonia à l’École de Mellita. J’enseigne les sciences, l’écologie marine de Kerkennah et l’informatique.',
    offers: [
      { id: 's1', name: 'Atelier écologie marine & posidonie', price: 35 },
      { id: 's2', name: 'Cours initiation informatique (1h)', price: 45 },
      { id: 's3', name: 'Cahier pédagogique de l’île', price: 20 }
    ]
  }
];
