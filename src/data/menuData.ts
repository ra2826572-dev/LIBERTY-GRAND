import menuPosterImg from '../assets/images/liberty_grand_menu_poster_1786527680094.jpg';

export interface MenuPackage {
  id: string;
  code: string;
  title: string;
  pricePerHead: number;
  taxNote: string;
  tier: 'Popular' | 'Standard' | 'Deluxe' | 'Royal' | 'VIP';
  dessertCount: string;
  items: string[];
  popularTag?: boolean;
}

export interface MenuItemPrice {
  name: string;
  price: number;
  unit?: string;
  badge?: string;
}

export const MENU_POSTER_IMAGE = menuPosterImg;

export const MENU_PACKAGES: MenuPackage[] = [
  {
    id: "menu-a",
    code: "MENU A",
    title: "Chicken Qorma & Biryani Banquet",
    pricePerHead: 1850,
    taxNote: "+ tax per head",
    tier: "Standard",
    dessertCount: "Any 1 Dessert",
    items: [
      "Chicken Qorma / Karahi",
      "Chicken Biryani / Pulao",
      "Fresh Salad",
      "Raita",
      "Nan / Roti / Paratha",
      "Dessert (Any 1)"
    ]
  },
  {
    id: "menu-b",
    code: "MENU B",
    title: "Beef Karahi & Biryani Feast",
    pricePerHead: 2350,
    taxNote: "+ tax per head",
    tier: "Standard",
    dessertCount: "Any 1 Dessert",
    items: [
      "Beef Qorma / Karahi",
      "Chicken Biryani / Pulao",
      "Fresh Salad",
      "Raita",
      "Nan / Roti / Paratha",
      "Dessert (Any 1)"
    ]
  },
  {
    id: "menu-c",
    code: "MENU C",
    title: "Mutton Karahi & Biryani Delight",
    pricePerHead: 3350,
    taxNote: "+ tax per head",
    tier: "Deluxe",
    dessertCount: "Any 1 Dessert",
    items: [
      "Mutton Qorma / Karahi",
      "Chicken Biryani / Pulao",
      "Fresh Salad",
      "Raita",
      "Nan / Roti / Paratha",
      "Dessert (Any 1)"
    ]
  },
  {
    id: "menu-d",
    code: "MENU D",
    title: "Chicken BBQ & Kabab Extravaganza",
    pricePerHead: 2350,
    taxNote: "+ tax per head",
    tier: "Popular",
    popularTag: true,
    dessertCount: "Any 2 Desserts",
    items: [
      "Chicken Qorma / Karahi",
      "Chicken Gola Kabab",
      "Chicken Tikka Boti",
      "Chicken Biryani / Pulao",
      "Salads 4 Types",
      "Raita + Ketchup",
      "Nan / Roti / Paratha",
      "Dessert (Any 2)"
    ]
  },
  {
    id: "menu-e",
    code: "MENU E",
    title: "Beef Qorma & Mixed BBQ Platter",
    pricePerHead: 2750,
    taxNote: "+ tax per head",
    tier: "Deluxe",
    dessertCount: "Any 2 Desserts",
    items: [
      "Beef Qorma / Karahi",
      "Chicken Seekh Kabab",
      "Chicken Malai Boti",
      "Egg Fried Rice",
      "Chicken Black Pepper",
      "Salads 4 Types",
      "Raita + Ketchup",
      "Nan / Roti / Paratha",
      "Dessert (Any 2)"
    ]
  },
  {
    id: "menu-f",
    code: "MENU F",
    title: "Live Fish Steak & Teppanyaki Fusion",
    pricePerHead: 2950,
    taxNote: "+ tax per head",
    tier: "Popular",
    popularTag: true,
    dessertCount: "Any 2 Desserts",
    items: [
      "Fish Steak (Live)",
      "Chicken Karahi / Qorma",
      "Chicken Butter Fry",
      "Chicken Seekh Kabab",
      "Chicken Teppanyaki (Live)",
      "Egg Fried Rice",
      "Chicken Manchurian",
      "Nan / Roti / Paratha",
      "Salads 4 Types",
      "Raita + Ketchup",
      "Dessert (Any 2)"
    ]
  },
  {
    id: "menu-g",
    code: "MENU G",
    title: "Mutton Qorma & Live Steak Feast",
    pricePerHead: 3850,
    taxNote: "+ tax per head",
    tier: "Royal",
    dessertCount: "Any 2 Desserts",
    items: [
      "Mutton Qorma / Karahi",
      "Chicken Kabab",
      "Chicken Tikka Boti",
      "Chicken Steak (Live)",
      "Chicken Biryani / Pulao",
      "Nan / Roti / Paratha",
      "Salad 4 Types",
      "Raita + Ketchup",
      "Dessert (Any 2)"
    ]
  },
  {
    id: "menu-h",
    code: "MENU H",
    title: "Mutton Kunna & Live Fried Fish Royal",
    pricePerHead: 4250,
    taxNote: "+ tax per head",
    tier: "Royal",
    popularTag: true,
    dessertCount: "Any 3 Desserts",
    items: [
      "Fried Fish / Steak Fish (Live)",
      "Mutton Kunna / Qorma",
      "Chicken Afghani Boti",
      "Chicken Reshmi Kabab",
      "Sesame Fried Chicken",
      "Egg Fried Rice",
      "Chicken Almond",
      "Nan / Roti / Paratha",
      "Salad 4 Types",
      "Raita + Ketchup",
      "Dessert (Any 3)"
    ]
  },
  {
    id: "menu-i",
    code: "MENU I",
    title: "Imperial Mutton Steam & Live BBQ Supreme",
    pricePerHead: 4850,
    taxNote: "+ tax per head",
    tier: "VIP",
    popularTag: true,
    dessertCount: "Any 3 Desserts",
    items: [
      "Mutton Steam Foil",
      "Mutton Shahi Qorma / Kunna",
      "Grill Fish Steak (Live)",
      "Chicken Candy BBQ (Live)",
      "Chicken Reshmi Kabab",
      "Chicken Malai Boti",
      "Egg Fried Rice",
      "Chicken Cashew Nut",
      "Nan / Roti / Paratha",
      "Salad 4 Types",
      "Raita + Ketchup",
      "Dessert (Any 3)"
    ]
  }
];

