export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice: number;
  stock: number;
  rating: number;
  reviews: number;
  badge: string;
  ingredients: string[];
  benefits: string[];
  howToUse: string;
  isActive: boolean;
  updatedAt: string;
};

export type Order = {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  quantity: number;
  totalPrice: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  createdAt: string;
};
