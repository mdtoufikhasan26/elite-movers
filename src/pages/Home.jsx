import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  DollarSign,
  Sparkles,
  ChevronDown,
  Star,
  Phone,
  Play,
  MapPin,
  Package,
  Truck,
  Home as HomeIcon,
  Building2,
  Trash2,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const servicesData = [
  {
    id: 'residential',
    title: 'Residential Moving',
    icon: HomeIcon,
    image:
      'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=900&q=80',
    description:
      'Whether you are moving into a condo in downtown Toronto or a family home in Mississauga, our residential movers handle every piece of furniture with white-glove care.',
    features: [
      'Blanket-wrapped furniture protection',
      'Disassembly & reassembly included',
      'Floor, wall & doorway protection',
      'No hidden fees or surprise charges',
    ],
    link: '/services/residential-moving',
  },
  {
    id: 'commercial',
    title: 'Commercial Moving',
    icon: Building2,
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
    description:
      'Minimize downtime with our organized office and commercial relocation specialists. We move workstations, IT equipment, and archives on your schedule—including weekends.',
    features: [
      'After-hours & weekend relocations',
      'IT & electronics safe crating',
      'Dedicated move coordinator',
      'Fully insured commercial fleet',
    ],
    link: '/services/commercial-moving',
  },
  {
    id: 'packing',
    title: 'Packing Services',
    icon: Package,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    description:
      'Save days of stress with our full or partial packing services. We bring heavy-duty boxes, bubble wrap, wardrobe cartons, and label everything room-by-room.',
    features: [
      'High-grade boxes & packing supplies',
      'Fragile & antique item crating',
      'Room-by-room labeling system',
      'Optional unpacking & debris removal',
    ],
    link: '/services/packing-services',
  },
  {
    id: 'junk',
    title: 'Junk Removal',
    icon: Trash2,
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80',
    description:
      'Declutter before or after your move. We haul away old furniture, appliances, renovation debris, and household clutter with eco-friendly disposal and donation.',
    features: [
      'Same-day & next-day pickup',
      'Old furniture & appliance hauling',
      'Eco-friendly recycling & donation',
      'Upfront volume-based pricing',
    ],
    link: '/services/junk-removal',
  },
];

const faqs = [
  {
    q: 'How far in advance should I book my move in the GTA?',
    a: 'We recommend booking 2–4 weeks in advance, especially for end-of-month or weekend moves. However, we also accommodate last-minute and same-week moves whenever our schedule allows.',
  },
  {
    q: 'Are my belongings insured during the move?',
    a: 'Yes! Elite Movers and Packers is fully licensed and insured. We carry comprehensive cargo and liability coverage, plus we wrap all furniture in thick moving blankets.',
  },
  {
    q: 'Do you provide packing boxes and supplies?',
    a: 'Yes, we offer full-service packing as well as individual packing supplies including heavy-duty boxes, tape, bubble wrap, and wardrobe boxes.',
  },
  {
    q: 'Are there any hidden fees for stairs or heavy items?',
    a: 'Never. We provide transparent, upfront quotes based on your inventory and access details so you know the exact rate before moving day.',
  },
  {
    q: 'Which areas in Ontario do you serve?',
    a: 'We serve the entire Greater Toronto Area (Toronto, Mississauga, Brampton, Markham, Vaughan, Richmond Hill, Oakville) as well as long-distance moves across Ontario.',
  },
];

const teamMembers = [
  {
    name: 'Marcus Vance',
    role: 'Lead Move Coordinator',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Elena Rostova',
    role: 'Packing Specialist',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'David Chen',
    role: 'Commercial Fleet Lead',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Liam O’Connor',
    role: 'Senior Moving Expert',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  },
];

