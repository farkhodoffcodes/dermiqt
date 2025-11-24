import React from 'react';
import { Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#251614] text-white/80 py-20 px-6 text-sm">
        <div className="max-w-7xl mx-auto">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 border-b border-white/10 pb-8">
                 <h1 className="text-4xl font-serif text-white">DERMIQT</h1>
                 <div className="flex gap-4 mt-4 md:mt-0">
                    <span className="uppercase tracking-widest text-xs opacity-50">Social</span>
                    <Instagram className="w-4 h-4 hover:text-dermiot-accent cursor-pointer" />
                    <Facebook className="w-4 h-4 hover:text-dermiot-accent cursor-pointer" />
                    <Linkedin className="w-4 h-4 hover:text-dermiot-accent cursor-pointer" />
                 </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                <div>
                    <h4 className="font-bold text-white mb-6">Policies</h4>
                    <ul className="space-y-3 opacity-70">
                        <li className="hover:text-dermiot-accent cursor-pointer">Return</li>
                        <li className="hover:text-dermiot-accent cursor-pointer">Shipping</li>
                        <li className="hover:text-dermiot-accent cursor-pointer">Terms</li>
                        <li className="hover:text-dermiot-accent cursor-pointer">Subscription</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-6">Company</h4>
                    <ul className="space-y-3 opacity-70">
                        <li className="hover:text-dermiot-accent cursor-pointer">Contact</li>
                        <li className="hover:text-dermiot-accent cursor-pointer">Stockists</li>
                        <li className="hover:text-dermiot-accent cursor-pointer">Glossery</li>
                        <li className="hover:text-dermiot-accent cursor-pointer">FAQ</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-6">About</h4>
                    <ul className="space-y-3 opacity-70">
                        <li className="hover:text-dermiot-accent cursor-pointer">Story behind</li>
                        <li className="hover:text-dermiot-accent cursor-pointer">Customer Reviews</li>
                        <li className="hover:text-dermiot-accent cursor-pointer">History</li>
                    </ul>
                </div>
                <div>
                     <h4 className="font-bold text-white mb-6">Get in touch</h4>
                     <p className="opacity-70 mb-4">info@dermiere.com</p>
                     <p className="opacity-70 mb-6">1 (324) 456 876 46</p>
                     <p className="opacity-50 text-xs">2118 Thornridge Cir. Syracuse, United States</p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center mt-20 pt-8 border-t border-white/5 text-xs opacity-40">
                <p>Designed by Rylie Studio</p>
                <p>@All rights Reserved by Rylie Studio • 2025</p>
                <p>Terms of usage</p>
            </div>
        </div>
    </footer>
  );
};

export default Footer;