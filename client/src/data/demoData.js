export const languages = [
  { code: "en", label: "English", native: "English" },
  { code: "te", label: "Telugu", native: "Telugu" },
  { code: "hi", label: "Hindi", native: "Hindi" }
];

const svgToDataUri = (svg) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

const groceryCategoryImage = svgToDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
    <rect width="320" height="320" fill="#ffffff"/>
    <g transform="translate(25 30)">
      <path d="M48 58h190l-18 108H78z" fill="#c8d0d8" stroke="#7e8b95" stroke-width="6"/>
      <path d="M64 74h158" stroke="#7e8b95" stroke-width="6"/>
      <path d="M57 120h173" stroke="#7e8b95" stroke-width="6"/>
      <path d="M78 168 58 236" stroke="#5d6770" stroke-width="10" stroke-linecap="round"/>
      <path d="M212 168 244 236" stroke="#5d6770" stroke-width="10" stroke-linecap="round"/>
      <circle cx="83" cy="252" r="16" fill="#505862"/>
      <circle cx="237" cy="252" r="16" fill="#505862"/>
      <rect x="38" y="36" width="16" height="28" rx="6" fill="#da2c2c"/>
      <path d="M46 16c26 10 37 24 37 43H60c0-10-7-20-20-29z" fill="#2aa84a"/>
      <circle cx="115" cy="52" r="28" fill="#ffd451"/>
      <ellipse cx="150" cy="42" rx="18" ry="30" fill="#67c95c"/>
      <ellipse cx="176" cy="42" rx="18" ry="30" fill="#53b14f"/>
      <rect x="188" y="16" width="34" height="62" rx="8" fill="#ffd36a"/>
      <rect x="195" y="6" width="20" height="18" rx="5" fill="#ff6c3a"/>
      <rect x="224" y="26" width="24" height="52" rx="6" fill="#69b6f0"/>
      <rect x="228" y="18" width="16" height="12" rx="4" fill="#3f8fd0"/>
      <path d="M78 24c16 0 28 11 28 26S92 80 78 80 50 67 50 50 62 24 78 24z" fill="#ff6c3a"/>
      <path d="M72 17c7 0 14 5 17 12-8 0-13 2-20 7-1-7-1-13 3-19z" fill="#399b44"/>
      <path d="M116 176c24 0 44 13 44 31s-20 33-44 33-44-15-44-33 20-31 44-31z" fill="#c6834a"/>
      <path d="M155 188c22 0 43 10 43 25s-21 29-43 29-43-14-43-29 21-25 43-25z" fill="#f3a640"/>
      <path d="M196 180h48v52h-48z" fill="#e54848"/>
    </g>
  </svg>
`);

const medicalCategoryImage = svgToDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320">
    <rect width="320" height="320" rx="160" fill="#d85b67"/>
    <circle cx="242" cy="244" r="104" fill="#c90513"/>
    <rect x="120" y="58" width="132" height="206" rx="34" fill="#7dd0ea"/>
    <rect x="120" y="58" width="66" height="206" rx="34" fill="#91dbef"/>
    <rect x="74" y="104" width="112" height="36" fill="#6bc2df"/>
    <rect x="74" y="104" width="56" height="36" fill="#9ee0f0"/>
    <rect x="52" y="156" width="130" height="132" rx="34" fill="#ffc546"/>
    <rect x="128" y="156" width="54" height="132" rx="0" fill="#ff7a18"/>
    <rect x="66" y="182" width="88" height="86" fill="#ffffff"/>
    <rect x="120" y="182" width="34" height="86" fill="#c7e2eb"/>
    <rect x="100" y="84" width="18" height="30" rx="5" fill="#52abd1"/>
    <circle cx="208" cy="92" r="13" fill="#fde7e5"/>
    <circle cx="208" cy="133" r="13" fill="#fde7e5"/>
    <circle cx="208" cy="174" r="13" fill="#fde7e5"/>
    <circle cx="208" cy="215" r="13" fill="#fde7e5"/>
    <circle cx="208" cy="256" r="13" fill="#fde7e5"/>
    <rect x="98" y="210" width="58" height="26" rx="13" fill="#ef9ba1"/>
    <rect x="126" y="210" width="30" height="26" rx="13" fill="#e53a22"/>
  </svg>
`);