const testimonials = [
  {
    name: 'Sarah Jenkins',
    location: 'Downtown Toronto',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
    text: 'Elite Movers made our 3-bedroom condo move effortless. They arrived on time, wrapped every piece of furniture, and finished ahead of schedule!',
  },
  {
    name: 'Rajesh Patel',
    location: 'Mississauga, ON',
    avatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80',
    text: 'Best moving company in the GTA. Zero hidden fees, super polite crew, and they handled our fragile dining table with extreme care.',
  },
  {
    name: 'Amanda Brooks',
    location: 'Vaughan, ON',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
    text: 'We used their packing + residential moving package. Worth every penny—everything was labeled and placed in the exact rooms we wanted.',
  },
  {
    name: 'Michael Torres',
    location: 'Markham, ON',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    text: 'Hired them for our office relocation over the weekend. All 25 workstations were up and running by Monday morning. Highly recommend!',
  },
];

const blogs = [
  {
    title: 'The Best Packing Materials for a Safe & Damage-Free Move',
    date: 'Dec 10, 2026',
    image:
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'The Ultimate Moving Checklist Before Moving Day in the GTA',
    date: 'Dec 04, 2026',
    image:
      'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'How to Pack Fragile Items & Electronics Like a Pro',
    date: 'Nov 28, 2026',
    image:
      'https://images.unsplash.com/photo-1603796846097-bee99e4a601f?auto=format&fit=crop&w=700&q=80',
  },
];

