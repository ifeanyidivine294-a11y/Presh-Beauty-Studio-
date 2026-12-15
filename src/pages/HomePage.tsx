import React from 'react';
import { Link } from 'react-router-dom';
import { BEAUTY_SERVICES, PORTFOLIO_LOOKS } from '../data/studioData';
import { STUDIO_CONFIG } from '../config/studioConfig';

export const HomePage: React.FC = () => {
  const previewLooks = PORTFOLIO_LOOKS.slice(0, 4);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="bg-[#350016] border-b border-[#E8BD70]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Editorial Copy */}
            <div className="lg:col-span-6 space-y-5 text-left">
              <p className="text-[11px] sm:text-xs tracking-[0.26em] uppercase font-medium text-[#E8BD70]">
                {STUDIO_CONFIG.tagline}
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight text-[#FFFFFF] text-balance">
                Presh Beauty <span className="text-[#E8BD70]">Studio</span>
              </h1>

              <p className="text-sm sm:text-base text-[#FFF7F2]/90 max-w-lg leading-relaxed">
                Expert makeup, flawless beauty and professional beauty services designed to make every woman feel confident and elegant.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  to="/booking"
                  className="cta-float inline-flex items-center justify-center px-7 py-3.5 min-h-[44px] rounded-full bg-[#E8BD70] text-[#350016] hover:bg-[#f0cb88] font-semibold text-xs sm:text-sm tracking-wider uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  BOOK NOW
                </Link>

                <Link
                  to="/services"
                  className="inline-flex items-center justify-center px-6 py-3.5 min-h-[44px] rounded-full border border-[#E8BD70]/60 text-[#E8BD70] hover:bg-[#490B29] font-medium text-xs sm:text-sm tracking-wider uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8BD70]"
                >
                  EXPLORE OUR SERVICES
                </Link>
              </div>
            </div>

            {/* Radiant Nigerian Bride Portrait */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#E8BD70]/30 bg-[#490B29]">
                <img
                  src="/images/hero-bride.png"
                  alt="Nigerian bride wearing tiara, lace veil, and radiant bridal makeup at Presh Beauty Studio"
                  className="w-full h-[320px] sm:h-[400px] lg:h-[460px] object-cover object-center"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Services Preview (Elegant Cream) */}
      <section className="bg-[#FFF7F2] text-[#32101F] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2.5">
            <div className="flex items-center justify-center gap-4">
              <span className="h-[1px] w-12 sm:w-24 bg-[#E8BD70]" />
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#350016] tracking-tight">
                Our Services
              </h2>
              <span className="h-[1px] w-12 sm:w-24 bg-[#E8BD70]" />
            </div>
            <p className="text-sm text-[#32101F]/80">
              Enhance your natural beauty with our professional services.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BEAUTY_SERVICES.map((service) => (
              <article
                key={service.id}
                className="rounded-2xl overflow-hidden bg-[#490B29] border border-[#E8BD70]/30 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#350016]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="p-5 text-center space-y-2">
                    <h3 className="font-serif text-xl font-bold text-[#E8BD70] leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#FFF7F2]/90 leading-relaxed">
                      {service.shortTagline}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <Link
                    to={`/booking?service=${service.id}`}
                    className="w-full py-2.5 px-4 min-h-[44px] rounded-full bg-[#E8BD70] text-[#350016] hover:bg-[#f0cb88] font-semibold text-xs flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Book This Service
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Preview (Deep Burgundy / Plum) */}
      <section className="bg-[#490B29] text-[#FFFFFF] py-14 sm:py-16 border-y border-[#E8BD70]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#E8BD70]/35 bg-[#350016]">
                <img
                  src={STUDIO_CONFIG.owner.image}
                  alt="Presh Beauty Studio studio portrait placeholder"
                  loading="lazy"
                  className="w-full h-[280px] sm:h-[340px] object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-left">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FFFFFF] leading-tight text-balance">
                About <span className="italic text-[#E8BD70]">Presh Beauty Studio</span>
              </h2>
              <p className="text-sm sm:text-base text-[#FFF7F2]/90 leading-relaxed max-w-xl">
                We are a professional makeup studio in {STUDIO_CONFIG.location}, dedicated to enhancing natural beauty through creativity, skill and personalised care. Our goal is to help every client look and feel their absolute best.
              </p>
              <div className="pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-7 py-3 min-h-[44px] rounded-full bg-[#E8BD70] text-[#350016] hover:bg-[#f0cb88] font-semibold text-xs sm:text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Learn More
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Portfolio Preview (Elegant Cream) */}
      <section className="bg-[#FFF7F2] text-[#32101F] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
            <div className="flex items-center justify-center gap-4">
              <span className="h-[1px] w-12 sm:w-24 bg-[#E8BD70]" />
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#350016] tracking-tight">
                Our Portfolio
              </h2>
              <span className="h-[1px] w-12 sm:w-24 bg-[#E8BD70]" />
            </div>
            <p className="text-sm text-[#32101F]/80">
              A collection of our beautiful makeup transformations.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {previewLooks.map((look) => (
              <Link
                key={look.id}
                to="/portfolio"
                className="group rounded-xl overflow-hidden border border-[#350016]/15 bg-[#FFFFFF] transition-transform duration-200 hover:-translate-y-1 block"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#350016]">
                  <img
                    src={look.image}
                    alt={look.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-9 text-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center px-7 py-3 min-h-[44px] rounded-full bg-[#350016] text-[#FFF7F2] hover:bg-[#490B29] font-semibold text-xs sm:text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#350016]"
            >
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
