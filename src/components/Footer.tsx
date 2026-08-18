import { MapPin, Phone, Mail, Instagram, ChevronRight } from 'lucide-react';
import QRCode from 'react-qr-code';

export default function Footer() {
  return (
    <footer id="contact" className="bg-darkbrown pt-20 pb-10 text-cream/80 border-t-8 border-gold">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        
        {/* Brand Column */}
        <div>
          <img 
            src="/logo.png" 
            alt="JP'S KITCHEN Logo" 
            className="h-16 md:h-20 mb-6 object-contain rounded-full bg-cream/10 p-1"
          />
          <p className="mb-6 leading-relaxed font-body">
            Your Celebration Deserves Something Sweet. Shop our premium Indian sweets crafted with rich ingredients and traditional flavors.
          </p>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col items-start gap-3">
              <p className="text-sm font-medium text-cream/80 font-body flex items-center gap-2">
                <span className="w-4 h-[1px] bg-gold"></span>
                Follow Our Sweet Journey
              </p>
              <div className="p-3 bg-white rounded-xl inline-block shadow-lg transition-transform hover:-translate-y-1 duration-300">
                <QRCode 
                  value="https://instagram.com/jps_kitchen_29" 
                  size={100}
                  bgColor="#ffffff"
                  fgColor="#4a1217"
                  level="Q"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-bold bg-cream text-burgundy px-4 py-2 rounded-md inline-block mb-6 uppercase tracking-wider font-heading shadow-sm">
            Quick Links
          </h3>
          <ul className="space-y-3 font-body">
            {[
              { name: 'HOME', href: '#' },
              { name: 'OUR SWEETS', href: '#products' },
              { name: 'ABOUT US', href: '#about' },
              { name: 'GALLERY', href: '#gallery' },
              { name: 'GIFTING', href: '#gifting' }
            ].map((link, i) => (
              <li key={i}>
                <a href={link.href} className="group flex items-center text-cream/80 hover:text-gold transition-colors">
                  <ChevronRight size={16} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-gold mr-2" />
                  <span className="group-hover:translate-x-1 transition-transform duration-300">{link.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Contact Info */}
        <div>
          <h3 className="text-sm font-bold bg-cream text-burgundy px-4 py-2 rounded-md inline-block mb-6 uppercase tracking-wider font-heading shadow-sm">
            Contact Us
          </h3>
          <ul className="space-y-4 font-body">
            <li>
              <a href="https://maps.google.com/?q=Ahmedabad" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-3 -ml-3 rounded-lg hover:bg-white/5 transition-colors group cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold transition-colors">
                  <MapPin className="text-gold group-hover:text-darkbrown transition-colors" size={20} />
                </div>
                <div className="pt-2">
                  <span className="block text-cream/90 group-hover:text-gold transition-colors leading-relaxed">Ahmedabad</span>
                </div>
              </a>
            </li>
            <li>
              <a href="tel:+917874964631" className="flex items-center gap-4 p-3 -ml-3 rounded-lg hover:bg-white/5 transition-colors group cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold transition-colors">
                  <Phone className="text-gold group-hover:text-darkbrown transition-colors" size={20} />
                </div>
                <div>
                  <span className="block text-cream/90 group-hover:text-gold transition-colors">78749 64631</span>
                </div>
              </a>
            </li>
            <li>
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=jpskitchen29@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 -ml-3 rounded-lg hover:bg-white/5 transition-colors group cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold transition-colors">
                  <Mail className="text-gold group-hover:text-darkbrown transition-colors" size={20} />
                </div>
                <div>
                  <span className="block text-cream/90 group-hover:text-gold transition-colors">jpskitchen29@gmail.com</span>
                </div>
              </a>
            </li>
            <li>
              <a href="https://instagram.com/jps_kitchen_29" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-3 -ml-3 rounded-lg hover:bg-white/5 transition-colors group cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold transition-colors">
                  <Instagram className="text-gold group-hover:text-darkbrown transition-colors" size={20} />
                </div>
                <div>
                  <span className="block text-cream/90 group-hover:text-gold transition-colors">@jps_kitchen_29</span>
                </div>
              </a>
            </li>
          </ul>
        </div>
        
      </div>
      
      <div className="max-w-7xl mx-auto px-4 text-center pt-8 border-t border-white/10 text-sm font-body text-cream/50">
        <div className="mb-8 flex flex-col items-center justify-center">
          <div className="flex items-center gap-4 bg-cream text-darkbrown border-2 border-gold px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_25px_rgba(212,175,55,0.6)] cursor-default">
            <img src="/images/fssai-logo-df4c.png" alt="FSSAI Logo" className="h-12 object-contain drop-shadow-sm" />
            <div className="w-[2px] h-10 bg-darkbrown/20"></div>
            <div className="text-left">
              <p className="text-[10px] uppercase tracking-widest text-darkbrown/70 font-bold mb-0.5">Certified & Licensed</p>
              <p className="font-bold text-darkbrown text-sm font-heading tracking-wide">Lic. No.30260723126200650</p>
            </div>
          </div>
        </div>
        <p>&copy; {new Date().getFullYear()} JP'S KITCHEN. All rights reserved.</p>
      </div>
    </footer>
  );
}
