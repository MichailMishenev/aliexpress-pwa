export interface Product {
  id: number;
  title: string;
  price: number;
  oldPrice?: number;
  image: string;
  rating: number;
  reviewsCount: number;
  category: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  createdAt: string;
  status: 'processing' | 'shipped' | 'delivered';
}

export interface Review {
  id: string;
  productId: number;
  author: string;
  text: string;
  rating: number;
  date: string;
}

export interface Question {
  id: string;
  productId: number;
  text: string;
  date: string;
}
