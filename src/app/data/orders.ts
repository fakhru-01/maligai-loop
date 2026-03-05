// Mock order data and types

import type { Product } from './stores';

export type OrderStatus = 
  | 'placed' 
  | 'packing' 
  | 'ready' 
  | 'rider-assigned' 
  | 'out-for-delivery' 
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'upi' | 'card' | 'cod';

export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  storeId: string;
  storeName: string;
  storeNameTamil: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: {
    house: string;
    landmark: string;
    area: string;
  };
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  otp: string;
  riderId?: string;
  riderName?: string;
  riderPhone?: string;
  createdAt: Date;
  updatedAt: Date;
  isParentCare?: boolean;
  proofPhoto?: string;
}

export interface Rider {
  id: string;
  name: string;
  nameTamil: string;
  phone: string;
  rating: number;
  vehicleNumber: string;
  photo: string;
  isOnline: boolean;
  currentOrders: number;
  totalEarnings: number;
  codCollected: number;
  commissionOwed: number;
}

export const mockRiders: Rider[] = [
  {
    id: "rider1",
    name: "Karthik",
    nameTamil: "கார்த்திக்",
    phone: "+91 98765 43220",
    rating: 4.9,
    vehicleNumber: "TN 79 AB 1234",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    isOnline: true,
    currentOrders: 2,
    totalEarnings: 5600,
    codCollected: 2400,
    commissionOwed: 850
  },
  {
    id: "rider2",
    name: "Murugan",
    nameTamil: "முருகன்",
    phone: "+91 98765 43221",
    rating: 4.7,
    vehicleNumber: "TN 79 AB 5678",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
    isOnline: true,
    currentOrders: 1,
    totalEarnings: 4200,
    codCollected: 1800,
    commissionOwed: 620
  }
];

export const mockOrders: Order[] = [
  {
    id: "ORD001",
    storeId: "1",
    storeName: "Nachiyar Supermarket",
    storeNameTamil: "நாச்சியார் சூப்பர்மார்க்கெட்",
    customerId: "cust1",
    customerName: "Lakshmi",
    customerPhone: "+91 98765 43210",
    deliveryAddress: {
      house: "12/3A, Gandhi Street",
      landmark: "Opposite Amman Temple",
      area: "Ramanathapuram"
    },
    items: [],
    subtotal: 450,
    deliveryFee: 20,
    total: 470,
    paymentMethod: "cod",
    status: "placed",
    otp: "4567",
    createdAt: new Date(),
    updatedAt: new Date()
  }
];
