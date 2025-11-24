import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Leaf } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-dermiot-dark min-h-screen flex items-center overflow-hidden pt-24 lg:pt-0">
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 h-full relative z-10">
        
        {/* Left Content */}
        <div className="lg:col-span-4 flex flex-col justify-center text-white space-y-8 order-2 lg:order-1">
            <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: 0.2 }}
                className="flex items-center gap-2 text-dermiot-cream/80 text-sm uppercase tracking-wider"
            >
                <Leaf className="w-4 h-4" />
                <span>Care your skin naturally</span>
            </motion.div>

            <motion.h1 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-5xl lg:text-7xl font-serif leading-tight"
            >
                Care Beyond <br />
                <span className="opacity-80">Boundaries</span>
            </motion.h1>

            <div className="flex gap-4 pt-8">
                <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8 }}
                    className="relative"
                >
                   <img 
                     src="https://images.unsplash.com/photo-1615937691194-97dbd3f3dc29?q=80&w=300&auto=format&fit=crop"
                     alt="Avocado"
                     className="w-16 h-16 rounded-full object-cover border-2 border-white/20" 
                   />
                    <p className="text-xs text-dermiot-cream mt-2 max-w-[120px]">CLEAR EXTRA OIL PRESERVE THE YOUTH</p>
                </motion.div>
            </div>
        </div>

        {/* Center Image - The "Portal" */}
        <div className="lg:col-span-4 relative flex items-center justify-center order-1 lg:order-2 h-[50vh] lg:h-auto">
            {/* Large Yellow Circle behind */}
            <motion.button
                 whileHover={{ scale: 1.1 }}
                 className="absolute top-[20%] left-[-20%] z-20 bg-dermiot-accent text-dermiot-dark w-24 h-24 rounded-full flex items-center justify-center font-bold shadow-lg"
            >
                Shop<br/>Now
            </motion.button>

            <div className="relative w-full h-full flex items-center justify-center">
                 {/* Background shape mask simulation */}
                <div className="absolute bg-[#4e342e] w-[120%] h-[80%] rounded-[100%] rotate-[-15deg] z-0"></div>
                
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="relative z-10 rounded-full overflow-hidden w-64 h-64 lg:w-96 lg:h-96 border-4 border-dermiot-cream/10"
                >
                     <img 
                        src="https://images.unsplash.com/photo-1552699452-a33e654fa722?q=80&w=1000&auto=format&fit=crop" 
                        alt="Man with face cream"
                        className="w-full h-full object-cover"
                    />
                </motion.div>
            </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-4 flex flex-col justify-center text-white text-right lg:text-left space-y-8 order-3 relative">
            {/* Rotating Badge Top Right */}
            <div className="hidden lg:block absolute -top-10 right-0">
                <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-32 h-32 relative"
                >
                     <svg viewBox="0 0 100 100" className="w-full h-full fill-white/90">
                        <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent"/>
                        <text fontSize="12">
                            <textPath href="#curve" startOffset="0">
                                • ORGANIC • QUALITY • BEAUTY • SKINCARE
                            </textPath>
                        </text>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Leaf className="w-6 h-6 text-dermiot-accent" />
                    </div>
                </motion.div>
            </div>

            <div className="mt-12 lg:mt-0">
                 <p className="text-xs uppercase tracking-widest text-dermiot-cream/60 mb-2">Natural Growth</p>
                 <motion.h2 
                     initial={{ opacity: 0, x: 50 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ duration: 0.8, delay: 0.5 }}
                     className="text-4xl lg:text-5xl font-serif"
                 >
                    Bold Skin <br />
                    Begins with <br />
                    Balance
                 </motion.h2>
                 
                 <div className="mt-12 flex items-center justify-end lg:justify-start gap-4">
                    <span className="text-3xl font-serif text-dermiot-accent">100%</span>
                    <div className="text-sm leading-tight text-white/80">
                        <span className="text-dermiot-accent font-bold">Organic</span> <br/>
                        Let your skin glow the<br/>natural way
                    </div>
                 </div>
                 
                 <div className="mt-8 flex items-center gap-2 text-xs text-dermiot-cream/60 justify-end lg:justify-start">
                    <Leaf className="w-4 h-4 text-dermiot-accent" />
                    <p>Natural facial skincare must<br/>be in every beauty</p>
                 </div>
            </div>
        </div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-dermiot-paper to-transparent z-10"></div>
    </section>
  );
};

export default Hero;