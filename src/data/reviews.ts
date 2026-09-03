export interface ReviewItem {
  id: string;
  imageSrc: string;
  alt: string;
  title: string;
  subtitle: string;
  highlightText: string;
}

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    imageSrc: '/images/re_1.jpeg',
    alt: 'Amrithavarshini Annual Day Music Event Letter of Thanks',
    title: 'Amrithavarshini Annual Day 2025',
    subtitle: 'Music Event Catering',
    highlightText: '"Food is always exotic when there is perfect blend of quality, quantity and taste. Mini’s kitchen had all these elements and was kid-friendly."',
  },
  {
    id: 'rev-2',
    imageSrc: '/images/re_2.jpeg',
    alt: 'HDSS Belgium Sri Srinivasa Kalyanam Letter of Appreciation',
    title: 'Hindu Dharma Sevaa Samithi (HDSS)',
    subtitle: 'Sri Srinivasa Kalyanam - 1000+ Devotees',
    highlightText: '"The Mahaprasadam served to over 1000 devotees was an offering of love, devotion and service. Commitment to quality and humble approach reflected true spirit of seva."',
  },
  {
    id: 'rev-3',
    imageSrc: '/images/re_3.jpeg',
    alt: 'Belgium Kala Vedike Ugadi Utsava 2026 Event Banner',
    title: 'Belgium Kala Vedike',
    subtitle: 'Ugadi Utsava 2026 - Ootada Angadi',
    highlightText: '"Taste the South, Savor the Tradition! Featured food partner at Ugadi Utsava festival in Kortenberg."',
  },
  {
    id: 'rev-4',
    imageSrc: '/images/re_4.jpeg',
    alt: 'Mini’s Kitchen Customer Event Appreciation',
    title: 'Community & Event Catering',
    subtitle: 'Belgian Indian Cultural Gatherings',
    highlightText: '"Authentic homemade flavors prepared with care and devotion for traditional gatherings across Belgium."',
  },
];
