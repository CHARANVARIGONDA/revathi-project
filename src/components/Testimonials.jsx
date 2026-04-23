import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah M.',
    text: "Revathi helped me navigate one of the toughest transitions in my career. Her approach is both practical and deeply empathetic. I couldn't recommend her enough.",
    rating: 5,
  },
  {
    id: 2,
    name: 'Rahul K.',
    text: "Therapy always felt intimidating until I started my sessions here. It's a truly safe space where I felt heard for the first time without any judgment.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily T.',
    text: "The coping mechanisms I've learned have completely changed how I handle my anxiety. It's not just talk therapy; it's real, actionable growth.",
    rating: 5,
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative">
        
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-600 tracking-widest uppercase mb-3">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">Stories of Growth</h3>
        </div>

        <div className="relative">
          <Quote className="absolute -top-10 -left-6 text-brand-100 w-24 h-24 -z-10" />
          
          <div className="relative min-h-[250px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-50 p-8 md:p-12 rounded-[2rem] text-center shadow-lg border border-slate-100"
              >
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="text-brand-400 fill-brand-400" size={24} />
                  ))}
                </div>
                
                <p className="text-xl md:text-2xl text-slate-700 leading-relaxed font-medium mb-8">
                  "{testimonials[currentIndex].text}"
                </p>
                
                <div className="font-bold text-slate-900 text-lg">
                  {testimonials[currentIndex].name}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4 mt-8">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-brand-50 hover:text-brand-600 hover:border-brand-200 transition-colors shadow-sm"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-brand-50 hover:text-brand-600 hover:border-brand-200 transition-colors shadow-sm"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
