import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MapPin, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-hero', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.contact-reveal').forEach((el) => {
        gsap.from(el, {
          y: 35,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div ref={pageRef} className="overflow-x-hidden bg-white">
      {/* 1. ROUNDED PAGE HERO */}
      <section className="bg-white p-3 sm:p-5">
        <div className="relative min-h-[50vh] rounded-[2rem] overflow-hidden flex items-center pt-28 pb-16 bg-brand-black text-white">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/85 to-brand-black/50" />

          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10 w-full">
            <div className="max-w-2xl space-y-5">
              <span className="contact-hero inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs font-bold text-brand-gold">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                Contact Us
              </span>
              <h1 className="contact-hero font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight">
                Get in Touch With Our <span className="text-brand-gold">GTA Moving Team</span>
              </h1>
              <p className="contact-hero text-sm sm:text-base text-brand-silver/90 leading-relaxed max-w-xl">
                Have a question about your upcoming move, packing supplies, or commercial
                relocation? Reach out anytime—we&apos;re here 7 days a week.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONTACT INFO CARDS */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 contact-reveal">
            <a
              href="tel:4379973704"
              className="p-8 rounded-3xl bg-brand-cream hover:bg-brand-gold/15 transition-colors group"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-gold text-brand-black flex items-center justify-center mb-5">
                <Phone className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/60">
                Call Anytime
              </div>
              <div className="font-display font-extrabold text-2xl text-brand-black mt-1 group-hover:text-brand-gold transition-colors">
                437-997-3704
              </div>
              <p className="text-sm text-brand-charcoal/75 mt-2">
                Direct line to our GTA dispatch &amp; booking team.
              </p>
            </a>

            <a
              href="mailto:info@elitemoversgta.ca"
              className="p-8 rounded-3xl bg-brand-cream hover:bg-brand-gold/15 transition-colors group"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-gold text-brand-black flex items-center justify-center mb-5">
                <Mail className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/60">
                Email Us
              </div>
              <div className="font-display font-extrabold text-xl sm:text-2xl text-brand-black mt-1 group-hover:text-brand-gold transition-colors break-all">
                info@elitemoversgta.ca
              </div>
              <p className="text-sm text-brand-charcoal/75 mt-2">
                Fast responses for quotes &amp; commercial inquiries.
              </p>
            </a>

            <div className="p-8 rounded-3xl bg-brand-cream">
              <div className="w-12 h-12 rounded-2xl bg-brand-gold text-brand-black flex items-center justify-center mb-5">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/60">
                Service Area
              </div>
              <div className="font-display font-extrabold text-2xl text-brand-black mt-1">
                Greater Toronto Area
              </div>
              <p className="text-sm text-brand-charcoal/75 mt-2">
                Toronto, Mississauga, Brampton, Markham, Vaughan &amp; Oakville.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 50/50 SPLIT FORM + MAP & HOURS */}
      <section className="py-6 px-3 sm:px-5 bg-white pb-16">
        <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 contact-reveal">
          {/* Left Form */}
          <div className="bg-brand-cream p-8 sm:p-12 lg:p-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-xs font-bold text-brand-black shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-black" />
              Send a Message
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-black mt-4 mb-7">
              Connect With Us
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-full bg-white text-sm text-brand-black placeholder:text-brand-charcoal/50 focus:outline-none focus:ring-2 focus:ring-brand-gold"
                />
                <input
                  type="email"
                  placeholder="Enter Email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-full bg-white text-sm text-brand-black placeholder:text-brand-charcoal/50 focus:outline-none focus:ring-2 focus:ring-brand-gold"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-full bg-white text-sm text-brand-black placeholder:text-brand-charcoal/50 focus:outline-none focus:ring-2 focus:ring-brand-gold"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-full bg-white text-sm text-brand-black placeholder:text-brand-charcoal/50 focus:outline-none focus:ring-2 focus:ring-brand-gold"
                />
              </div>
              <textarea
                rows="4"
                placeholder="Tell us about your move or question..."
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-white text-sm text-brand-black placeholder:text-brand-charcoal/50 focus:outline-none focus:ring-2 focus:ring-brand-gold"
              />
              <button
                type="submit"
                className="px-8 py-3.5 rounded-full bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Send Message
              </button>
              {submitted && (
                <div className="flex items-center gap-2 text-sm text-green-700 font-semibold pt-1">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Thank you! Our GTA team will get back to you shortly.</span>
                </div>
              )}
            </form>
          </div>

          {/* Right Map + Operating Hours */}
          <div className="bg-brand-black text-white flex flex-col justify-between">
            <div className="h-72 sm:h-80 w-full">
              <iframe
                title="Elite Movers GTA Service Area"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d369106.7267949492!2d-79.6582408!3d43.7181557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4cb90d7c63ba5%3A0x323555502ab4c477!2sToronto%2C%20ON%2C%20Canada!5e0!3m2!1sen!2sca!4v1700000000000"
                className="w-full h-full border-0 grayscale contrast-125"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="p-8 sm:p-10 space-y-5">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-brand-gold" />
                <h3 className="font-display font-bold text-xl">Operating Hours</h3>
              </div>
              <div className="space-y-2 text-sm text-brand-silver/85">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>Monday – Friday</span>
                  <span className="font-semibold text-white">7:00 AM – 9:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>Saturday – Sunday</span>
                  <span className="font-semibold text-white">8:00 AM – 8:00 PM</span>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  to="/get-a-quote"
                  className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold text-sm transition-all"
                >
                  <span>Need a Moving Quote?</span>
                  <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-brand-black">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
