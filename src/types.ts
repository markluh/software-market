export interface Software {
  id: number;
  name: string;
  description: string;
  price: number;
  rating: number;
  image_url: string;
  category: string;
  seller: {
    id: number;
    name: string;
    email: string;
  };
  seller_id?: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  password?: string;
  listings: number[];
  cart_items?: Software[];
  wallet_balance?: number;
}

export interface CartItem {
  id: number;
  user_id: number;
  software_id: number;
  software: Software;
}

export interface Wallet {
  balance: number;
  transactions: Transaction[];
}

export interface Transaction {
  id: number;
  type: 'purchase' | 'sale' | 'deposit' | 'withdrawal';
  amount: number;
  description: string;
  date: string;
}

export interface NewsArticle {
  id: number;
  title: string;
  content: string;
  published_date: string;
  image_url: string;
}

export enum View {
  LANDING,
  BROWSE,
  SELL,
  LOGIN,
  REGISTER,
  PROFILE,
  CART,
  CHECKOUT,
  WALLET,
}
