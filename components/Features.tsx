import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <section className="bg-dermiot-paper py-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Text */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-dermiot-dark/10 pb-8">
            <div className="max-w-2xl">
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-7xl font-serif text-dermiot-dark"
                >
                    Pure Skincare
                </motion.h2>
                <p className="mt-4 text-dermiot-primary max-w-md">
                    Let your skin naturally renew itself. Apply every day for a clear, youthful face everybody!
                </p>
            </div>
            <div className="text-right mt-8 md:mt-0">
                 <motion.h2 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-serif text-dermiot-dark italic"
                 >
                    Elevated Naturally
                 </motion.h2>
                 <a href="#" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider mt-4 hover:text-dermiot-orange transition-colors">
                    See More <ArrowRight className="w-4 h-4" />
                 </a>
            </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Left Card */}
            <motion.div 
                whileHover={{ y: -10 }}
                className="bg-[#FADCD9] p-10 rounded-lg relative overflow-hidden min-h-[500px] group"
            >
                <h3 className="text-4xl font-serif text-dermiot-dark mb-4 relative z-10">Ageless starts <br/> with care</h3>
                
                <div className="mt-10 flex flex-col gap-4 relative z-10">
                     <div className="flex items-center gap-2">
                        <span className="w-4 h-4 bg-dermiot-dark/20 rounded-full animate-pulse"></span>
                        <span className="text-xs font-bold uppercase tracking-widest">Powered By</span>
                     </div>
                     <p className="text-lg font-serif text-dermiot-dark">Daily care keeps your <br/> glow timeless</p>
                </div>

                <div className="absolute bottom-10 left-10 z-10">
                    <div className="bg-dermiot-accent w-24 h-24 rounded-full flex items-center justify-center text-center text-xs font-bold shadow-md transform group-hover:rotate-12 transition-transform">
                        Pure<br/>Skincare
                    </div>
                </div>

                <img 
                    src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop" 
                    alt="Serum Bottle"
                    className="absolute bottom-0 right-0 w-64 h-auto object-contain transform translate-x-10 translate-y-10 group-hover:scale-110 transition-transform duration-500"
                />
            </motion.div>

            {/* Right Column */}
            <div className="flex flex-col gap-8">
                <div className="bg-dermiot-paper border border-dermiot-dark/10 p-8 rounded-lg">
                     <div className="flex justify-between items-start">
                        <h3 className="text-3xl font-serif text-dermiot-dark max-w-xs">Everyday care creates timeless skin</h3>
                        <span className="font-handwriting text-2xl text-dermiot-dark">Lumière</span>
                     </div>
                </div>
                
                <div className="grid grid-cols-2 gap-8 flex-grow">
                    <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className="bg-purple-100 rounded-lg overflow-hidden relative min-h-[250px]"
                    >
                         <img 
                            src="https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=400&auto=format&fit=crop"
                            alt="Soap"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-sm px-3 py-1 text-xs rounded-full">
                            Soap made with carbon
                        </div>
                    </motion.div>
                    <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className="bg-yellow-100 rounded-lg overflow-hidden relative min-h-[250px]"
                    >
                        <img 
                            src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=400&auto=format&fit=crop"
                            alt="Yellow Soap"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 right-4 bg-blue-100 text-blue-800 px-3 py-1 text-xs rounded-full rotate-12">
                            New Arrival
                        </div>
                    </motion.div>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default Features;