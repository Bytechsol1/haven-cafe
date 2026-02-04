import React, { useState } from 'react';
import { Star, Quote, PenSquare, X } from 'lucide-react';
import { REVIEWS as INITIAL_REVIEWS } from '../constants';

export const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newReview, setNewReview] = useState({ name: '', rating: 5, text: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReview.name && newReview.text) {
      setReviews([{ author: newReview.name, rating: newReview.rating, text: newReview.text }, ...reviews]);
      setNewReview({ name: '', rating: 5, text: '' });
      setIsFormOpen(false);
    }
  };

  return (
    <section className="py-20 bg-cafe-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-cafe-brown mb-4">What Our Guests Say</h2>
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex text-amber-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="text-stone-500 font-medium">4.8 Average Rating</span>
            </div>
            
            <button 
              onClick={() => setIsFormOpen(true)}
              className="flex items-center space-x-2 bg-cafe-accent text-white px-6 py-2 rounded-full hover:bg-orange-700 transition-colors shadow-md"
            >
              <PenSquare className="w-4 h-4" />
              <span>Write a Review</span>
            </button>
          </div>
        </div>

        {/* Review Form Modal */}
        {isFormOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full relative animate-fade-in-up">
              <button 
                onClick={() => setIsFormOpen(false)}
                className="absolute top-4 right-4 text-stone-400 hover:text-stone-600"
              >
                <X className="w-6 h-6" />
              </button>
              <h3 className="text-2xl font-serif font-bold text-cafe-brown mb-6">Share Your Experience</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Your Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full border border-stone-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-cafe-accent focus:border-transparent"
                    value={newReview.name}
                    onChange={e => setNewReview({...newReview, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Rating</label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({...newReview, rating: star})}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star 
                          className={`w-8 h-8 ${star <= newReview.rating ? 'text-amber-400 fill-current' : 'text-stone-300'}`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Review</label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full border border-stone-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-cafe-accent focus:border-transparent"
                    value={newReview.text}
                    onChange={e => setNewReview({...newReview, text: e.target.value})}
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-cafe-brown text-white py-3 rounded-lg font-bold hover:bg-stone-800 transition-colors"
                >
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 relative hover:shadow-md transition-shadow">
              <Quote className="absolute top-6 right-6 w-8 h-8 text-stone-200" />
              <div className="flex text-amber-400 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-stone-600 mb-6 italic min-h-[4rem]">"{review.text}"</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-cafe-green rounded-full flex items-center justify-center text-white font-bold mr-3">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-stone-800 text-sm">{review.author}</p>
                  <p className="text-stone-400 text-xs">Guest</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <button className="text-cafe-accent font-semibold hover:underline">Read more reviews on our listing →</button>
        </div>
      </div>
    </section>
  );
};
