import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingCart, Star, Phone, ChevronRight } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { useApp } from '../../context/AppContext';
import { stores, products, categories } from '../../data/stores';
import { CustomerBottomNav } from '../../components/CustomerBottomNav';

export function StorePage() {
  const { storeId } = useParams();
  const navigate = useNavigate();
  const { cart, addToCart } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const store = stores.find(s => s.id === storeId);
  const storeProducts = products.filter(p => p.storeId === storeId);
  
  const filteredProducts = selectedCategory === 'all' 
    ? storeProducts 
    : storeProducts.filter(p => p.category === selectedCategory);

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  if (!store) return null;

  const handleAddToCart = (product: typeof products[0]) => {
    if (product.inStock) {
      addToCart({ product, quantity: 1 });
    }
  };

  return (
    <div className="min-h-screen bg-maligai-offwhite pb-24">
      <Header 
        title={store.name} 
        titleTamil={store.nameTamil} 
        showBack
        rightAction={
          <button className="p-2 hover:bg-white/10 rounded-full">
            <Phone size={20} />
          </button>
        }
      />

      {/* Store Banner */}
      <div className="relative h-48">
        <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
              <Star size={14} className="text-maligai-yellow fill-maligai-yellow" />
              <span className="text-sm">{store.rating}</span>
            </div>
            <span className="text-sm">• {store.distance}</span>
            <span className="text-sm">• {store.deliveryTime}</span>
          </div>
          <p className="text-xs opacity-90">{store.area}</p>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white px-4 py-4 shadow-maligai sticky top-0 z-40 overflow-x-auto">
        <div className="flex gap-2 whitespace-nowrap">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full transition-all ${
              selectedCategory === 'all'
                ? 'bg-maligai-maroon text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full transition-all ${
                selectedCategory === cat.id
                  ? 'bg-maligai-maroon text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span>{cat.name}</span>
              <span className="text-xs ml-2 tamil-text opacity-75">{cat.nameTamil}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-4 py-4">
        <div className="grid grid-cols-2 gap-3">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-maligai shadow-maligai overflow-hidden"
            >
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-32 object-cover"
                />
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs">
                      Out of Stock
                    </span>
                  </div>
                )}
              </div>
              <div className="p-3">
                <h3 className="text-sm text-gray-800 mb-1 line-clamp-1">{product.name}</h3>
                <p className="text-xs tamil-text text-gray-600 mb-2 line-clamp-1">{product.nameTamil}</p>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-lg text-maligai-maroon">₹{product.price}</p>
                    <p className="text-xs text-gray-500">{product.unit}</p>
                  </div>
                </div>
                <Button
                  onClick={() => handleAddToCart(product)}
                  disabled={!product.inStock}
                  size="sm"
                  className="w-full"
                  variant={product.inStock ? 'primary' : 'ghost'}
                >
                  Add
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Cart */}
      {cartItemCount > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-4 left-4 right-4 z-50"
        >
          <button
            onClick={() => navigate('/customer/cart')}
            className="w-full bg-maligai-maroon text-white px-6 py-4 rounded-maligai-lg shadow-maligai-lg flex items-center justify-between hover:shadow-maligai-lg hover:scale-[1.02] transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <ShoppingCart size={24} />
                <span className="absolute -top-2 -right-2 bg-maligai-yellow text-maligai-maroon text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              </div>
              <span>View Cart</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">₹{cartTotal}</span>
              <ChevronRight size={20} />
            </div>
          </button>
        </motion.div>
      )}
      
      <CustomerBottomNav />
    </div>
  );
}