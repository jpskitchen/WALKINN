import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What ingredients do you use in your sweets?",
    answer: "We use only the finest quality ingredients, including pure ghee, rich nuts.. We never use artificial preservatives, ensuring every bite is as authentic as it is delicious."
  },
  {
    question: "Do you offer vegan or sugar-free options?",
    answer: "Yes! We have a dedicated selection of vegan sweets made with plant-based alternatives and sugar-free treats naturally sweetened with dates and figs. Please check our product categories for specific dietary options."
  },
  {
    question: "How long do the sweets stay fresh?",
    answer: "Dry fruit and ghee-based sweets can last up to 2-3 weeks when stored in a cool, dry place in an airtight container."
  },
  {
    question: "Are your sweets suger-free?",
    answer: "Absolutely. Except for kaju kali, all of our sweets are suger free."
  },
  {
    question: "Can I place a bulk order for a wedding or corporate event?",
    answer: "Yes, we specialize in bulk and customized orders for weddings, festivals, and corporate gifting. Please reach out to us at least 2 weeks in advance to discuss personalized packaging and assortments."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-cream">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-burgundy font-heading mb-4">Frequently Asked Questions</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-sm border border-cream-dark overflow-hidden transition-all duration-300 hover:shadow-md"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-semibold text-darkbrown pr-8 text-lg font-body">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 text-gold"
                >
                  <ChevronDown size={24} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-5 pt-0 text-darkbrown/80 font-body leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
