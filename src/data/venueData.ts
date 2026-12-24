import { VenueFeature, EventService, GalleryItem, CustomerReview } from '../types';

import exteriorImg from '../assets/images/liberty_grand_exterior_1786440409427.jpg';
import interiorImg from '../assets/images/liberty_grand_interior_1786440421711.jpg';
import stageImg from '../assets/images/liberty_grand_stage_1786440432993.jpg';
import diningImg from '../assets/images/liberty_grand_dining_1786440446173.jpg';
import entranceImg from '../assets/images/liberty_grand_entrance_1786440462953.jpg';
import seatingImg from '../assets/images/liberty_grand_seating_1786440476303.jpg';

export const BUSINESS_INFO = {
  name: "Liberty Grand Marquee",
  tagline: "Where Moments Turn Legendary",
  address: "196 Ghona Road, Millat Town, Faisalabad, Pakistan",
  phone: "0307-1505555",
  phoneRaw: "03071505555",
  whatsapp: "+923071505555",
  type: "Premium Wedding Venue / Marquee / Event Venue",
  plusCode: "F4Q7+VF Faisalabad, Pakistan",
  coordinates: "31.4429687, 73.0805500",
  googleMapsUrl: "https://maps.google.com/?q=Liberty+Grand+Marquee+196+Ghona+Road+Millat+Town+Faisalabad",
  googleMapsEmbedUrl: "https://maps.google.com/maps?q=Liberty+Grand+Marquee+196+Ghona+Road+Millat+Town+Faisalabad&t=&z=16&ie=UTF8&iwloc=&output=embed",
  hours: [
    { day: "Monday", hours: "11 AM – 10 PM" },
    { day: "Tuesday", hours: "11 AM – 10 PM" },
    { day: "Wednesday", hours: "11 AM – 10 PM" },
    { day: "Thursday", hours: "11 AM – 10 PM" },
    { day: "Friday", hours: "11 AM – 10 PM" },
    { day: "Saturday", hours: "11 AM – 10 PM" },
    { day: "Sunday", hours: "11 AM – 10 PM" },
  ]
};

export const IMAGES = {
  exterior: exteriorImg,
  interior: interiorImg,
  stage: stageImg,
  dining: diningImg,
  entrance: entranceImg,
  seating: seatingImg,
};

export const ABOUT_HIGHLIGHTS = [
  "Elegant architecture",
  "Beautiful interior décor",
  "Spacious event environment",
  "Professional table service",
  "Cooperative staff",
  "Quality food",
  "Clean environment",
  "Premium ambiance",
  "Beautiful event setup"
];

export const VENUE_FEATURES: VenueFeature[] = [
  {
    id: "feature-1",
    title: "Premium Wedding Venue",
    description: "Architectural grandeur crafted specifically for fairy-tale wedding celebrations in Millat Town, Faisalabad.",
    iconName: "Crown"
  },
  {
    id: "feature-2",
    title: "Elegant Interior",
    description: "Soaring draped ceilings, crystal chandeliers, and opulent carpeting that exude sophistication.",
    iconName: "Sparkles"
  },
  {
    id: "feature-3",
    title: "Beautiful Décor",
    description: "Custom stage setups, floral backdrops, and theme-matched table arrangements curated by expert stylists.",
    iconName: "Flower2"
  },
  {
    id: "feature-4",
    title: "Quality Food",
    description: "Authentic, mouthwatering Pakistani delicacies, live BBQ stations, and grand royal buffet presentations.",
    iconName: "UtensilsCrossed"
  },
  {
    id: "feature-5",
    title: "Professional Staff",
    description: "Highly trained, attentive waitstaff and cooperative management dedicated to seamless guest hospitality.",
    iconName: "Users"
  },
  {
    id: "feature-6",
    title: "Spacious Event Hall",
    description: "Expansive column-free hall comfortably accommodating up to 1,500+ guests with generous legroom.",
    iconName: "Maximize"
  },
  {
    id: "feature-7",
    title: "Family Events",
    description: "Warm, respectful, and family-friendly environment equipped with separate private dining lounge options.",
    iconName: "Heart"
  },
  {
    id: "feature-8",
    title: "Wedding & Walima Events",
    description: "Tailored lighting, grand stage entrances, and customized arrangements for Barat, Walima, and Mehndis.",
    iconName: "PartyPopper"
  }
];

