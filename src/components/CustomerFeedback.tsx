import { useState } from 'react';
import { Star, MessageSquareHeart, Quote, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const initialReviews = [
  {
    id: 1,
    name: 'HAPPY PRAJAPATI',
    rating: 5,
    comment: 'Absolutely love the Khajur Dryfruit Barafi! It has the perfect balance of sweetness and the quality of dry fruits is exceptional. Will definitely order again for Diwali.',
    date: 'August 2026'
  },
  {
    id: 2,
    name: 'ASHVIN PATEL',
    rating: 5,
    comment: 'The Dark Chocolate Exotica is a game changer. It beautifully blends traditional mithai with modern chocolate flavors. Beautiful packaging as well, perfect for gifting!',
    date: 'August 2026'
  },
  {
    id: 3,
    name: 'SALONI CHAUHAN',
    rating: 4,
    comment: 'The Kaju Katali melts in your mouth. You can really taste the premium cashews used. Highly recommend JP\'S KITCHEN for authentic Indian sweets.',
    date: 'July 2026'
  },
  {
    id: 4,
    name: 'VIKRAM SINGH',
    rating: 5,
    comment: 'Ordered the festive hamper for our corporate event and everyone was blown away by the quality. The Pista Laddu is absolutely divine. Great service and prompt delivery!',
    date: 'July 2026'
  }
];

export default function CustomerFeedback() {
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);
  const [reviews, setReviews] = useState(initialReviews);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Add the new review to the top of the list locally
    const newReview = {
      id: Date.now(),
      name,
      rating,
      comment,
      date: 'Just now'
    };
    
    setReviews([newReview, ...reviews]);
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setComment('');
      setRating(5);
    }, 4000);
  };

  return (
    <section id="feedback" className="py-24 bg-cream-dark/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-burgundy font-heading mb-4">Customer Sweetness</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
          <p className="mt-4 text-darkbrown/80 font-body max-w-2xl mx-auto">See what our lovely customers have to say about our handcrafted premium sweets.</p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <AnimatePresence>
            {(showAllReviews ? reviews : reviews.slice(0, 4)).map((review, index) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: (index % 4) * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-cream-dark relative flex flex-col h-full"
              >
                <Quote className="absolute top-6 right-6 text-gold/20" size={48} />
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={18} 
                      className={i < review.rating ? 'fill-gold text-gold' : 'text-cream-dark'} 
                    />
                  ))}
                </div>
                <p className="text-darkbrown/80 font-body mb-6 leading-relaxed relative z-10 flex-grow line-clamp-5">"{review.comment}"</p>
                <div className="mt-auto">
                  <p className="font-bold text-burgundy font-heading">{review.name}</p>
                  <p className="text-sm text-darkbrown/50 font-body">{review.date}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {reviews.length > 4 && (
          <div className="flex justify-center mb-20">
            <button
              onClick={() => setShowAllReviews(!showAllReviews)}
              className="flex items-center gap-2 text-burgundy hover:text-gold font-bold transition-colors font-body px-8 py-3 border-2 border-burgundy hover:border-gold rounded-full"
            >
              {showAllReviews ? 'Show Less' : 'Read More Reviews'}
              {showAllReviews ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
          </div>
        )}

        {/* Feedback Form */}
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-cream-dark max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-burgundy font-heading">Share Your Experience</h3>
            <p className="text-darkbrown/70 mt-2 font-body">We'd love to hear your thoughts on our sweets!</p>
          </div>
          
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10"
            >
              <div className="w-20 h-20 bg-gold/10 text-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquareHeart size={40} />
              </div>
              <h3 className="text-2xl font-bold text-burgundy font-heading mb-3">Thank You, {name}!</h3>
              <p className="text-darkbrown/80 font-body text-lg">Your review means the world to us and helps us continue crafting sweetness with love.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-darkbrown mb-2 font-body">Your Name</label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-cream-dark focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all font-body bg-cream/30"
                  placeholder="e.g. Rahul Sharma"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-darkbrown mb-2 font-body">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star 
                        size={32} 
                        className={`${star <= rating ? 'fill-gold text-gold' : 'text-cream-dark'} transition-colors`} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="comment" className="block text-sm font-medium text-darkbrown mb-2 font-body">Your Review</label>
                <textarea
                  id="comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-cream-dark focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all font-body bg-cream/30 resize-none"
                  placeholder="Tell us what you loved about our sweets..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-burgundy hover:bg-burgundy-dark text-cream font-medium py-4 px-6 rounded-xl transition-colors font-body flex items-center justify-center gap-2 group text-lg shadow-md hover:shadow-lg"
              >
                Submit Feedback
                <Star size={20} className="group-hover:fill-cream transition-colors" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
