import React, { useState, useEffect } from 'react';
import { Menu, ShoppingBag, Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isScrolled ? 'bg-dermiot-dark/95 backdrop-blur-sm py-4 shadow-lg' : 'bg-transparent py-6'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-white">
        {/* Left: Mobile Menu & Links */}
        <div className="flex items-center gap-8">
            <button className="lg:hidden" onClick={() => setIsMobileMenuOpen(true)}>
                <Menu className="w-6 h-6" />
            </button>
            <div className="hidden lg:flex gap-8 text-sm font-medium tracking-wide">
                <div className="flex items-center gap-2 cursor-pointer hover:text-dermiot-accent transition-colors">
                    <Menu className="w-4 h-4" />
                    <span>MENU</span>
                </div>
                <a href="#" className="hover:text-dermiot-accent transition-colors">PRODUCTS</a>
                <a href="#" className="hover:text-dermiot-accent transition-colors">ABOUT</a>
            </div>
        </div>

        {/* Center: Logo */}
        <div className="text-2xl md:text-3xl font-bold font-sans tracking-widest absolute left-1/2 transform -translate-x-1/2">
            DERMIQT
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-6 md:gap-8">
            <div className="hidden lg:flex gap-8 text-sm font-medium">
                <a href="#" className="hover:text-dermiot-accent transition-colors">REVIEWS</a>
                <a href="#" className="hover:text-dermiot-accent transition-colors">BLOG</a>
            </div>
            <button className="bg-dermiot-accent text-dermiot-dark px-6 py-2 rounded-full text-sm font-bold hover:bg-white transition-colors duration-300">
                SHOP NOW
            </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
            <motion.div 
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                className="fixed inset-0 bg-dermiot-dark z-50 p-8 flex flex-col"
            >
                <button onClick={() => setIsMobileMenuOpen(false)} className="self-end mb-8 text-white">
                    <X className="w-8 h-8" />
                </button>
                <div className="flex flex-col gap-6 text-white text-2xl font-serif">
                    <a href="#" className="hover:text-dermiot-accent">Products</a>
                    <a href="#" className="hover:text-dermiot-accent">About</a>
                    <a href="#" className="hover:text-dermiot-accent">Reviews</a>
                    <a href="#" className="hover:text-dermiot-accent">Blog</a>
                    <a href="#" className="hover:text-dermiot-accent">Contact</a>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;