const projects = [
  {
    title: 'Downtown Toronto Condo Move',
    tags: ['MOVING', 'RESIDENTIAL'],
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Full Office Relocation Project Solutions',
    tags: ['MOVING', 'COMMERCIAL'],
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Mississauga Family Home Packing & Move',
    tags: ['PACKING', 'RESIDENTIAL'],
    image:
      'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Vaughan Warehouse & Junk Cleanout',
    tags: ['JUNK REMOVAL', 'COMMERCIAL'],
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=80',
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [projectIndex, setProjectIndex] = useState(1);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [quickForm, setQuickForm] = useState({ name: '', phone: '', from: '', to: '', message: '' });
  const [formSent, setFormSent] = useState(false);
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.from('.hero-animate', {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
      });

      // Scroll-triggered section reveals
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.8,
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

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
    setQuickForm({ name: '', phone: '', from: '', to: '', message: '' });
  };

  const currentService = servicesData[activeTab];

  return (
    <div ref={pageRef} className="overflow-x-hidden">
      {/* 1. HERO SECTION (Rounded Container + Inline Image Pill) */}
      <section className="bg-white p-3 sm:p-5">
        <div className="relative min-h-[88vh] rounded-[2rem] overflow-hidden flex items-center pt-28 pb-16 bg-brand-black text-white shadow-2xl">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center scale-105"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1800&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-brand-black/30" />

          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10 w-full">
            <div className="max-w-3xl space-y-6">
              <h1 className="hero-animate font-display font-extrabold text-4xl sm:text-5xl lg:text-[64px] leading-[1.08] tracking-tight">
                Moving your life <br />
                with care precision <br />
                <span className="inline-flex items-center flex-wrap gap-x-4 gap-y-2">
                  <span>and</span>
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=300&q=80"
                    alt="Packed moving boxes"
                    className="inline-block w-24 sm:w-32 h-10 sm:h-13 rounded-full object-cover border-2 border-brand-gold/60 shadow-lg align-middle"
                  />
                  <span>trust</span>
                </span>
              </h1>

              <p className="hero-animate text-sm sm:text-base text-brand-silver/90 leading-relaxed max-w-lg">
                Your Trusted Moving Partner in the GTA — delivering residential, commercial,
                packing, and junk removal services with reliability and care.
              </p>

              <div className="hero-animate flex flex-wrap items-center gap-5 pt-2">
                <Link
                  to="/get-a-quote"
                  className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold text-sm transition-all shadow-xl shadow-brand-gold/25 hover:scale-105"
                >
                  <span>Get a Quote</span>
                  <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-brand-black">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>

                <a
                  href="tel:4379973704"
                  className="inline-flex items-center gap-3 text-white hover:text-brand-gold font-semibold text-sm transition-colors group"
                >
                  <span className="w-11 h-11 rounded-full bg-white text-brand-black flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                    <Play className="w-4 h-4 fill-brand-black ml-0.5" />
                  </span>
                  <span>Call 437-997-3704</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US SPLIT SECTION */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Overlapping Images + Vertical Experience */}
            <div className="lg:col-span-6 relative reveal-up">
              <div className="relative pr-12 sm:pr-16 pb-12">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80"
                  alt="Elite Movers packing"
                  className="rounded-3xl object-cover h-[380px] sm:h-[440px] w-full shadow-lg"
                />

                {/* Overlapping Bottom-Right Photo */}
                <div className="absolute bottom-0 right-4 sm:right-8 w-48 sm:w-60 h-44 sm:h-52 rounded-3xl overflow-hidden border-[8px] border-white shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=600&q=80"
                    alt="Moving crew"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Vertical Rotated Experience */}
                <div className="absolute top-6 right-0 flex items-center gap-2 origin-top-right">
                  <div className="[writing-mode:vertical-rl] rotate-180 flex items-center gap-2">
                    <span className="font-display font-extrabold text-3xl sm:text-4xl text-brand-black">
                      15+
                    </span>
                    <span className="text-xs font-semibold text-brand-charcoal/80 leading-tight">
                      Years of <br />
                      Experience
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-6 space-y-6 reveal-up">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream text-xs font-bold text-brand-black">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-black" />
                About Us
              </span>

              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-brand-black leading-[1.15]">
                We Provide Best Moving Solution{' '}
                <span className="text-brand-gold">In The GTA</span>
              </h2>

              <p className="text-brand-charcoal/80 text-sm sm:text-base leading-relaxed">
                At Elite Movers and Packers, we combine trained professionals, clean modern trucks,
                and transparent pricing to deliver a stress-free moving experience across Toronto and
                the Greater Toronto Area.
              </p>

              <ul className="space-y-3 pt-1">
                {[
                  'Certainty that the move will actually happen as planned',
                  'Professional management of complex logistics',
                  'Showing up on time, careful handling & no hidden fees',
                  'Professional packing materials and techniques',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-medium text-brand-charcoal">
                    <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex flex-wrap items-center gap-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold text-sm transition-all shadow-md"
                >
                  <span>More About Us</span>
                  <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-brand-black">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>

                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80"
                    alt="Marcus Vance"
                    className="w-11 h-11 rounded-full object-cover border-2 border-brand-gold"
                  />
                  <div>
                    <div className="text-sm font-bold text-brand-black">Marcus Vance</div>
                    <div className="text-xs text-brand-charcoal/70">Lead Coordinator</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES TABBED SHOWCASE (100vh) */}
      <section className="min-h-screen flex items-center py-16 lg:py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center max-w-2xl mx-auto mb-12 reveal-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-xs font-bold text-brand-black shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-black" />
              Our Services
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-brand-black mt-4 leading-tight">
              Reliable Moving Services for <br />
              <span className="text-brand-gold">Homes & Businesses</span>
            </h2>
          </div>

          {/* 4-Column Rectangular Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10 reveal-up">
            {servicesData.map((srv, idx) => {
              const active = idx === activeTab;
              return (
                <button
                  key={srv.id}
                  onClick={() => setActiveTab(idx)}
                  className={`px-4 py-4 rounded-lg text-sm font-bold transition-all cursor-pointer text-center ${
                    active
                      ? 'bg-brand-gold text-brand-black shadow-md'
                      : 'bg-white text-brand-black hover:bg-brand-black hover:text-white shadow-xs'
                  }`}
                >
                  {srv.title}
                </button>
              );
            })}
          </div>

          {/* Active Service Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center reveal-up">
            <div className="lg:col-span-5">
              <img
                src={currentService.image}
                alt={currentService.title}
                className="rounded-xl object-cover w-full h-72 sm:h-80"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-black">
                {currentService.title}
              </h3>
              <p className="text-brand-charcoal/80 text-sm sm:text-base leading-relaxed">
                {currentService.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {currentService.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2.5 text-sm font-medium text-brand-charcoal">
                    <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3">
                <Link
                  to={currentService.link}
                  className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold text-sm transition-all shadow-md"
                >
                  <span>View Details</span>
                  <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-brand-black">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE OUR MOVING EXPERTS (90vh) */}
      <section className="min-h-[90vh] flex items-center py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal-up">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
              Why Choose Us
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-black mt-2">
              Why Choose Our <span className="text-brand-gold">Moving Experts?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Left 2 cards */}
            <div className="space-y-8 reveal-up">
              <div className="p-6 rounded-2xl bg-brand-cream border border-brand-silver/40">
                <div className="w-11 h-11 rounded-xl bg-brand-gold text-brand-black flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-brand-black mb-2">
                  Safe Handling & Equipment
                </h3>
                <p className="text-sm text-brand-charcoal/80 leading-relaxed">
                  Heavy-duty blankets, shrink wrap, and specialized dollies keep your furniture and
                  fragile items protected.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-brand-cream border border-brand-silver/40">
                <div className="w-11 h-11 rounded-xl bg-brand-gold text-brand-black flex items-center justify-center mb-4">
                  <DollarSign className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-brand-black mb-2">
                  Affordable Transparent Pricing
                </h3>
                <p className="text-sm text-brand-charcoal/80 leading-relaxed">
                  Clear, competitive rates with zero surprise surcharges on moving day.
                </p>
              </div>
            </div>

            {/* Center Image */}
            <div className="reveal-up flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=650&q=80"
                alt="Reliable moving experts"
                className="rounded-3xl object-cover h-96 w-full max-w-sm shadow-2xl border-4 border-brand-gold/30"
              />
            </div>

            {/* Right 2 cards */}
            <div className="space-y-8 reveal-up">
              <div className="p-6 rounded-2xl bg-brand-cream border border-brand-silver/40">
                <div className="w-11 h-11 rounded-xl bg-brand-gold text-brand-black flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-brand-black mb-2">
                  Punctual & On-Time Service
                </h3>
                <p className="text-sm text-brand-charcoal/80 leading-relaxed">
                  We respect your schedule. Our crews arrive on time and work efficiently from start
                  to finish.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-brand-cream border border-brand-silver/40">
                <div className="w-11 h-11 rounded-xl bg-brand-gold text-brand-black flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-brand-black mb-2">
                  Customized Solutions
                </h3>
                <p className="text-sm text-brand-charcoal/80 leading-relaxed">
                  Tailored moving, packing, and junk removal plans built around your exact timeline
                  and budget.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MARQUEE TICKER STRIP */}
      <div className="bg-brand-cream text-brand-black py-6 overflow-hidden">
        <div className="animate-marquee font-display font-bold text-3xl sm:text-5xl tracking-tight flex items-center gap-10">
          {[
            'Residential Moving',
            'Commercial Moving',
            'Packing Services',
            'Junk Removal',
            'Reliable & Professional',
            'Move • Pack • Relax',
            'Residential Moving',
            'Commercial Moving',
            'Packing Services',
            'Junk Removal',
            'Reliable & Professional',
          ].map((text, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              <span className="underline decoration-2 underline-offset-8">{text}</span>
              <span className="w-2.5 h-2.5 rounded-full bg-brand-black" />
            </span>
          ))}
        </div>
      </div>

      {/* 6. LATEST PROJECTS CAROUSEL + FAQ DARK SECTION */}
      <section className="pt-20 bg-white">
        {/* Top Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 reveal-up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream text-xs font-bold text-brand-black">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-black" />
                Latest Projects
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-brand-black mt-3 leading-tight">
                Our Most Recent Moving <br />
                Projects <span className="text-brand-gold">Portfolio</span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  setProjectIndex((prev) => (prev - 1 + projects.length) % projects.length)
                }
                className="w-11 h-11 rounded-full bg-white border border-brand-silver/60 shadow-sm flex items-center justify-center text-brand-black hover:bg-brand-gold hover:border-brand-gold transition-colors cursor-pointer"
                aria-label="Previous project"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setProjectIndex((prev) => (prev + 1) % projects.length)}
                className="w-11 h-11 rounded-full bg-white border border-brand-silver/60 shadow-sm flex items-center justify-center text-brand-black hover:bg-brand-gold hover:border-brand-gold transition-colors cursor-pointer"
                aria-label="Next project"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Overlapping Carousel + Dark FAQ Container */}
        <div className="relative">
          {/* Dark Background starting halfway down the cards */}
          <div className="absolute inset-x-0 top-32 bottom-0 bg-brand-black rounded-t-[2.5rem]" />

          {/* 3-Card Carousel */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {[-1, 0, 1].map((offset) => {
                const idx = (projectIndex + offset + projects.length) % projects.length;
                const proj = projects[idx];
                const isCenter = offset === 0;
                return (
                  <div
                    key={`${proj.title}-${offset}`}
                    onClick={() => setProjectIndex(idx)}
                    className={`relative rounded-3xl overflow-hidden shadow-2xl cursor-pointer transition-all duration-300 ${
                      isCenter ? 'h-[400px] sm:h-[430px] md:-mt-6' : 'h-[350px] sm:h-[370px] opacity-90 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />

                    {isCenter && (
                      <div className="absolute bottom-4 left-4 right-4 space-y-2.5">
                        <div className="flex flex-wrap gap-2">
                          {proj.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 rounded-full bg-brand-black/85 text-white text-[10px] font-bold uppercase tracking-wider"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="bg-white rounded-2xl p-4 flex items-center justify-between gap-3 shadow-lg">
                          <h3 className="font-display font-bold text-sm sm:text-base text-brand-black leading-snug">
                            {proj.title}
                          </h3>
                          <Link
                            to="/services"
                            className="w-10 h-10 rounded-full bg-brand-black text-brand-gold flex items-center justify-center shrink-0 hover:bg-brand-gold hover:text-brand-black transition-colors"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* FAQ Content inside the Dark Section */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 lg:py-24 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6 reveal-up">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs font-bold text-brand-gold">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  FAQs
                </span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">
                  Answers Most <span className="text-brand-gold">Common Queries!</span>
                </h2>

                <div className="space-y-5 pt-2">
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-gold" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">Fully Insured & Secure</div>
                      <div className="text-xs text-brand-silver/70 mt-1 leading-relaxed">
                        Complete cargo and liability coverage for every residential & commercial move.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-gold" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">Fast, Friendly & Reliable</div>
                      <div className="text-xs text-brand-silver/70 mt-1 leading-relaxed">
                        7 days a week service across Toronto, Mississauga, Brampton & the GTA.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-3 reveal-up">
                {faqs.map((faq, idx) => {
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

      {/* 7. PEACE OF MIND BENTO GRID (100vh) */}
      <section className="min-h-screen flex items-center py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Top Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-12 reveal-up">
            <div className="lg:col-span-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream text-xs font-bold text-brand-black">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-black" />
                Our Benefits
              </span>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-brand-black leading-tight">
                We Don&apos;t Just Move We Deliver <br />
                Peace <span className="text-brand-gold">of Mind</span>
              </h2>
            </div>
          </div>

          {/* 3-Column Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch reveal-up">
            {/* Left Column */}
            <div className="flex flex-col gap-6">
              <div className="flex-1 p-7 rounded-3xl bg-brand-cream relative flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80"
                    alt="Efficient Solutions"
                    className="w-36 h-36 rounded-full object-cover shadow-md"
                  />
                  <Link
                    to="/services"
                    className="w-10 h-10 rounded-full bg-brand-black text-white flex items-center justify-center hover:bg-brand-gold hover:text-brand-black transition-colors shrink-0"
                    aria-label="Efficient Solutions"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-brand-black mb-2">
                    Efficient Solutions
                  </h3>
                  <p className="text-sm text-brand-charcoal/75 leading-relaxed">
                    Streamlined packing, loading, and transport tailored for homes, condos, and
                    offices across the GTA.
                  </p>
                </div>
              </div>

              <div className="p-7 rounded-3xl bg-brand-gold text-brand-black flex items-center gap-5">
                <div className="font-display font-black text-5xl leading-none">95%</div>
                <div className="font-bold text-sm leading-snug">
                  Customer <br />
                  satisfaction rate
                </div>
              </div>
            </div>

            {/* Center Column */}
            <div className="rounded-3xl overflow-hidden relative min-h-[420px] shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80"
                alt="Elite Movers Specialist"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/85 via-transparent to-transparent flex items-end justify-center p-7">
                <div className="flex items-center gap-2.5 text-white">
                  <span className="font-display font-extrabold text-xl tracking-tight">
                    ELITE <span className="text-brand-gold">MOVERS</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-6">
              <div className="p-6 rounded-3xl bg-brand-black text-white text-center flex flex-col items-center justify-center">
                <div className="flex items-center -space-x-3 mb-3">
                  {[
                    'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80',
                    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
                    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt="Team member"
                      className="w-10 h-10 rounded-full object-cover border-2 border-brand-black"
                    />
                  ))}
                  <span className="w-10 h-10 rounded-full bg-white text-brand-black font-bold text-lg flex items-center justify-center border-2 border-brand-black">
                    +
                  </span>
                </div>
                <div className="text-xs font-semibold text-brand-silver">
                  Skilled Hands, Honest Hearts
                </div>
              </div>

              <div className="flex-1 p-7 rounded-3xl bg-brand-cream relative flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <img
                    src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=400&q=80"
                    alt="Advanced Equipment"
                    className="w-36 h-36 rounded-full object-cover shadow-md"
                  />
                  <Link
                    to="/services"
                    className="w-10 h-10 rounded-full bg-brand-gold text-brand-black flex items-center justify-center hover:bg-brand-black hover:text-white transition-colors shrink-0"
                    aria-label="Advanced Equipment"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-brand-black mb-2">
                    Advanced Equipment
                  </h3>
                  <p className="text-sm text-brand-charcoal/75 leading-relaxed">
                    Modern GPS-tracked trucks, heavy-duty dollies, and thick moving blankets for
                    zero-damage delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SIMPLE PROCESS (80vh, Hover Color Flip + Curved Arrows) */}
      <section className="py-6 px-3 sm:px-5 bg-white">
        <div className="min-h-[80vh] flex items-center py-16 lg:py-20 bg-brand-cream rounded-3xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="text-center max-w-2xl mx-auto mb-14 reveal-up">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-xs font-bold text-brand-black shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-black" />
                How It Works
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-brand-black mt-4 leading-tight">
                Simple Process for a <br />
                <span className="text-brand-gold">Smooth Move</span>
              </h2>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4 lg:gap-8 reveal-up">
              {[
                {
                  step: '01',
                  title: 'Request a Quote',
                  desc: 'Tell us your moving date, locations, and service needs for a fast estimate.',
                  icon: Package,
                },
                {
                  step: '02',
                  title: 'We Pack & Load',
                  desc: 'Our crew arrives on time, wraps your furniture, and loads everything securely.',
                  icon: Truck,
                },
                {
                  step: '03',
                  title: 'Safe Delivery & Setup',
                  desc: 'We transport, unload, and place your items right where you want them.',
                  icon: HomeIcon,
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className="flex items-center gap-4 lg:gap-8">
                    <div className="group text-center max-w-[230px] cursor-pointer">
                      <div className="relative w-24 h-24 mx-auto mb-5">
                        <div className="w-24 h-24 rounded-full bg-brand-gold group-hover:bg-brand-black text-brand-black group-hover:text-brand-gold flex items-center justify-center transition-colors duration-300 shadow-md">
                          <Icon className="w-9 h-9 stroke-[1.8]" />
                        </div>
                        <span className="absolute -top-1 -left-1 w-8 h-8 rounded-full bg-brand-black group-hover:bg-brand-gold text-white group-hover:text-brand-black font-display font-bold text-xs flex items-center justify-center transition-colors duration-300 shadow">
                          {item.step}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-brand-black mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-charcoal/75 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    {idx < 2 && (
                      <svg
                        className="hidden md:block w-20 lg:w-24 h-12 text-brand-gold shrink-0 -mt-12"
                        viewBox="0 0 100 50"
                        fill="none"
                      >
                        <path
                          d="M5 35 C 30 5, 45 45, 55 30 C 65 15, 45 10, 42 22 C 39 34, 65 40, 92 15"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                        <path
                          d="M84 14 L93 14 L91 23"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom White Pill CTA Bar */}
            <div className="mt-14 text-center reveal-up">
              <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 bg-white rounded-full px-6 py-2.5 shadow-sm border border-brand-silver/40">
                <span className="text-xs sm:text-sm font-semibold text-brand-black pl-2">
                  Let&apos;s Request a Schedule For Free Consultation
                </span>
                <Link
                  to="/get-a-quote"
                  className="inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold text-xs sm:text-sm transition-all"
                >
                  <span>Get In Touch</span>
                  <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-brand-black">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. DEDICATED PROFESSIONALS (TEAM) */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 reveal-up">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
                Our Team
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-black mt-2">
                Dedicated Professionals <span className="text-brand-gold">Behind Your Move</span>
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-gold text-brand-black font-bold text-xs uppercase tracking-wider self-start sm:self-auto"
            >
              <span>Meet All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal-up">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="group rounded-3xl overflow-hidden bg-brand-cream border border-brand-silver/40"
              >
                <div className="overflow-hidden h-72">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg text-brand-black">{member.name}</h3>
                  <p className="text-xs text-brand-charcoal/70 mt-0.5">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS DARK CAROUSEL SECTION */}
      <section className="py-6 px-3 sm:px-5 bg-white">
        <div className="py-20 lg:py-24 bg-brand-black text-white rounded-3xl overflow-hidden">
          <div className="w-full px-4 sm:px-8 lg:px-12">
            <div className="text-center max-w-2xl mx-auto mb-14 reveal-up">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs font-bold text-brand-gold">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                Testimonial
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] mt-4 leading-tight">
                The Best Customers Say <br />
                About <span className="text-brand-gold">Our Action</span>
              </h2>
            </div>

            {/* 3-Card Visible Carousel (Full Width) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal-up">
              {[0, 1, 2].map((offset) => {
                const idx = (reviewIndex + offset) % testimonials.length;
                const t = testimonials[idx];
                return (
                  <div
                    key={`${t.name}-${idx}`}
                    className="p-7 rounded-2xl bg-brand-charcoal/80 border border-white/10 flex flex-col justify-between transition-all duration-300"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={t.avatar}
                            alt={t.name}
                            className="w-12 h-12 rounded-full object-cover border border-brand-gold/40"
                          />
                          <div>
                            <div className="font-display font-bold text-base text-white">
                              {t.name}
                            </div>
                            <div className="text-xs text-brand-silver/70">{t.location}</div>
                          </div>
                        </div>
                        <span className="font-display text-4xl leading-none text-white/15 select-none">
                          &rdquo;
                        </span>
                      </div>

                      <p className="text-sm text-brand-silver/90 leading-relaxed mb-6">
                        {t.text}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-brand-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-brand-gold" />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Carousel Indicator Bars */}
            <div className="flex items-center justify-center gap-2.5 mt-10">
              {testimonials.map((t, idx) => (
                <button
                  key={t.name}
                  onClick={() => setReviewIndex(idx)}
                  aria-label={`Show review ${idx + 1}`}
                  className={`h-1 rounded-full transition-all cursor-pointer ${
                    reviewIndex === idx
                      ? 'w-10 bg-brand-gold'
                      : 'w-8 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>





      {/* 13. LATEST NEWS & ARTICLES */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 reveal-up">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
                Our Blog
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-black mt-2">
                Check out latest <span className="text-brand-gold">news update & articles</span>
              </h2>
            </div>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-gold text-brand-black font-bold text-xs uppercase tracking-wider self-start sm:self-auto"
            >
              <span>All Articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal-up">
            {blogs.map((post) => (
              <article
                key={post.title}
                className="group rounded-3xl overflow-hidden bg-brand-cream border border-brand-silver/40 flex flex-col justify-between"
              >
                <div>
                  <div className="overflow-hidden h-56">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-semibold text-brand-gold mb-2">{post.date}</div>
                    <h3 className="font-display font-bold text-lg text-brand-black leading-snug group-hover:text-brand-gold transition-colors">
                      {post.title}
                    </h3>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    to="/blogs"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-black hover:text-brand-gold transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
