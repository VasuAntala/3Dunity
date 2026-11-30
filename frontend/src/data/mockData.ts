export interface Product {
  _id: string;
  productId?: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  subcategory?: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  rating: number;
  reviewsCount: number;
  badge?: "Bestseller" | "Customised" | "Popular" | "New" | string | null;
  shortDescription: string;
  description: string;
  images: string[];
  materials: string[];
  material?: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  inStock: boolean;
  isCustomizable: boolean;
  featured: boolean;
  specs?: {
    material: string;
    technology: string;
    layerHeight: string;
    infill: string;
    surfaceFinish: string;
    durability: string;
    usage: string;
    waterproof?: string;
    dimensions?: string;
    weight?: string;
    productionTime?: string;
  };
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  count: number;
  iconName: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  { id: "all", name: "All Products", slug: "all", count: 15, iconName: "Grid", description: "Explore entire catalogue" },
  { id: "decor", name: "Home Decor", slug: "home-decor", count: 11, iconName: "Box", description: "Vases, sculptures, bowls & artistic accents" },
  { id: "religious", name: "Religious Decor", slug: "religious-decor", count: 3, iconName: "Sparkles", description: "Idols, puja accessories & divine statues" },
  { id: "stationery", name: "Stationery & Office", slug: "stationery-office", count: 1, iconName: "Sliders", description: "Desk organizers & creative pen holders" },
  { id: "gifts", name: "Personalized Gifts", slug: "personalized-gifts", count: 18, iconName: "Heart", description: "Keychains, lithophanes & bespoke items" },
  { id: "architecture", name: "Architectural Models", slug: "architectural-models", count: 14, iconName: "Layers", description: "Scale buildings, site plans & layouts" },
  { id: "engineering", name: "Engineering Parts", slug: "engineering-parts", count: 16, iconName: "Shield", description: "Gears, functional brackets & prototypes" },
];

