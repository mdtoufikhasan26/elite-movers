import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative bg-brand-black text-white pt-20 pb-8 overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block bg-white rounded-2xl px-4 py-2.5">
              <img
                src="/logo.png"
                alt="Elite Movers and Packers"
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-brand-silver/80 leading-relaxed max-w-sm">
              Your Trusted Moving Partner in the GTA. We deliver reliable, professional, and
              stress-free residential, commercial, packing, and junk removal services.
            </p>

            <div className="space-y-2.5 text-sm text-brand-silver">
              <a
                href="tel:4379973704"
                className="flex items-center gap-3 hover:text-brand-gold transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <span>437-997-3704</span>
              </a>
              <a
                href="mailto:info@elitemoversgta.ca"
                className="flex items-center gap-3 hover:text-brand-gold transition-colors"
              >
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <span>info@elitemoversgta.ca</span>
              </a>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0" />
                <span>Greater Toronto Area (GTA), Ontario</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h4 className="font-display font-bold text-base text-white mb-5">Company</h4>
            <ul className="space-y-3 text-sm text-brand-silver/80">
              <li>
                <Link to="/" className="hover:text-brand-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brand-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="hover:text-brand-gold transition-colors">
                  Blogs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/get-a-quote" className="text-brand-gold hover:text-brand-gold-light font-medium transition-colors">
                  Get a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h4 className="font-display font-bold text-base text-white mb-5">Our Services</h4>
            <ul className="space-y-3 text-sm text-brand-silver/80">
              <li>
                <Link to="/services/residential-moving" className="hover:text-brand-gold transition-colors">
                  Residential Moving
                </Link>
              </li>
              <li>
                <Link to="/services/commercial-moving" className="hover:text-brand-gold transition-colors">
                  Commercial Moving
                </Link>
              </li>
              <li>
                <Link to="/services/packing-services" className="hover:text-brand-gold transition-colors">
                  Packing Services
                </Link>
              </li>
              <li>
                <Link to="/services/junk-removal" className="hover:text-brand-gold transition-colors">
                  Junk Removal
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h4 className="font-display font-bold text-base text-white mb-5">Newsletter</h4>
            <p className="text-sm text-brand-silver/80 mb-4">
              Subscribe for moving tips, seasonal offers, and GTA relocation checklists.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="w-full px-4 py-2.5 rounded-full bg-brand-charcoal border border-white/10 text-sm text-white placeholder:text-brand-silver/50 focus:outline-none focus:border-brand-gold"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-full bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold text-sm shrink-0 transition-colors flex items-center gap-1"
              >
                <span>Join</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-brand-gold mt-2">Thanks for subscribing!</p>
            )}

            <div className="flex items-center gap-3 mt-6">
              <a
                href="#facebook"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-brand-charcoal border border-white/10 flex items-center justify-center text-brand-silver hover:text-brand-black hover:bg-brand-gold transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
              </a>
              <a
                href="#instagram"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-brand-charcoal border border-white/10 flex items-center justify-center text-brand-silver hover:text-brand-black hover:bg-brand-gold transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-brand-charcoal border border-white/10 flex items-center justify-center text-brand-silver hover:text-brand-black hover:bg-brand-gold transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-silver/60">
          <p>© {new Date().getFullYear()} Elite Movers and Packers. All rights reserved.</p>
          <p>Serving Toronto, Mississauga, Brampton, Markham, Vaughan & the GTA</p>
        </div>
      </div>

      {/* Giant Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none text-center font-display font-black text-[13vw] leading-none tracking-tighter text-white/[0.03] -mb-8 mt-4"
      >
        ELITE MOVERS
      </div>
    </footer>
  );
}