export const DESSERT_CHOICES: string[] = [
  "Liberty Grand Special Egg Pudding",
  "Ice Cream",
  "Badami Kheer",
  "Firne",
  "Fruit Custard",
  "Lab-e-Shireen",
  "Gajar Halwa",
  "Egg Halwa",
  "Hot Gulab Jaman",
  "Jalebi",
  "Zarda"
];

export const DRINKS_MENU: MenuItemPrice[] = [
  { name: "Mint Margarita", price: 180, badge: "Popular Refreshment" },
  { name: "Fresh Juice", price: 250 },
  { name: "Nestle Juice", price: 200 },
  { name: "Tin Pack (Each)", price: 180 },
  { name: "Soft Drink (Each)", price: 60 },
  { name: "Mineral Water", price: 100 },
  { name: "Kashmiri Tea", price: 160, badge: "Traditional Royal Tea" },
  { name: "Black Tea", price: 100 },
  { name: "Soup", price: 200 }
];

export const EXTRA_ADDONS: MenuItemPrice[] = [
  { name: "Baked Alaska Cake", price: 150, unit: "per head" },
  { name: "Fish Teppanyaki (Live)", price: 450, unit: "per head", badge: "Live Counter" },
  { name: "Mutton Taka Tak (Live)", price: 300, unit: "per head", badge: "Live Counter" },
  { name: "Chicken Mint Roll (Live)", price: 300, unit: "per head", badge: "Live Counter" },
  { name: "Palak Paneer", price: 250, unit: "per head" },
  { name: "Halwa Puri Chanay", price: 200, unit: "per head" },
  { name: "Rus Malai", price: 250, unit: "per head" },
  { name: "Paitha Halwa", price: 150, unit: "per head" },
  { name: "Plum Sauce", price: 100, unit: "per head" },
  { name: "Bakra Sajji Full", price: 45000, unit: "per full dish", badge: "Grand Roast" },
  { name: "Fruit & Salad Bar", price: 35000, unit: "full event setup", badge: "Live Display" },
  { name: "Sweet Bar", price: 35000, unit: "full event setup", badge: "Live Display" }
];

export const MENU_POLICIES = [
  {
    title: "Desi Ghee & Olive Oil Special Preparation",
    desc: "All food items can be prepared in pure Desi Ghee or Olive Oil for an upgrade of just Rs. 400/- per head.",
    highlight: "Rs. 400 / head upgrade"
  },
  {
    title: "Advance Payment & Booking Terms",
    desc: "50% advance is required at the time of booking. The remaining balance must be paid 10 days prior to the function date.",
    highlight: "50% Advance Required"
  },
  {
    title: "Standard Function Timings",
    desc: "Lunch functions run from 1:00 PM to 4:00 PM. Dinner functions run from 7:00 PM to 10:00 PM.",
    highlight: "Lunch: 1-4 PM | Dinner: 7-10 PM"
  },
  {
    title: "In-House Vendor Regulation",
    desc: "Flower & Stage Decoration by outside vendors is NOT allowed. Only contracted and registered marquee vendors are permitted to set up.",
    highlight: "In-House Decor Only"
  },
  {
    title: "Rate Revision & Management Policy",
    desc: "The marquee management reserves the right to revise menu rates without prior notice due to market price fluctuations.",
    highlight: "Rates subject to notice"
  },
  {
    title: "Strict Security & Legal Policy",
    desc: "Fireworks, aerial firing, or dangerous acts of any type are strictly prohibited. Management takes zero liability and legal action will be initiated against violators.",
    highlight: "Zero Tolerance Security"
  }
];
