export interface MenuItem {
  id: string;
  name: string;
  category: 'combos' | 'breakfast-snacks' | 'starters-sides' | 'biriyani' | 'gravies-curries' | 'desserts';
  quantity?: string;
  description?: string;
  dietary?: 'veg' | 'non-veg' | 'vegan';
  isPopular?: boolean;
  isSpecialty?: boolean;
  isFeaturedHome?: boolean;
  includes?: string[];
}

export interface MenuCategory {
  id: MenuItem['category'];
  title: string;
  description: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'combos',
    title: 'Combos',
    description: 'Generous combination meal boxes packed with authentic South Indian dishes.',
  },
  {
    id: 'breakfast-snacks',
    title: 'Breakfast & Snacks',
    description: 'Traditional South Indian tiffin & evening snacks made fresh to order.',
  },
  {
    id: 'starters-sides',
    title: 'Starters & Sides',
    description: 'Crispy, spiced appetizers and rich side starters prepared with aromatic spices.',
  },
  {
    id: 'biriyani',
    title: 'Biriyani',
    description: 'Aromatic dum-cooked biriyani served with freshly prepared raita & egg.',
  },
  {
    id: 'gravies-curries',
    title: 'Gravies & Curries',
    description: 'Homestyle flavorful gravies and curries cooked with fresh ingredients.',
  },
  {
    id: 'desserts',
    title: 'Desserts',
    description: 'Classic Indian sweets handcrafted for a delightful end to your meal.',
  },
];

// Regular Menu Categories (Excludes party combos)
export const REGULAR_MENU_CATEGORIES: MenuCategory[] = MENU_CATEGORIES.filter((cat) => cat.id !== 'combos');