export const PRODUCTS: Product[] = [
  {
    "_id": "real-prod-1",
    "productId": "BB001",
    "name": "Banana Bowl",
    "slug": "banana-bowl",
    "category": "Home Decor",
    "categorySlug": "home-decor",
    "subcategory": "Fruit Bowl",
    "price": 899,
    "originalPrice": 1168,
    "discount": "23% OFF",
    "rating": 4.8,
    "reviewsCount": 18,
    "badge": "Bestseller",
    "shortDescription": "A unique 3D printed banana-shaped bowl, perfect for decoration and everyday use.",
    "description": "A unique 3D printed banana-shaped bowl, perfect for decoration and everyday use. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/banana-bowl.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": true,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  },
  {
    "_id": "real-prod-2",
    "productId": "RCS001",
    "name": "Romantic Coupal Statue",
    "slug": "romantic-coupal-statue",
    "category": "Home Decor",
    "categorySlug": "home-decor",
    "subcategory": "Couple Statue / Romantic Decore",
    "price": 539,
    "originalPrice": 700,
    "discount": "23% OFF",
    "rating": 4.9,
    "reviewsCount": 25,
    "badge": "Popular",
    "shortDescription": "A beautiful 3D printed couple statue symbolizing love and togetherness, perfect for home decor or gifting.",
    "description": "A beautiful 3D printed couple statue symbolizing love and togetherness, perfect for home decor or gifting. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/romantic-coupal-statue.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": true,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  },
  {
    "_id": "real-prod-3",
    "productId": "EF001",
    "name": "Elephant Family",
    "slug": "elephant-family",
    "category": "Home Decor",
    "categorySlug": "home-decor",
    "subcategory": "Animal Decore / Decorative Sculpture",
    "price": 299,
    "originalPrice": 388,
    "discount": "23% OFF",
    "rating": 5.0,
    "reviewsCount": 32,
    "badge": "New",
    "shortDescription": "A beautiful 3D printed elephant family sculpture symbolizing love, unity and family bonding, perfect for home decor and gifting.",
    "description": "A beautiful 3D printed elephant family sculpture symbolizing love, unity and family bonding, perfect for home decor and gifting. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/elephant-family.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": true,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  },
  {
    "_id": "real-prod-4",
    "productId": "HPH001",
    "name": "Hoodie Pen Holder",
    "slug": "hoodie-pen-holder",
    "category": "Stationery & Office",
    "categorySlug": "stationery-office",
    "subcategory": "Creative Pen Holder",
    "price": 465,
    "originalPrice": 604,
    "discount": "23% OFF",
    "rating": 4.8,
    "reviewsCount": 39,
    "badge": "Customised",
    "shortDescription": "A creative hoodie-shaped 3D printed pen holder designed to organize pens and stationery while adding a fun and stylish touch to your desk.",
    "description": "A creative hoodie-shaped 3D printed pen holder designed to organize pens and stationery while adding a fun and stylish touch to your desk. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/hoodie-pen-holder.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": true,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  },
  {
    "_id": "real-prod-5",
    "productId": "HJS001",
    "name": "Hanuman Ji Statue",
    "slug": "hanuman-ji-statue",
    "category": "Religious Decor",
    "categorySlug": "religious-decor",
    "subcategory": "Hanuman Idol",
    "price": 479,
    "originalPrice": 622,
    "discount": "23% OFF",
    "rating": 4.9,
    "reviewsCount": 46,
    "badge": "Bestseller",
    "shortDescription": "A beautifully designed 3D printed Hanuman Ji statue, perfect for devotional decor and adding a spiritual touch to your home.",
    "description": "A beautifully designed 3D printed Hanuman Ji statue, perfect for devotional decor and adding a spiritual touch to your home. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/hanuman-ji-statue.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": true,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  },
  {
    "_id": "real-prod-6",
    "productId": "LJS001",
    "name": "Lakshmi Ji Statue",
    "slug": "lakshmi-ji-statue",
    "category": "Religious Decor",
    "categorySlug": "religious-decor",
    "subcategory": "Lakshmi Idol",
    "price": 899,
    "originalPrice": 1168,
    "discount": "23% OFF",
    "rating": 5.0,
    "reviewsCount": 53,
    "badge": "Popular",
    "shortDescription": "A beautiful 3D printed Lakshmi Ji statue symbolizing prosperity, blessings and abundance, perfect for your home temple and festive decor.",
    "description": "A beautiful 3D printed Lakshmi Ji statue symbolizing prosperity, blessings and abundance, perfect for your home temple and festive decor. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/lakshmi-ji-statue.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": true,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  },
  {
    "_id": "real-prod-7",
    "productId": "LDH001",
    "name": "Lotus Diya Holder",
    "slug": "lotus-diya-holder",
    "category": "Home Decor",
    "categorySlug": "home-decor",
    "subcategory": "Lotus Candle / Diya Holder",
    "price": 199,
    "originalPrice": 258,
    "discount": "23% OFF",
    "rating": 4.8,
    "reviewsCount": 60,
    "badge": "New",
    "shortDescription": "A beautiful lotus-shaped 3D printed tealight holder designed to hold a tealight candle in its aluminium cup. Perfect for festive decoration, home decor and creating a warm and elegant ambience.",
    "description": "A beautiful lotus-shaped 3D printed tealight holder designed to hold a tealight candle in its aluminium cup. Perfect for festive decoration, home decor and creating a warm and elegant ambience. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/lotus-diya-holder.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": false,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  },
  {
    "_id": "real-prod-8",
    "productId": "LDH002",
    "name": "Lotus Diya Holder (Deluxe)",
    "slug": "lotus-diya-holder-2",
    "category": "Home Decor",
    "categorySlug": "home-decor",
    "subcategory": "Lotus Candle / Diya Holder",
    "price": 249,
    "originalPrice": 323,
    "discount": "23% OFF",
    "rating": 4.9,
    "reviewsCount": 22,
    "badge": "Customised",
    "shortDescription": "A beautiful lotus-shaped 3D printed tealight holder designed to hold a tealight candle in its aluminium cup. Perfect for festive decoration, home decor and creating a warm and elegant ambience.",
    "description": "A beautiful lotus-shaped 3D printed tealight holder designed to hold a tealight candle in its aluminium cup. Perfect for festive decoration, home decor and creating a warm and elegant ambience. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/lotus-diya-holder-2.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": false,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  },
  {
    "_id": "real-prod-9",
    "productId": "PHBS001",
    "name": "Praying Hands Buddha Scuipture",
    "slug": "praying-hands-buddha-scuipture",
    "category": "Home Decor",
    "categorySlug": "home-decor",
    "subcategory": "Buddha Decor",
    "price": 819,
    "originalPrice": 1064,
    "discount": "23% OFF",
    "rating": 5.0,
    "reviewsCount": 29,
    "badge": null,
    "shortDescription": "A beautifully designed 3D printed praying hands sculpture, perfect for home decor, meditation spaces and creating a peaceful, elegant ambience. Its minimal design adds a spiritual and stylish touch to any space.",
    "description": "A beautifully designed 3D printed praying hands sculpture, perfect for home decor, meditation spaces and creating a peaceful, elegant ambience. Its minimal design adds a spiritual and stylish touch to any space. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/praying-hands-buddha-scuipture.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": false,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  },
  {
    "_id": "real-prod-10",
    "productId": "BJS001",
    "name": "Bow Jwellery Stand",
    "slug": "bow-jwellery-stand",
    "category": "Home Decor",
    "categorySlug": "home-decor",
    "subcategory": "Jwellery Holder",
    "price": 499,
    "originalPrice": 648,
    "discount": "23% OFF",
    "rating": 4.8,
    "reviewsCount": 36,
    "badge": null,
    "shortDescription": "A cute bow-shaped 3D printed ring holder, perfect for storing and displaying rings. Its elegant and stylish design makes it a beautiful addition to your dressing table, vanity or bedroom decor.",
    "description": "A cute bow-shaped 3D printed ring holder, perfect for storing and displaying rings. Its elegant and stylish design makes it a beautiful addition to your dressing table, vanity or bedroom decor. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/bow-jwellery-stand.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": false,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  },
  {
    "_id": "real-prod-11",
    "productId": "LKDF001",
    "name": "Little Krishna Decorative Figurine",
    "slug": "little-krishna-decorative-figurine",
    "category": "Home Decor",
    "categorySlug": "home-decor",
    "subcategory": "Krishna Decor",
    "price": 289,
    "originalPrice": 375,
    "discount": "23% OFF",
    "rating": 4.9,
    "reviewsCount": 43,
    "badge": null,
    "shortDescription": "A beautiful 3D printed Little Krishna decorative figurine featuring a charming design and peacock feather detail. Perfect for home decor, gifting and adding a divine and elegant touch to your space.",
    "description": "A beautiful 3D printed Little Krishna decorative figurine featuring a charming design and peacock feather detail. Perfect for home decor, gifting and adding a divine and elegant touch to your space. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/little-krishna-decorative-figurine.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": false,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  },
  {
    "_id": "real-prod-12",
    "productId": "FSFV001",
    "name": "Face Shaped Flower Vase",
    "slug": "face-shaped-flower-vase",
    "category": "Home Decor",
    "categorySlug": "home-decor",
    "subcategory": "Decorative Vase",
    "price": 619,
    "originalPrice": 804,
    "discount": "23% OFF",
    "rating": 5.0,
    "reviewsCount": 50,
    "badge": null,
    "shortDescription": "A stylish 3D printed face-shaped vase, perfect for displaying artificial flowers and adding a modern, artistic and elegant touch to your home décor. Ideal for decorating tables, shelves, bedrooms and living spaces.",
    "description": "A stylish 3D printed face-shaped vase, perfect for displaying artificial flowers and adding a modern, artistic and elegant touch to your home décor. Ideal for decorating tables, shelves, bedrooms and living spaces. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/face-shaped-flower-vase.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": false,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  },
  {
    "_id": "real-prod-13",
    "productId": "FDV001",
    "name": "Floral Decorative Vase",
    "slug": "floral-decorative-vase",
    "category": "Home Decor",
    "categorySlug": "home-decor",
    "subcategory": "Flower Vase",
    "price": 529,
    "originalPrice": 687,
    "discount": "23% OFF",
    "rating": 4.8,
    "reviewsCount": 57,
    "badge": null,
    "shortDescription": "A cute 3D printed flower planter with an adorable face and floral crown, perfect for home décor and gifting.",
    "description": "A cute 3D printed flower planter with an adorable face and floral crown, perfect for home décor and gifting. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/floral-decorative-vase.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": false,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  },
  {
    "_id": "real-prod-14",
    "productId": "LKFF001",
    "name": "Littele Krishna Flute Figurine",
    "slug": "littele-krishna-flute-figurine",
    "category": "Home Decor",
    "categorySlug": "home-decor",
    "subcategory": "Krishna Decor",
    "price": 319,
    "originalPrice": 414,
    "discount": "23% OFF",
    "rating": 4.9,
    "reviewsCount": 19,
    "badge": null,
    "shortDescription": "A cute 3D printed Little Krishna figurine playing the flute, perfect for home décor and gifting.",
    "description": "A cute 3D printed Little Krishna figurine playing the flute, perfect for home décor and gifting. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/littele-krishna-flute-figurine.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": false,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  },
  {
    "_id": "real-prod-15",
    "productId": "GLKDF001",
    "name": "Goddess Lakshmi Decorative Figutine",
    "slug": "goddess-lakshmi-decorative-figutine",
    "category": "Home Decor",
    "categorySlug": "home-decor",
    "subcategory": "Goddess Decore",
    "price": 709,
    "originalPrice": 921,
    "discount": "23% OFF",
    "rating": 5.0,
    "reviewsCount": 26,
    "badge": null,
    "shortDescription": "A beautiful 3D printed Goddess Lakshmi figurine, perfect for home decor, पूजा and gifting.",
    "description": "A beautiful 3D printed Goddess Lakshmi figurine, perfect for home decor, पूजा and gifting. Crafted with precision 3D printing technology, offering stunning aesthetics, durable build, and custom options.",
    "images": [
      "/products/goddess-lakshmi-decorative-figutine.png"
    ],
    "materials": [
      "PLA",
      "Marble PLA",
      "PETG"
    ],
    "material": "PLA",
    "sizes": [
      "Standard",
      "Large",
      "Custom"
    ],
    "colors": [
      {
        "name": "Warm White",
        "hex": "#F8FAFC"
      },
      {
        "name": "Matte Charcoal",
        "hex": "#1E293B"
      },
      {
        "name": "Terracotta",
        "hex": "#E07A5F"
      },
      {
        "name": "Golden Bronze",
        "hex": "#D4AF37"
      }
    ],
    "inStock": true,
    "isCustomizable": true,
    "featured": false,
    "specs": {
      "material": "PLA",
      "technology": "FDM Precision Extrusion",
      "layerHeight": "0.12mm Ultra-Fine",
      "infill": "20% Gyroid Structural Infill",
      "surfaceFinish": "STANDARD 3D PRINTED FINISH",
      "durability": "High Impact Rigidity",
      "usage": "Indoor Decor & Display",
      "waterproof": "WATER RESISTANT - WIPE CLEAN WITH A DAMP CLOTH",
      "dimensions": "Custom / As specified",
      "weight": "Lightweight & Sturdy",
      "productionTime": "1-3 Business Days"
    }
  }
];

