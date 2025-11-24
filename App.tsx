import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Products from './components/Products';
import Philosophy from './components/Philosophy';
import Routine from './components/Routine';
import Footer from './components/Footer';
import GeminiAdvisor from './components/GeminiAdvisor';

function App() {
  return (
    <div className="font-sans bg-dermiot-paper text-dermiot-dark selection:bg-dermiot-accent selection:text-dermiot-dark">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Products />
        <Philosophy />
        <Routine />
      </main>
      <Footer />
      <GeminiAdvisor />
    </div>
  );
}

export default App;