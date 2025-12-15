import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Loader2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Shop from './components/Shop';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';
import FaqPage from './components/FaqPage';
import ContactPage from './components/ContactPage';
import ServicesPage from './components/ServicesPage';
import CategoryHighlight from './components/CategoryHighlight';
import WhyChooseUs from './components/WhyChooseUs';
import { Product, CartItem } from './types';
import { api } from './services/api';

// Helper component to handle initial redirect to home on load
const RedirectToHomeOnLoad = () => {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/', { replace: true });
  }, [navigate]);

  return null;
};

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // State for fetching data from backend
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);

  // Fetch featured products from "Backend"
  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await api.getFeaturedProducts();
        setFeaturedProducts(data);
      } catch (error) {
        console.error("Failed to load featured products:", error);
      } finally {
        setLoadingFeatured(false);
      }
    };

    fetchFeatured();
  }, []);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => 
      prev.map(item => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      })
    );
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <Router>
      {/* This component ensures we start at Home on every reload */}
      <RedirectToHomeOnLoad />
      
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar 
          cartCount={cartCount} 
          onCartClick={() => setIsCartOpen(true)} 
        />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                {/* Credibility Bar */}
                <div className="bg-blue-700 text-white py-3 text-center text-sm md:text-base font-medium shadow-inner">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-around items-center gap-2 md:gap-4">
                    <span>⚡ Quality Certified</span>
                    <span>🚀 Fast & Reliable Delivery</span>
                    <span>📞 Expert Support 24/7</span>
                  </div>
                </div>
                
                <CategoryHighlight />
                
                {/* Featured Products Section */}
                <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between items-end mb-8">
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900">Featured Products</h2>
                      <p className="text-gray-600 mt-2">Check out our best-selling electronics.</p>
                    </div>
                    <Link to="/shop" className="text-blue-600 font-semibold hover:text-blue-800 flex items-center transition-colors">
                      View All Products <ArrowRight className="ml-1 h-5 w-5" />
                    </Link>
                  </div>
                  
                  {loadingFeatured ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="bg-white rounded-xl shadow-md p-4 h-80 animate-pulse border border-gray-100">
                          <div className="bg-gray-200 h-40 rounded-lg mb-4"></div>
                          <div className="bg-gray-200 h-4 w-3/4 rounded mb-2"></div>
                          <div className="bg-gray-200 h-4 w-1/2 rounded"></div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      {featuredProducts.map((product) => (
                        <ProductCard 
                          key={product.id} 
                          product={product} 
                          onAddToCart={addToCart} 
                        />
                      ))}
                    </div>
                  )}
                </section>

                <WhyChooseUs />
              </>
            } />
            <Route path="/shop" element={<Shop onAddToCart={addToCart} />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={
              <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <h2 className="text-4xl font-extrabold text-slate-900 mb-4">About ElectroTech</h2>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
                  Founded in 2024, ElectroTech is dedicated to powering innovation and connectivity. We aim to be your trusted source for high-quality electronics, electrical components, and smart home solutions. Our commitment is to provide both DIY enthusiasts and professional contractors with the best tools and components, backed by unparalleled service and expertise.
                </p>
                <p className="text-md text-gray-600 max-w-3xl mx-auto mt-4">
                 We believe in fostering a community of tech-savvy individuals by offering products that are not only advanced but also reliable and safe. Join us in building a smarter, more connected future.
                </p>
              </div>
            } />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Redirect any unknown routes to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />

        <CartSidebar 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          items={cartItems} 
          onRemoveItem={removeFromCart}
          onUpdateQuantity={updateQuantity}
        />

        <AIAssistant />
      </div>
    </Router>
  );
}

export default App;