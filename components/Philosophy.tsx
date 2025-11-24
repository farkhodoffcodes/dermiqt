import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const Philosophy: React.FC = () => {
  return (
    <section className="bg-dermiot-dark text-white relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        {/* Image Side */}
        <div className="relative h-96 lg:h-full">
            <img 
                src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1000&auto=format&fit=crop" 
                alt="Woman smiling applying cream"
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-dermiot-dark/50 lg:to-transparent"></div>
        </div>

        {/* Content Side */}
        <div className="p-12 lg:p-20 flex flex-col justify-center relative">
            <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="flex items-center gap-2 text-sm text-dermiot-cream/70 mb-8"
            >
                <div className="border border-dermiot-cream/30 rounded-full p-1">
                    <div className="w-2 h-2 bg-dermiot-accent rounded-full"></div>
                </div>
                <span>Make your skin beauty</span>
            </motion.div>

            <h2 className="text-5xl lg:text-6xl font-serif leading-tight mb-6">
                Skin glows when <br/> the soul does
            </h2>
            
            <p className="text-dermiot-cream/70 max-w-md mb-12 leading-relaxed">
                Great skin doesn't come from many products, just the right ones that work together. We believe in holistic beauty that starts from within.
            </p>

            <div className="flex flex-wrap gap-8 items-center border-t border-white/10 pt-8">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                        <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=100&auto=format&fit=crop" className="w-8 h-8 rounded-full object-cover" alt="Product icon"/>
                    </div>
                    <div className="text-sm">
                        <p className="font-serif text-lg underline">Read Product</p>
                        <p className="text-xs text-dermiot-cream/60">Case Study</p>
                    </div>
                </div>

                <div className="w-px h-12 bg-white/20 hidden sm:block"></div>

                <div>
                    <p className="text-3xl font-serif italic">29%</p>
                    <p className="text-xs text-dermiot-cream/60">Flat Discounts</p>
                </div>
            </div>

            <div className="mt-12 flex gap-6 items-center">
                <button className="bg-dermiot-accent text-dermiot-dark px-8 py-3 rounded-full font-bold hover:bg-white transition-colors">
                    GET GLOWING
                </button>
                <a href="#" className="text-sm font-bold uppercase tracking-widest hover:text-dermiot-accent">Learn More</a>
            </div>

             {/* Decorative Flower */}
             <motion.img 
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                src="https://cdn-icons-png.flaticon.com/512/5968/5968587.png" // Placeholder for sunflower
                className="absolute bottom-10 right-10 w-24 h-24 opacity-20 grayscale invert"
                alt="Flower"
             />
        </div>
      </div>
    </section>
  );
};

export default Philosophy;