const agriCategoryImage = svgToDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 320">
    <rect width="420" height="320" fill="#f8f6f1"/>
    <rect y="294" width="420" height="26" fill="#7a5649"/>
    <rect x="26" y="176" width="84" height="102" fill="#e6be98"/>
    <rect x="26" y="164" width="84" height="22" fill="#cda78b"/>
    <rect x="42" y="206" width="54" height="56" fill="#fff2d6"/>
    <text x="69" y="250" font-size="16" font-family="Arial" font-weight="700" text-anchor="middle" fill="#58310f">Fertilizer</text>
    <rect x="110" y="122" width="34" height="154" fill="#f2c03d"/>
    <rect x="128" y="122" width="16" height="154" fill="#ffb022"/>
    <rect x="120" y="98" width="18" height="36" fill="#7c9510"/>
    <path d="M103 116h48l-10 34h-28z" fill="#7d9b11"/>
    <rect x="152" y="90" width="124" height="188" rx="18" fill="#e8be90"/>
    <rect x="152" y="68" width="124" height="34" rx="8" fill="#b79273"/>
    <circle cx="214" cy="214" r="42" fill="#f8e4b9"/>
    <path d="M195 222c8-18 14-24 19-33 8 9 18 17 23 33z" fill="#5d220f"/>
    <path d="M214 181c0-12 10-18 10-18-2 11 3 17 3 17s-8 0-13 1z" fill="#4aa428"/>
    <path d="M207 191c-10-10-4-22-4-22 6 8 15 8 15 8s-5 6-11 14z" fill="#67b832"/>
    <text x="214" y="128" font-size="24" font-family="Arial" font-weight="700" text-anchor="middle" fill="#5a2f18">Potting</text>
    <text x="214" y="155" font-size="24" font-family="Arial" font-weight="700" text-anchor="middle" fill="#5a2f18">Soil</text>
    <rect x="300" y="120" width="98" height="158" rx="18" fill="#778c0e"/>
    <rect x="316" y="96" width="74" height="30" rx="10" fill="#ffd028"/>
    <rect x="323" y="156" width="56" height="84" rx="12" fill="#fff0b7"/>
    <text x="351" y="238" font-size="17" font-family="Arial" font-weight="700" text-anchor="middle" fill="#58310f">Fertilizer</text>
    <path d="M340 201c6-15 12-21 17-29 7 8 15 15 19 29z" fill="#5d220f"/>
    <path d="M355 165c0-10 8-15 8-15-2 9 3 14 3 14s-6 0-11 1z" fill="#4aa428"/>
    <path d="M349 173c-8-8-3-18-3-18 5 7 12 7 12 7s-4 5-9 11z" fill="#67b832"/>
  </svg>
