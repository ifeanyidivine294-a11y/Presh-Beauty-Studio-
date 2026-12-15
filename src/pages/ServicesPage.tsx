import React from 'react';
import { Link } from 'react-router-dom';
import { BEAUTY_SERVICES } from '../data/studioData';
import { STUDIO_CONFIG } from '../config/studioConfig';

export const ServicesPage: React.FC = () => {
  return (
    <div className="bg-[#FFF7F2] text-[#32101F]">
      {/* Page Header */}
      <section className="bg-[#350016] text-[#FFFFFF] py-14 sm:py-16 border-b border-[#E8BD70]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-xs tracking-[0.24em] uppercase font-medium text-[#E8BD70]">
            {STUDIO_CONFIG.businessName} &middot; {STUDIO_CONFIG.location}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#FFFFFF] tracking-tight">
            Our Beauty Services
          </h1>
          <p className="text-sm sm:text-base text-[#FFF7F2]/85 max-w-2xl mx-auto leading-relaxed">
            Focused exclusively on luxury bridal makeup, event makeup, traditional gele tying, and structured makeup lessons and professional training.
          </p>
        </div>
      </section>

      {/* Four Dedicated Service Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 space-y-12 sm:space-y-16">
        {BEAUTY_SERVICES.map((service, index) => {
          const isReversed = index % 2 === 1;
          return (
            <article
              key={service.id}
              className="rounded-3xl overflow-hidden bg-[#FFFFFF] border border-[#350016]/12 grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Photography */}
              <div className={`lg:col-span-5 bg-[#350016] ${isReversed ? 'lg:order-2' : ''}`}>
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  className="w-full h-64 sm:h-80 lg:h-full object-cover object-center"
                />
              </div>

              {/* Editorial Content */}
              <div className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6 ${isReversed ? 'lg:order-1' : ''}`}>
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#490B29]/75 font-medium">
                    <span>0{index + 1}. Studio Service</span>
                    <span>{service.priceDisplay}</span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#350016] leading-tight">
                    {service.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#32101F]/85 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="pt-2 border-t border-[#350016]/10 space-y-2">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#490B29]">
                      Service Coverage
                    </h3>
                    <ul className="space-y-2 text-sm text-[#32101F]/90">
                      {service.highlights.map((item) => (
                        <li key={item} className="leading-relaxed">
                          &ndash; {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/booking?service=${service.id}`}
                    className="inline-flex items-center justify-center px-7 py-3 min-h-[44px] rounded-full bg-[#350016] text-[#E8BD70] hover:bg-[#490B29] font-semibold text-xs sm:text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#350016]"
                  >
                    Book {service.title}
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-full border border-[#350016]/30 text-[#350016] hover:bg-[#FFF7F2] font-medium text-xs sm:text-sm transition-colors"
                  >
                    {service.priceDisplay}
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
