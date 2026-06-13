// Centralized text content for Assounlé Délices

import platBeninois from '../assets/images/plat_beninois.webp';
import amiwoPoulet from '../assets/images/amiwo_poulet.webp';
import platAfricain from '../assets/images/plat_africain.webp';
import platEuropeen from '../assets/images/plat_europeen.webp';
import patisserie from '../assets/images/patisserie.webp';
import jusLocal from '../assets/images/jus_local.webp';
import ustensiles from '../assets/images/ustensiles.webp';

export const navigation = [
  { name: 'Accueil', href: '#accueil' },
  { name: 'Services', href: '#services' },
  { name: 'Menu', href: '#menu' },
  { name: 'La Cheffe', href: '#cheffe' },
  { name: 'Contact', href: '#contact' },
];

export const heroContent = {
  slogan: "C'est si bon !!!",
  subtitle: "Cuisine béninoise, africaine & européenne — Par une Cheffe certifiée",
  ctaPrimary: "Commander maintenant",
  ctaSecondary: "Découvrir le menu",
};

export const services = [
  {
    id: 'restauration',
    title: 'Restauration',
    icon: 'UtensilsCrossed',
    description: 'Une cuisine d\'exception mariant saveurs béninoises, africaines et européennes. Plats diététiques, repas sains & équilibrés préparés au quotidien.',
    details: ['Menus quotidiens', 'Plats diététiques', 'Matières premières fraîches']
  },
  {
    id: 'formation',
    title: 'Formation',
    icon: 'GraduationCap',
    description: 'Formations professionnelles et ateliers de loisirs en cuisine et pâtisserie pour tous les niveaux. Révélez le chef qui sommeille en vous !',
    details: ['Pâtisserie fine', 'Cuisine locale & internationale', 'Certifications professionnelles']
  },
  {
    id: 'vente',
    title: 'Vente d\'ustensiles',
    icon: 'ShoppingBag',
    description: 'Une sélection haut de gamme d\'ustensiles et de matériel de cuisine & pâtisserie de qualité professionnelle, en gros et en détail.',
    details: ['Moules & emporte-pièces', 'Robots & mixeurs', 'Ustensiles de précision']
  }
];

export const menuCategories = [
  { id: 'tous', label: 'Tous' },
  { id: 'beninois', label: 'Béninois' },
  { id: 'africain', label: 'Africains' },
  { id: 'europeen', label: 'Européens' },
  { id: 'patisserie', label: 'Pâtisseries' },
  { id: 'jus', label: 'Jus locaux' }
];

export const menuItems = [
  {
    id: 1,
    name: 'Amiwo au Poulet Bicyclette',
    category: 'beninois',
    label: 'Plat béninois',
    description: 'Amiwo rouge traditionnel cuit à la farine de maïs, servi avec poulet bicyclette braisé et sauce friture piquante.',
    price: '3 500 FCFA',
    image: amiwoPoulet
  },
  {
    id: 2,
    name: 'Igname Pilée (Foufou) Sauce Gombo',
    category: 'beninois',
    label: 'Plat béninois',
    description: 'Igname pilée chaude, douce et élastique, servie avec une sauce gombo fraîche aux crabes et poissons fumés.',
    price: '4 000 FCFA',
    image: platBeninois
  },
  {
    id: 3,
    name: 'Atassi Complet au Poisson Frit',
    category: 'beninois',
    label: 'Plat béninois',
    description: 'Mélange de riz et haricots rouges cuits ensemble, accompagné d\'une friture de tomates aux oignons, poisson frit et œuf bouilli.',
    price: '2 500 FCFA',
    image: platBeninois
  },
  {
    id: 4,
    name: 'Riz Gras / Thiéboudienne Parfumé',
    category: 'africain',
    label: 'Plat africain',
    description: 'Riz cuit dans un bouillon rouge concentré de légumes frais, accompagné de poisson blanc mariné et de légumes fondants.',
    price: '3 000 FCFA',
    image: platAfricain
  },
  {
    id: 5,
    name: 'Mafé de Bœuf à la Sénégalaise',
    category: 'africain',
    label: 'Plat africain',
    description: 'Ragoût de viande de bœuf tendre mijoté dans une sauce onctueuse à base de pâte d\'arachide, servi avec du riz blanc.',
    price: '3 500 FCFA',
    image: platAfricain
  },
  {
    id: 6,
    name: 'Poulet Yassa aux Oignons Caramélisés',
    category: 'africain',
    label: 'Plat africain',
    description: 'Poulet mariné au citron vert, ail, moutarde, puis mijoté longuement dans une généreuse sauce aux oignons fondants.',
    price: '3 500 FCFA',
    image: platAfricain
  },
  {
    id: 7,
    name: 'Filet de Saumon Rôti & Légumes',
    category: 'europeen',
    label: 'Plat européen',
    description: 'Pavé de saumon croustillant sur la peau, accompagné d\'une purée maison à la truffe et légumes glacés au beurre.',
    price: '7 500 FCFA',
    image: platEuropeen
  },
  {
    id: 8,
    name: 'Filet Mignon de Porc Sauce Forestière',
    category: 'europeen',
    label: 'Plat européen',
    description: 'Filet mignon cuit à basse température, nappe d\'une sauce crémeuse aux champignons des bois, accompagné de tagliatelles.',
    price: '6 500 FCFA',
    image: platEuropeen
  },
  {
    id: 9,
    name: 'Pâtes aux Fruits de Mer Frais',
    category: 'europeen',
    label: 'Plat européen',
    description: 'Linguine fraîches sautées à l\'ail et au persil avec calamars, crevettes et moules dans une sauce vin blanc de cuisine.',
    price: '5 500 FCFA',
    image: platEuropeen
  },
  {
    id: 10,
    name: 'Tartelette Gourmande aux Fruits Rouges',
    category: 'patisserie',
    label: 'Pâtisserie',
    description: 'Pâte sablée croustillante pur beurre, crème diplomate à la vanille de Madagascar, framboises et fraises fraîches.',
    price: '2 000 FCFA',
    image: patisserie
  },
  {
    id: 11,
    name: 'Entremets Royal Chocolat & Or',
    category: 'patisserie',
    label: 'Pâtisserie',
    description: 'Biscuit dacquoise noisette, croustillant praliné, mousse au chocolat noir belge 70% et glaçage miroir décoré de feuilles d\'or.',
    price: '3 000 FCFA',
    image: patisserie
  },
  {
    id: 12,
    name: 'Choux Craquelin Praliné Noisette',
    category: 'patisserie',
    label: 'Pâtisserie',
    description: 'Choux croustillants surmontés d\'un craquelin doré, garnis d\'un praliné coulant et d\'une mousseline noisette légère.',
    price: '1 500 FCFA',
    image: patisserie
  },
  {
    id: 13,
    name: 'Jus de Bissap Royal infusé',
    category: 'jus',
    label: 'Jus local',
    description: 'Jus traditionnel de fleurs d\'hibiscus séchées, parfumé à la menthe fraîche, à l\'ananas et à la fleur d\'oranger.',
    price: '1 000 FCFA',
    image: jusLocal
  },
  {
    id: 14,
    name: 'Jus de Baobab (Bouye) au Lait',
    category: 'jus',
    label: 'Jus local',
    description: 'Jus onctueux à base de pulpe de fruit de baobab (pain de singe), adouci au lait et parfumé à la muscade.',
    price: '1 200 FCFA',
    image: jusLocal
  },
  {
    id: 15,
    name: 'Jus de Gingembre Épicé & Menthe',
    category: 'jus',
    label: 'Jus local',
    description: 'Jus énergisant de gingembre frais pressé à froid, relevé au citron vert bio et aux feuilles de menthe fraîches.',
    price: '1 000 FCFA',
    image: jusLocal
  }
];

