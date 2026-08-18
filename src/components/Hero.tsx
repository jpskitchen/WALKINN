import { motion } from 'motion/react';

export default function Hero() {
  const heroBg = '/images/main-image.jpeg';
  return (
    <div className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-darkbrown/50" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center mb-8"
        >
          <img 
            src="/logo.png" 
            alt="JP's Kitchen Logo" 
            className="h-28 md:h-40 object-contain rounded-full shadow-2xl bg-darkbrown/30 p-2 backdrop-blur-sm border border-gold/30"
          />
          <p className="text-white [text-shadow:0_0_10px_rgba(255,255,255,0.8)] tracking-[0.2em] uppercase text-sm mt-4 font-medium">Welcome to JP'S KITCHEN</p>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6 leading-tight"
        >
          <span className="text-gold">Homemade with Heart.</span><br/>
          <span className="text-cream">Crafted with Care.</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-cream-dark mb-10 max-w-2xl mx-auto"
        >
          Premium Indian sweets crafted with rich ingredients, traditional flavors, and a modern touch.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#products" className="w-full sm:w-auto px-8 py-3.5 bg-burgundy hover:bg-burgundy-dark text-cream rounded-sm font-medium transition-colors shadow-lg">
            Explore Our Sweets
          </a>
          <a 
            href={`https://wa.me/917874964631?text=${encodeURIComponent("Hi, I would like to place an order for some sweets.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 bg-gold hover:bg-gold-hover text-darkbrown rounded-sm font-medium transition-colors shadow-lg"
          >
            Order Now
          </a>
        </motion.div>
      </div>
    </div>
  );
}
