import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  HeartHandshake,
  Leaf,
  Target,
  Eye,
  Phone,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: ShieldCheck,
    title: 'Integrity & Transparency',
    desc: 'Upfront, honest quotes with zero hidden fees or surprise moving-day surcharges.',
  },
  {
    icon: HeartHandshake,
    title: 'Care & Precision',
    desc: 'Every piece of furniture is blanket-wrapped and handled as if it were our own.',
  },
  {
    icon: Clock,
    title: 'Punctuality',
    desc: 'We respect your schedule—arriving on time and completing every move efficiently.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Practices',
    desc: 'Reusable packing crates, recyclable materials, and responsible junk donation.',
  },
];

const team = [
  {
    name: 'Marcus Vance',
    role: 'Founder & Lead Coordinator',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Elena Rostova',
    role: 'Head of Packing Operations',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'David Chen',
    role: 'Commercial Fleet Manager',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Liam O’Connor',
    role: 'Senior Moving Specialist',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  },
];

export default function About() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-hero', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.about-reveal').forEach((el) => {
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

  return (
    <div ref={pageRef} className="overflow-x-hidden bg-white">
      {/* 1. ROUNDED PAGE HERO */}
      <section className="bg-white p-3 sm:p-5">
        <div className="relative min-h-[55vh] rounded-[2rem] overflow-hidden flex items-center pt-28 pb-16 bg-brand-black text-white">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1800&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/85 to-brand-black/50" />

          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10 w-full">
            <div className="max-w-2xl space-y-5">
              <span className="about-hero inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs font-bold text-brand-gold">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                About Us
              </span>
              <h1 className="about-hero font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight">
                Your Trusted Moving Partner <span className="text-brand-gold">in the GTA</span>
              </h1>
              <p className="about-hero text-sm sm:text-base text-brand-silver/90 leading-relaxed max-w-xl">
                Move • Pack • Relax. For over 15 years, Elite Movers and Packers has helped families
                and businesses relocate across Toronto and the Greater Toronto Area with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY SPLIT SECTION */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 relative about-reveal">
              <div className="relative pr-12 sm:pr-16 pb-12">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80"
                  alt="Our Story"
                  className="rounded-3xl object-cover h-[380px] sm:h-[440px] w-full"
                />
                <div className="absolute bottom-0 right-4 sm:right-8 w-48 sm:w-60 h-44 sm:h-52 rounded-3xl overflow-hidden border-[8px] border-white shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=600&q=80"
                    alt="Elite Movers Crew"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute top-6 right-0">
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

            <div className="lg:col-span-6 space-y-6 about-reveal">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream text-xs font-bold text-brand-black">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-black" />
                Our Story
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-black leading-tight">
                Built on Trust, <span className="text-brand-gold">Driven by Excellence</span>
              </h2>
              <p className="text-brand-charcoal/80 text-sm sm:text-base leading-relaxed">
                Elite Movers and Packers started with a single truck and a simple promise: to
                remove the stress from moving day. Today, we operate a modern fleet across Toronto,
                Mississauga, Brampton, Markham, and Vaughan—delivering residential, commercial,
                packing, and junk removal services.
              </p>
              <ul className="space-y-3">
                {[
                  'Full-time, background-checked & trained moving professionals',
                  'Comprehensive cargo & liability insurance on every move',
                  'Clean, GPS-tracked trucks stocked with blankets & dollies',
                  '7-day-a-week customer support & transparent pricing',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-medium text-brand-charcoal">
                    <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  to="/get-a-quote"
                  className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold text-sm transition-all"
                >
                  <span>Get a Free Quote</span>
                  <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-brand-black">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION */}
      <section className="py-16 lg:py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 about-reveal">
            <div className="p-8 sm:p-10 rounded-3xl bg-white">
              <div className="w-12 h-12 rounded-2xl bg-brand-gold text-brand-black flex items-center justify-center mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-display font-extrabold text-2xl text-brand-black mb-3">
                Our Mission
              </h3>
              <p className="text-sm sm:text-base text-brand-charcoal/80 leading-relaxed">
                To provide reliable, punctual, and damage-free moving experiences for every family
                and business in the GTA—backed by honest pricing and genuine care.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-brand-black text-white">
              <div className="w-12 h-12 rounded-2xl bg-brand-gold text-brand-black flex items-center justify-center mb-5">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-display font-extrabold text-2xl mb-3">Our Vision</h3>
              <p className="text-sm sm:text-base text-brand-silver/85 leading-relaxed">
                To be the Greater Toronto Area&apos;s most recommended moving and packing partner,
                known for setting the gold standard in professionalism and peace of mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE VALUES */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 about-reveal">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream text-xs font-bold text-brand-black">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-black" />
              Our Values
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-black mt-4">
              What Sets <span className="text-brand-gold">Elite Movers</span> Apart
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 about-reveal">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="p-7 rounded-3xl bg-brand-cream">
                  <div className="w-12 h-12 rounded-2xl bg-brand-gold text-brand-black flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-brand-black mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-brand-charcoal/80 leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. GTA IMPACT STATS (DARK ROUNDED) */}
      <section className="py-6 px-3 sm:px-5 bg-white">
        <div className="py-16 lg:py-20 bg-brand-black text-white rounded-3xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center about-reveal">
              {[
                { value: '1500+', label: 'Successful Moves' },
                { value: '98%', label: 'On-Time Arrival' },
                { value: '4.9/5', label: 'Customer Rating' },
                { value: '15+', label: 'Years in the GTA' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display font-black text-4xl sm:text-5xl text-brand-gold">
                    {stat.value}
                  </div>
                  <div className="text-sm font-semibold text-brand-silver mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. MEET OUR TEAM */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 about-reveal">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream text-xs font-bold text-brand-black">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-black" />
              Our Team
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-black mt-4">
              Dedicated Professionals <span className="text-brand-gold">Behind Your Move</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 about-reveal">
            {team.map((member) => (
              <div
                key={member.name}
                className="group rounded-3xl overflow-hidden bg-brand-cream"
              >
                <div className="overflow-hidden h-72">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-lg text-brand-black">{member.name}</h3>
                  <p className="text-xs text-brand-charcoal/70 mt-1">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BOTTOM CTA */}
      <section className="py-6 px-3 sm:px-5 bg-white pb-12">
        <div className="max-w-7xl mx-auto bg-brand-cream rounded-3xl p-10 sm:p-16 text-center about-reveal">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-black mb-4">
            Ready for a <span className="text-brand-gold">Stress-Free Move?</span>
          </h2>
          <p className="text-brand-charcoal/80 max-w-xl mx-auto mb-8 text-sm sm:text-base">
            Get a transparent, no-obligation quote today or call our GTA dispatch team directly.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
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
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-black text-white font-bold text-sm hover:bg-brand-charcoal transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-gold" />
              <span>437-997-3704</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
