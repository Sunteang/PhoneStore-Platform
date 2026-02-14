export interface Phone {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  condition: "new" | "like-new" | "good" | "fair";
  stock: number;
  rating: number;
  reviews: number;
  specs: {
    display: string;
    processor: string;
    ram: string;
    storage: string;
    camera: string;
    battery: string;
  };
  description: string;
  featured?: boolean;
  category: string;
}

export interface CartItem {
  phone: Phone;
  quantity: number;
}

export interface WishlistItem {
  phone: Phone;
  addedAt: Date;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  count: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}
