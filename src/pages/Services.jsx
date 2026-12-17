import { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Home as HomeIcon,
  Building2,
  Package,
  Trash2,
  Phone,
} from 'lucide-react';

const allServices = [
  {
    slug: 'residential-moving',
    title: 'Residential Moving',
    icon: HomeIcon,
    image:
      'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=900&q=80',
    description:
      'Whether you are moving into a condo in downtown Toronto or a detached family home in Mississauga, our residential movers handle every piece of furniture with white-glove care.',
    features: [
      'Blanket-wrapped furniture protection',
      'Bed & furniture disassembly and reassembly',
      'Floor, wall & doorway protection',
      'Condo elevator & loading dock coordination',
      'Transparent hourly or flat-rate pricing',
      'Zero hidden fees or surprise charges',
    ],
  },
  {
    slug: 'commercial-moving',
    title: 'Commercial Moving',
    icon: Building2,
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
    description:
      'Minimize downtime with our organized office and commercial relocation specialists. We move workstations, IT equipment, and archives on your schedule—including evenings and weekends.',
    features: [
      'After-hours & weekend relocations',
      'IT, server & electronics safe crating',
      'Dedicated commercial move coordinator',
      'Color-coded floor plan labeling',
      'Fully insured commercial fleet',
      'Certificate of insurance provided',
    ],
  },
  {
    slug: 'packing-services',
    title: 'Packing Services',
    icon: Package,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    description:
      'Save days of stress with our full or partial packing services. We bring heavy-duty boxes, bubble wrap, wardrobe cartons, and label everything room-by-room.',
    features: [
      'Heavy-duty double-walled moving boxes',
      'Fragile, mirror & artwork crating',
      'Wardrobe boxes for hanging clothes',
      'Room-by-room inventory labeling',
      'Full kitchen & glassware packing',
      'Optional unpacking & debris removal',
    ],
  },
  {
    slug: 'junk-removal',
    title: 'Junk Removal',
    icon: Trash2,
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80',
    description:
      'Declutter before or after your move. We haul away old furniture, appliances, renovation debris, and household clutter with eco-friendly disposal and local charity donation.',
    features: [
      'Same-day & next-day GTA pickup',
      'Old furniture & appliance hauling',
      'Basement, garage & estate cleanouts',
      'Eco-friendly recycling & donation',
      'Upfront volume-based pricing',
      'Sweep-up included after loading',
    ],
  },
];

const generalFaqs = [
  {
    q: 'How far in advance should I book my move in the GTA?',
    a: 'We recommend booking 2–4 weeks in advance, especially for end-of-month or weekend moves. However, we also accommodate last-minute moves whenever our schedule allows.',
  },
  {
    q: 'Are my belongings insured during the move?',
    a: 'Yes! Elite Movers and Packers is fully licensed and insured with comprehensive cargo and liability coverage.',
  },
  {
    q: 'Do you provide packing boxes and supplies?',
    a: 'Yes, we offer full-service packing as well as heavy-duty boxes, tape, bubble wrap, and wardrobe cartons.',
  },
  {
    q: 'Are there any hidden fees for stairs or heavy items?',
    a: 'Never. We provide transparent, upfront quotes based on your inventory and access details before moving day.',
  },
];