export const SERVICES_LIST: EventService[] = [
  {
    id: "service-weddings",
    title: "Weddings (Barat)",
    subtitle: "Grand Barat Celebrations",
    description: "A majestic setting for your main wedding day with royal stage entrances, red carpet walkways, and lavish guest dining.",
    image: stageImg,
    recommendedGuests: "300 - 1500 Guests"
  },
  {
    id: "service-walima",
    title: "Walima Receptions",
    subtitle: "Sophisticated Post-Wedding Banquets",
    description: "Celebrate post-wedding blessings in an opulent atmosphere complete with exquisite floral décor and gourmet catering.",
    image: interiorImg,
    recommendedGuests: "300 - 1500 Guests"
  },
  {
    id: "service-receptions",
    title: "Receptions",
    subtitle: "Memorable Grand Receptions",
    description: "Host honorable dignitaries, family, and friends with custom banquet seating, warm lighting, and silver service.",
    image: seatingImg,
    recommendedGuests: "200 - 1200 Guests"
  },
  {
    id: "service-engagements",
    title: "Engagements (Mangni)",
    subtitle: "Intimate & Elegant Gatherings",
    description: "Create lasting memories for your engagement ceremony with elegant floral rings, cake tables, and cozy family seating.",
    image: entranceImg,
    recommendedGuests: "100 - 500 Guests"
  },
  {
    id: "service-mehndi",
    title: "Mehndi Events",
    subtitle: "Vibrant & Festive Evenings",
    description: "Vibrant yellow and emerald themes, custom dholak stages, flower jewelry setups, and festive traditional food.",
    image: exteriorImg,
    recommendedGuests: "200 - 800 Guests"
  },
  {
    id: "service-family",
    title: "Family Celebrations",
    subtitle: "Anniversaries & Milestones",
    description: "Celebrate milestone birthdays, golden anniversaries, or homecoming events with tailored menus and serene ambiance.",
    image: diningImg,
    recommendedGuests: "100 - 600 Guests"
  },
  {
    id: "service-corporate",
    title: "Corporate Events",
    subtitle: "Conferences, Galas & Expos",
    description: "State-of-the-art audiovisual setups, podiums, professional climate control, and executive buffet dining for corporate galas.",
    image: interiorImg,
    recommendedGuests: "150 - 1000 Guests"
  },
  {
    id: "service-private",
    title: "Private Events",
    subtitle: "Exclusive VIP Functions",
    description: "Bespoke private event hosting with strict privacy, dedicated floor managers, and custom culinary menus.",
    image: seatingImg,
    recommendedGuests: "100 - 500 Guests"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Liberty Grand Marquee Exterior View",
    category: "exterior",
    image: "/assets/aistudio/image_df1156d6.png",
    description: "Real architectural facade and spacious entrance courtyard on Ghona Road, Millat Town."
  },
  {
    id: "gal-2",
    title: "Soaring Hall Interior with Crystal Chandeliers",
    category: "interior",
    image: interiorImg,
    description: "Spacious carpeted grand hall set up for a royal wedding reception."
  },
  {
    id: "gal-3",
    title: "Royal Bride & Groom Wedding Stage Setup",
    category: "stage",
    image: stageImg,
    description: "Exquisite floral stage with luxury sofas, warm spotlights, and intricate flower walls."
  },
  {
    id: "gal-4",
    title: "Gourmet Pakistani Buffet & Dining Setup",
    category: "dining",
    image: diningImg,
    description: "Gold chafing dish buffet service with traditional aromatic delicacies."
  },
  {
    id: "gal-5",
    title: "Liberty Grand Marquee Night View & Entrance",
    category: "exterior",
    image: "/assets/aistudio/image_dc5462ae.png",
    description: "Illuminated night entrance and grand courtyard glowing with warm architectural lighting."
  },
  {
    id: "gal-6",
    title: "Premium Guest Table Seating & Tableware",
    category: "setup",
    image: seatingImg,
    description: "Chiavari chairs, gold-rimmed tableware, and tall rose centerpieces."
  }
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    name: "Owais Ch",
    rating: 5,
    comment: "Amazing food, great table service, beautiful look and décor.",
    eventType: "Wedding Event",
    date: "Recent Guest"
  },
  {
    id: "rev-2",
    name: "Nadiaz",
    rating: 5,
    comment: "Everything is perfect, staff, khana, clean environment and ambiance. All 10/10.",
    eventType: "Walima Reception",
    date: "Recent Guest"
  },
  {
    id: "rev-3",
    name: "Ali Shan",
    rating: 5,
    comment: "Waiters are very good and responsible and all dishes are very tasty. Nice views and beautiful setup.",
    eventType: "Family Event",
    date: "Recent Guest"
  }
];

export const WHY_CHOOSE_US_POINTS = [
  "Elegant & Luxurious Venue",
  "Beautiful Interior Décor",
  "Delicious Food",
  "Professional Service",
  "Cooperative Staff",
  "Clean Environment",
  "Convenient Faisalabad Location",
  "Memorable Event Experience"
];

export const FAQS = [
  {
    q: "What is the maximum guest capacity at Liberty Grand Marquee?",
    a: "Liberty Grand Marquee features an expansive column-free hall that comfortably accommodates 1,000 to 1,500+ guests with flexible seating arrangements."
  },
  {
    q: "Where is Liberty Grand Marquee located in Faisalabad?",
    a: "We are conveniently located at 196 Ghona Road, Millat Town, Faisalabad, Pakistan (Plus Code: F4Q7+VF Faisalabad), easily accessible from main Millat Road and major city expressways."
  },
  {
    q: "What catering and menu options do you offer?",
    a: "We offer authentic Pakistani royal buffets, live BBQ counters, continental entrees, traditional sweets, and custom customized menu packages prepared fresh under strict hygiene standards."
  },
  {
    q: "Is full air conditioning and climate control available?",
    a: "Yes, Liberty Grand Marquee is fully climate-controlled with high-capacity HVAC systems ensuring complete cooling during summer and warmth in winter."
  },
  {
    q: "How can I check date availability and book the venue?",
    a: "You can send an online inquiry using our booking form, call our management directly at 0307-1505555, or click the WhatsApp button for immediate consultation."
  }
];
