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
}

export interface User {
  id: number;
  name: string;
  email: string;
  listings: number[];
}

export interface CartItem {
  id: number;
  software: Software;
}

export interface Wallet {
  balance: number;
  transactions: Transaction[];
}

export interface Transaction {
  id: number;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  date: string;
}
