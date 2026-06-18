export const menuData = [
  {
    category: "Sambuza (Samosas)",
    note: "Choose your filling: hilib, Dooro, Malaay, or Qudaar",
    items: [
      {
        id: "sambuza",
        name: "Sambuza",
        description: "Crispy pastry samosa, made fresh in-house",
        fillings: ["hilib", "Dooro", "Malaay", "Qudaar"],
        sizes: [
          { label: "1 piece", price: 1 },
          { label: "3 pieces", price: 2.5 },
          { label: "6 pieces", price: 5 },
          { label: "12 pieces", price: 10 },
        ],
      },
    ],
  },
  {
    category: "Combos & Quick Bites",
    items: [
      { id: "combo-sambuza", name: "2pc Sambuza Combo", description: "2 sambusas with fries", price: 2.5 },
      { id: "combo-broast", name: "2pc Broast", description: "Crispy fried chicken with fries", price: 3 },
      { id: "combo-drums", name: "2pc Drums", description: "Chicken drumsticks with fries", price: 3 },
      { id: "bur-sandwich", name: "Bur Sandwich", description: "Soft bread sandwich with fries", price: 4 },
      { id: "sabayah-wrap", name: "Sabayah Wrap", description: "Flatbread wrap with fries", price: 4 },
      { id: "sabayah-melt", name: "Sabayah Melt", description: "Folded flatbread melt", price: 4 },
      { id: "burger", name: "Burger", description: "Classic burger with fries", price: 4 },
    ],
  },
  {
    category: "Grilled & Mains",
    note: "Served with rice (bariis) or pasta (basto)",
    items: [
      { id: "hilib-ari", name: "Hilib Ari", description: "Grilled goat meat", price: 5 },
      {
        id: "mishkaaki",
        name: "Mishkaaki",
        description: "Grilled meat skewers",
        fillings: ["hilib", "Dooro", "Malaay", "Qudaar"],
        price: 4,
      },
      { id: "king-fish", name: "King Fish", description: "Grilled king fish", price: 4 },
      { id: "chicken-forno", name: "Chicken Forno", description: "Oven-roasted chicken", price: 4 },
      { id: "hilib-kalankal", name: "Hilib Kalankal", description: "Spiced sautéed beef", price: 4 },
      { id: "chicken-suqaar", name: "Chicken Suqaar", description: "Diced chicken sauté", price: 4 },
      {
        id: "suqaar-sabayah",
        name: "Suqaar iyo Sabayah",
        description: "Sautéed meat served with sabayah flatbread",
        fillings: ["hilib", "Dooro", "Malaay", "Qudaar"],
        price: 5,
      },
    ],
  },
  {
    category: "Pizza",
    note: "Extra cheese available for +$1",
    items: [
      {
        id: "pizza-fish",
        name: "Fish Pizza",
        description: "Topped with seasoned fish",
        sizes: [{ label: "Yar", price: 6 }, { label: "dhexdhexaad", price: 10 }, { label: "Weyn", price: 13 }],
        addOns: [{ label: "Extra Cheese", price: 1 }],
      },
      {
        id: "pizza-beef",
        name: "Beef Pizza",
        description: "Topped with seasoned beef",
        sizes: [{ label: "Yar", price: 6 }, { label: "dhexdhexaad", price: 10 }, { label: "Weyn", price: 13 }],
        addOns: [{ label: "Extra Cheese", price: 1 }],
      },
      {
        id: "pizza-chicken",
        name: "Chicken Pizza",
        description: "Topped with seasoned chicken",
        sizes: [{ label: "Yar", price: 6 }, { label: "dhexdhexaad", price: 10 }, { label: "Weyn", price: 13 }],
        addOns: [{ label: "Extra Cheese", price: 1 }],
      },
      {
        id: "pizza-cheese",
        name: "Cheese Pizza",
        description: "Classic cheese pizza",
        sizes: [{ label: "Yar", price: 5 }, { label: "dhexdhexaad", price: 8 }, { label: "Weyn", price: 11 }],
        addOns: [{ label: "Extra Cheese", price: 1 }],
      },
    ],
  },
  {
    category: "Sides",
    items: [
      { id: "chips", name: "Chips", description: "Crispy fries", sizes: [{ label: "Small", price: 1 }, { label: "Large", price: 2 }] },
      { id: "bariis", name: "Bariis (Rice)", description: "Steamed rice", sizes: [{ label: "Small", price: 1.5 }, { label: "Large", price: 3 }] },
      { id: "basto", name: "Basto (Pasta)", description: "Pasta side", sizes: [{ label: "Small", price: 1.5 }, { label: "Large", price: 3 }] },
      { id: "bajiyo", name: "Bajiyo", description: "Bean fritters", price: 1 },
      { id: "leleefow", name: "Leleefow", description: "Traditional lentil dish", price: 1 },
      { id: "bur", name: "Bur", description: "Fresh bread", price: 1 },
    ],
  },
  {
    category: "Sauces",
    note: "Add to any order",
    items: [
      { id: "sauce-shadni", name: "Shadni Sauce", price: 0.5 },
      { id: "sauce-garlic", name: "Creamy Garlic Sauce", price: 0.5 },
      { id: "sauce-bbq", name: "BBQ Sauce", price: 0.5 },
      { id: "sauce-bisbaas", name: "Bisbaas Cagaar (Green Chili)", price: 0.5 },
      { id: "sauce-thai", name: "Sweet Chilli Thai Sauce", price: 0.5 },
    ],
  },
  {
    category: "Drinks",
    items: [
      { id: "soft-drink", name: "Soft Drink", sizes: [{ label: "Small", price: 0.5 }, { label: "Large", price: 1 }] },
      { id: "lemonade", name: "Lemonade", price: 1.5 },
      { id: "strawberry-soda", name: "Strawberry Soda", price: 1.5 },
      { id: "orange-gold", name: "Orange Gold", price: 2 },
      { id: "blueberry-soda", name: "Blueberry Soda", price: 1.5 },
    ],
  },
];

export const restaurantInfo = {
  name: "Sambuza Village",
  tagline: "Halbega Dahabiga — The Golden Standard",
  phone: "61 088 4242",
  whatsapp: "252610884242",
  hours: "8:00 AM – 11:00 PM, Daily",
  address: "Banadir, isgoyska Xawa Cabdi (near Hawa Abdi Hospital), Mogadishu, Somalia",
  lat: 2.0389375,
  lng: 45.3004375,
  serviceOptions: ["Delivery", "Takeaway", "Dine-in"],
  offerings: ["Halal Food", "Coffee", "Quick Bite", "Small Plates"],
  diningOptions: ["Lunch", "Dinner", "Table Service"],
  highlights: ["Great tea selection", "Wheelchair-accessible toilet"],
};