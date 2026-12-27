import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom';
import { Sparkles, Building2, Hotel } from 'lucide-react';
import Navbar from './components/Navbar';
import HomeSection from './components/HomeSection';
import AboutSection from './components/AboutSection';
import HospitalsSection from './components/HospitalsSection';
import CostSection from './components/CostSection';
import DoctorsSection from './components/DoctorsSection';
import HospitalDetailPage from './components/HospitalDetailPage';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import TermsPage from './components/TermsPage';
import PrivacyPage from './components/PrivacyPage';
import BookNowPage from './components/BookNowPage';

const ROUTE_META = {
  '/': {
    title: 'AveniqoGlobal | Online Doctor Consultation & Top Odisha Hospitals',
    description:
      'Consult top specialists online, compare Odisha hospitals by Google rating, and get transparent treatment cost estimates within 24 hours.',
  },
  '/about': {
    title: 'About Us | AveniqoGlobal',
    description: 'Learn how AveniqoGlobal connects patients with NABH & JCI accredited hospitals in Odisha.',
  },
  '/hospitals': {
    title: 'Top Odisha Hospitals by Google Rating | AveniqoGlobal',
    description: 'Browse and compare top-rated hospitals in Bhubaneswar and Cuttack, Odisha.',
  },
  '/doctors': {
    title: 'Top Specialists & Doctors in Odisha | AveniqoGlobal',
    description: 'Consult senior doctors from AIIMS, Apollo, KIMS, SUM Ultimate, and Manipal in Odisha.',
  },
  '/cost': {
    title: 'Department-Wise Treatment Costs | AveniqoGlobal',
    description: 'Compare transparent procedure costs across Cardiology, Oncology, Orthopedics, and Neurology.',
  },
  '/patient-stories': {
    title: 'Verified Patient Stories & Testimonials | AveniqoGlobal',
    description: 'Read real recovery stories from patients who consulted specialists online.',
  },
  '/contact': {
    title: 'Contact & Book Online Consultation | AveniqoGlobal',
    description: 'Schedule your free online doctor consultation with our 24/7 care team.',
  },
  '/terms': {
    title: 'Terms & Conditions | AveniqoGlobal',
    description: 'Read the Terms & Conditions for using AveniqoGlobal consultation and booking services.',
  },
  '/privacy': {
    title: 'Privacy Policy | AveniqoGlobal',
    description: 'Learn how AveniqoGlobal collects, uses, and protects your personal and medical inquiry data.',
  },
  '/book-now': {
    title: 'Book Hospital & Hotel | AveniqoGlobal',
    description: 'Browse live Odisha hospitals and Premium, Medium, and Budget hotels.',
  },
};

