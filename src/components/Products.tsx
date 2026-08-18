import { useState } from 'react';
import { motion } from 'motion/react';
import { products } from '../data';
import { Category, Product } from '../types';
import { MessageCircle } from 'lucide-react';

const categories: Category[] = ['All Sweets', 'Dry Fruit Specials', 'Chocolate Specials', 'Traditional Mithai'];

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [selectedWeight, setSelectedWeight] = useState(product.prices[0].weight);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const currentPrice = product.prices.find(p => p.weight === selectedWeight)?.amount || product.prices[0].amount;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-cream-dark flex flex-col group"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={product.images[currentImageIndex]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.images.length > 1 && (
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
            {product.images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImageIndex(i);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentImageIndex === i ? 'bg-white w-4' : 'bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`View image ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold mb-2 text-burgundy">{product.name}</h3>
        <p className="text-darkbrown/70 text-sm mb-4 flex-grow">{product.description}</p>
        
        <ul className="mb-4 space-y-1">
          {product.highlights.slice(0, 2).map((h, i) => (
            <li key={i} className="text-xs font-medium text-burgundy/80 flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-gold mr-2" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mb-4 flex flex-wrap gap-2">
          {product.prices.map((price) => (
            <button
              key={price.weight}
              onClick={() => setSelectedWeight(price.weight)}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-colors border ${
                selectedWeight === price.weight
                  ? 'bg-burgundy text-cream border-burgundy'
                  : 'bg-white text-darkbrown border-cream-dark hover:border-burgundy'
              }`}
            >
              {price.weight}
            </button>
          ))}
        </div>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-cream-dark">
          <div>
            <span className="block text-xs text-darkbrown/50 uppercase tracking-wider mb-0.5">Price</span>
            <span className="text-xl font-bold text-darkbrown">₹{currentPrice}</span>
          </div>
          
          <a 
            href={`https://wa.me/917874964631?text=${encodeURIComponent(`Hi, I would like to enquire about ${product.name} (${selectedWeight}) priced at ₹${currentPrice}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-burgundy hover:bg-burgundy-dark text-cream px-4 py-2.5 rounded-md text-sm font-medium transition-colors"
          >
            <MessageCircle size={16} />
            <span>Enquire Now</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<Category>('All Sweets');
  
  const filteredProducts = activeCategory === 'All Sweets' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="py-24 px-4 bg-cream max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Products</h2>
        <div className="w-24 h-1 bg-gold mx-auto mb-8 rounded-full" />
        
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category 
                  ? 'bg-burgundy text-cream shadow-md' 
                  : 'bg-cream-dark text-darkbrown hover:bg-burgundy/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
}