export const MENU_ITEMS: MenuItem[] = [
  // NEW CATEGORY — COMBOS
  {
    id: 'combo-1',
    name: 'Combo 1 — Chicken Combo',
    category: 'combos',
    description: 'Complete meal box with Chicken 65, Chappathi, Veg Kuruma, Chicken Biriyani, Egg, Raita & Sweet.',
    dietary: 'non-veg',
    isFeaturedHome: true,
    isPopular: true,
    includes: [
      'Chicken 65',
      'Chappathi',
      'Veg Kuruma',
      'Chicken Biriyani',
      'Egg',
      'Raita',
      'Sweet',
    ],
  },
  {
    id: 'combo-2',
    name: 'Combo 2 — Veg Combo',
    category: 'combos',
    description: 'Satisfying vegetarian feast featuring Gobi 65, Chappathi, Veg Kuruma, Veg Biriyani, Raita & Sweet.',
    dietary: 'veg',
    isFeaturedHome: true,
    includes: [
      'Gobi 65',
      'Chappathi',
      'Veg Kuruma',
      'Veg Biriyani',
      'Raita',
      'Sweet',
    ],
  },
  {
    id: 'combo-3',
    name: 'Combo 3 — Chicken + Lamb Combo',
    category: 'combos',
    description: 'Rich combo box with Chicken 65, Chappathi, Lamb Gravy / Paneer, Chicken Biriyani, Egg, Raita & Sweet.',
    dietary: 'non-veg',
    isFeaturedHome: true,
    isSpecialty: true,
    includes: [
      'Chicken 65',
      'Chappathi',
      'Lamb Gravy / Paneer',
      'Chicken Biriyani',
      'Egg',
      'Raita',
      'Sweet',
    ],
  },
  {
    id: 'combo-4',
    name: 'Combo 4 — Lamb + Chicken Combo',
    category: 'combos',
    description: 'Flavorful combination box featuring Chicken 65, Lamb Biriyani, Egg, Raita, Brinjal Curry & Sweet.',
    dietary: 'non-veg',
    isFeaturedHome: true,
    includes: [
      'Chicken 65',
      'Lamb Biriyani',
      'Egg',
      'Raita',
      'Brinjal Curry',
      'Sweet',
    ],
  },
  {
    id: 'combo-5',
    name: 'Combo 5 — Lamb + Chicken Combo',
    category: 'combos',
    description: 'Grand combo meal featuring Chicken 65, Chappathi, Chicken Gravy, Lamb Biriyani, Egg, Raita, Brinjal Curry & Sweet.',
    dietary: 'non-veg',
    isFeaturedHome: true,
    isSpecialty: true,
    includes: [
      'Chicken 65',
      'Chappathi',
      'Chicken Gravy',
      'Lamb Biriyani',
      'Egg',
      'Raita',
      'Brinjal Curry',
      'Sweet',
    ],
  },
  // CATEGORY 1 — BREAKFAST & SNACKS
  {
    id: 'bs-1',
    name: 'Medhu / Masal Vada + Coconut Chutney',
    category: 'breakfast-snacks',
    quantity: '4 nos',
    description: 'Crispy lentil vadas served warm with fresh coconut chutney.',
    dietary: 'veg',
    isFeaturedHome: true,
  },
  {
    id: 'bs-2',
    name: 'Samosa',
    category: 'breakfast-snacks',
    quantity: '4 nos',
    description: 'Golden flaky pastry filled with spiced potato and pea filling.',
    dietary: 'veg',
  },
  {
    id: 'bs-3',
    name: 'Sweet / Normal Paniyaram',
    category: 'breakfast-snacks',
    quantity: '8 nos',
    description: 'Soft dumpling pancakes made from fermented batter, served sweet or savory.',
    dietary: 'veg',
  },
  {
    id: 'bs-4',
    name: 'Idly + Sambar + Coconut Chutney',
    category: 'breakfast-snacks',
    quantity: '4 nos',
    description: 'Soft steamed rice cakes served with hot vegetable sambar and coconut chutney.',
    dietary: 'veg',
  },
  {
    id: 'bs-5',
    name: 'Idiyappam + Veg Kuruma / Coconut Milk',
    category: 'breakfast-snacks',
    quantity: '8 nos',
    description: 'Steamed string hoppers served with aromatic veg kuruma or sweet coconut milk.',
    dietary: 'veg',
    isFeaturedHome: true,
  },
  {
    id: 'bs-6',
    name: 'Chappathi / Poori + Veg / Non-Veg Curry',
    category: 'breakfast-snacks',
    quantity: '4 nos',
    description: 'Soft flatbreads or fluffy deep-fried pooris paired with flavorful curry.',
    dietary: 'veg',
  },

  // CATEGORY 2 — STARTERS & SIDES
  {
    id: 'ss-7',
    name: 'Gobi 65',
    category: 'starters-sides',
    quantity: '350 ml',
    description: 'Crispy marinated cauliflower florets tossed with South Indian spices and curry leaves.',
    dietary: 'veg',
    isFeaturedHome: true,
  },
  {
    id: 'ss-8',
    name: 'Chicken Fry (Air Fried Without Oil)',
    category: 'starters-sides',
    quantity: '12 nos',
    description: 'Succulent chicken marinated in spice rub and air-fried without oil for a healthy crunch.',
    dietary: 'non-veg',
    isSpecialty: true,
    isFeaturedHome: true,
  },
  {
    id: 'ss-9',
    name: 'Mutton Sukka',
    category: 'starters-sides',
    quantity: '500 ml',
    description: 'Tender mutton pieces dry roasted with crushed pepper, onions, and traditional spices.',
    dietary: 'non-veg',
    isSpecialty: true,
    isFeaturedHome: true,
  },

  // CATEGORY 3 — BIRIYANI
  {
    id: 'b-10',
    name: 'Veg Biriyani + Raita',
    category: 'biriyani',
    quantity: '1 L',
    description: 'Fragrant basmati rice cooked with fresh garden vegetables, whole spices, and served with cool raita.',
    dietary: 'veg',
  },
  {
    id: 'b-11',
    name: 'Chicken Biriyani + Egg + Raita',
    category: 'biriyani',
    quantity: '1 L',
    description: 'Authentic dum chicken biriyani paired with hard-boiled egg and creamy yogurt raita.',
    dietary: 'non-veg',
    isPopular: true,
    isFeaturedHome: true,
  },
  {
    id: 'b-12',
    name: 'Mutton Biriyani + Egg + Raita',
    category: 'biriyani',
    quantity: '1 L',
    description: 'Rich, flavorful mutton biriyani layered with basmati rice, served with boiled egg and raita.',
    dietary: 'non-veg',
    isPopular: true,
    isFeaturedHome: true,
  },

  // CATEGORY 4 — GRAVIES & CURRIES
  {
    id: 'gc-13',
    name: 'Chicken Gravy',
    category: 'gravies-curries',
    quantity: '500 ml',
    description: 'Homestyle chicken curry cooked in an onion-tomato gravy with freshly ground spices.',
    dietary: 'non-veg',
  },
  {
    id: 'gc-14',
    name: 'Mutton Gravy',
    category: 'gravies-curries',
    quantity: '500 ml',
    description: 'Slow-cooked tender mutton simmered in a rich, spicy traditional gravy.',
    dietary: 'non-veg',
  },
  {
    id: 'gc-15',
    name: 'Paneer Butter Masala',
    category: 'gravies-curries',
    quantity: '500 ml',
    description: 'Cottage cheese cubes simmered in a creamy, mildly sweet tomato and butter sauce.',
    dietary: 'veg',
  },
  {
    id: 'gc-16',
    name: 'Veg Kuruma',
    category: 'gravies-curries',
    quantity: '500 ml',
    description: 'Mixed garden vegetables simmered in a fragrant coconut and cashew nut gravy.',
    dietary: 'veg',
  },
  {
    id: 'gc-17',
    name: 'Sambar',
    category: 'gravies-curries',
    quantity: '500 ml',
    description: 'Classic lentil stew cooked with fresh vegetables, tamarind, and aromatic sambar powder.',
    dietary: 'veg',
  },
  {
    id: 'gc-18',
    name: 'Fish Kulambu',
    category: 'gravies-curries',
    quantity: '500 ml',
    description: 'Tangy and spicy South Indian fish curry cooked with tamarind and raw spices.',
    dietary: 'non-veg',
  },

  // CATEGORY 5 — DESSERTS
  {
    id: 'd-19',
    name: 'Kesari',
    category: 'desserts',
    description: 'Traditional semolina sweet pudding infused with ghee, saffron, and roasted cashews.',
    dietary: 'veg',
  },
  {
    id: 'd-20',
    name: 'Gulab Jamun',
    category: 'desserts',
    description: 'Soft milk solids fried to golden perfection and soaked in fragrant cardamom rose syrup.',
    dietary: 'veg',
    isFeaturedHome: true,
  },
];

// Items exclusively for Regular Orders
export const REGULAR_MENU_ITEMS: MenuItem[] = MENU_ITEMS.filter((item) => item.category !== 'combos');

// Combos exclusively for Party Orders
export const PARTY_COMBOS: MenuItem[] = MENU_ITEMS.filter((item) => item.category === 'combos');

