import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Phone, Menu, X } from 'lucide-react';

const serviceSubmenu = [
  { name: 'Residential Moving', path: '/services/residential-moving', desc: 'Stress-free home & condo moves' },
  { name: 'Commercial Moving', path: '/services/commercial-moving', desc: 'Office & business relocations' },
  { name: 'Packing Services', path: '/services/packing-services', desc: 'Full-service packing & supplies' },
  { name: 'Junk Removal', path: '/services/junk-removal', desc: 'Fast & eco-friendly cleanouts' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'pt-3 px-4 sm:px-8' : 'pt-6 sm:pt-8 px-6 sm:px-12'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto bg-white rounded-full px-5 sm:px-8 py-3 flex items-center justify-between transition-shadow duration-300 ${
          scrolled ? 'shadow-xl border border-brand-silver/50' : 'shadow-lg'
        }`}
      >
        {/* Brand Logo */}
        <Link to="/" className="flex items-center group shrink-0">
          <img
            src="/logo.png"
            alt="Elite Movers and Packers"
            className="h-11 sm:h-12 w-auto object-contain group-hover:scale-105 transition-transform"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          <Link
            to="/"
            className={`text-xs font-bold uppercase tracking-wider transition-colors ${
              isActive('/') ? 'text-brand-gold' : 'text-brand-black hover:text-brand-gold'
            }`}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={`text-xs font-bold uppercase tracking-wider transition-colors ${
              isActive('/about') ? 'text-brand-gold' : 'text-brand-black hover:text-brand-gold'
            }`}
          >
            About Us
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              to="/services"
              className={`flex items-center gap-1 text-xs font-bold uppercase tracking-wider py-2 transition-colors ${
                location.pathname.startsWith('/services')
                  ? 'text-brand-gold'
                  : 'text-brand-black hover:text-brand-gold'
              }`}
            >
              Services
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-brand-gold' : ''
                }`}
              />
            </Link>

            {servicesOpen && (
              <div className="absolute top-full left-0 w-72 pt-3">
                <div className="bg-white border border-brand-silver/50 rounded-2xl shadow-2xl p-2">
                  {serviceSubmenu.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block px-4 py-3 rounded-xl hover:bg-brand-cream transition-colors group"
                    >
                      <div className="text-sm font-bold text-brand-black group-hover:text-brand-gold transition-colors">
                        {item.name}
                      </div>
                      <div className="text-xs text-brand-charcoal/70 mt-0.5">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/blogs"
            className={`text-xs font-bold uppercase tracking-wider transition-colors ${
              isActive('/blogs') ? 'text-brand-gold' : 'text-brand-black hover:text-brand-gold'
            }`}
          >
            Blogs
          </Link>

          <Link
            to="/contact"
            className={`text-xs font-bold uppercase tracking-wider transition-colors ${
              isActive('/contact') ? 'text-brand-gold' : 'text-brand-black hover:text-brand-gold'
            }`}
          >
            Contact Us
          </Link>
        </nav>

        {/* Right Actions: Phone + Get a Quote Pill (Not in Main Menu) */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:4379973704"
            className="w-9 h-9 rounded-full border border-brand-silver/70 flex items-center justify-center text-brand-black hover:border-brand-gold hover:text-brand-gold transition-colors"
            title="Call 437-997-3704"
            aria-label="Call 437-997-3704"
          >
            <Phone className="w-4 h-4" />
          </a>

          <Link
            to="/get-a-quote"
            className="px-5 py-2.5 rounded-full border border-brand-black/20 hover:border-brand-gold hover:bg-brand-gold text-brand-black font-bold text-xs uppercase tracking-wider transition-all"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-full text-brand-black hover:bg-brand-cream transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl border border-brand-silver/50 px-6 py-6 space-y-4">
          <Link to="/" className="block text-sm font-bold uppercase text-brand-black hover:text-brand-gold">
            Home
          </Link>
          <Link to="/about" className="block text-sm font-bold uppercase text-brand-black hover:text-brand-gold">
            About Us
          </Link>

          <div>
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="flex items-center justify-between w-full text-sm font-bold uppercase text-brand-black hover:text-brand-gold"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="mt-2 pl-4 space-y-2 border-l-2 border-brand-gold">
                {serviceSubmenu.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block py-1 text-sm font-medium text-brand-charcoal hover:text-brand-gold"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/blogs" className="block text-sm font-bold uppercase text-brand-black hover:text-brand-gold">
            Blogs
          </Link>
          <Link to="/contact" className="block text-sm font-bold uppercase text-brand-black hover:text-brand-gold">
            Contact Us
          </Link>

          <div className="pt-4 border-t border-brand-silver/50 flex flex-col gap-3">
            <a
              href="tel:4379973704"
              className="flex items-center gap-2 text-sm font-bold text-brand-black"
            >
              <Phone className="w-4 h-4 text-brand-gold" />
              437-997-3704
            </a>
            <Link
              to="/get-a-quote"
              className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-brand-gold text-brand-black font-bold text-xs uppercase tracking-wider"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
