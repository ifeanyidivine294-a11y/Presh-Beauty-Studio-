import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PORTFOLIO_LOOKS } from '../data/studioData';
import { PortfolioCategory, PortfolioLook } from '../types';

const CATEGORIES: PortfolioCategory[] = [
  'All Looks',
  'Bridal',
  'Event Glam',
  'Traditional',
  'Gele',
  'Natural Makeup',
];

export const PortfolioPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All Looks');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredLooks: PortfolioLook[] =
    selectedCategory === 'All Looks'
      ? PORTFOLIO_LOOKS
      : PORTFOLIO_LOOKS.filter((look) => look.category === selectedCategory);

  const activeLook = activeIndex !== null ? filteredLooks[activeIndex] ?? null : null;

  const handleOpenLightbox = (index: number) => {
    setActiveIndex(index);
  };

  const handlePrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + filteredLooks.length) % filteredLooks.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % filteredLooks.length);
  };

  return (
    <div className="bg-[#FFF7F2] text-[#32101F] min-h-screen">
      {/* Header */}
      <section className="bg-[#350016] text-[#FFFFFF] py-14 sm:py-16 border-b border-[#E8BD70]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-xs tracking-[0.24em] uppercase font-medium text-[#E8BD70]">
            Makeup Transformations
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#FFFFFF]">
            Our Portfolio
          </h1>
          <p className="text-sm sm:text-base text-[#FFF7F2]/85 max-w-xl mx-auto">
            Explore bridal looks, event glam, traditional gele styling, and soft natural makeup transformations.
          </p>
        </div>
      </section>

      {/* Filter Controls & Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        
        {/* Interactive Category Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(null);
                }}
                className={`px-4 py-2.5 min-h-[40px] rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#350016] text-[#E8BD70]'
                    : 'bg-[#FFFFFF] border border-[#350016]/20 text-[#32101F] hover:border-[#350016]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLooks.map((look, index) => (
            <button
              key={look.id}
              type="button"
              onClick={() => handleOpenLightbox(index)}
              className="group text-left rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#350016]/12 transition-transform duration-200 hover:-translate-y-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#350016]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#350016]">
                <img
                  src={look.image}
                  alt={look.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 space-y-1.5">
                <p className="text-xs font-medium text-[#490B29]">
                  {look.category} &middot; Tap to enlarge
                </p>
                <h2 className="font-serif text-xl font-bold text-[#350016] leading-snug">
                  {look.title}
                </h2>
                <p className="text-xs text-[#32101F]/80 leading-relaxed">
                  {look.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

      </section>

      {/* Lightbox Modal (Text controls only, zero icons) */}
      {activeLook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLook.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#350016]/90 backdrop-blur-sm"
        >
          <div className="max-w-2xl w-full rounded-3xl bg-[#FFFFFF] text-[#32101F] overflow-hidden border border-[#E8BD70] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-medium text-[#490B29]">
                {activeLook.category}
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="px-4 py-1.5 min-h-[40px] rounded-full border border-[#350016]/25 text-xs font-semibold text-[#350016] hover:bg-[#FFF7F2] cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-[#350016] aspect-[4/3]">
              <img
                src={activeLook.image}
                alt={activeLook.alt}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="space-y-1.5">
              <h3 className="font-serif text-2xl font-bold text-[#350016]">
                {activeLook.title}
              </h3>
              <p className="text-sm text-[#32101F]/85 leading-relaxed">
                {activeLook.caption}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#350016]/10">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-4 py-2 min-h-[40px] rounded-full border border-[#350016]/25 text-xs font-medium text-[#350016] hover:bg-[#FFF7F2] cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-2 min-h-[40px] rounded-full border border-[#350016]/25 text-xs font-medium text-[#350016] hover:bg-[#FFF7F2] cursor-pointer"
                >
                  Next
                </button>
              </div>

              <Link
                to="/booking"
                onClick={() => setActiveIndex(null)}
                className="px-6 py-2.5 min-h-[44px] rounded-full bg-[#350016] text-[#E8BD70] hover:bg-[#490B29] text-xs font-semibold inline-flex items-center justify-center transition-colors"
              >
                Book This Look
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
