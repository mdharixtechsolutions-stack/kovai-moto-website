import { useState } from 'react';
import { Star, ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { REVIEWS } from '../data/bikes';

export function ReviewsSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % REVIEWS.length);
  };

  const review = REVIEWS[activeIdx];

  return (
    <section className="py-24 bg-[#F4F4F5] border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#52525B] font-semibold mb-2">
              <span className="w-4 h-[2px] bg-[#C62828]" />
              <span>Customer Stories</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] font-heading tracking-tight">
              Coimbatore Family Testimonials
            </h2>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#52525B] font-mono tabular-nums mr-2">
              0{activeIdx + 1} / 0{REVIEWS.length}
            </span>
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded border border-[#D4D4D8] bg-white hover:bg-[#F4F4F5] text-[#111111] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              aria-label="Previous rider testimonial"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded border border-[#D4D4D8] bg-white hover:bg-[#F4F4F5] text-[#111111] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              aria-label="Next rider testimonial"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Big Testimonial Spotlight */}
        <div className="bg-white border border-[#E5E5E5] rounded-xl p-8 sm:p-12 shadow-md relative">
          <Quote className="w-12 h-12 text-[#E5E5E5] absolute top-8 right-8 pointer-events-none" />

          <div className="max-w-3xl">
            {/* 5-Star Rating */}
            <div className="flex items-center gap-1 mb-6 text-[#C62828]">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>

            {/* Review quote */}
            <blockquote className="text-lg sm:text-2xl font-medium text-[#111111] leading-relaxed font-heading">
              &ldquo;{review.review}&rdquo;
            </blockquote>

            {/* Author info */}
            <div className="mt-8 pt-6 border-t border-[#E5E5E5] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center font-heading font-black text-sm text-[#C62828]">
                {review.avatar}
              </div>
              <div>
                <h4 className="font-heading font-bold text-base text-[#111111]">
                  {review.name}
                </h4>
                <div className="text-xs text-[#52525B] flex items-center gap-2 mt-0.5">
                  <span className="text-[#9A743B] font-semibold">{review.bikePurchased}</span>
                  <span>·</span>
                  <span>{review.location} ({review.date})</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Small thumbnail badges for all 4 reviewers */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {REVIEWS.map((rev, idx) => (
            <button
              key={rev.id}
              onClick={() => setActiveIdx(idx)}
              className={`p-3 text-left rounded border transition-all cursor-pointer ${
                idx === activeIdx
                  ? 'bg-white border-[#C62828] shadow-sm'
                  : 'bg-white/70 border-[#E5E5E5] opacity-75 hover:opacity-100'
              }`}
            >
              <div className="font-heading font-bold text-xs text-[#111111] truncate">{rev.name}</div>
              <div className="text-[11px] text-[#52525B] truncate">{rev.bikePurchased}</div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
