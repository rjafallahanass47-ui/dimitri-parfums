export const products = [
  // FEMME
  {
    id: 1,
    name: "Kayali",
    category: "Femme",
    volume: "50 ml",
    image: "/image/kayali.jpg",
  },
  {
    id: 2,
    name: "Libre",
    category: "Femme",
    volume: "50 ml",
    image: "/image/libre.jpg",
  },
  {
    id: 3,
    name: "La Vie Est Belle",
    category: "Femme",
    volume: "50 ml",
    image: "/image/la-vie-est-belle.png",
  },
  {
    id: 4,
    name: "Yara Candy",
    category: "Femme",
    volume: "50 ml",
    image: "/image/yara-candy.jpg",
  },
  {
    id: 5,
    name: "Coco Mademoiselle",
    category: "Femme",
    volume: "50 ml",
    image: "/image/coco-mademoiselle.jpg",
  },
  {
    id: 6,
    name: "L'Interdit",
    category: "Femme",
    volume: "50 ml",
    image: "/image/linterdit.jpg",
  },
  {
    id: 7,
    name: "La Belle",
    category: "Femme",
    volume: "50 ml",
    image: "/image/la-belle.jpg",
  },
  {
    id: 8,
    name: "L'Impératrice",
    category: "Femme",
    volume: "50 ml",
    image: "/image/limperatrice.jpg",
  },
  {
    id: 9,
    name: "Gucci Bloom",
    category: "Femme",
    volume: "50 ml",
    image: "/image/gucci-bloom.jpg",
  },

  // HOMME
  {
    id: 10,
    name: "You Intensely",
    category: "Homme",
    volume: "50 ml",
    image: "/image/you-intensely.jpg",
  },
  {
    id: 11,
    name: "Azzaro Wanted",
    category: "Homme",
    volume: "50 ml",
    image: "/image/azzaro-wanted.jpg",
  },
  {
    id: 12,
    name: "Scandale",
    category: "Homme",
    volume: "50 ml",
    image: "/image/scandal.jpg",
  },
  {
    id: 13,
    name: "Lacoste Blanc",
    category: "Homme",
    volume: "50 ml",
    image: "/image/lacoste-blanc.jpg",
  },
  {
    id: 14,
    name: "One Million",
    category: "Homme",
    volume: "50 ml",
    image: "/image/one-million.jpg",
  },
  {
    id: 15,
    name: "Hugo Boss",
    category: "Homme",
    volume: "50 ml",
    image: "/image/hugo-boss.jpg",
  },
  {
    id: 16,
    name: "Ultras Male",
    category: "Homme",
    volume: "50 ml",
    image: "/image/ultra-mal.jpg",
  },
  {
    id: 17,
    name: "Club de Nuit",
    category: "Homme",
    volume: "50 ml",
    image: "/image/club-de-nuit.jpg",
  },
  {
    id: 18,
    name: "Sauvage Dior",
    category: "Homme",
    volume: "50 ml",
    image: "/image/sauvage-dior.jpg",
  },
];

export const pricing = {
  onePerfume: 50,
  threePerfumes: 140,
  fivePerfumes: 200,
};

export function calculateTotal(quantity) {
  const offers5 = Math.floor(quantity / 5);
  const remainingAfter5 = quantity % 5;

  const offers3 = Math.floor(remainingAfter5 / 3);
  const remaining = remainingAfter5 % 3;

  return offers5 * 200 + offers3 * 140 + remaining * 50;
}
