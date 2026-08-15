import React, { useState, useEffect } from 'react';
import { ShoppingBag, MapPin, Truck, Coffee, X, Plus, Minus, Instagram, Facebook, Twitter } from 'lucide-react';
import { products } from './data/products';

const App = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A0F0B] selection:bg-[#D4A373] selection:text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#4B2C20] rounded-full flex items-center justify-center text-[#D4A373]">
              <Coffee size={20} />
            </div>
            <span className="text-xl font-bold tracking-tighter uppercase font-serif">Espresso Republic</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
            <a href="#shop" className="hover:text-[#D4A373] transition-colors">Shop Online</a>
            <a href="#locations" className="hover:text-[#D4A373] transition-colors">Our Cafes</a>
            <a href="#delivery" className="hover:text-[#D4A373] transition-colors">Delivery</a>
          </div>

          <button onClick={() => setIsCartOpen(true)} className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ShoppingBag size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#D4A373] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cart.reduce((a, b) => a + b.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover" 
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <span className="text-[#D4A373] font-bold tracking-[0.3em] uppercase mb-4 block">Est. 2024 • Pakistan</span>
            <h1 className="text-6xl md:text-8xl font-serif text-white leading-tight mb-8">
              Freshly Roasted,<br />Delivered Fast.
            </h1>
            <p className="text-xl text-gray-200 mb-10 max-w-xl leading-relaxed">
              Experience the finest artisanal beans sourced globally and roasted locally. Free online delivery to Karachi, Lahore, Islamabad, and nationwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#shop" className="bg-[#D4A373] text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-[#C39262] transition-all text-center">
                Order Online
              </a>
              <a href="#locations" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-white/20 transition-all text-center">
                Visit our Cafes
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-[#4B2C20] py-12 text-white">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-3">
            <Truck className="text-[#D4A373]" size={32} />
            <h3 className="font-bold uppercase tracking-widest text-sm">Free Delivery in Pakistan</h3>
            <p className="text-gray-400 text-xs">On orders above Rs. 2,000</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Coffee className="text-[#D4A373]" size={32} />
            <h3 className="font-bold uppercase tracking-widest text-sm">Freshly Roasted Weekly</h3>
            <p className="text-gray-400 text-xs">Small batches for peak flavor</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <MapPin className="text-[#D4A373]" size={32} />
            <h3 className="font-bold uppercase tracking-widest text-sm">3 Physical Locations</h3>
            <p className="text-gray-400 text-xs">Lahore, Karachi, Islamabad</p>
          </div>
        </div>
      </section>

      {/* Shop Section */}
      <section id="shop" className="py-24 container mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-4">The Brew Guide</h2>
            <p className="text-gray-500">Explore our signature roasts and single-origin beans.</p>
          </div>
          <div className="hidden md:block h-px bg-gray-200 flex-grow mx-12 mb-6" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group flex flex-col h-full bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">
                  {product.type}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-serif mb-2 group-hover:text-[#D4A373] transition-colors">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-6 flex-grow">{product.description}</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                  <span className="font-bold text-lg">Rs. {product.price.toLocaleString()}</span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="p-3 bg-[#4B2C20] text-white rounded-full hover:bg-[#D4A373] transition-all hover:rotate-90"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A0F0B] text-white pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <Coffee className="text-[#D4A373]" size={32} />
                <span className="text-2xl font-bold tracking-tighter uppercase font-serif">Espresso Republic</span>
              </div>
              <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
                We believe coffee is more than just a drink—it's a ritual. Bringing the world's best beans to Pakistan's coffee lovers since 2024.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-[#D4A373] hover:border-[#D4A373] transition-all"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-[#D4A373] hover:border-[#D4A373] transition-all"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-[#D4A373] hover:border-[#D4A373] transition-all"><Twitter size={18} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold uppercase tracking-[0.2em] text-xs mb-8 text-[#D4A373]">Company</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Wholesale</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold uppercase tracking-[0.2em] text-xs mb-8 text-[#D4A373]">Newsletter</h4>
              <p className="text-sm text-gray-400 mb-6">Join our club for brewing guides and new drops.</p>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="w-full bg-white/5 border border-white/10 py-4 px-6 rounded-full text-sm focus:outline-none focus:border-[#D4A373] transition-all"
                />
                <button className="absolute right-2 top-2 bottom-2 bg-[#D4A373] px-6 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#C39262] transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/10 text-center text-xs text-gray-500 tracking-[0.2em] uppercase">
            © 2024 Espresso Republic Pakistan. All Rights Reserved.
          </div>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <div className={`fixed inset-0 z-[100] transition-opacity duration-300 ${isCartOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
        <div className={`absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl transition-transform duration-500 transform ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="h-full flex flex-col">
            <div className="p-6 border-b flex justify-between items-center bg-[#FDFCFB]">
              <h2 className="text-xl font-serif uppercase tracking-widest">Your Cart</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <ShoppingBag size={48} className="mb-4 opacity-20" />
                  <p className="uppercase tracking-widest text-xs font-bold">Your cart is empty</p>
                  <button onClick={() => setIsCartOpen(false)} className="mt-6 text-[#D4A373] font-bold text-sm underline uppercase tracking-widest">Start Shopping</button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4 group">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100">
                        <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between mb-1">
                          <h3 className="font-serif">{item.name}</h3>
                          <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                            <X size={16} />
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mb-3">{item.type}</p>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center border rounded-full py-1 px-3">
                            <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-[#D4A373]"><Minus size={14} /></button>
                            <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-[#D4A373]"><Plus size={14} /></button>
                          </div>
                          <span className="font-bold text-sm text-[#4B2C20]">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t bg-[#FDFCFB]">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-500 uppercase tracking-widest text-xs">Subtotal</span>
                  <span className="font-bold">Rs. {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between mb-8">
                  <span className="text-gray-500 uppercase tracking-widest text-xs">Delivery (Pakistan)</span>
                  <span className="text-green-600 font-bold text-xs uppercase tracking-widest">{cartTotal > 2000 ? 'Free' : 'Rs. 250'}</span>
                </div>
                <button className="w-full bg-[#4B2C20] text-white py-5 rounded-full font-bold uppercase tracking-[0.2em] hover:bg-[#1A0F0B] transition-all shadow-lg hover:shadow-[#D4A373]/20">
                  Checkout Now
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;