function AppRoutes() {
  const [selectedHospital, setSelectedHospital] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const meta = ROUTE_META[location.pathname] || {
      title: 'Hospital Profile | AveniqoGlobal',
      description: 'Detailed hospital profile, Google rating, specialists, and facilities in Odisha.',
    };
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);
  }, [location.pathname]);

  const handleSelectHospitalForConsult = (hospital) => {
    setSelectedHospital(hospital);
    navigate('/contact');
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#050507] text-slate-100 overflow-x-hidden">
      {/* Global Animated Dark Bubble Background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="bubble w-16 h-16 left-[8%]" style={{ animationDuration: '14s', animationDelay: '0s' }} />
        <div className="bubble w-24 h-24 left-[22%]" style={{ animationDuration: '19s', animationDelay: '2s' }} />
        <div className="bubble w-12 h-12 left-[40%]" style={{ animationDuration: '12s', animationDelay: '4s' }} />
        <div className="bubble w-28 h-28 left-[62%]" style={{ animationDuration: '22s', animationDelay: '1s' }} />
        <div className="bubble w-14 h-14 left-[78%]" style={{ animationDuration: '15s', animationDelay: '3s' }} />
        <div className="bubble w-20 h-20 left-[90%]" style={{ animationDuration: '18s', animationDelay: '5s' }} />
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl animate-pulse-glow" />
        {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917847933957"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center justify-center p-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs shadow-2xl shadow-emerald-500/30 transition-transform hover:scale-105"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.03 2a9.94 9.94 0 0 0-8.44 15.22L2 22l4.92-1.56A9.95 9.95 0 1 0 12.03 2zm5.8 14.11c-.25.7-1.44 1.34-1.99 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z" />
        </svg>
        
      </a>
    </div>

      {/* Continuous Advertisement Ticker */}
      <div className="relative z-20 w-full bg-gradient-to-r from-cyan-500/15 via-emerald-500/15 to-cyan-500/15 border-y border-cyan-500/30 py-2.5 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-10 text-xs sm:text-sm font-medium text-cyan-200">
          <span className="inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <strong className="text-white">SPECIAL OFFER:</strong> Free Online Doctor Consultation &amp; 24-Hour Treatment Cost Estimate across Odisha’s Top Hospitals!
          </span>
          <span className="text-cyan-500">•</span>
          <span className="inline-flex items-center gap-2">
            <Building2 className="w-4 h-4 text-emerald-400 shrink-0" />
            NABH &amp; JCI Accredited Partners: AIIMS, Apollo, KIMS, SUM Ultimate &amp; Manipal Bhubaneswar
          </span>
          <span className="text-cyan-500">•</span>
          <span className="inline-flex items-center gap-2">
            <Hotel className="w-4 h-4 text-cyan-400 shrink-0" />
            Patient Recovery Stays: Premium, Medium &amp; Budget Hotels near Hospitals + 24/7 Airport Pickup
          </span>
          <span className="text-cyan-500">•</span>
          {/* Duplicate for seamless continuous loop */}
          <span className="inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <strong className="text-white">SPECIAL OFFER:</strong> Free Online Doctor Consultation &amp; 24-Hour Treatment Cost Estimate across Odisha’s Top Hospitals!
          </span>
          <span className="text-cyan-500">•</span>
          <span className="inline-flex items-center gap-2">
            <Building2 className="w-4 h-4 text-emerald-400 shrink-0" />
            NABH &amp; JCI Accredited Partners: AIIMS, Apollo, KIMS, SUM Ultimate &amp; Manipal Bhubaneswar
          </span>
          <span className="text-cyan-500">•</span>
          <span className="inline-flex items-center gap-2">
            <Hotel className="w-4 h-4 text-cyan-400 shrink-0" />
            Patient Recovery Stays: Premium, Medium &amp; Budget Hotels near Hospitals + 24/7 Airport Pickup
          </span>
        </div>
      </div>

      <Navbar />

      <main className="relative z-10 flex-1">
        <Routes>
          <Route path="/" element={<HomeSection />} />
          <Route path="/about" element={<AboutSection />} />
          <Route path="/hospitals" element={<HospitalsSection />} />
          <Route
            path="/hospitals/:id"
            element={<HospitalDetailPage onSelectHospitalForConsult={handleSelectHospitalForConsult} />}
          />
          <Route
            path="/doctors"
            element={<DoctorsSection onBookDoctor={handleSelectHospitalForConsult} />}
          />
          <Route path="/cost" element={<CostSection />} />
          <Route path="/patient-stories" element={<TestimonialsSection />} />
          <Route path="/contact" element={<ContactSection preselectedHospital={selectedHospital} />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/book-now" element={<BookNowPage />} />
        </Routes>
      </main>

      <footer className="relative z-10 bg-black/90 backdrop-blur-md text-neutral-400 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* 1. Brand & Overview */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">
                Aveniqo <span className="text-cyan-400">Global</span>
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Connecting patients worldwide with Odisha’s top NABH &amp; JCI accredited hospitals
                for online doctor consultations, transparent USA vs. India pricing, and complete
                travel care.
              </p>
              {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917847933957"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center justify-center p-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs shadow-2xl shadow-emerald-500/30 transition-transform hover:scale-105"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.03 2a9.94 9.94 0 0 0-8.44 15.22L2 22l4.92-1.56A9.95 9.95 0 1 0 12.03 2zm5.8 14.11c-.25.7-1.44 1.34-1.99 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z" />
        </svg>
        
      </a>
    </div>

            {/* 2. Quick Links */}
            <div>
              <h4 className="text-sm font-bold text-white mb-3">Quick Links</h4>
              <ul className="space-y-2 text-xs">
                <li><Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-cyan-400 transition-colors">About Us</Link></li>
                <li><Link to="/hospitals" className="hover:text-cyan-400 transition-colors">Odisha Hospitals</Link></li>
                <li><Link to="/doctors" className="hover:text-cyan-400 transition-colors">Senior Doctors</Link></li>
                <li><Link to="/cost" className="hover:text-cyan-400 transition-colors">USA vs. India Cost</Link></li>
                <li><Link to="/patient-stories" className="hover:text-cyan-400 transition-colors">Patient Stories</Link></li>
              </ul>
              {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917847933957"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center justify-center p-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs shadow-2xl shadow-emerald-500/30 transition-transform hover:scale-105"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.03 2a9.94 9.94 0 0 0-8.44 15.22L2 22l4.92-1.56A9.95 9.95 0 1 0 12.03 2zm5.8 14.11c-.25.7-1.44 1.34-1.99 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z" />
        </svg>
        
      </a>
    </div>

            {/* 3. Patient Services */}
            <div>
              <h4 className="text-sm font-bold text-white mb-3">Patient Services</h4>
              <ul className="space-y-2 text-xs text-neutral-400">
                <li>Free Online Medical Opinion</li>
                <li>Hotel &amp; Recovery Stay Facility</li>
                <li>24/7 Airport &amp; Hospital Cab</li>
                <li>Medical Visa &amp; Case Coordination</li>
              </ul>
              {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917847933957"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center justify-center p-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs shadow-2xl shadow-emerald-500/30 transition-transform hover:scale-105"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.03 2a9.94 9.94 0 0 0-8.44 15.22L2 22l4.92-1.56A9.95 9.95 0 1 0 12.03 2zm5.8 14.11c-.25.7-1.44 1.34-1.99 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z" />
        </svg>
        
      </a>
    </div>

            {/* 4. Odisha Care Desk */}
            <div>
              <h4 className="text-sm font-bold text-white mb-3">Odisha Care Desk</h4>
              <ul className="space-y-2 text-xs text-neutral-400">
                <li>Bhubaneswar &amp; Cuttack, Odisha, India</li>
                <li>24/7 Helpline: +91 78479 33957</li>
                <li>Email: aveniqoglobal.com</li>
                <li>Support: 24/7 Video &amp; WhatsApp Desk</li>
              </ul>
              {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917847933957"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center justify-center p-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs shadow-2xl shadow-emerald-500/30 transition-transform hover:scale-105"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.03 2a9.94 9.94 0 0 0-8.44 15.22L2 22l4.92-1.56A9.95 9.95 0 1 0 12.03 2zm5.8 14.11c-.25.7-1.44 1.34-1.99 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z" />
        </svg>
        
      </a>
    </div>
            {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917847933957"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center justify-center p-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs shadow-2xl shadow-emerald-500/30 transition-transform hover:scale-105"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.03 2a9.94 9.94 0 0 0-8.44 15.22L2 22l4.92-1.56A9.95 9.95 0 1 0 12.03 2zm5.8 14.11c-.25.7-1.44 1.34-1.99 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z" />
        </svg>
        
      </a>
    </div>

          <div className="mt-10 pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
            <div className="flex flex-wrap items-center gap-4">
              <p>© {new Date().getFullYear()} AveniqoGlobal. All rights reserved.</p>
              <Link to="/terms" className="text-neutral-400 hover:text-cyan-400 transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link to="/privacy" className="text-neutral-400 hover:text-cyan-400 transition-colors">
                Privacy Policy
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-neutral-400 hover:text-cyan-400 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" /></svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X (Twitter)"
                className="text-neutral-400 hover:text-cyan-400 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-neutral-400 hover:text-cyan-400 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm8.75 2.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" /></svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-neutral-400 hover:text-cyan-400 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" /></svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="text-neutral-400 hover:text-cyan-400 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.47a2.75 2.75 0 0 0-1.94 1.94C1.95 8.9 1.95 12 1.95 12s0 3.1.47 4.81a2.75 2.75 0 0 0 1.94 1.94c1.71.47 7.64.47 7.64.47s5.93 0 7.64-.47a2.75 2.75 0 0 0 1.94-1.94c.47-1.71.47-4.81.47-4.81s0-3.1-.47-4.81zM9.95 15.02V8.98L15.18 12l-5.23 3.02z" /></svg>
              </a>
              {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917847933957"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center justify-center p-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs shadow-2xl shadow-emerald-500/30 transition-transform hover:scale-105"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.03 2a9.94 9.94 0 0 0-8.44 15.22L2 22l4.92-1.56A9.95 9.95 0 1 0 12.03 2zm5.8 14.11c-.25.7-1.44 1.34-1.99 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z" />
        </svg>
        
      </a>
    </div>
            <p>Online Doctor Consultation • Accredited Odisha Hospitals</p>
            {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917847933957"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center justify-center p-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs shadow-2xl shadow-emerald-500/30 transition-transform hover:scale-105"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.03 2a9.94 9.94 0 0 0-8.44 15.22L2 22l4.92-1.56A9.95 9.95 0 1 0 12.03 2zm5.8 14.11c-.25.7-1.44 1.34-1.99 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z" />
        </svg>
        
      </a>
    </div>
          {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917847933957"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center justify-center p-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs shadow-2xl shadow-emerald-500/30 transition-transform hover:scale-105"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.03 2a9.94 9.94 0 0 0-8.44 15.22L2 22l4.92-1.56A9.95 9.95 0 1 0 12.03 2zm5.8 14.11c-.25.7-1.44 1.34-1.99 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z" />
        </svg>
        
      </a>
    </div>
      </footer>
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917847933957"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center justify-center p-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs shadow-2xl shadow-emerald-500/30 transition-transform hover:scale-105"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.03 2a9.94 9.94 0 0 0-8.44 15.22L2 22l4.92-1.56A9.95 9.95 0 1 0 12.03 2zm5.8 14.11c-.25.7-1.44 1.34-1.99 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43z" />
        </svg>
        
      </a>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename="/Medcareglobal">
      <AppRoutes />
    </BrowserRouter>
  );
}
