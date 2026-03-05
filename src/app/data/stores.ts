// Mock data for stores in Ramanathapuram & Paramakudi

export interface Store {
  id: string;
  name: string;
  nameTamil: string;
  rating: number;
  distance: string;
  deliveryTime: string;
  image: string;
  area: string;
  phone: string;
}

export const stores: Store[] = [
  {
    id: "1",
    name: "Nachiyar Supermarket",
    nameTamil: "நாச்சியார் சூப்பர்மார்க்கெட்",
    rating: 4.8,
    distance: "0.8 km",
    deliveryTime: "15-20 mins",
    image: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400",
    area: "Near Bus Stand, Ramanathapuram",
    phone: "+91 98765 43210"
  },
  {
    id: "2",
    name: "Sri Murugan Stores",
    nameTamil: "ஸ்ரீ முருகன் ஸ்டோர்ஸ்",
    rating: 4.6,
    distance: "1.2 km",
    deliveryTime: "20-25 mins",
    image: "https://images.unsplash.com/photo-1583736902324-6a82b2b16934?w=400",
    area: "Opposite Meenakshi Temple, Paramakudi",
    phone: "+91 98765 43211"
  },
  {
    id: "3",
    name: "Lakshmi Provisions",
    nameTamil: "லட்சுமி பிராவிஷன்ஸ்",
    rating: 4.7,
    distance: "0.5 km",
    deliveryTime: "10-15 mins",
    image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=400",
    area: "Main Road, Ramanathapuram",
    phone: "+91 98765 43212"
  },
  {
    id: "4",
    name: "Annai Provision Store",
    nameTamil: "அன்னை பிராவிஷன் ஸ்டோர்",
    rating: 4.5,
    distance: "2.0 km",
    deliveryTime: "25-30 mins",
    image: "https://images.unsplash.com/photo-1534723328310-e82dad3ee43f?w=400",
    area: "Near Government Hospital, Paramakudi",
    phone: "+91 98765 43213"
  }
];

export interface Product {
  id: string;
  name: string;
  nameTamil: string;
  price: number;
  unit: string;
  image: string;
  category: string;
  inStock: boolean;
  storeId: string;
}

export const categories = [
  { id: "rice", name: "Rice & Grains", nameTamil: "அரிசி & தானியங்கள்" },
  { id: "oil", name: "Oil & Ghee", nameTamil: "எண்ணெய் & நெய்" },
  { id: "vegetables", name: "Vegetables", nameTamil: "காய்கறிகள்" },
  { id: "dairy", name: "Dairy", nameTamil: "பால் பொருட்கள்" },
  { id: "snacks", name: "Snacks", nameTamil: "சிற்றுண்டி" },
  { id: "pulses", name: "Pulses", nameTamil: "பருப்பு வகைகள்" },
  { id: "spices", name: "Spices", nameTamil: "மசாலா" },
  { id: "beverages", name: "Beverages", nameTamil: "பானங்கள்" }
];