`);

export const investorFeatures = [
  "Invest in local businesses",
  "Track growth and returns",
  "Secure and transparent system",
  "Support rural economy",
  "Low-risk diversified investments"
];

export const demoUsers = {
  "9876543210": {
    id: "cust_01",
    name: "Anitha Reddy",
    role: "customer",
    otp: "1234",
    village: "Kondapur",
    pincode: "502032",
    locationLabel: "Kondapur, Sangareddy"
  },
  "9123456789": {
    id: "shop_01",
    name: "Suresh Reddy",
    role: "shop_owner",
    otp: "1234",
    village: "Kondapur",
    pincode: "502032",
    locationLabel: "Kondapur, Sangareddy"
  },
  "9988776655": {
    id: "delivery_01",
    name: "Ramesh Delivery",
    role: "delivery_partner",
    otp: "1234",
    village: "Kondapur",
    pincode: "502032",
    locationLabel: "Kondapur, Sangareddy"
  },
  "9000000001": {
    id: "admin_01",
    name: "ManaBazaar Admin",
    role: "admin",
    otp: "1234",
    village: "Hyderabad",
    pincode: "500001",
    locationLabel: "Hyderabad"
  }
};

export const categories = [
  {
    id: "kirana",
    title: "Kirana Stores",
    image: groceryCategoryImage
  },
  {
    id: "medical",
    title: "Medicals",
    image: medicalCategoryImage
  },
  {
    id: "agri",
    title: "Pesticides & Fertilizers",
    image: agriCategoryImage
  }
];

export const shops = [
  {
    id: "s1",
    name: "Sri Lakshmi Kirana",
    category: "kirana",
    ownerId: "shop_01",
    owner: "Suresh Reddy",
    village: "Kondapur",
    pincode: "502032",
    rating: 4.8,
    deliveryTime: "18 mins",
    distance: "1.2 km",
    verified: true,
    open: true,
    approvalStatus: "approved",
    description: "Daily essentials, household staples, and quick delivery across the village cluster.",
    tags: ["Fast delivery", "UPI accepted", "Top rated"],
    phone: "9123456789",
    cover:
      "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "s2",
    name: "Arogya Medicals",
    category: "medical",
    ownerId: "shop_01",
    owner: "Suresh Reddy",
    village: "Kondapur",
    pincode: "502032",
    rating: 4.7,
    deliveryTime: "22 mins",
    distance: "2.5 km",
    verified: true,
    open: true,
    approvalStatus: "approved",
    description: "Prescription support, wellness products, and late-evening emergency access.",
    tags: ["Doctor pickup", "Open late", "Trusted"],
    phone: "9012345678",
    cover:
      "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "s3",
    name: "Rythu Crop Care",
    category: "agri",
    ownerId: "shop_99",
    owner: "Mallesh",
    village: "Kondapur",
    pincode: "502032",
    rating: 4.6,
    deliveryTime: "35 mins",
    distance: "4.0 km",
    verified: false,
    open: false,
    approvalStatus: "pending",
    description: "Crop inputs, advisory kits, and seasonal farmer bundles.",
    tags: ["Farmer support", "Mandi insights", "Bulk pricing"],
    phone: "9988665544",
    cover:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80"
  }
];

export const products = [
  {
    id: "p1",
    shopId: "s1",
    name: "Aashirvaad Atta 5kg",
    category: "Staples",
    price: 289,
    originalPrice: 320,
    unit: "bag",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80",
    badge: "Bestseller"
  },
  {
    id: "p2",
    shopId: "s1",
    name: "Fortune Sunflower Oil 1L",
    category: "Cooking",
    price: 156,
    originalPrice: 170,
    unit: "bottle",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80",
    badge: "Popular"
  },
  {
    id: "p3",
    shopId: "s2",
    name: "Paracetamol Strip",
    category: "Medical",
    price: 32,
    originalPrice: 40,
    unit: "strip",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80",
    badge: "Quick relief"
  },
  {
    id: "p4",
    shopId: "s3",
    name: "Urea Fertilizer 45kg",
    category: "Crop input",
    price: 299,
    originalPrice: 340,
    unit: "bag",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    badge: "Seasonal demand"
  }
];

export const orders = [
  {
    id: "ORD-2401",
    customer: "Anitha Reddy",
    shop: "Sri Lakshmi Kirana",
    status: "Out for delivery",
    eta: "12 mins",
    total: 445
  },
  {
    id: "ORD-2402",
    customer: "Mahesh",
    shop: "Arogya Medicals",
    status: "Packed",
    eta: "24 mins",
    total: 318
  }
];

export const adminMetrics = [
  { label: "GMV this month", value: "Rs 12.4L", delta: "+18.6%" },
  { label: "Verified shops", value: "184", delta: "+24" },
  { label: "Repeat customers", value: "62%", delta: "+7%" },
  { label: "Fraud alerts resolved", value: "91%", delta: "+11%" }
];

export const shopRegistrationTemplate = {
  name: "",
  category: "kirana",
  village: "Kondapur",
  pincode: "502032",
  description: "",
  cover:
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80"
};
