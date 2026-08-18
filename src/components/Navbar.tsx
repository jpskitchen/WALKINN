import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.nav 
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="sticky top-0 z-50 w-full py-4 bg-cream border-b border-cream-dark shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        <div className="text-center md:text-left mb-4 md:mb-0">
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide text-burgundy">
            JP'S KITCHEN
          </h1>
          <p className="text-xs text-burgundy/80 font-medium tracking-widest uppercase">
            Traditional Indian Sweets
          </p>
        </div>
        
        <ul className="flex flex-wrap justify-center gap-6 text-sm md:text-base font-medium text-darkbrown">
          <li><a href="#" className="hover:text-gold transition-colors">Home</a></li>
          <li><a href="#products" className="hover:text-gold transition-colors">Our Sweets</a></li>
          <li><a href="#about" className="hover:text-gold transition-colors">About</a></li>
          <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
          <li><a href="#gifting" className="hover:text-gold transition-colors">Gifting</a></li>
          <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
        </ul>
      </div>
    </motion.nav>
  );
}
