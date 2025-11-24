import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, User, Bot } from 'lucide-react';
import { getSkinAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

const GeminiAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hello! I am Dr. Glow. Describe your skin type or concerns, and I will build a custom routine for you.' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const response = await getSkinAdvice(input);
    
    const aiMessage: ChatMessage = { role: 'model', text: response };
    setMessages(prev => [...prev, aiMessage]);
    setIsLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        className="fixed bottom-6 right-6 z-40 bg-dermiot-dark text-dermiot-accent p-4 rounded-full shadow-xl border-2 border-dermiot-accent flex items-center gap-2 hover:scale-105 transition-transform"
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <Sparkles className="w-6 h-6 animate-pulse" />
        <span className="font-bold hidden md:inline">AI Skin Expert</span>
      </motion.button>

      {/* Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-[90vw] md:w-[400px] h-[500px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden border border-dermiot-dark/10"
          >
            {/* Header */}
            <div className="bg-dermiot-dark text-white p-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-dermiot-accent" />
                    <h3 className="font-serif text-lg">Dr. Glow <span className="text-xs opacity-70 font-sans ml-1">AI Powered</span></h3>
                </div>
                <button onClick={() => setIsOpen(false)} className="hover:text-dermiot-accent">
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto bg-dermiot-paper">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex mb-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`flex gap-2 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                             <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-dermiot-primary text-white' : 'bg-dermiot-accent text-dermiot-dark'}`}>
                                {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                             </div>
                             <div className={`p-3 rounded-xl text-sm ${msg.role === 'user' ? 'bg-dermiot-primary text-white rounded-tr-none' : 'bg-white text-dermiot-dark border border-gray-200 rounded-tl-none shadow-sm'}`}>
                                {msg.text}
                             </div>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start mb-4">
                         <div className="flex gap-2 max-w-[80%]">
                             <div className="w-8 h-8 rounded-full bg-dermiot-accent text-dermiot-dark flex items-center justify-center">
                                <Bot size={14} />
                             </div>
                             <div className="bg-white p-3 rounded-xl rounded-tl-none border border-gray-200 flex gap-1">
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                             </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100 flex gap-2">
                <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about acne, dry skin..." 
                    className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-dermiot-primary"
                />
                <button 
                    onClick={handleSend}
                    disabled={isLoading}
                    className="bg-dermiot-dark text-white p-2 rounded-full hover:bg-dermiot-primary disabled:opacity-50 transition-colors"
                >
                    <Send size={18} />
                </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GeminiAdvisor;