export const chefBio = {
  badge: "Notre Cheffe",
  title: "Une expertise certifiée, une passion sincère",
  name: "Cheffe Assounlé",
  description: "Passionnée de gastronomie depuis mon plus jeune âge au Bénin, j'ai perfectionné mon art à travers un double parcours de formation nationale et internationale. Mon objectif chez Assounlé Délices est simple : vous faire vivre un voyage culinaire unique, sain, raffiné et profondément ancré dans le respect de nos traditions africaines tout en s'ouvrant aux techniques modernes européennes.",
  certifications: [
    "Certifiée Nationalement (Bénin)",
    "Certifiée Internationalement (Haute Cuisine)",
    "Experte en Nutrition Diététique"
  ],
  stats: [
    { value: '200+', label: 'Plats servis par jour' },
    { value: '50+', label: 'Formations réalisées' },
    { value: '100%', label: 'Passion & authenticité' }
  ]
};

export const statsList = [
  { value: '200+', label: 'Plats servis par jour' },
  { value: '50+', label: 'Formations dispensées' },
  { value: '3', label: 'Cuisines maîtrisées' },
  { value: '★', label: 'Cheffe Doublement Certifiée' }
];

export const deliveryContent = [
  {
    title: '🚚 Livraison à Domicile & Bureau',
    description: 'Savourez vos plats préférés chauds et frais sans bouger ! Nous livrons chez vous ou sur votre lieu de travail à Cotonou et ses environs du lundi au samedi.',
    badge: 'Frais & Rapide'
  },
  {
    title: '🥂 Service Traiteur Événementiel',
    description: 'Mariages, anniversaires, dîners d\'entreprise, réceptions privées... Nous concevons pour vous des menus sur-mesure d\'exception pour impressionner vos convives.',
    badge: 'Sur-Mesure'
  }
];

export const contactDetails = {
  location: "Cotonou, Bénin (Livraison et ateliers sur place)",
  phone: "+229 01 55 00 00 00",
  whatsappNumber: "2290155000000",
  whatsappUrl: "https://wa.me/2290155000000",
  whatsappMessage: "Bonjour Assounlé Délices, je souhaite commander un plat ou me renseigner sur vos formations.",
  hours: [
    { days: "Lundi - Vendredi", time: "08h00 - 20h00" },
    { days: "Samedi", time: "09h00 - 18h00" },
    { days: "Dimanche", time: "Sur commande traiteur uniquement" }
  ],
  socials: {
    facebook: "https://facebook.com/assounledelices",
    instagram: "https://instagram.com/assounledelices",
  }
};
