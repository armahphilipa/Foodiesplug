export interface Vendor {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: {
    address: string;
    city: string;
    region: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  description: string;
  priceRange: 'cheap' | 'moderate' | 'premium';
  dishes: string[];
  menuItems: MenuItem[];
  rating: number;
  reviewCount: number;
  imageUrl?: string;
  isVerified: boolean;
  createdAt: Date;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  category: string;
  isAvailable: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  favoriteVendors: string[];
  location?: {
    city: string;
    region: string;
  };
  createdAt: Date;
}

export interface Review {
  id: string;
  userId: string;
  vendorId: string;
  rating: number;
  comment: string;
  createdAt: Date;
  userName: string;
  userAvatar?: string;
}

export interface Recommendation {
  id: string;
  userId: string;
  title: string;
  content: string;
  category: 'question' | 'recommendation' | 'review';
  location?: string;
  dish?: string;
  upvotes: number;
  replies: Reply[];
  createdAt: Date;
  userName: string;
  userAvatar?: string;
}

export interface Reply {
  id: string;
  userId: string;
  content: string;
  upvotes: number;
  createdAt: Date;
  userName: string;
  userAvatar?: string;
}

export type GhanaianDish = 
  | 'Waakye'
  | 'Fufu'
  | 'Banku'
  | 'Jollof Rice'
  | 'Kelewele'
  | 'Red Red'
  | 'Tuo Zaafi'
  | 'Kontomire Stew'
  | 'Palm Nut Soup'
  | 'Groundnut Soup'
  | 'Light Soup'
  | 'Tilapia'
  | 'Grilled Chicken'
  | 'Kenkey'
  | 'Bofrot'
  | 'Koko';