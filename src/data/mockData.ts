import { Vendor, MenuItem, Review, Recommendation, User } from '../types';

// Sample users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Kwame Asante',
    email: 'kwame@example.com',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    favoriteVendors: ['1', '3'],
    location: { city: 'Accra', region: 'Greater Accra' },
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Ama Osei',
    email: 'ama@example.com',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    favoriteVendors: ['2', '4'],
    location: { city: 'Kumasi', region: 'Ashanti' },
    createdAt: new Date('2024-02-01')
  }
];

// Sample menu items
const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Traditional Waakye',
    description: 'Rice and beans cooked with millet leaves, served with stew, gari, and boiled egg',
    price: 15,
    imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Main Dish',
    isAvailable: true
  },
  {
    id: '2',
    name: 'Jollof Rice',
    description: 'Spicy rice dish cooked in tomato sauce with vegetables and your choice of protein',
    price: 20,
    imageUrl: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Main Dish',
    isAvailable: true
  },
  {
    id: '3',
    name: 'Kelewele',
    description: 'Spiced fried plantain cubes with ginger and pepper',
    price: 8,
    imageUrl: 'https://images.pexels.com/photos/5737241/pexels-photo-5737241.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Snack',
    isAvailable: true
  },
  {
    id: '4',
    name: 'Fufu with Light Soup',
    description: 'Pounded cassava and plantain served with chicken light soup',
    price: 25,
    imageUrl: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Main Dish',
    isAvailable: true
  },
  {
    id: '5',
    name: 'Banku with Tilapia',
    description: 'Fermented corn and cassava dough served with grilled tilapia and pepper sauce',
    price: 30,
    imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Main Dish',
    isAvailable: true
  },
  {
    id: '6',
    name: 'Red Red',
    description: 'Black-eyed peas stew with palm oil, served with fried plantain',
    price: 18,
    imageUrl: 'https://images.pexels.com/photos/5737241/pexels-photo-5737241.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Main Dish',
    isAvailable: true
  }
];

// Sample vendors
export const mockVendors: Vendor[] = [
  {
    id: '1',
    name: 'Mama Akosua\'s Kitchen',
    email: 'mama.akosua@example.com',
    phone: '+233 24 123 4567',
    location: {
      address: '123 Oxford Street',
      city: 'Accra',
      region: 'Greater Accra',
      coordinates: { lat: 5.6037, lng: -0.1870 }
    },
    description: 'Authentic Ghanaian dishes prepared with love and traditional recipes passed down through generations.',
    priceRange: 'cheap',
    dishes: ['Waakye', 'Jollof Rice', 'Kelewele'],
    menuItems: [menuItems[0], menuItems[1], menuItems[2]],
    rating: 4.8,
    reviewCount: 127,
    imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    isVerified: true,
    createdAt: new Date('2023-08-15')
  },
  {
    id: '2',
    name: 'Kofi\'s Spot',
    email: 'kofi@example.com',
    phone: '+233 20 987 6543',
    location: {
      address: '45 Kejetia Market',
      city: 'Kumasi',
      region: 'Ashanti',
      coordinates: { lat: 6.6885, lng: -1.6244 }
    },
    description: 'Best fufu in Kumasi! We specialize in traditional soups and stews.',
    priceRange: 'moderate',
    dishes: ['Fufu', 'Light Soup', 'Palm Nut Soup'],
    menuItems: [menuItems[3], menuItems[4]],
    rating: 4.6,
    reviewCount: 89,
    imageUrl: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400',
    isVerified: true,
    createdAt: new Date('2023-09-01')
  },
  {
    id: '3',
    name: 'Auntie Esi\'s Banku Bar',
    email: 'esi@example.com',
    phone: '+233 26 555 7890',
    location: {
      address: '78 Tema Station Road',
      city: 'Tema',
      region: 'Greater Accra',
      coordinates: { lat: 5.6698, lng: -0.0166 }
    },
    description: 'Fresh banku made daily with the finest tilapia from Volta Lake.',
    priceRange: 'moderate',
    dishes: ['Banku', 'Tilapia', 'Pepper Sauce'],
    menuItems: [menuItems[4], menuItems[5]],
    rating: 4.9,
    reviewCount: 156,
    imageUrl: 'https://images.pexels.com/photos/5737241/pexels-photo-5737241.jpeg?auto=compress&cs=tinysrgb&w=400',
    isVerified: true,
    createdAt: new Date('2023-07-20')
  },
  {
    id: '4',
    name: 'Nana Yaa\'s Delights',
    email: 'nanayaa@example.com',
    phone: '+233 24 111 2222',
    location: {
      address: '12 Liberation Road',
      city: 'Takoradi',
      region: 'Western',
      coordinates: { lat: 4.8845, lng: -1.7554 }
    },
    description: 'Premium Ghanaian cuisine with a modern twist. Perfect for special occasions.',
    priceRange: 'premium',
    dishes: ['Jollof Rice', 'Grilled Chicken', 'Red Red'],
    menuItems: [menuItems[1], menuItems[5]],
    rating: 4.7,
    reviewCount: 203,
    imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    isVerified: true,
    createdAt: new Date('2023-06-10')
  }
];

// Sample reviews
export const mockReviews: Review[] = [
  {
    id: '1',
    userId: '1',
    vendorId: '1',
    rating: 5,
    comment: 'Best waakye in Accra! The stew is perfectly spiced and the portions are generous.',
    createdAt: new Date('2024-01-20'),
    userName: 'Kwame Asante',
    userAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  },
  {
    id: '2',
    userId: '2',
    vendorId: '3',
    rating: 5,
    comment: 'Auntie Esi makes the best banku! Fresh tilapia and amazing pepper sauce.',
    createdAt: new Date('2024-01-18'),
    userName: 'Ama Osei',
    userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  },
  {
    id: '3',
    userId: '1',
    vendorId: '2',
    rating: 4,
    comment: 'Great fufu and soup. The atmosphere is very welcoming.',
    createdAt: new Date('2024-01-15'),
    userName: 'Kwame Asante',
    userAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  }
];

// Sample recommendations
export const mockRecommendations: Recommendation[] = [
  {
    id: '1',
    userId: '1',
    title: 'Best waakye in Accra?',
    content: 'I\'m looking for the best waakye vendor in Accra. Any recommendations?',
    category: 'question',
    location: 'Accra',
    dish: 'Waakye',
    upvotes: 12,
    replies: [
      {
        id: '1',
        userId: '2',
        content: 'Mama Akosua\'s Kitchen on Oxford Street is amazing! Been going there for years.',
        upvotes: 8,
        createdAt: new Date('2024-01-21'),
        userName: 'Ama Osei',
        userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
      }
    ],
    createdAt: new Date('2024-01-20'),
    userName: 'Kwame Asante',
    userAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  },
  {
    id: '2',
    userId: '2',
    title: 'Affordable banku spots in Tema',
    content: 'Looking for good and affordable banku in Tema area. Budget is around GHS 25.',
    category: 'recommendation',
    location: 'Tema',
    dish: 'Banku',
    upvotes: 7,
    replies: [],
    createdAt: new Date('2024-01-19'),
    userName: 'Ama Osei',
    userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  }
];