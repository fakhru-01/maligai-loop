import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Order, OrderStatus, PaymentMethod, Rider } from '../data/orders';
import type { CartItem, Address } from '../data/stores';
import { mockAddresses } from '../data/stores';

interface AppContextType {
  // Customer state
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  currentAddress: Address | null;
  setCurrentAddress: (address: Address) => void;
  userAddresses: Address[];
  
  // Order state
  currentOrder: Order | null;
  setCurrentOrder: (order: Order | null) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  
  // Merchant state
  merchantOrders: Order[];
  addMerchantOrder: (order: Order) => void;
  updateMerchantOrderStatus: (orderId: string, status: OrderStatus) => void;
  
  // Rider state
  riderInfo: Rider | null;
  setRiderInfo: (rider: Rider | null) => void;
  riderOrders: Order[];
  addRiderOrder: (order: Order) => void;
  completeRiderOrder: (orderId: string) => void;
  
  // Admin state
  allOrders: Order[];
  
  // Language
  language: 'tamil' | 'english';
  setLanguage: (lang: 'tamil' | 'english') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentAddress, setCurrentAddress] = useState<Address | null>(mockAddresses[0]);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [merchantOrders, setMerchantOrders] = useState<Order[]>([]);
  const [riderInfo, setRiderInfo] = useState<Rider | null>(null);
  const [riderOrders, setRiderOrders] = useState<Order[]>([]);
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [language, setLanguage] = useState<'tamil' | 'english'>('tamil');

  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const existingItem = prev.find(i => i.product.id === item.product.id);
      if (existingItem) {
        return prev.map(i => 
          i.product.id === item.product.id 
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, item];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart(prev => prev.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    if (currentOrder && currentOrder.id === orderId) {
      setCurrentOrder({ ...currentOrder, status, updatedAt: new Date() });
    }
    setAllOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status, updatedAt: new Date() } : order
    ));
    setMerchantOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status, updatedAt: new Date() } : order
    ));
    setRiderOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status, updatedAt: new Date() } : order
    ));
  };

  const addMerchantOrder = (order: Order) => {
    setMerchantOrders(prev => [order, ...prev]);
    setAllOrders(prev => [order, ...prev]);
  };

  const updateMerchantOrderStatus = (orderId: string, status: OrderStatus) => {
    updateOrderStatus(orderId, status);
  };

  const addRiderOrder = (order: Order) => {
    setRiderOrders(prev => [order, ...prev]);
  };

  const completeRiderOrder = (orderId: string) => {
    setRiderOrders(prev => prev.filter(order => order.id !== orderId));
    updateOrderStatus(orderId, 'delivered');
  };

  return (
    <AppContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      currentAddress,
      setCurrentAddress,
      userAddresses: mockAddresses,
      currentOrder,
      setCurrentOrder,
      updateOrderStatus,
      merchantOrders,
      addMerchantOrder,
      updateMerchantOrderStatus,
      riderInfo,
      setRiderInfo,
      riderOrders,
      addRiderOrder,
      completeRiderOrder,
      allOrders,
      language,
      setLanguage
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
