export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  features: string[];
  ctaText: string;
  badge?: string;
}

export const CONTACT_INFO = {
  phone: '+32 465 61 36 32',
  phoneClean: '+32465613632',
  email: 'minisenterprise@gmail.com',
  whatsappUrl: 'https://wa.me/32465613632',
  instagramUrl: 'https://www.instagram.com/minisenterprise/',
  instagramHandle: '@minisenterprise',
  location: 'Belgium & surrounding areas',
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'takeaway',
    title: 'Takeaway Food',
    slug: 'takeaway',
    tagline: 'Freshly prepared homemade meals',
    description: 'Authentic Indian dishes cooked with care, available for convenient takeaway. Experience true homestyle recipes using fresh ingredients and traditional spices.',
    features: [
      'Freshly prepared to order (Min. order qty: 10)',
      'Authentic regional Indian recipes',
      'Vegetarian, Vegan & Non-Veg options',
      'Convenient pick-up scheduling',
    ],
    ctaText: 'Order Takeaway',
    badge: 'Daily Favorites',
  },
  {
    id: 'catering',
    title: 'Event Catering',
    slug: 'catering',
    tagline: 'Authentic spreads for major gatherings & cultural events',
    description: 'From sacred temple events with 1,000+ guests to corporate lunches and cultural festivals, Mini’s Kitchen delivers high-quality, memorable feasts with genuine Indian hospitality.',
    features: [
      'Custom menu selection & dietary options',
      'Full event setup & portion planning',
      'Experienced in large-scale community events',
      'Punctual & professional service across Belgium',
    ],
    ctaText: 'Request Catering Enquiry',
    badge: 'Serves 10 to 1000+',
  },
  {
    id: 'party-orders',
    title: 'Party Orders',
    slug: 'party-orders',
    tagline: 'Made with love for family celebrations',
    description: 'Make your birthday parties, anniversaries, puja celebrations, or housewarmings special with handcrafted Indian food tailored to your taste and guest preferences.',
    features: [
      'Tailored menu combos for small & large groups',
      'Kid-friendly & mild spice choices available',
      'Special sweet & savory add-ons',
      'Hassle-free delivery/pickup arrangements',
    ],
    ctaText: 'Enquire for Party Order',
    badge: 'Popular for Birthdays & Pujas',
  },
];

export const CATERING_EVENT_TYPES = [
  { name: 'Birthday Parties', desc: 'Custom party platters and kid-friendly dishes.' },
  { name: 'Family & Puja Gatherings', desc: 'Pure traditional recipes and authentic festive dishes.' },
  { name: 'Cultural Festivals & Music Days', desc: 'Proven track record at major Belgian Indian cultural festivals.' },
  { name: 'Large Community Events', desc: 'Capacity to cater high-volume Mahaprasadam & grand dinners (1,000+ guests).' },
  { name: 'Corporate Events & Lunches', desc: 'Professional, tasty, and prompt food arrangements for workplace teams.' },
  { name: 'Private Celebrations', desc: 'Bespoke menus designed around your favorite Indian flavors.' },
];
