import React from 'react';
import { Link } from 'react-router-dom';
import { STUDIO_CONFIG } from '../config/studioConfig';

export const AboutPage: React.FC = () => {
  const studioPillars = [
    {
      title: 'Attention to Detail',
      description:
        'Every appointment begins with skin observation, tone matching, and deliberate placement so the finished makeup looks cohesive up close and in photographs.',
    },
    {
      title: 'Personalised Beauty Services',
      description:
        'Whether preparing a bride, styling a celebration guest, or tying a traditional gele, each session is adapted to your features, attire, and comfort.',
    },
    {
      title: 'Professional Approach',
      description:
        'Punctual scheduling, clean tools, and clear communication ensure you feel relaxed from initial consultation through final touch-ups.',
    },
    {
      title: 'Creativity and Quality',
      description:
        'Thoughtful blending techniques and reliable cosmetic products work together to maintain freshness throughout long celebrations.',
    },
    {
      title: 'Customer Satisfaction',
      description:
        'Your comfort and confidence guide every brush stroke, ensuring you leave the chair feeling authentically yourself.',
    },
  ];

  return (
    <div className="bg-[#FFF7F2] text-[#32101F]">
      {/* Header */}
      <section className="bg-[#350016] text-[#FFFFFF] py-14 sm:py-18 border-b border-[#E8BD70]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-xs tracking-[0.24em] uppercase font-medium text-[#E8BD70]">
            About {STUDIO_CONFIG.businessName}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFFFFF] leading-tight text-balance">
            More Than Makeup. A Beautiful Experience.
          </h1>
          <p className="text-sm sm:text-base text-[#FFF7F2]/85 max-w-2xl mx-auto leading-relaxed">
            Based in {STUDIO_CONFIG.location}, we create calm, attentive beauty experiences designed to leave every woman feeling radiant and poised.
          </p>
        </div>
      </section>

      {/* Studio Introduction & Replaceable Owner Profile */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#E8BD70]/50 bg-[#490B29]">
              <img
                src={STUDIO_CONFIG.owner.image}
                alt="Replaceable studio owner portrait placeholder for Presh Beauty Studio"
                className="w-full h-[320px] sm:h-[380px] object-cover object-center"
              />
              <div className="px-5 py-4 bg-[#350016] text-[#FFF7F2]">
                <p className="font-serif text-lg font-bold text-[#E8BD70]">
                  {STUDIO_CONFIG.owner.namePlaceholder}
                </p>
                <p className="text-xs text-[#FFF7F2]/80 mt-0.5">
                  {STUDIO_CONFIG.owner.role} &middot; {STUDIO_CONFIG.location}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 text-left">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#350016] leading-tight">
              Thoughtful Artistry Rooted in Elegance
            </h2>
            <p className="text-sm sm:text-base text-[#32101F]/90 leading-relaxed">
              {STUDIO_CONFIG.businessName} is a dedicated makeup and gele studio in {STUDIO_CONFIG.location}, open daily from {STUDIO_CONFIG.openingHours}. We focus exclusively on Bridal Makeup, Event Makeup, Gele Tying, and Makeup Lessons and Professional Training.
            </p>
            <p className="text-sm sm:text-base text-[#32101F]/85 leading-relaxed">
              {STUDIO_CONFIG.owner.bioPlaceholder}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center px-7 py-3 min-h-[44px] rounded-full bg-[#350016] text-[#E8BD70] hover:bg-[#490B29] font-semibold text-xs sm:text-sm transition-colors"
              >
                Book an Appointment
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] rounded-full border border-[#350016]/35 text-[#350016] hover:bg-[#FFFFFF] font-medium text-xs sm:text-sm transition-colors"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Studio Values */}
      <section className="bg-[#490B29] text-[#FFFFFF] py-14 sm:py-16 border-t border-[#E8BD70]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#E8BD70]">
              What Guides Every Appointment
            </h2>
            <p className="text-xs sm:text-sm text-[#FFF7F2]/85">
              Our commitment across every bridal morning, celebration look, and training session.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studioPillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="p-6 rounded-2xl bg-[#350016] border border-[#E8BD70]/25 space-y-2.5"
              >
                <p className="text-xs font-medium text-[#E8BD70]">0{idx + 1}.</p>
                <h3 className="font-serif text-xl font-bold text-[#FFFFFF]">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#FFF7F2]/85 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
