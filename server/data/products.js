// ============================================================
// FreshCart — Seed Product Catalog
// Agent 2: Backend Data Layer
// ============================================================

const products = [
  // ── Fruits ──
  { id: 1,  name: "Organic Apples",     category: "Fruits",      price: 4.99, unit: "kg",    emoji: "🍎", description: "Crisp and sweet organic red apples, perfect for snacking or baking.",       inStock: true,  stock: 120 },
  { id: 2,  name: "Ripe Bananas",       category: "Fruits",      price: 2.49, unit: "bunch", emoji: "🍌", description: "Naturally ripened bananas, rich in potassium and great for smoothies.",     inStock: true,  stock: 200 },
  { id: 3,  name: "Valencia Oranges",   category: "Fruits",      price: 5.99, unit: "kg",    emoji: "🍊", description: "Juicy Valencia oranges, bursting with vitamin C and sunshine flavor.",    inStock: true,  stock: 80  },
  { id: 4,  name: "Fresh Strawberries", category: "Fruits",      price: 6.99, unit: "box",   emoji: "🍓", description: "Hand-picked strawberries, sweet and perfect for desserts.",               inStock: true,  stock: 45  },
  { id: 5,  name: "Alphonso Mangoes",   category: "Fruits",      price: 8.99, unit: "kg",    emoji: "🥭", description: "Premium Alphonso mangoes with rich, creamy flesh and tropical aroma.",   inStock: true,  stock: 30  },
  { id: 6,  name: "Blueberries",        category: "Fruits",      price: 7.49, unit: "box",   emoji: "🫐", description: "Plump, antioxidant-rich blueberries — great on cereal or yogurt.",      inStock: true,  stock: 55  },

  // ── Vegetables ──
  { id: 7,  name: "Vine Tomatoes",      category: "Vegetables",  price: 3.99, unit: "kg",    emoji: "🍅", description: "Vine-ripened tomatoes, perfect for salads, sauces, and sandwiches.",    inStock: true,  stock: 100 },
  { id: 8,  name: "Broccoli Crowns",    category: "Vegetables",  price: 3.49, unit: "head",  emoji: "🥦", description: "Fresh broccoli crowns packed with vitamins and fiber.",                 inStock: true,  stock: 70  },
  { id: 9,  name: "Baby Spinach",       category: "Vegetables",  price: 4.29, unit: "bag",   emoji: "🥬", description: "Tender baby spinach leaves, pre-washed and ready for salads.",          inStock: true,  stock: 90  },
  { id: 10, name: "Bell Peppers Mix",   category: "Vegetables",  price: 5.49, unit: "pack",  emoji: "🫑", description: "Colorful trio of red, yellow, and green bell peppers.",                 inStock: true,  stock: 60  },
  { id: 11, name: "Organic Carrots",    category: "Vegetables",  price: 2.99, unit: "kg",    emoji: "🥕", description: "Sweet organic carrots, ideal for snacking, juicing, or cooking.",       inStock: true,  stock: 150 },
  { id: 12, name: "Hass Avocados",      category: "Vegetables",  price: 6.99, unit: "pack",  emoji: "🥑", description: "Perfectly ripe Hass avocados, creamy and ready to eat.",                inStock: true,  stock: 40  },

  // ── Dairy & Eggs ──
  { id: 13, name: "Whole Milk",         category: "Dairy",       price: 3.79, unit: "liter",  emoji: "🥛", description: "Farm-fresh whole milk, pasteurized and rich in calcium.",               inStock: true,  stock: 80  },
  { id: 14, name: "Cheddar Cheese",     category: "Dairy",       price: 6.49, unit: "block",  emoji: "🧀", description: "Aged sharp cheddar cheese with a bold, savory flavor.",                 inStock: true,  stock: 55  },
  { id: 15, name: "Greek Yogurt",       category: "Dairy",       price: 4.99, unit: "tub",    emoji: "🍶", description: "Thick and creamy Greek yogurt, high in protein and probiotics.",        inStock: true,  stock: 65  },
  { id: 16, name: "Unsalted Butter",    category: "Dairy",       price: 5.29, unit: "pack",   emoji: "🧈", description: "Premium unsalted butter, perfect for baking and cooking.",              inStock: true,  stock: 100 },
  { id: 17, name: "Free-Range Eggs",    category: "Dairy",       price: 5.99, unit: "dozen",  emoji: "🥚", description: "Large free-range eggs from pasture-raised hens.",                       inStock: true,  stock: 120 },

  // ── Bakery ──
  { id: 18, name: "Sourdough Bread",    category: "Bakery",      price: 5.49, unit: "loaf",   emoji: "🍞", description: "Artisan sourdough bread with a crispy crust and tangy flavor.",         inStock: true,  stock: 35  },
  { id: 19, name: "Butter Croissants",  category: "Bakery",      price: 4.99, unit: "pack",   emoji: "🥐", description: "Flaky, golden butter croissants — freshly baked daily.",                inStock: true,  stock: 40  },
  { id: 20, name: "Everything Bagels",  category: "Bakery",      price: 4.49, unit: "pack",   emoji: "🥯", description: "Chewy bagels topped with sesame, poppy seeds, garlic, and onion.",     inStock: true,  stock: 50  },
  { id: 21, name: "Chocolate Muffins",  category: "Bakery",      price: 6.99, unit: "box",    emoji: "🧁", description: "Rich double-chocolate muffins with a moist, decadent crumb.",          inStock: true,  stock: 30  },

  // ── Beverages ──
  { id: 22, name: "Fresh Orange Juice",    category: "Beverages", price: 5.99, unit: "liter",  emoji: "🧃", description: "100% freshly squeezed orange juice, no added sugar.",                 inStock: true,  stock: 70  },
  { id: 23, name: "Arabica Coffee Beans",  category: "Beverages", price: 12.99, unit: "bag",   emoji: "☕", description: "Single-origin Arabica beans, medium roast with chocolate notes.",     inStock: true,  stock: 45  },
  { id: 24, name: "Organic Green Tea",     category: "Beverages", price: 7.49, unit: "box",    emoji: "🍵", description: "Premium organic green tea bags with a smooth, earthy flavor.",        inStock: true,  stock: 85  },
  { id: 25, name: "Sparkling Water",       category: "Beverages", price: 3.99, unit: "pack",   emoji: "💧", description: "Naturally carbonated sparkling mineral water, 6-pack.",              inStock: true,  stock: 110 },

  // ── Snacks ──
  { id: 26, name: "Sea Salt Chips",        category: "Snacks",    price: 3.99, unit: "bag",    emoji: "🍿", description: "Kettle-cooked potato chips with a touch of sea salt.",               inStock: true,  stock: 90  },
  { id: 27, name: "Almond Granola Bars",   category: "Snacks",    price: 5.49, unit: "box",    emoji: "🍫", description: "Crunchy granola bars with roasted almonds and honey.",               inStock: true,  stock: 75  },
  { id: 28, name: "Mixed Nuts",            category: "Snacks",    price: 8.99, unit: "jar",    emoji: "🥜", description: "Roasted mixed nuts — almonds, cashews, pecans, and walnuts.",        inStock: true,  stock: 60  },
  { id: 29, name: "Dark Chocolate 70%",    category: "Snacks",    price: 4.99, unit: "bar",    emoji: "🍫", description: "Rich 70% dark chocolate, smooth and slightly bitter.",               inStock: true,  stock: 50  },

  // ── Meat & Seafood ──
  { id: 30, name: "Chicken Breast",        category: "Meat & Seafood", price: 9.99,  unit: "kg",   emoji: "🍗", description: "Boneless, skinless chicken breast — lean and versatile.",        inStock: true,  stock: 40  },
  { id: 31, name: "Atlantic Salmon",       category: "Meat & Seafood", price: 14.99, unit: "fillet", emoji: "🐟", description: "Fresh Atlantic salmon fillets, rich in omega-3 fatty acids.",  inStock: true,  stock: 25  },
  { id: 32, name: "Ground Beef",           category: "Meat & Seafood", price: 11.49, unit: "kg",   emoji: "🥩", description: "Premium lean ground beef (90/10), ideal for burgers and tacos.", inStock: true,  stock: 35  },

  // ── Pantry ──
  { id: 33, name: "Basmati Rice",          category: "Pantry",    price: 6.99, unit: "kg",    emoji: "🍚", description: "Aged basmati rice with long, fluffy grains and aromatic fragrance.",   inStock: true,  stock: 100 },
  { id: 34, name: "Penne Pasta",           category: "Pantry",    price: 2.99, unit: "pack",  emoji: "🍝", description: "Durum wheat penne pasta — perfect for baked dishes and sauces.",      inStock: true,  stock: 130 },
  { id: 35, name: "Extra Virgin Olive Oil",category: "Pantry",    price: 9.99, unit: "bottle", emoji: "🫒", description: "Cold-pressed extra virgin olive oil from Mediterranean olives.",     inStock: true,  stock: 55  },
  { id: 36, name: "Crushed Tomatoes",      category: "Pantry",    price: 2.49, unit: "can",   emoji: "🥫", description: "Italian crushed tomatoes, perfect base for pasta sauces and soups.",  inStock: true,  stock: 90  },
];

module.exports = products;
