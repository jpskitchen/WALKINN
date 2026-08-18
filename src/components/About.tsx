import { motion } from 'motion/react';
import { whyChooseUs } from '../data';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="w-full lg:w-1/2"
        >
          <div className="relative rounded-2xl overflow-hidden aspect-4/5 shadow-2xl">
            <img 
              src="/images/product-photo.png" 
              alt="Premium Indian Sweets Box"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 border-4 border-gold/30 rounded-2xl m-4 pointer-events-none" />
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full lg:w-1/2"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-burgundy">
            Sweetness Crafted with <span className="text-gold italic">Passion</span>
          </h2>
          <p className="text-lg text-darkbrown/80 mb-6">
            JP'S KITCHEN is a premium Indian sweets brand specializing in handcrafted sweets made with quality ingredients, rich dry fruits, and authentic flavors. 
          </p>
          <p className="text-lg text-darkbrown/80 mb-10">
            From celebrations and festivals to gifting and everyday indulgence, our collection brings together traditional Indian favorites and modern chocolate-inspired creations, making every occasion a little more special.
          </p>
          
          <div className="space-y-6">
            <h3 className="text-2xl font-bold border-b border-cream-dark pb-4 text-burgundy">Why Choose JP'S KITCHEN?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyChooseUs.map((item, index) => (
                <div key={index}>
                  <h4 className="text-lg font-bold text-burgundy mb-2">{item.title}</h4>
                  <p className="text-sm text-darkbrown/70 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
