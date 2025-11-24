import React from 'react';
import { motion } from 'framer-motion';
import { Star, MousePointer2 } from 'lucide-react';

const Routine: React.FC = () => {
  return (
    <section className="bg-dermiot-paper py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side Text */}
        <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
                 <h3 className="text-lg font-serif italic border-b border-black/10 pb-2 inline-block">Original Skincare Lotion</h3>
                 <h2 className="text-3xl font-serif text-dermiot-dark leading-tight">
                    <span className="italic">For Healthy, Glowing Skin</span>
                 </h2>
                 <p className="text-dermiot-primary font-medium">Skincare is Not Optional</p>
                 <MousePointer2 className="w-6 h-6 text-dermiot-dark transform rotate-[-15deg]" />
            </div>

            <div className="bg-[#3E2723] text-white p-8 rounded-lg relative overflow-hidden mt-12 group cursor-pointer">
                <div className="relative z-10">
                    <h3 className="text-xl mb-12">Healthy Glowing Skin</h3>
                    <div className="flex justify-between items-end">
                        <div>
                            <span className="text-5xl font-serif italic">75%</span>
                            <span className="text-xs ml-2 uppercase opacity-70">Growth</span>
                        </div>
                        <ArrowTopRightIcon className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                </div>
            </div>
        </div>

        {/* Center Image */}
        <div className="lg:col-span-4 flex flex-col items-center text-center relative">
            <div className="mb-4 inline-flex items-center gap-2 border border-dermiot-dark/20 px-4 py-1 rounded-full bg-white/50 backdrop-blur-sm">
                <Star className="w-4 h-4 text-dermiot-dark" />
                <span className="text-xs font-medium">Glow the natural way</span>
            </div>
            
            <motion.h2 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="text-5xl font-serif text-dermiot-dark mb-8 leading-none"
            >
                Routine is <br/> the root of <br/> radiance
            </motion.h2>

            <div className="relative w-full max-w-md aspect-[4/5] rounded-t-full overflow-hidden bg-white border-8 border-white shadow-xl">
                <img 
                    src="https://images.unsplash.com/photo-1595867602551-a9d5d4101942?q=80&w=600&auto=format&fit=crop" 
                    alt="Man with eye patches"
                    className="w-full h-full object-cover"
                />
            </div>
        </div>

        {/* Right Side Products */}
        <div className="lg:col-span-4 space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="flex-1">
                     <p className="text-xs text-gray-500 mb-1">Your skin our priority</p>
                     <h4 className="font-serif text-lg text-dermiot-dark leading-tight">Wellness in Mind and Body</h4>
                     <div className="mt-4 flex items-center gap-2 text-xs font-bold text-dermiot-dark">
                        <span>misolo</span>
                        <div className="h-4 w-px bg-gray-300"></div>
                        <span>Flaunt your beautiful skin.</span>
                     </div>
                </div>
                <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=200&auto=format&fit=crop" className="w-20 h-20 object-contain" alt="Jar"/>
            </div>

            <div className="bg-[#FADCD9] p-8 rounded-xl text-center">
                <h4 className="font-serif text-xl text-dermiot-dark mb-4">Natural Essence</h4>
                <img 
                    src="https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=200&auto=format&fit=crop" 
                    alt="Dropper Bottle"
                    className="w-32 h-auto mx-auto mix-blend-multiply"
                />
            </div>
        </div>
      </div>
    </section>
  );
};

const ArrowTopRightIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
);

export default Routine;