export const GALLERY_ITEMS = [
  { id: "g1", title: "Banana Bowl Modern Centerpiece", category: "Home Decor", image: "/products/banana-bowl.png" },
  { id: "g2", title: "Romantic Couple Love Sculpture", category: "Home Decor", image: "/products/romantic-coupal-statue.png" },
  { id: "g3", title: "Elephant Family Bonding Sculpture", category: "Home Decor", image: "/products/elephant-family.png" },
  { id: "g4", title: "Creative Hoodie Pen Holder", category: "Stationery & Office", image: "/products/hoodie-pen-holder.png" },
  { id: "g5", title: "Devotional Hanuman Ji Statue", category: "Religious Decor", image: "/products/hanuman-ji-statue.png" },
  { id: "g6", title: "Lakshmi Ji Prosperity Idol", category: "Religious Decor", image: "/products/lakshmi-ji-statue.png" },
  { id: "g7", title: "Lotus Diya Candle Holder", category: "Home Decor", image: "/products/lotus-diya-holder.png" },
  { id: "g8", title: "Praying Hands Buddha Figurine", category: "Home Decor", image: "/products/praying-hands-buddha-scuipture.png" },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    name: "Rohan Mehta",
    role: "Interior Designer",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    text: "The Banana Bowl and Face Shaped Vase looked stunning in our recent living room makeover project. Crisp layer finish and prompt delivery!",
  },
  {
    id: "t2",
    name: "Priya Shah",
    role: "Devotee & Art Collector",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80",
    text: "The Lakshmi Ji and Hanuman Ji statues are beautifully detailed with smooth devotional finish. Perfect for our home mandir.",
  },
  {
    id: "t3",
    name: "Hitesh Patel",
    role: "Corporate Executive",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    text: "Bought the Hoodie Pen Holder for my office desk and Elephant Family for gifting. Top quality 3D prints at great prices in Surat!",
  },
];
