export const products = [
  // FEMME
  {
    id: 1,
    name: "Type Kayali",
    category: "Femme",
    volume: "50 ml",
    image: "/image/kayali.jpg",
  },
  {
    id: 2,
    name: "Type Libre",
    category: "Femme",
    volume: "50 ml",
    image: "/image/libre.webp",
  },
  {
    id: 3,
    name: "Type La Vie Est Belle",
    category: "Femme",
    volume: "50 ml",
    image: "/image/la-vie-est-belle.png",
  },
  {
    id: 4,
    name: "Type Yara Candy",
    category: "Femme",
    volume: "50 ml",
    image: "/image/yara-candy.png",
  },
  {
    id: 5,
    name: "Type Coco Mademoiselle",
    category: "Femme",
    volume: "50 ml",
    image: "/image/coco-mademoiselle.webp",
  },
  {
    id: 6,
    name: "Type L'Interdit",
    category: "Femme",
    volume: "50 ml",
    image: "/image/linterdit.avif",
  },
  {
    id: 7,
    name: "Type La Belle",
    category: "Femme",
    volume: "50 ml",
    image: "/image/la-belle.webp",
  },
  {
    id: 8,
    name: "Type L'Impératrice",
    category: "Femme",
    volume: "50 ml",
    image: "/image/limperatrice.avif",
  },
  {
    id: 9,
    name: "Type Gucci Bloom",
    category: "Femme",
    volume: "50 ml",
    image: "/image/gucci-bloom.webp",
  },

  // HOMME
  {
    id: 10,
    name: "Type You Intensely",
    category: "Homme",
    volume: "50 ml",
    image: "/image/you-intensely.webp",
  },
  {
    id: 11,
    name: "Type Azzaro Wanted",
    category: "Homme",
    volume: "50 ml",
    image: "/image/azzaro-wanted.png",
  },
  {
    id: 12,
    name: "Type Scandale",
    category: "Homme",
    volume: "50 ml",
    image: "/image/scandal.webp",
  },
  {
    id: 13,
    name: "Type Lacoste Blanc",
    category: "Homme",
    volume: "50 ml",
    image: "/image/lacoste-blanc.avif",
  },
  {
    id: 14,
    name: "Type One Million",
    category: "Homme",
    volume: "50 ml",
    image: "/image/one-million.avif",
  },
  {
    id: 15,
    name: "Type Hugo Boss",
    category: "Homme",
    volume: "50 ml",
    image: "/image/hugo-boss.avif",
  },
  {
    id: 16,
    name: "Type Ultras Male",
    category: "Homme",
    volume: "50 ml",
    image: "/image/ultra-mal.png",
  },
  {
    id: 17,
    name: "Type Club de Nuit",
    category: "Homme",
    volume: "50 ml",
    image: "/image/club-de-nuit.webp",
  },
  {
    id: 18,
    name: "Type Sauvage Dior",
    category: "Homme",
    volume: "50 ml",
    image: "/image/sauvage-dior.webp",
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
