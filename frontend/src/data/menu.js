// Lucky Corner Fish & Chips — full menu data
export const CONTACT = {
  name: "Lucky Corner Fish & Chips",
  address: "65 Mitcham Rd, Donvale VIC 3111",
  suburb: "Donvale, Victoria",
  phone: "(03) 8828 9658",
  phoneHref: "tel:+61388289658",
  website: "www.luckycornerfc.com.au",
  websiteHref: "https://www.luckycornerfc.com.au",
  established: "Donvale",
  hours: [
    { day: "Mon – Thu", time: "11:00 — 20:30" },
    { day: "Friday", time: "11:00 — 21:00" },
    { day: "Saturday", time: "11:00 — 21:00" },
    { day: "Sunday", time: "11:30 — 20:30" },
  ],
};

export const MENU = [
  {
    id: "packs",
    no: "01",
    title: "Fish & Chip Packs",
    tagline: "Feed one, or feed the whole street.",
    items: [
      { name: "Kids Pack #1", desc: "Junior chips & junior fish", price: "11" },
      { name: "Kids Pack #2", desc: "Junior chips & 5 chicken nuggets", price: "11" },
      { name: "Pack for 1", desc: "Junior chips, 1 flake, 1 potato cake & 1 dim sim", price: "—" },
      { name: "Pack for 2", desc: "Small chips, 2 flake, 2 potato cakes & 2 dim sims", price: "—" },
      { name: "Family Pack", desc: "Large chips, 4 flake, 4 potato cakes, 4 dim sims", price: "from 79" },
    ],
    note: "Make it a meal — Regular: add junior chips & a can. Upsized: add small chips & a 600ml bottle.",
  },
  {
    id: "chicken",
    no: "02",
    title: "Chicken Packs",
    tagline: "Lilydale free-range chicken, roasted golden.",
    items: [
      { name: "1/4 Chicken & Chips", desc: "Quarter roast with a serve of chips", price: "14.50" },
      { name: "1/2 Chicken & Chips", desc: "Half roast with a serve of chips", price: "19.40" },
      { name: "Whole Chicken & Large Chips", desc: "Whole free-range bird & large chips", price: "35.50" },
    ],
  },
  {
    id: "gyros",
    no: "03",
    title: "Gyros & Souvlaki",
    tagline: "A little Greek corner, wrapped warm.",
    items: [
      { name: "H.S.P", desc: "Chips topped with feta & oregano, lamb / chicken / mixed gyros, tzatziki & hot chilli", price: "—" },
      { name: "Souvlucky (Open, for Two)", desc: "Gyros, chips, small Greek salad, small tzatziki & 2 pita breads", price: "from 17.90" },
      { name: "Lamb Souvlaki", desc: "Char-grilled lamb, salad & pita", price: "21–24" },
      { name: "Gyros Container", desc: "Small / Medium / Large", price: "—" },
      { name: "Pita Bread & Tzatziki", desc: "Warm pita with house-made tzatziki", price: "—" },
    ],
  },
  {
    id: "seafood",
    no: "04",
    title: "Fish & Seafood",
    tagline: "Clean, fresh seafood — never frozen.",
    items: [
      { name: "Flake", desc: "The classic. Battered or grilled", price: "11.50–14.40" },
      { name: "Whiting", desc: "Sweet, delicate fillet", price: "14.40" },
      { name: "Barramundi", desc: "Firm Australian favourite", price: "13.80–16.80" },
      { name: "Calamari", desc: "Rings or salt & pepper (x6)", price: "12.65–14.30" },
      { name: "Scallop", desc: "Golden crumbed scallop", price: "4.35" },
    ],
  },
  {
    id: "burgers",
    no: "05",
    title: "Burgers & Steak Sandwiches",
    tagline: "Stacked, saucy, made to order.",
    items: [
      { name: "Plain Burger", desc: "Beef patty, the essentials", price: "11.40–11.90" },
      { name: "Burger with the Lot", desc: "Egg, bacon, beetroot, pineapple & more", price: "16.10–21.60" },
      { name: "Schnitzel Burger", desc: "Crispy chicken schnitzel & salad", price: "14.95" },
      { name: "Steak Sandwich with the Lot", desc: "Grilled steak loaded high", price: "23.90" },
    ],
  },
  {
    id: "snacks",
    no: "06",
    title: "Snacks",
    tagline: "The little extras that matter.",
    items: [
      { name: "Potato Cake", desc: "", price: "2.60" },
      { name: "Dim Sim", desc: "Steamed or fried", price: "2.60" },
      { name: "South Melbourne Dim Sim", desc: "The famous one", price: "4.80" },
      { name: "Chicken Nuggets (x6)", desc: "", price: "8.40" },
      { name: "Pineapple Fritter", desc: "Battered & golden", price: "4.80" },
    ],
  },
  {
    id: "sides",
    no: "07",
    title: "Chips, Salads & Drinks",
    tagline: "Golden, crisp & refreshing.",
    items: [
      { name: "Small Chips", desc: "Minimum serve", price: "8.60–9.10" },
      { name: "Large Chips", desc: "", price: "11.40–11.90" },
      { name: "Greek Salad (Small)", desc: "Fresh & zesty", price: "13.80–16.80" },
      { name: "Coleslaw (Small)", desc: "Creamy house slaw", price: "13.80" },
      { name: "Soft Drinks", desc: "Cans / 600ml bottles", price: "5.75–6.00" },
    ],
  },
];
