export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  image: string;
};

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export type OrderStatus = 'new' | 'cooking' | 'ready' | 'completed';

export type Order = {
  id: string;
  displayCode: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: number;
  estimatedTime: string;
  queuePosition?: number;
};