export default function Services() {
  const { slug } = useParams();
  const [openFaq, setOpenFaq] = useState(0);
  const pageRef = useRef(null);

  const selectedService = slug
    ? allServices.find((s) => s.slug === slug)
    : null;

  const displayedServices = selectedService ? [selectedService] : allServices;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.srv-hero', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, pageRef);
    return () => ctx.revert();
  }, [slug]);

  return (
    <div ref={pageRef} className="overflow-x-hidden bg-white">
      {/* 1. ROUNDED PAGE HERO */}
      <section className="bg-white p-3 sm:p-5">
        <div className="relative min-h-[50vh] rounded-[2rem] overflow-hidden flex items-center pt-28 pb-16 bg-brand-black text-white">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{
              backgroundImage: `url('${
                selectedService
                  ? selectedService.image
                  : 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1800&q=80'
              }')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/85 to-brand-black/50" />

          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10 w-full">
            <div className="max-w-2xl space-y-5">
              <span className="srv-hero inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs font-bold text-brand-gold">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                Our Services
              </span>
              <h1 className="srv-hero font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight">
                {selectedService ? (
                  <>
                    {selectedService.title.split(' ')[0]}{' '}
                    <span className="text-brand-gold">
                      {selectedService.title.split(' ').slice(1).join(' ')}
                    </span>
                  </>
                ) : (
                  <>
                    Reliable Moving Services{' '}
                    <span className="text-brand-gold">in the GTA</span>
                  </>
                )}
              </h1>
              <p className="srv-hero text-sm sm:text-base text-brand-silver/90 leading-relaxed max-w-xl">
                {selectedService
                  ? selectedService.description
                  : 'From residential homes and commercial offices to full-service packing and junk removal—we handle every detail.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICE FILTER PILLS */}
      <section className="pt-10 pb-4 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/services"
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                !slug
                  ? 'bg-brand-gold text-brand-black'
                  : 'bg-brand-cream text-brand-charcoal hover:bg-brand-black hover:text-white'
              }`}
            >
              All Services
            </Link>
            {allServices.map((srv) => (
              <Link
                key={srv.slug}
                to={`/services/${srv.slug}`}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  slug === srv.slug
                    ? 'bg-brand-gold text-brand-black'
                    : 'bg-brand-cream text-brand-charcoal hover:bg-brand-black hover:text-white'
                }`}
              >
                {srv.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES LIST / DETAIL CARDS */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {displayedServices.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.slug}
                className="bg-brand-cream rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="rounded-2xl object-cover w-full h-72 sm:h-80"
                  />
                </div>
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-xs font-bold text-brand-black">
                    <Icon className="w-4 h-4 text-brand-gold" />
                    <span>{srv.title}</span>
                  </div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-black">
                    {srv.title}
                  </h2>
                  <p className="text-brand-charcoal/80 text-sm sm:text-base leading-relaxed">
                    {srv.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {srv.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2.5 text-sm font-medium text-brand-charcoal"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-3 flex flex-wrap items-center gap-4">
                    <Link
                      to="/get-a-quote"
                      className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold text-sm transition-all"
                    >
                      <span>Get a Quote</span>
                      <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-brand-black">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </Link>
                    <a
                      href="tel:4379973704"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-brand-black text-white font-bold text-xs uppercase tracking-wider hover:bg-brand-charcoal transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-brand-gold" />
                      <span>437-997-3704</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. SUB-SERVICE 3-STEP PROCESS (Shown on Sub-Service Pages) */}
      {selectedService && (
        <section className="py-12 lg:py-16 bg-brand-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-xs font-bold text-brand-black">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-black" />
                How It Works
              </span>
              <h2 className="font-display font-extrabold text-3xl text-brand-black mt-3">
                Our {selectedService.title} <span className="text-brand-gold">Process</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: '01',
                  title: 'Free Estimate',
                  desc: `Tell us your ${selectedService.title.toLowerCase()} requirements for an upfront, zero-obligation quote.`,
                },
                {
                  step: '02',
                  title: 'Careful Execution',
                  desc: 'Our trained GTA crew arrives on time with blankets, dollies, and protective gear.',
                },
                {
                  step: '03',
                  title: 'Final Walkthrough',
                  desc: 'We ensure everything is placed exactly where you want it before wrapping up.',
                },
              ].map((item) => (
                <div key={item.step} className="bg-white p-8 rounded-3xl">
                  <div className="w-12 h-12 rounded-2xl bg-brand-gold text-brand-black font-display font-black text-lg flex items-center justify-center mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-display font-bold text-lg text-brand-black mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-charcoal/80 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. FAQ DARK SECTION (Services & Sub-Services) */}
      <section className="py-6 px-3 sm:px-5 bg-white pb-14">
        <div className="py-16 lg:py-20 bg-brand-black text-white rounded-3xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-5">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs font-bold text-brand-gold">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  FAQs
                </span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">
                  Answers Most <span className="text-brand-gold">Common Queries!</span>
                </h2>
                <p className="text-sm text-brand-silver/80 leading-relaxed">
                  Quick answers about our{' '}
                  {selectedService ? selectedService.title.toLowerCase() : 'moving services'} across
                  Toronto and the Greater Toronto Area.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-3">
                {generalFaqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-xl overflow-hidden bg-brand-charcoal/80 border border-white/10"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className={`w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer transition-colors ${
                          isOpen
                            ? 'bg-brand-gold text-brand-black'
                            : 'text-white hover:bg-white/5'
                        }`}
                      >
                        <span className="font-display font-bold text-sm sm:text-base">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-brand-black' : 'text-brand-silver'
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 py-4 text-sm text-brand-silver/85 leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
