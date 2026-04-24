export const categories = [
  { _id: "cat_1", name: "Kirana Stores", slug: "kirana", icon: "store" },
  { _id: "cat_2", name: "Medicals", slug: "medical", icon: "pill" },
  { _id: "cat_3", name: "Pesticides & Fertilizers", slug: "agri", icon: "sprout" }
];

export const users = [
  {
    _id: "user_1",
    fullName: "Anitha Reddy",
    phone: "9876543210",
    role: "customer",
    preferredLanguage: "te",
    village: "Kondapur",
    pincode: "502032",
    loyaltyPoints: 248,
    verified: true
  },
  {
    _id: "user_2",
    fullName: "Suresh Reddy",
    phone: "9123456789",
    role: "shop_owner",
    preferredLanguage: "en",
    village: "Kondapur",
    pincode: "502032",
    verified: true
  },
  {
    _id: "user_3",
    fullName: "Ramesh",
    phone: "9988776655",
    role: "delivery_partner",
    preferredLanguage: "hi",
    village: "Kondapur",
    pincode: "502032",
    verified: true
  },
  {
    _id: "user_4",
    fullName: "ManaBazaar Admin",
    phone: "9000000001",
    role: "admin",
    preferredLanguage: "en",
    village: "Hyderabad",
    pincode: "500001",
    verified: true
  }
];

export const shops = [
  {
    _id: "shop_1",
    ownerId: "user_2",
    name: "Sri Lakshmi Kirana",
    category: "kirana",
    phone: "9123456789",
    village: "Kondapur",
    pincode: "502032",
    description: "Everyday staples and same-day delivery for nearby homes.",
    address: "Main Bazaar Road, Kondapur",
    deliveryRadiusKm: 8,
    rating: 4.8,
    totalReviews: 148,
    openNow: true,
    verified: true,
    featured: true,
    coordinates: { lat: 17.422, lng: 78.356 }
  },
  {
    _id: "shop_2",
    ownerId: "user_2",
    name: "Arogya Medicals",
    category: "medical",
    phone: "9012345678",
    village: "Kondapur",
    pincode: "502032",
    description: "Medicines, wellness, and emergency-ready service.",
    address: "Temple Street, Kondapur",
    deliveryRadiusKm: 6,
    rating: 4.7,
    totalReviews: 89,
    openNow: true,
    verified: true,
    featured: false,
    coordinates: { lat: 17.425, lng: 78.35 }
  }
];

export const products = [
  {
    _id: "prod_1",
    shopId: "shop_1",
    name: "Aashirvaad Atta 5kg",
    category: "Staples",
    price: 289,
    mrp: 320,
    stock: 24,
    unit: "bag",
    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80",
    recommendationScore: 96
  },
  {
    _id: "prod_2",
    shopId: "shop_1",
    name: "Fortune Sunflower Oil 1L",
    category: "Cooking",
    price: 156,
    mrp: 170,
    stock: 31,
    unit: "bottle",
    imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80",
    recommendationScore: 92
  },
  {
    _id: "prod_3",
    shopId: "shop_2",
    name: "Paracetamol Strip",
    category: "Medical",
    price: 32,
    mrp: 40,
    stock: 120,
    unit: "strip",
    imageUrl: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80",
    recommendationScore: 85
  }
];

export const orders = [
  {
    _id: "order_1",
    customerId: "user_1",
    shopId: "shop_1",
    deliveryPartnerId: "user_3",
    status: "out_for_delivery",
    paymentMethod: "upi",
    totalAmount: 445,
    items: [
      { productId: "prod_1", quantity: 1, price: 289 },
      { productId: "prod_2", quantity: 1, price: 156 }
    ],
    tracking: [
      { status: "placed", at: "2026-04-23T12:10:00.000Z" },
      { status: "packed", at: "2026-04-23T12:22:00.000Z" },
      { status: "out_for_delivery", at: "2026-04-23T12:40:00.000Z" }
    ]
  }
];

export const reviews = [
  {
    _id: "rev_1",
    shopId: "shop_1",
    userId: "user_1",
    rating: 5,
    title: "Fast delivery and fresh stock",
    comment: "The order came in under 20 minutes and the products were packed well."
  }
];

export const announcements = [
  {
    _id: "ann_1",
    title: "Delivery partner hiring camp",
    body: "Join us this Sunday at Kondapur panchayat office.",
    pincode: "502032",
    type: "jobs"
  }
];
