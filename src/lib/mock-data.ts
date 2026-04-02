export const MOCK_CATEGORIES = [
  { 
    id: "cat_1", 
    name: "Electronics", 
    slug: "electronics", 
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661",
    _count: { products: 124 }
  },
  { 
    id: "cat_2", 
    name: "Fashion", 
    slug: "fashion", 
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050",
    _count: { products: 86 }
  },
  { 
    id: "cat_3", 
    name: "Home Decor", 
    slug: "home-decor", 
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38",
    _count: { products: 42 }
  },
  { 
    id: "cat_4", 
    name: "Groceries", 
    slug: "groceries", 
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e",
    _count: { products: 210 }
  },
];

export const MOCK_PRODUCTS = [
  {
    id: "1",
    name: "Ultra HD Pro Laptop 16\"",
    slug: "ultra-hd-pro-laptop",
    description: "Experience unparalleled performance with the new Ultra HD Pro Laptop. Featuring a 16-inch Retina display, the latest M3 Max chip, and up to 22 hours of battery life.",
    price: 1499.00,
    discountPrice: 1299.99,
    images: ["https://images.unsplash.com/photo-1496181133206-80ce9b88a853"],
    category: { name: "Electronics", slug: "electronics" },
    rating: 4.8,
    isNew: true,
    stock: 50,
  },
  {
    id: "2",
    name: "Wireless ANC Headphones",
    slug: "wireless-anc-headphones",
    description: "Studio-quality sound with Industry-leading noise cancellation. Designed for comfort and long listening sessions.",
    price: 299.00,
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e"],
    category: { name: "Electronics", slug: "electronics" },
    rating: 4.7,
    stock: 120,
  },
  {
    id: "3",
    name: "Smart Series 8 Watch",
    slug: "smart-series-8-watch",
    description: "Track your health, fitness, and connectivity with the most advanced Smart Watch yet.",
    price: 449.00,
    discountPrice: 399.00,
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30"],
    category: { name: "Electronics", slug: "electronics" },
    rating: 4.9,
    isNew: true,
    stock: 80,
  },
  {
    id: "4",
    name: "Minimalist Leather Tote",
    slug: "minimalist-leather-tote",
    description: "Handcrafted from full-grain Italian leather, this tote is the perfect companion for your daily essentials.",
    price: 189.00,
    images: ["https://images.unsplash.com/photo-1584917033904-493bb3ce3ff1"],
    category: { name: "Fashion", slug: "fashion" },
    rating: 4.5,
    stock: 35,
  },
  {
    id: "5",
    name: "Organic Linen Shirt",
    slug: "organic-linen-shirt",
    description: "Breathable, sustainable, and perfect for summer days. Crafted from 100% certified organic linen.",
    price: 89.00,
    discountPrice: 65.00,
    images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c"],
    category: { name: "Fashion", slug: "fashion" },
    rating: 4.6,
    isNew: true,
    stock: 150,
  },
  {
    id: "6",
    name: "Modern Ceramic Vase",
    slug: "modern-ceramic-vase",
    description: "A minimalist statement piece for your home. Hand-thrown ceramic with a matte finish.",
    price: 120.00,
    images: ["https://images.unsplash.com/photo-1574362848149-11496d93a7c7"],
    category: { name: "Home Decor", slug: "home-decor" },
    rating: 4.8,
    stock: 25,
  },
];

export const MOCK_ORDERS = [
  {
    id: "ORD-98125",
    createdAt: new Date(Date.now() - 86400000 * 2), // 2 days ago
    status: "DELIVERED",
    total: 1314.99,
    items: [
      {
        id: "item-1",
        quantity: 1,
        price: 1299.99,
        product: {
          name: "Ultra HD Pro Laptop 16\"",
          images: ["https://images.unsplash.com/photo-1496181133206-80ce9b88a853"]
        }
      },
      {
        id: "item-2",
        quantity: 1,
        price: 15.00,
        product: {
          name: "Priority Shipping",
          images: []
        }
      }
    ]
  },
  {
    id: "ORD-98124",
    createdAt: new Date(Date.now() - 3600000 * 5), // 5 hours ago
    status: "PROCESSING",
    total: 449.00,
    items: [
      {
        id: "item-3",
        quantity: 1,
        price: 449.00,
        product: {
          name: "Smart Series 8 Watch",
          images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30"]
        }
      }
    ]
  }
];
