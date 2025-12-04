import type {
  User,
  Ad,
  Store,
  Language,
  View,
  CategoryKey,
  BasketItem,
  Order,
} from './types.js';

export interface AppState {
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
}

export interface NewAd {
  price: number;
  category: CategoryKey;
  images: string[];
  title: string;
  description: string;
  storeId?: number;
}

export interface AppActions {
  setState: (newState: Partial<AppState>) => void;
  setView: (view: View) => void;
  setLanguage: (language: Language) => void;
  setSearchTerm: (term: string) => void;
  setSelectedCategory: (cat: string) => void;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => void;
  logout: () => void;
  addAd: (newAd: NewAd) => void;
  updateAd: (updatedAd: Ad) => void;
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
}
