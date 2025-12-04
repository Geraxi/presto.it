

export type User = {
  id: number;
  name: string;
  email: string;
  isRevisor: boolean;
  password?: string;
  storeId?: number;
  earnings?: number; // Total earnings from reviewing ads
};

export type Store = {
  id: number;
  name: string;
  description: string;
  logo: string;
  ownerId: number;
};

export type AdStatus = 'pending' | 'approved' | 'rejected';

export type CategoryKey =
  | 'electronics'
  | 'furniture'
  | 'clothing'
  | 'motors'
  | 'books_magazines'
  | 'sports'
  | 'real_estate'
  | 'collectibles'
  | 'music_movies'
  | 'jobs';

export type Ad = {
  id: number;
  title: Record<Language['code'], string>;
  description: Record<Language['code'], string>;
  price: number;
  category: CategoryKey;
  userId: number;
  status: AdStatus;
  images: string[]; // file paths or base64 data URLs
  watermarkedImages?: string[];
  storeId?: number; // Optional: associate ad with a store
};

export type Language = {
  code: 'it' | 'en' | 'es';
  name: string;
  flag: string;
  locale: string;
};

export type View =
  | { name: 'home' }
  | { name: 'ad_detail'; adId: number }
  | { name: 'create_ad' }
  | { name: 'login' }
  | { name: 'register' }
  | { name: 'revisor_dashboard' }
  | { name: 'work_with_us' }
  | { name: 'become_seller' }
  | { name: 'store_detail'; storeId: number }
  | { name: 'profile'; initialTab?: 'approved' | 'pending' | 'rejected' }
  | { name: 'my_listings' }
  | { name: 'manage_store' }
  | { name: 'basket' }
  | { name: 'checkout' };

export type ImageAnalysisResult = {
  safe: boolean;
  tags: string[];
  description: string;
};

export type TextAnalysisResult = {
  safe: boolean;
  tags: string[];
  reason: string;
};

export type BasketItem = {
  adId: number;
  quantity: number;
  addedAt: number; // timestamp
};

export type Order = {
  id: number;
  userId: number;
  items: BasketItem[];
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: number;
  paymentMethod?: string;
};

export type NewAd = {
  price: number;
  category: CategoryKey;
  images: string[];
  title: string;
  description: string;
  storeId?: number;
};

export type AppState = {
  users: User[];
  currentUser: User | null;
  ads: Ad[];
  stores: Store[];
  language: Language;
  view: View;
  searchTerm: string;
  selectedCategory: string;
  basket: BasketItem[];
  orders: Order[];
};

export type AppActions = {
  setState: (newState: Partial<AppState>) => void;
  setView: (view: View) => void;
  setLanguage: (language: Language) => void;
  setSearchTerm: (term: string) => void;
  setSelectedCategory: (category: string) => void;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => void;
  logout: () => void;
  addAd: (newAd: NewAd) => void;
  updateAd: (ad: Ad) => void;
  deleteAd: (adId: number) => void;
  createStore: (storeName: string, storeDescription: string) => void;
  updateStore: (storeId: number, storeName: string, storeDescription: string) => void;
  openLogin: () => void;
  deleteAccount: () => void;
  becomeRevisor: () => void;
  addEarnings: (userId: number, amount: number) => void;
  addToBasket: (adId: number) => void;
  removeFromBasket: (adId: number) => void;
  updateBasketQuantity: (adId: number, quantity: number) => void;
  clearBasket: () => void;
  checkout: (paymentMethod: string) => void;
};