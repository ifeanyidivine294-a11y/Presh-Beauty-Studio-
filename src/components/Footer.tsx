import React from 'react';
import { Link } from 'react-router-dom';
import { STUDIO_CONFIG } from '../config/studioConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#350016] text-[#FFFFFF]">
      
      {/* Final Call to Action Banner */}
      <section className="bg-[#490B29] border-y border-[#E8BD70]/25 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFFFFF] tracking-tight text-balance">
            Ready to Look Your Best?
          </h2>
          <p className="text-sm sm:text-base text-[#FFF7F2]/90 max-w-xl mx-auto leading-relaxed">
            Let Presh Beauty Studio bring out your beauty with elegance and professionalism.
          </p>
          <div className="pt-2">
            <Link
              to="/booking"
              className="cta-float inline-flex items-center justify-center px-8 py-3.5 min-h-[44px] rounded-full bg-[#E8BD70] text-[#350016] hover:bg-[#f0cb88] font-semibold text-sm tracking-wide uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              BOOK YOUR APPOINTMENT
            </Link>
          </div>
        </div>
      </section>

      {/* Studio Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          
          <div className="space-y-3">
            <div>
              <span className="font-serif text-2xl font-bold text-[#E8BD70] block leading-none">
                Presh
              </span>
              <span className="text-[10px] tracking-[0.26em] text-[#E8BD70]/90 uppercase font-medium block mt-1">
                BEAUTY STUDIO
              </span>
            </div>
            <p className="text-xs text-[#FFF7F2]/80 leading-relaxed">
              Dedicated to bridal makeup, event makeup, gele tying, and makeup lessons and professional training in {STUDIO_CONFIG.location}.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#E8BD70]">Pages</h3>
            <ul className="space-y-2 text-xs text-[#FFF7F2]/85">
              <li><Link to="/" className="hover:text-[#E8BD70] transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-[#E8BD70] transition-colors">Services</Link></li>
              <li><Link to="/about" className="hover:text-[#E8BD70] transition-colors">About</Link></li>
              <li><Link to="/portfolio" className="hover:text-[#E8BD70] transition-colors">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-[#E8BD70] transition-colors">Contact</Link></li>
              <li><Link to="/booking" className="hover:text-[#E8BD70] transition-colors">Booking</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#E8BD70]">Our Services</h3>
            <ul className="space-y-2 text-xs text-[#FFF7F2]/85">
              <li><Link to="/booking?service=bridal" className="hover:text-[#E8BD70] transition-colors">Bridal Makeup</Link></li>
              <li><Link to="/booking?service=event" className="hover:text-[#E8BD70] transition-colors">Event Makeup</Link></li>
              <li><Link to="/booking?service=gele" className="hover:text-[#E8BD70] transition-colors">Gele Tying</Link></li>
              <li><Link to="/booking?service=training" className="hover:text-[#E8BD70] transition-colors">Makeup Lessons &amp; Training</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#E8BD70]">Studio Details</h3>
            <div className="space-y-2 text-xs text-[#FFF7F2]/85">
              <p>Location: {STUDIO_CONFIG.location}</p>
              <p>Opening Hours: {STUDIO_CONFIG.openingHours}</p>
              <p>
                {STUDIO_CONFIG.contact.whatsappUrl ? (
                  <a
                    href={STUDIO_CONFIG.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#E8BD70]"
                  >
                    WhatsApp
                  </a>
                ) : (
                  <Link to="/contact" className="underline hover:text-[#E8BD70]">
                    WhatsApp (Contact Studio)
                  </Link>
                )}
                {' · '}
                {STUDIO_CONFIG.contact.instagramUrl ? (
                  <a
                    href={STUDIO_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#E8BD70]"
                  >
                    Instagram
                  </a>
                ) : (
                  <Link to="/contact" className="underline hover:text-[#E8BD70]">
                    Instagram
                  </Link>
                )}
              </p>
            </div>
          </div>

        </div>

        <div className="mt-10 pt-6 border-t border-[#E8BD70]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFF7F2]/75">
          <p>{STUDIO_CONFIG.businessName} &middot; {STUDIO_CONFIG.location}</p>
          <p className="font-serif italic text-sm text-[#E8BD70]">{STUDIO_CONFIG.tagline}</p>
        </div>
      </div>

    </footer>
  );
};
