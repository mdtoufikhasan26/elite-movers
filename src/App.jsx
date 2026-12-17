import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Blogs from './pages/Blogs';
import GetQuote from './pages/GetQuote';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PlaceholderPage({ title, subtitle }) {
  return (
    <div className="min-h-[70vh] pt-36 pb-20 bg-brand-cream flex items-center justify-center px-4">
      <div className="max-w-xl text-center space-y-4 bg-white p-10 rounded-3xl shadow-lg border border-brand-silver/40">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
          Elite Movers and Packers
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-black">
          {title}
        </h1>
        <p className="text-brand-charcoal/80 text-sm sm:text-base">{subtitle}</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-brand-black">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<Services />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/get-a-quote" element={<GetQuote />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
