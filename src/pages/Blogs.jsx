import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, X, Calendar, Tag } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const categories = ['All', 'Moving Tips', 'Packing Guides', 'Commercial', 'GTA Living'];

const blogPosts = [
  {
    id: 1,
    title: 'The Best Packing Materials for a Safe & Damage-Free Move',
    category: 'Packing Guides',
    date: 'Dec 10, 2026',
    image:
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'Discover which heavy-duty boxes, bubble wrap, and wardrobe cartons keep your fragile items protected.',
    content:
      'Choosing the right packing materials is the #1 factor in preventing damage during a move. Always use double-walled boxes for dishes and glassware, acid-free packing paper instead of newspaper (which can stain), and thick moving blankets for wooden furniture.',
  },
  {
    id: 2,
    title: 'The Ultimate Moving Checklist Before Moving Day in the GTA',
    category: 'Moving Tips',
    date: 'Dec 04, 2026',
    image:
      'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'A week-by-week timeline covering elevator bookings, utility transfers, and address updates.',
    content:
      'Moving in Toronto or Mississauga requires booking your condo service elevator at least 2 weeks in advance. Confirm your parking permit, label every box by room, and pack an essentials bag for your first night.',
  },
  {
    id: 3,
    title: 'How to Pack Fragile Items & Electronics Like a Pro',
    category: 'Packing Guides',
    date: 'Nov 28, 2026',
    image:
      'https://images.unsplash.com/photo-1603796846097-bee99e4a601f?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'Step-by-step advice for crating TVs, monitors, mirrors, and kitchen glassware safely.',
    content:
      'Before unplugging electronics, take a quick photo of the cable setup. Use anti-static bubble wrap for screens and always pack plates vertically—never flat—inside cushioned dish-pack boxes.',
  },
  {
    id: 4,
    title: 'Planning a Zero-Downtime Office Relocation in Toronto',
    category: 'Commercial',
    date: 'Nov 19, 2026',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'How weekend commercial moves keep your team productive without missing a single workday.',
    content:
      'A successful commercial move starts with color-coded floor plans and IT crating. Our commercial crews work Friday evening through Sunday so your team walks into a ready-to-work office Monday morning.',
  },
  {
    id: 5,
    title: 'Decluttering Before You Move: When to Book Junk Removal',
    category: 'Moving Tips',
    date: 'Nov 11, 2026',
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'Save time and money on moving day by clearing out old furniture and appliances beforehand.',
    content:
      'Why pay to move items you no longer need? Scheduling junk removal a few days before your move reduces your truck volume, speeds up loading, and ensures usable items are donated locally.',
  },
  {
    id: 6,
    title: 'Best Neighbourhoods for Families Moving to the GTA',
    category: 'GTA Living',
    date: 'Nov 02, 2026',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'Exploring Mississauga, Vaughan, Markham, and Oakville for schools, parks, and commutes.',
    content:
      'From Oakville’s lakeside trails to Markham’s top-rated schools and Vaughan’s growing transit hub, the Greater Toronto Area offers incredible communities for growing families.',
  },
];

export default function Blogs() {
  const [selectedCat, setSelectedCat] = useState('All');
  const [activePost, setActivePost] = useState(null);
  const pageRef = useRef(null);

  const filtered =
    selectedCat === 'All'
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCat);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.blog-hero', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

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
              <span className="blog-hero inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs font-bold text-brand-gold">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                Blogs &amp; Guides
              </span>
              <h1 className="blog-hero font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight">
                Moving Tips, Checklists &amp; <span className="text-brand-gold">GTA Guides</span>
              </h1>
              <p className="blog-hero text-sm sm:text-base text-brand-silver/90 leading-relaxed max-w-xl">
                Expert advice from Elite Movers and Packers to help you plan a smooth, stress-free
                relocation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY FILTER + BLOG GRID */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-brand-gold text-brand-black'
                    : 'bg-brand-cream text-brand-charcoal hover:bg-brand-black hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 3-Column Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post) => (
              <article
                key={post.id}
                onClick={() => setActivePost(post)}
                className="group rounded-3xl overflow-hidden bg-brand-cream flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="overflow-hidden h-56">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-brand-gold">{post.category}</span>
                      <span className="text-brand-charcoal/60">{post.date}</span>
                    </div>
                    <h2 className="font-display font-bold text-lg text-brand-black leading-snug group-hover:text-brand-gold transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm text-brand-charcoal/75 leading-relaxed">{post.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-black group-hover:text-brand-gold transition-colors">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLE MODAL */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-brand-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePost(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-brand-black flex items-center justify-center shadow-lg hover:bg-brand-gold transition-colors cursor-pointer"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-8 space-y-4">
              <div className="flex items-center gap-4 text-xs font-semibold text-brand-charcoal/70">
                <span className="inline-flex items-center gap-1.5 text-brand-gold">
                  <Tag className="w-3.5 h-3.5" />
                  {activePost.category}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {activePost.date}
                </span>
              </div>
              <h3 className="font-display font-extrabold text-2xl text-brand-black">
                {activePost.title}
              </h3>
              <p className="text-brand-charcoal/85 text-sm sm:text-base leading-relaxed">
                {activePost.content}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
