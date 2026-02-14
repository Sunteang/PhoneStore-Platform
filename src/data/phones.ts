import { Phone, Brand, Category } from "@/types/phone";

export const brands: Brand[] = [
  { id: "apple", name: "Apple", logo: "https://www.freeiconspng.com/thumbs/apple-logo-icon/apple-icon-27.png", count: 12 },
  { id: "samsung", name: "Samsung", logo: "https://www.pngall.com/wp-content/uploads/13/Samsung-Logo-Transparent.png", count: 15 },
  { id: "google", name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/3840px-Google_%22G%22_logo.svg.png", count: 6 },
  { id: "xiaomi", name: "Xiaomi", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Xiaomi_logo_%282021-%29.svg/1280px-Xiaomi_logo_%282021-%29.svg.png", count: 10 },
  { id: "oneplus", name: "OnePlus", logo: "https://logo-teka.com/wp-content/uploads/2025/07/oneplus-sign-logo.png", count: 8 },
  { id: "oppo", name: "OPPO", logo: "https://crystalpng.com/wp-content/uploads/2025/05/oppo-logo.png", count: 7 },
];

export const categories: Category[] = [
  { id: "flagship", name: "Flagship", icon: "👑", count: 18 },
  { id: "midrange", name: "Mid-Range", icon: "⚖️", count: 24 },
  { id: "budget", name: "Budget", icon: "💰", count: 20 },
  { id: "gaming", name: "Gaming", icon: "🎮", count: 8 },
  { id: "camera", name: "Camera Phones", icon: "📷", count: 12 },
];

export const phones: Phone[] = [
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 1199,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=800&fit=crop",
    ],
    condition: "new",
    stock: 15,
    rating: 4.9,
    reviews: 2847,
    specs: {
      display: '6.7" Super Retina XDR OLED',
      processor: "A17 Pro Bionic",
      ram: "8GB",
      storage: "256GB",
      camera: "48MP + 12MP + 12MP",
      battery: "4441mAh",
    },
    description: "The most powerful iPhone ever. Features a titanium design, the A17 Pro chip, and an advanced camera system.",
    featured: true,
    category: "flagship",
  },
  {
    id: "samsung-s24-ultra",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    price: 1299,
    originalPrice: 1399,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&h=800&fit=crop",
    ],
    condition: "new",
    stock: 12,
    rating: 4.8,
    reviews: 1923,
    specs: {
      display: '6.8" Dynamic AMOLED 2X',
      processor: "Snapdragon 8 Gen 3",
      ram: "12GB",
      storage: "256GB",
      camera: "200MP + 50MP + 12MP + 10MP",
      battery: "5000mAh",
    },
    description: "Galaxy AI is here. The ultimate smartphone with built-in S Pen and AI-powered features.",
    featured: true,
    category: "flagship",
  },
  {
    id: "pixel-8-pro",
    name: "Google Pixel 8 Pro",
    brand: "Google",
    price: 999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&h=800&fit=crop",
    ],
    condition: "new",
    stock: 20,
    rating: 4.7,
    reviews: 1456,
    specs: {
      display: '6.7" LTPO OLED',
      processor: "Google Tensor G3",
      ram: "12GB",
      storage: "128GB",
      camera: "50MP + 48MP + 48MP",
      battery: "5050mAh",
    },
    description: "The best of Google AI, now in a phone. Stunning photos, helpful features, and 7 years of updates.",
    featured: true,
    category: "flagship",
  },
  {
    id: "xiaomi-14-ultra",
    name: "Xiaomi 14 Ultra",
    brand: "Xiaomi",
    price: 1099,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=800&fit=crop",
    ],
    condition: "new",
    stock: 8,
    rating: 4.6,
    reviews: 892,
    specs: {
      display: '6.73" LTPO AMOLED',
      processor: "Snapdragon 8 Gen 3",
      ram: "16GB",
      storage: "512GB",
      camera: "50MP Leica Quad Camera",
      battery: "5000mAh",
    },
    description: "Photography legend. Co-engineered with Leica for professional-grade mobile photography.",
    featured: true,
    category: "camera",
  },
  {
    id: "oneplus-12",
    name: "OnePlus 12",
    brand: "OnePlus",
    price: 799,
    originalPrice: 899,
    image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=800&h=800&fit=crop",
    ],
    condition: "new",
    stock: 25,
    rating: 4.7,
    reviews: 1234,
    specs: {
      display: '6.82" LTPO AMOLED',
      processor: "Snapdragon 8 Gen 3",
      ram: "12GB",
      storage: "256GB",
      camera: "50MP + 64MP + 48MP",
      battery: "5400mAh",
    },
    description: "Never Settle. Flagship performance with 100W fast charging and Hasselblad camera.",
    category: "flagship",
  },
  {
    id: "samsung-a54",
    name: "Samsung Galaxy A54 5G",
    brand: "Samsung",
    price: 449,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&h=800&fit=crop",
    ],
    condition: "new",
    stock: 30,
    rating: 4.5,
    reviews: 3421,
    specs: {
      display: '6.4" Super AMOLED',
      processor: "Exynos 1380",
      ram: "8GB",
      storage: "128GB",
      camera: "50MP + 12MP + 5MP",
      battery: "5000mAh",
    },
    description: "Awesome is for everyone. Premium features at an accessible price.",
    category: "midrange",
  },
  {
    id: "iphone-14",
    name: "iPhone 14",
    brand: "Apple",
    price: 699,
    originalPrice: 799,
    image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=800&h=800&fit=crop",
    ],
    condition: "like-new",
    stock: 18,
    rating: 4.6,
    reviews: 5678,
    specs: {
      display: '6.1" Super Retina XDR',
      processor: "A15 Bionic",
      ram: "6GB",
      storage: "128GB",
      camera: "12MP + 12MP",
      battery: "3279mAh",
    },
    description: "Big and bigger. A huge display for icons, maps and more.",
    category: "flagship",
  },
  {
    id: "xiaomi-redmi-note-13",
    name: "Xiaomi Redmi Note 13",
    brand: "Xiaomi",
    price: 199,
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&h=800&fit=crop",
    ],
    condition: "new",
    stock: 50,
    rating: 4.4,
    reviews: 2156,
    specs: {
      display: '6.67" AMOLED',
      processor: "Snapdragon 685",
      ram: "6GB",
      storage: "128GB",
      camera: "108MP + 8MP + 2MP",
      battery: "5000mAh",
    },
    description: "Smart living, new Notes. Incredible value with flagship features.",
    category: "budget",
  },
  {
    id: "oppo-find-x7",
    name: "OPPO Find X7 Ultra",
    brand: "OPPO",
    price: 999,
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=800&h=800&fit=crop",
    ],
    condition: "new",
    stock: 10,
    rating: 4.7,
    reviews: 567,
    specs: {
      display: '6.82" LTPO AMOLED',
      processor: "Dimensity 9300",
      ram: "16GB",
      storage: "256GB",
      camera: "50MP Hasselblad Quad",
      battery: "5000mAh",
    },
    description: "Find the extraordinary. Hasselblad camera with dual periscope telephoto.",
    category: "camera",
  },
  {
    id: "pixel-7a",
    name: "Google Pixel 7a",
    brand: "Google",
    price: 449,
    originalPrice: 499,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&h=800&fit=crop",
    ],
    condition: "new",
    stock: 35,
    rating: 4.6,
    reviews: 1876,
    specs: {
      display: '6.1" OLED',
      processor: "Google Tensor G2",
      ram: "8GB",
      storage: "128GB",
      camera: "64MP + 13MP",
      battery: "4385mAh",
    },
    description: "Google's smartest phone at an amazing price.",
    category: "midrange",
  },
  {
    id: "iphone-se-2022",
    name: "iPhone SE (2022)",
    brand: "Apple",
    price: 429,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=800&fit=crop",
    ],
    condition: "new",
    stock: 22,
    rating: 4.4,
    reviews: 4532,
    specs: {
      display: '4.7" Retina HD',
      processor: "A15 Bionic",
      ram: "4GB",
      storage: "64GB",
      camera: "12MP",
      battery: "2018mAh",
    },
    description: "Love the power. Love the price. Compact design with flagship chip.",
    category: "budget",
  },
  {
    id: "oneplus-nord-3",
    name: "OnePlus Nord 3",
    brand: "OnePlus",
    price: 399,
    image: "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=800&h=800&fit=crop",
    ],
    condition: "new",
    stock: 28,
    rating: 4.5,
    reviews: 987,
    specs: {
      display: '6.74" AMOLED',
      processor: "Dimensity 9000",
      ram: "8GB",
      storage: "128GB",
      camera: "50MP + 8MP + 2MP",
      battery: "5000mAh",
    },
    description: "More power to you. Flagship processor at mid-range price.",
    category: "midrange",
  },
];

export const getPhoneById = (id: string): Phone | undefined => {
  return phones.find((phone) => phone.id === id);
};

export const getFeaturedPhones = (): Phone[] => {
  return phones.filter((phone) => phone.featured);
};

export const getPhonesByBrand = (brand: string): Phone[] => {
  return phones.filter((phone) => phone.brand.toLowerCase() === brand.toLowerCase());
};

export const getPhonesByCategory = (category: string): Phone[] => {
  return phones.filter((phone) => phone.category === category);
};

export const filterPhones = (
  filters: {
    brand?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    condition?: string;
    search?: string;
  }
): Phone[] => {
  return phones.filter((phone) => {
    if (filters.brand && phone.brand.toLowerCase() !== filters.brand.toLowerCase()) return false;
    if (filters.category && phone.category !== filters.category) return false;
    if (filters.minPrice && phone.price < filters.minPrice) return false;
    if (filters.maxPrice && phone.price > filters.maxPrice) return false;
    if (filters.condition && phone.condition !== filters.condition) return false;
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        phone.name.toLowerCase().includes(searchLower) ||
        phone.brand.toLowerCase().includes(searchLower) ||
        phone.description.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });
};
