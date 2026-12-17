import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, CheckCircle2, Phone, ShieldCheck, Clock, Sparkles } from 'lucide-react';

const serviceOptions = [
  'Residential Moving',
  'Commercial Moving',
  'Packing Services',
  'Junk Removal',
];

export default function GetQuote() {
  const [quote, setQuote] = useState({
    service: 'Residential Moving',
    moveSize: '2 Bedroom Condo / Home',
    moveDate: '',
    fromAddress: '',
    toAddress: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.quote-hero', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div ref={pageRef} className="overflow-x-hidden bg-white">
      {/* 1. ROUNDED PAGE HERO */}
      <section className="bg-white p-3 sm:p-5">
        <div className="relative min-h-[48vh] rounded-[2rem] overflow-hidden flex items-center pt-28 pb-16 bg-brand-black text-white">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1800&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/85 to-brand-black/50" />

          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10 w-full">
            <div className="max-w-2xl space-y-5">
              <span className="quote-hero inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs font-bold text-brand-gold">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                Free Moving Estimate
              </span>
              <h1 className="quote-hero font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight">
                Get Your Free <span className="text-brand-gold">GTA Moving Quote</span>
              </h1>
              <p className="quote-hero text-sm sm:text-base text-brand-silver/90 leading-relaxed max-w-xl">
                Transparent, upfront pricing with zero hidden fees. Fill out your move details below
                and receive a fast estimate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUOTE FORM + TRUST SIDEBAR */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Form (8 cols) */}
            <div className="lg:col-span-8 bg-brand-cream rounded-3xl p-8 sm:p-12">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-brand-gold text-brand-black flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="font-display font-extrabold text-3xl text-brand-black">
                    Quote Request Received!
                  </h2>
                  <p className="text-brand-charcoal/80 max-w-md mx-auto text-sm sm:text-base">
                    Thank you, <span className="font-bold">{quote.name}</span>. Our GTA move
                    coordinator will contact you shortly with your transparent estimate for{' '}
                    <span className="font-bold">{quote.service}</span>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-3 rounded-full bg-brand-black text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-black mb-3">
                      Select Service Type
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {serviceOptions.map((srv) => (
                        <button
                          type="button"
                          key={srv}
                          onClick={() => setQuote({ ...quote, service: srv })}
                          className={`px-3 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                            quote.service === srv
                              ? 'bg-brand-gold text-brand-black'
                              : 'bg-white text-brand-charcoal hover:bg-brand-black hover:text-white'
                          }`}
                        >
                          {srv}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-brand-charcoal mb-1.5">
                        Property / Move Size
                      </label>
                      <select
                        value={quote.moveSize}
                        onChange={(e) => setQuote({ ...quote, moveSize: e.target.value })}
                        className="w-full px-5 py-3.5 rounded-full bg-white text-sm text-brand-black focus:outline-none focus:ring-2 focus:ring-brand-gold"
                      >
                        <option>Studio / 1 Bedroom</option>
                        <option>2 Bedroom Condo / Home</option>
                        <option>3+ Bedroom House</option>
                        <option>Small Office (1–10 Desks)</option>
                        <option>Large Commercial / Warehouse</option>
                        <option>Junk Removal / Partial Load</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-brand-charcoal mb-1.5">
                        Preferred Moving Date
                      </label>
                      <input
                        type="date"
                        required
                        value={quote.moveDate}
                        onChange={(e) => setQuote({ ...quote, moveDate: e.target.value })}
                        className="w-full px-5 py-3.5 rounded-full bg-white text-sm text-brand-black focus:outline-none focus:ring-2 focus:ring-brand-gold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Moving From (City or Postal Code)"
                      required
                      value={quote.fromAddress}
                      onChange={(e) => setQuote({ ...quote, fromAddress: e.target.value })}
                      className="w-full px-5 py-3.5 rounded-full bg-white text-sm text-brand-black placeholder:text-brand-charcoal/50 focus:outline-none focus:ring-2 focus:ring-brand-gold"
                    />
                    <input
                      type="text"
                      placeholder="Moving To (City or Postal Code)"
                      required
                      value={quote.toAddress}
                      onChange={(e) => setQuote({ ...quote, toAddress: e.target.value })}
                      className="w-full px-5 py-3.5 rounded-full bg-white text-sm text-brand-black placeholder:text-brand-charcoal/50 focus:outline-none focus:ring-2 focus:ring-brand-gold"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name"
                      required
                      value={quote.name}
                      onChange={(e) => setQuote({ ...quote, name: e.target.value })}
                      className="w-full px-5 py-3.5 rounded-full bg-white text-sm text-brand-black placeholder:text-brand-charcoal/50 focus:outline-none focus:ring-2 focus:ring-brand-gold"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      required
                      value={quote.email}
                      onChange={(e) => setQuote({ ...quote, email: e.target.value })}
                      className="w-full px-5 py-3.5 rounded-full bg-white text-sm text-brand-black placeholder:text-brand-charcoal/50 focus:outline-none focus:ring-2 focus:ring-brand-gold"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      required
                      value={quote.phone}
                      onChange={(e) => setQuote({ ...quote, phone: e.target.value })}
                      className="w-full px-5 py-3.5 rounded-full bg-white text-sm text-brand-black placeholder:text-brand-charcoal/50 focus:outline-none focus:ring-2 focus:ring-brand-gold"
                    />
                  </div>

                  <textarea
                    rows="4"
                    placeholder="Tell us about stairs, elevators, heavy items (piano, safe), or packing needs..."
                    value={quote.notes}
                    onChange={(e) => setQuote({ ...quote, notes: e.target.value })}
                    className="w-full px-5 py-4 rounded-2xl bg-white text-sm text-brand-black placeholder:text-brand-charcoal/50 focus:outline-none focus:ring-2 focus:ring-brand-gold"
                  />

                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 pl-7 pr-2 py-2.5 rounded-full bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold text-sm transition-all cursor-pointer"
                  >
                    <span>Request Free Quote</span>
                    <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-brand-black">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Right Trust Sidebar (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-8 rounded-3xl bg-brand-black text-white space-y-6">
                <h3 className="font-display font-extrabold text-2xl">
                  Why Book With <span className="text-brand-gold">Elite Movers?</span>
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-sm">Fully Licensed &amp; Insured</div>
                      <div className="text-xs text-brand-silver/75 mt-0.5">
                        Complete cargo &amp; liability coverage for your peace of mind.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-sm">On-Time Guarantee</div>
                      <div className="text-xs text-brand-silver/75 mt-0.5">
                        98% on-time arrival across Toronto &amp; the GTA.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-sm">Zero Hidden Fees</div>
                      <div className="text-xs text-brand-silver/75 mt-0.5">
                        Clear, upfront rates with no surprise surcharges.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-brand-gold text-brand-black space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider">Prefer to Talk?</div>
                <div className="font-display font-extrabold text-2xl">Call 437-997-3704</div>
                <p className="text-sm font-medium text-brand-black/80">
                  Speak directly with our GTA dispatch team for instant availability.
                </p>
                <a
                  href="tel:4379973704"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-black text-white font-bold text-xs uppercase tracking-wider mt-2"
                >
                  <Phone className="w-3.5 h-3.5 text-brand-gold" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
