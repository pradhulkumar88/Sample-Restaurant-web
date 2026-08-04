export const menuCategories = [
  { id: "all", name: "All Items", icon: "Utensils" },
  { id: "biryani", name: "Biryani", icon: "Flame" },
  { id: "starters", name: "Starters", icon: "Drumstick" },
  { id: "tandoori", name: "Tandoori", icon: "Sparkles" },
  { id: "chinese", name: "Chinese", icon: "Soup" },
  { id: "soups", name: "Soups", icon: "Coffee" },
  { id: "desserts", name: "Desserts", icon: "IceCream" },
  { id: "smoothies", name: "Smoothies", icon: "GlassWater" },
  { id: "beverages", name: "Beverages", icon: "CupSoda" }
];

export const menuDishes = [
  // BIRYANI
  {
    id: "b1",
    name: "D'PARKZ Special Dum Biryani",
    category: "biryani",
    price: 340,
    description: "Signature Seeraga Samba rice dum biryani cooked with succulent tender mutton pieces, aromatic saffron, and secret whole spices.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop",
    isVeg: false,
    isPopular: true,
    isChefSpecial: true,
    spiceLevel: 3,
    rating: 4.9,
    calories: "680 kcal"
  },
  {
    id: "b2",
    name: "Nellai Traditional Chicken Biryani",
    category: "biryani",
    price: 280,
    description: "Authentic South Tamil Nadu style chicken biryani served with spicy brinjal curry (Ennai Kathirikai) and cold onion raita.",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800&auto=format&fit=crop",
    isVeg: false,
    isPopular: true,
    isChefSpecial: false,
    spiceLevel: 2,
    rating: 4.8,
    calories: "590 kcal"
  },
  {
    id: "b3",
    name: "Garden Mushroom & Veg Dum Biryani",
    category: "biryani",
    price: 240,
    description: "Fresh button mushrooms, green peas, and paneer cubes layered with aromatic basmati rice and fresh mint herbs.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop",
    isVeg: true,
    isPopular: false,
    isChefSpecial: true,
    spiceLevel: 1,
    rating: 4.7,
    calories: "450 kcal"
  },

  // STARTERS
  {
    id: "s1",
    name: "D'PARKZ Dragon Chicken",
    category: "starters",
    price: 290,
    description: "Crispy fried chicken strips tossed with roasted cashew nuts, bell peppers, chilli garlic sauce, and spring onions.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=800&auto=format&fit=crop",
    isVeg: false,
    isPopular: true,
    isChefSpecial: true,
    spiceLevel: 3,
    rating: 4.9,
    calories: "480 kcal"
  },
  {
    id: "s2",
    name: "Chettinad Pepper Chicken Fry",
    category: "starters",
    price: 270,
    description: "Tender chicken morsels pan-fried with freshly crushed black peppercorns, curry leaves, and caramelized shallots.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop",
    isVeg: false,
    isPopular: true,
    isChefSpecial: false,
    spiceLevel: 3,
    rating: 4.8,
    calories: "420 kcal"
  },
  {
    id: "s3",
    name: "Crispy Honey Chilli Lotus Stem & Mushroom",
    category: "starters",
    price: 250,
    description: "Wok-tossed crispy mushroom & lotus stem slices glazed in sweet honey, soy sauce, and toasted sesame seeds.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=800&auto=format&fit=crop",
    isVeg: true,
    isPopular: false,
    isChefSpecial: false,
    spiceLevel: 1,
    rating: 4.6,
    calories: "340 kcal"
  },

  // TANDOORI
  {
    id: "t1",
    name: "Royal Tandoori Platter (Non-Veg)",
    category: "tandoori",
    price: 590,
    description: "Assortment of Chicken Tikka, Malai Murgh Kebab, Mutton Seekh Kebab, and Tandoori Prawns cooked over charcoal.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop",
    isVeg: false,
    isPopular: true,
    isChefSpecial: true,
    spiceLevel: 2,
    rating: 4.9,
    calories: "720 kcal"
  },
  {
    id: "t2",
    name: "Paneer Tikka Angaara",
    category: "tandoori",
    price: 280,
    description: "Farm-fresh cottage cheese marinated in hung curd, Kashmiri chilli paste, and smoked in a traditional clay oven.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=800&auto=format&fit=crop",
    isVeg: true,
    isPopular: true,
    isChefSpecial: false,
    spiceLevel: 2,
    rating: 4.7,
    calories: "390 kcal"
  },

  // CHINESE
  {
    id: "c1",
    name: "Schezwan Triple Fried Rice",
    category: "chinese",
    price: 270,
    description: "A fiery combination of wok-fried rice, crispy noodles, and spicy Schezwan gravy with shredded chicken & egg.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=800&auto=format&fit=crop",
    isVeg: false,
    isPopular: true,
    isChefSpecial: false,
    spiceLevel: 3,
    rating: 4.8,
    calories: "550 kcal"
  },
  {
    id: "c2",
    name: "Crispy Veg Hakka Noodles",
    category: "chinese",
    price: 220,
    description: "Thin noodles wok-tossed on high flame with crunchy shredded carrots, cabbage, capsicum, and white pepper.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop",
    isVeg: true,
    isPopular: false,
    isChefSpecial: false,
    spiceLevel: 1,
    rating: 4.6,
    calories: "380 kcal"
  },

  // SOUPS
  {
    id: "sp1",
    name: "Nattu Kozhi Saaru (Country Chicken Soup)",
    category: "soups",
    price: 180,
    description: "Traditional herbal soup simmered with country chicken bone marrow, black pepper, coriander seeds, and ginger.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop",
    isVeg: false,
    isPopular: true,
    isChefSpecial: true,
    spiceLevel: 3,
    rating: 4.9,
    calories: "180 kcal"
  },
  {
    id: "sp2",
    name: "Cream of Sweet Corn & Mushroom Soup",
    category: "soups",
    price: 150,
    description: "Rich velvety soup prepared with fresh sweet corn kernel reduction, button mushroom slices, and fresh cream.",
    image: "https://images.unsplash.com/photo-1607528971899-2e89e6c0ec69?q=80&w=800&auto=format&fit=crop",
    isVeg: true,
    isPopular: false,
    isChefSpecial: false,
    spiceLevel: 0,
    rating: 4.5,
    calories: "160 kcal"
  },

  // DESSERTS
  {
    id: "d1",
    name: "D'PARKZ Royal Special Falooda",
    category: "desserts",
    price: 220,
    description: "Multi-layered luxury desert with rose syrup, basil seeds, vermicelli, rich dry fruits, vanilla ice cream, and tutti-frutti.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=800&auto=format&fit=crop",
    isVeg: true,
    isPopular: true,
    isChefSpecial: true,
    spiceLevel: 0,
    rating: 4.9,
    calories: "420 kcal"
  },
  {
    id: "d2",
    name: "Hot Gulab Jamun with Saffron Kulfi",
    category: "desserts",
    price: 170,
    description: "Soft melt-in-the-mouth khoya gulab jamuns served hot alongside artisanal matka kulfi topped with pistachios.",
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?q=80&w=800&auto=format&fit=crop",
    isVeg: true,
    isPopular: true,
    isChefSpecial: false,
    spiceLevel: 0,
    rating: 4.8,
    calories: "350 kcal"
  },

  // SMOOTHIES
  {
    id: "sm1",
    name: "Garden Fresh Avocado & Honey Smoothie",
    category: "smoothies",
    price: 190,
    description: "Creamy Hass avocado blended with organic wild forest honey, chilled almond milk, and chia seeds.",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=800&auto=format&fit=crop",
    isVeg: true,
    isPopular: true,
    isChefSpecial: true,
    spiceLevel: 0,
    rating: 4.9,
    calories: "280 kcal"
  },
  {
    id: "sm2",
    name: "Tropical Mango Mint Chiller",
    category: "smoothies",
    price: 160,
    description: "Alphonso mango pulp blended with fresh mint leaves, Greek yogurt, and crushed iced crystals.",
    image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?q=80&w=800&auto=format&fit=crop",
    isVeg: true,
    isPopular: false,
    isChefSpecial: false,
    spiceLevel: 0,
    rating: 4.7,
    calories: "220 kcal"
  },

  // BEVERAGES
  {
    id: "bv1",
    name: "Fresh Elaneer Payasam (Tender Coconut Drink)",
    category: "beverages",
    price: 150,
    description: "Cold refreshing local tender coconut water & fresh coconut jelly pulp lightly sweetened with cardamoms.",
    image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?q=80&w=800&auto=format&fit=crop",
    isVeg: true,
    isPopular: true,
    isChefSpecial: true,
    spiceLevel: 0,
    rating: 5.0,
    calories: "140 kcal"
  },
  {
    id: "bv2",
    name: "Sparkling Blue Lagoon Mocktail",
    category: "beverages",
    price: 140,
    description: "Blue Curacao syrup infused with fresh lime juice, mint sprigs, and fizzy sparkling soda water.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop",
    isVeg: true,
    isPopular: false,
    isChefSpecial: false,
    spiceLevel: 0,
    rating: 4.6,
    calories: "120 kcal"
  }
];
