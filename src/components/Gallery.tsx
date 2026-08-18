import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const galleryImages = [
  {
    uniqueId: 'gal-new-1',
    image: '/images/product-photo.png',
    name: 'Premium Sweet Box',
    category: 'Specials'
  },
  {
    uniqueId: 'gal-1',
    image: '/images/1.jpeg',
    name: 'Khajur Dryfruit Barafi',
    category: 'Featured Sweet'
  },
  {
    uniqueId: 'gal-2',
    image: '/images/2.png',
    name: 'Anjir Dryfruit Barafi',
    category: 'Featured Sweet'
  },
  {
    uniqueId: 'gal-3',
    image: '/images/3.jpeg',
    name: 'Dark Chocolate Exotica',
    category: 'Featured Sweet'
  },
  {
    uniqueId: 'gal-4',
    image: '/images/4.jpeg',
    name: 'White Chocolate Exotica',
    category: 'Featured Sweet'
  },
  {
    uniqueId: 'gal-5',
    image: '/images/5.jpeg',
    name: 'Pista Laddu',
    category: 'Featured Sweet'
  },
  {
    uniqueId: 'gal-6',
    image: '/images/6.jpeg',
    name: 'Kaju Katali',
    category: 'Featured Sweet'
  },
  {
    uniqueId: 'gal-7',
    image: '/images/7.jpeg',
    name: 'Golden Touch',
    category: 'Preparation'
  },
  {
    uniqueId: 'gal-8',
    image: '/images/8.png',
    name: 'Perfect Assortment',
    category: 'Collections'
  },
  {
    uniqueId: 'gal-9',
    image: '/images/9.jpeg',
    name: 'Handcrafted Joy',
    category: 'Specials'
  },
  {
    uniqueId: 'gal-10',
    image: '/images/10.png',
    name: 'Sweet Heritage',
    category: 'Legacy'
  },
  {
    uniqueId: 'gal-11',
    image: '/images/11.jpeg',
    name: 'Gourmet Flavors',
    category: 'Innovation'
  },
  {
    uniqueId: 'gal-12',
    image: '/images/12.jpeg',
    name: 'Luxury Boxes',
    category: 'Gifting'
  },
  {
    uniqueId: 'gal-prod-1',
    image: '/images/anjeer-dryfruit.jpg',
    name: 'Anjeer Dryfruit',
    category: 'Featured Sweet'
  },
  {
    uniqueId: 'gal-prod-2',
    image: '/images/dark-chocolate.png',
    name: 'Dark Chocolate Exotica',
    category: 'Chocolate Specials'
  },
  {
    uniqueId: 'gal-prod-3',
    image: '/images/kaju-katli.jpg',
    name: 'Kaju Katli',
    category: 'Traditional Mithai'
  },
  {
    uniqueId: 'gal-prod-4',
    image: '/images/kaju-pista-laddu.jpg',
    name: 'Kaju Pista Laddu',
    category: 'Traditional Mithai'
  },
  {
    uniqueId: 'gal-prod-5',
    image: '/images/khajur-dryfruit-barfi.jpeg',
    name: 'Khajur Dryfruit Barfi',
    category: 'Featured Sweet'
  },
  {
    uniqueId: 'gal-prod-6',
    image: '/images/white-chocolate-exotica.jpeg',
    name: 'White Chocolate Exotica',
    category: 'Chocolate Specials'
  },
  {
    uniqueId: 'gal-main',
    image: '/images/main-image.jpeg',
    name: 'Signature Collection',
    category: 'Showcase'
  }
];

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const allImages = galleryImages;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % allImages.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section id="gallery" className="py-24 bg-cream relative overflow-hidden">
      <div className="max-w-[100vw] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12 px-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy mb-6 font-heading">
            Photo Gallery
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full mb-6" />
          <p className="text-lg text-darkbrown/80 max-w-2xl mx-auto font-body mb-8">
            A visual treat of our handcrafted premium Indian sweets.
          </p>
        </motion.div>

        <motion.div 
          className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center perspective-[1200px]"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDragEnd={(e, { offset, velocity }) => {
            if (offset.x < -50 || velocity.x < -500) {
              handleNext();
            } else if (offset.x > 50 || velocity.x > 500) {
              handlePrev();
            }
          }}
        >
          <AnimatePresence initial={false}>
            {allImages.map((item, index) => {
              let offset = index - currentIndex;
              if (offset < -Math.floor(allImages.length / 2)) offset += allImages.length;
              if (offset > Math.floor(allImages.length / 2)) offset -= allImages.length;

              const isCenter = offset === 0;
              if (Math.abs(offset) > 3) return null;

              const xOffset = offset * 60; // 60% of element width
              const scale = isCenter ? 1 : Math.max(0.6, 1 - Math.abs(offset) * 0.15);
              const zIndex = 20 - Math.abs(offset);
              const rotateY = offset * -25;
              const opacity = isCenter ? 1 : Math.max(0.3, 1 - Math.abs(offset) * 0.25);

              return (
                <motion.div
                  key={item.uniqueId}
                  initial={false}
                  animate={{
                    x: `${xOffset}%`,
                    scale: scale,
                    zIndex: zIndex,
                    rotateY: rotateY,
                    opacity: opacity,
                  }}
                  transition={{
                    duration: 0.5,
                    ease: "easeInOut"
                  }}
                  className={`absolute w-[280px] sm:w-[320px] md:w-[400px] aspect-[4/3] rounded-2xl shadow-xl overflow-hidden cursor-pointer ${
                    isCenter ? 'ring-4 ring-gold' : ''
                  }`}
                  onClick={() => setCurrentIndex(index)}
                  style={{
                    transformOrigin: "center center",
                    transformStyle: "preserve-3d"
                  }}
                >
                  <div className="w-full h-full bg-darkbrown relative group">
                    <img
                      src={item.image}
                      alt={`${item.name} view`}
                      className={`w-full h-full object-cover transition-transform duration-700 ${
                        isCenter ? 'group-hover:scale-110' : ''
                      } ${!isCenter && 'brightness-50'}`}
                    />
                    {isCenter && (
                      <div className="absolute inset-0 bg-gradient-to-t from-darkbrown/90 via-darkbrown/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <h3 className="text-xl font-bold text-cream font-heading translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          {item.name}
                        </h3>
                        <p className="text-gold text-sm mt-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                          {item.category}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="flex justify-center mt-12 gap-2 flex-wrap max-w-3xl mx-auto px-4 relative z-20">
          {allImages.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-burgundy w-8' 
                  : 'bg-burgundy/20 w-2 hover:bg-burgundy/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