export const products: Product[] = [
  // Rice & Grains
  { id: "p1", name: "Ponni Rice", nameTamil: "பொன்னி அரிசி", price: 65, unit: "1 kg", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300", category: "rice", inStock: true, storeId: "1" },
  { id: "p2", name: "Sona Masoori", nameTamil: "சோனா மசூரி", price: 60, unit: "1 kg", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300", category: "rice", inStock: true, storeId: "1" },
  { id: "p3", name: "Idli Rice", nameTamil: "இட்லி அரிசி", price: 55, unit: "1 kg", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300", category: "rice", inStock: true, storeId: "1" },
  
  // Oil & Ghee
  { id: "p4", name: "Gingelly Oil", nameTamil: "நல்லெண்ணெய்", price: 220, unit: "1 L", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300", category: "oil", inStock: true, storeId: "1" },
  { id: "p5", name: "Coconut Oil", nameTamil: "தேங்காய் எண்ணெய்", price: 180, unit: "500 ml", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300", category: "oil", inStock: true, storeId: "1" },
  { id: "p6", name: "Ghee", nameTamil: "நெய்", price: 540, unit: "500 ml", image: "https://images.unsplash.com/photo-1628288482987-f4d58f5264e1?w=300", category: "oil", inStock: true, storeId: "1" },
  
  // Vegetables
  { id: "p7", name: "Tomato", nameTamil: "தக்காளி", price: 30, unit: "1 kg", image: "https://images.unsplash.com/photo-1546470427-227a2a4e6997?w=300", category: "vegetables", inStock: true, storeId: "1" },
  { id: "p8", name: "Onion", nameTamil: "வெங்காயம்", price: 40, unit: "1 kg", image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=300", category: "vegetables", inStock: true, storeId: "1" },
  { id: "p9", name: "Brinjal", nameTamil: "கத்தரிக்காய்", price: 35, unit: "500 g", image: "https://images.unsplash.com/photo-1659261200833-ec993e768c49?w=300", category: "vegetables", inStock: true, storeId: "1" },
  { id: "p10", name: "Drumstick", nameTamil: "முருங்கைக்காய்", price: 50, unit: "500 g", image: "https://images.unsplash.com/photo-1615485736512-2b8e2a3b5f7a?w=300", category: "vegetables", inStock: false, storeId: "1" },
  
  // Dairy
  { id: "p11", name: "Milk", nameTamil: "பால்", price: 28, unit: "500 ml", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300", category: "dairy", inStock: true, storeId: "1" },
  { id: "p12", name: "Curd", nameTamil: "தயிர்", price: 30, unit: "500 ml", image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=300", category: "dairy", inStock: true, storeId: "1" },
  { id: "p13", name: "Buttermilk", nameTamil: "மோர்", price: 20, unit: "500 ml", image: "https://images.unsplash.com/photo-1600788907416-456578634209?w=300", category: "dairy", inStock: true, storeId: "1" },
  
  // Snacks
  { id: "p14", name: "Murukku", nameTamil: "முறுக்கு", price: 120, unit: "250 g", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300", category: "snacks", inStock: true, storeId: "1" },
  { id: "p15", name: "Mixture", nameTamil: "மிக்சர்", price: 100, unit: "250 g", image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=300", category: "snacks", inStock: true, storeId: "1" },
  
  // Pulses
  { id: "p16", name: "Toor Dal", nameTamil: "துவரம் பருப்பு", price: 140, unit: "1 kg", image: "https://images.unsplash.com/photo-1596040033229-a0b55ee8c041?w=300", category: "pulses", inStock: true, storeId: "1" },
  { id: "p17", name: "Moong Dal", nameTamil: "பாசி பருப்பு", price: 130, unit: "1 kg", image: "https://images.unsplash.com/photo-1596040033229-a0b55ee8c041?w=300", category: "pulses", inStock: true, storeId: "1" },
  
  // Spices
  { id: "p18", name: "Turmeric Powder", nameTamil: "மஞ்சள் தூள்", price: 80, unit: "100 g", image: "https://images.unsplash.com/photo-1615485500834-bc10199bc727?w=300", category: "spices", inStock: true, storeId: "1" },
  { id: "p19", name: "Chilli Powder", nameTamil: "மிளகாய் தூள்", price: 90, unit: "100 g", image: "https://images.unsplash.com/photo-1599639832848-f5f6e7e5d9ba?w=300", category: "spices", inStock: true, storeId: "1" },
  
  // Beverages
  { id: "p20", name: "Tea Powder", nameTamil: "டீ பவுடர்", price: 160, unit: "250 g", image: "https://images.unsplash.com/photo-1597318281659-7a8a8634e7db?w=300", category: "beverages", inStock: true, storeId: "1" },
  { id: "p21", name: "Coffee Powder", nameTamil: "காபி பவுடர்", price: 380, unit: "250 g", image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=300", category: "beverages", inStock: true, storeId: "1" }
];

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Address {
  id: string;
  label: string;
  house: string;
  landmark: string;
  area: string;
  phone: string;
}

export const mockAddresses: Address[] = [
  {
    id: "addr1",
    label: "Home",
    house: "12/3A, Gandhi Street",
    landmark: "Opposite Amman Temple",
    area: "Ramanathapuram",
    phone: "+91 98765 43210"
  },
  {
    id: "addr2",
    label: "Amma House",
    house: "45B, Bharathi Nagar",
    landmark: "Near Government School",
    area: "Paramakudi",
    phone: "+91 98765 43211"
  }
];
