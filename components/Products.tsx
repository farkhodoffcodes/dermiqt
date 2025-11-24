import React from 'react';
import { Product } from '../types';
import { motion } from 'framer-motion';

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Sun Beauty Oil',
    price: 24.00,
    image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=600&auto=format&fit=crop',
    tag: 'Sun protection'
  },
  {
    id: 2,
    name: 'Exfoliator Gel',
    price: 48.00,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=600&auto=format&fit=crop',
    tag: 'Renewal'
  },
  {
    id: 3,
    name: 'Rose Geranium',
    price: 36.00,
    image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=600&auto=format&fit=crop',
    tag: 'Hydration'
  }
];

const Products: React.FC = () => {
  return (
    <section className="bg-dermiot-paper py-20 px-6">
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
                <h2 className="text-4xl md:text-5xl font-serif text-dermiot-dark max-w-md">
                    Your next favorite <br/> right here
                </h2>
                <div className="flex gap-4 mt-4 md:mt-0 text-xs font-medium text-dermiot-primary flex-wrap justify-end">
                    <span>BEAUTY CARE:</span>
                    <span className="bg-white px-3 py-1 rounded-full shadow-sm">#healthyskin</span>
                    <span className="bg-white px-3 py-1 rounded-full shadow-sm">#stincare</span>
                    <span className="bg-dermiot-dark text-white px-3 py-1 rounded-full shadow-sm">#selfcare</span>
                    <span className="bg-white px-3 py-1 rounded-full shadow-sm">#beauty</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {PRODUCTS.map((product) => (
                    <motion.div 
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="group cursor-pointer"
                    >
                        <div className="bg-[#F2E8DE] aspect-square rounded-lg overflow-hidden mb-4 relative">
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button className="bg-white text-dermiot-dark px-6 py-2 rounded-full text-sm font-bold shadow-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    View Product
                                </button>
                            </div>
                        </div>
                        <div className="flex justify-between items-center border-t border-dermiot-dark/10 pt-4">
                            <h3 className="text-xl font-serif text-dermiot-dark">{product.name}</h3>
                            <span className="text-lg font-medium">${product.price.toFixed(2)}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default Products;