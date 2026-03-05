import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Package, Search, ToggleLeft, ToggleRight, Edit2, Plus } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { products, categories } from '../../data/stores';

export function MerchantInventory() {
  const navigate = useNavigate();
  const [inventory, setInventory] = useState(products.map(p => ({ ...p, storeId: '1' })));
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredInventory = inventory.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.nameTamil.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  const toggleStock = (productId: string) => {
    setInventory(prev => prev.map(item => 
      item.id === productId ? { ...item, inStock: !item.inStock } : item
    ));
  };

  return (
    <div className="min-h-screen bg-maligai-offwhite">
      <Header title="Inventory" titleTamil="சரக்கு பட்டியல்" showBack />

      <div className="px-4 py-4">
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-12 pr-4 py-3 bg-white border-2 border-gray-200 rounded-maligai focus:outline-none focus:border-maligai-maroon focus:ring-2 focus:ring-maligai-maroon/20"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-maligai-maroon text-white'
                : 'bg-white text-gray-700'
            }`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-maligai-maroon text-white'
                  : 'bg-white text-gray-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-maligai shadow-maligai p-3">
            <p className="text-xs text-gray-600">Total Items</p>
            <p className="text-2xl text-maligai-maroon">{inventory.length}</p>
          </div>
          <div className="bg-white rounded-maligai shadow-maligai p-3">
            <p className="text-xs text-gray-600">In Stock</p>
            <p className="text-2xl text-maligai-green">{inventory.filter(i => i.inStock).length}</p>
          </div>
        </div>

        {/* Products List */}
        <div className="space-y-3 mb-20">
          {filteredInventory.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-maligai shadow-maligai p-4"
            >
              <div className="flex gap-3">
                <img 
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-maligai-sm"
                />
                <div className="flex-1">
                  <h3 className="text-sm text-gray-800 mb-1">{item.name}</h3>
                  <p className="text-xs tamil-text text-gray-600 mb-2">{item.nameTamil}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-lg text-maligai-maroon">₹{item.price}</span>
                    <span className="text-xs text-gray-500">{item.unit}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button className="p-2 text-gray-400 hover:text-maligai-maroon">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => toggleStock(item.id)}>
                    {item.inStock ? (
                      <ToggleRight size={40} className="text-maligai-green" />
                    ) : (
                      <ToggleLeft size={40} className="text-gray-300" />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Add Item Button */}
      <div className="fixed bottom-4 right-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-4 bg-maligai-maroon text-white rounded-full shadow-maligai-lg"
        >
          <Plus size={28} />
        </motion.button>
      </div>
    </div>
  );
}
