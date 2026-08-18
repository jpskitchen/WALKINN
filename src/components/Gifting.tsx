import { motion } from 'motion/react';
import { Gift, PartyPopper, Briefcase, Heart } from 'lucide-react';

export default function Gifting() {
  const events = [
    { icon: PartyPopper, label: 'Festival Gifting', desc: 'Celebrate every occasion' },
    { icon: Heart, label: 'Wedding Sweets', desc: 'Elegant sweets for your special day' },
    { icon: Gift, label: 'Birthday Gifting', desc: 'Make their day sweeter' },
    { icon: Briefcase, label: 'Corporate Gifting', desc: 'Premium gifts for clients & teams' },
  ];

  return (
    <section id="gifting" className="py-24 bg-burgundy relative overflow-hidden">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#fdfbf7 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold text-cream mb-6"
        >
           <span className="text-gold">Make Every Occasion Sweeter</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-cream/80 max-w-2xl mx-auto mb-16 font-body"
        >
          Premium sweet boxes for festivals, weddings, birthdays, corporate gifting and special occasions. Customize your assortment to make every celebration memorable.  
        </motion.p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {events.map((event, index) => {
            const Icon = event.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: 0.2 + (index * 0.1) }}
                className="flex flex-col items-center p-8 bg-white/40 backdrop-blur-md rounded-2xl border border-gold/20 shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:bg-burgundy-dark/70 hover:border-gold/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(212,175,55,0.15)]"
              >
                <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mb-5 text-[#FADB8F] border border-gold/30 shadow-[0_0_15px_rgba(212,175,55,0.1)]">
                  <Icon size={40} strokeWidth={1.5} />
                </div>
                <h4 className="text-white font-bold text-xl mb-2 font-heading tracking-wide text-center drop-shadow-md">{event.label}</h4>
                <p className="text-cream/90 text-sm font-medium leading-relaxed text-center">{event.desc}</p>
              </motion.div>
            );
          })}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <a 
            href={`https://wa.me/917874964631?text=${encodeURIComponent("Hi, I would like to enquire about your gifting options for sweets.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-gold hover:bg-gold-hover text-darkbrown font-bold rounded-sm text-lg transition-transform hover:-translate-y-1 shadow-xl font-body"
          >
            Enquire on Whatsapp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
