import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Video,
  ShieldCheck,
  Clock,
  Star,
  ArrowRight,
  CheckCircle2,
  BadgeDollarSign,
  Stethoscope,
  MapPin,
  Hotel,
  Car,
  BookOpen,
  ChevronDown,
  FileText,
  X,
  Building2,
  Sparkles,
  CalendarCheck,
} from 'lucide-react';
import { HOSPITALS, HOTELS } from '../data/medicalData';

export default function HomeSection({ onQuickSubmit }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    specialty: 'Cardiology',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [showBookModal, setShowBookModal] = useState(false);
  const [hotelTier, setHotelTier] = useState('All');
  const [selectedBookingHospital, setSelectedBookingHospital] = useState(null);
  const [selectedBookingHotel, setSelectedBookingHotel] = useState(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const filteredHotels =
    hotelTier === 'All' ? HOTELS : HOTELS.filter((h) => h.tier === hotelTier);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
    if (onQuickSubmit) onQuickSubmit(form);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', phone: '', specialty: 'Cardiology', message: '' });
  };

  return (
    <section
      id="home"
      className="relative bg-transparent text-white overflow-hidden"
    >
     

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-200 text-xs font-semibold tracking-wide uppercase">
              <ShieldCheck className="w-4 h-4 text-cyan-300" />
              JCI &amp; NABH Accredited Odisha Network
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
              Consult Top Doctors Online &amp; Get{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Trusted Treatment Plans
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Connect with leading specialists from India’s highest-rated hospitals. Receive a free
              medical opinion, transparent department-wise cost estimates, and end-to-end travel
              assistance within 24 hours.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowBookModal(true);
                  setBookingConfirmed(false);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-cyan-500/25 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                Book Now
              </button>
              <Link
                to="/hospitals"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-sm transition-colors shadow-lg"
              >
                Explore Top Hospitals
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/cost"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-colors"
              >
                View Treatment Costs
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10">
              <div>
                <p className="text-2xl font-bold text-white">100K+</p>
                <p className="text-xs text-slate-400">Patients Assisted</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">500+</p>
                <p className="text-xs text-slate-400">Senior Specialists</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-teal-400 flex items-center gap-1">
                  4.8 <Star className="w-4 h-4 fill-teal-400 text-teal-400" />
                </p>
                <p className="text-xs text-slate-400">Avg. Google Rating</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white flex items-center gap-1">
                  <Clock className="w-4 h-4 text-teal-400" /> 24h
                </p>
                <p className="text-xs text-slate-400">Opinion Turnaround</p>
              </div>
            </div>
          </div>

          {/* Right Quick Consultation Card */}
          <div className="lg:col-span-5 animate-fade-up-delay">
            <div className="bg-neutral-900/75 backdrop-blur-md text-slate-100 rounded-2xl shadow-2xl p-6 sm:p-8 border border-neutral-800 hover:border-cyan-500/40 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center border border-cyan-500/20">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Free Online Consultation</h2>
                  <p className="text-xs text-neutral-400">Get a doctor’s opinion &amp; cost estimate</p>
                </div>
              </div>

              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-cyan-400 mx-auto" />
                  <h3 className="text-lg font-bold text-white">Request Received!</h3>
                  <p className="text-sm text-neutral-300">
                    Our medical coordinator will reach out within 2 hours to schedule your video
                    consultation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1">
                      Patient Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-neutral-700 text-white placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 78479 33957"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black/60 border border-neutral-700 text-white placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1">
                      Department / Specialty
                    </label>
                    <select
                      value={form.specialty}
                      onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black/80 border border-neutral-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    >
                      <option>Cardiology</option>
                      <option>Oncology</option>
                      <option>Orthopedics</option>
                      <option>Neurology</option>
                      <option>Organ Transplant</option>
                      <option>Dental &amp; Aesthetics</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1">
                      Brief Medical Concern
                    </label>
                    <textarea
                      rows={2}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe symptoms or required procedure..."
                      className="w-full px-3.5 py-2 rounded-lg bg-black/60 border border-neutral-700 text-white placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-black font-bold text-sm transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
                  >
                    Request Free Opinion
                  </button>
                  <p className="text-[11px] text-center text-neutral-500">
                    100% Confidential • No obligation • 24/7 Support
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 1. Our Services Cover Every Need & Lowest Quotes Assured */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-neutral-800/80">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            End-to-End Care
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
            Our Services Cover Every Need
          </h2>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base">
            From your first online medical opinion to hotel stay, airport cab pickup, and
            post-surgery recovery in Odisha.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: BadgeDollarSign,
              title: 'Lowest Quotes Assured',
              desc: 'We constantly negotiate better prices and alternatives without compromising clinical quality.',
            },
            {
              icon: Video,
              title: 'Free Online Opinion',
              desc: 'Connect with senior Odisha specialists via HD video call before you travel.',
            },
            {
              icon: Hotel,
              title: 'Hotel & Recovery Stay',
              desc: 'Verified partner hotels near top hospitals with patient-friendly meals.',
            },
            {
              icon: Car,
              title: '24/7 Cab Facility',
              desc: 'Dedicated airport pickup and daily hospital-to-hotel AC cab transfers.',
            },
          ].map((srv) => (
            <div
              key={srv.title}
              className="p-6 rounded-2xl bg-neutral-900/75 backdrop-blur-md border border-neutral-800 hover:border-cyan-500/40 transition-all"
            >
              <srv.icon className="w-8 h-8 text-cyan-400 mb-4" />
              <h3 className="text-base font-bold text-white mb-2">{srv.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">{srv.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Multi-Specialty Focus (Dedicated Section) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-neutral-800/80">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Multi-Specialty Focus
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
            Centers of Excellence
          </h2>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base">
            Comprehensive clinical departments led by senior specialists across Odisha’s top
            accredited hospitals.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Cardiology & Heart Surgery',
              procedures: 'CABG, Valve Replacement, Angioplasty, Pacemaker',
              hospitals: 'AIIMS, Apollo, KIMS, SUM Ultimate',
              success: '98.5% Success Rate',
            },
            {
              title: 'Oncology & Cancer Care',
              procedures: 'Robotic Surgery, IMRT/IGRT Radiation, Chemotherapy, BMT',
              hospitals: 'AIIMS, KIMS Cancer Centre, SUM Ultimate',
              success: 'Multidisciplinary Tumor Board',
            },
            {
              title: 'Orthopedics & Joint Replacement',
              procedures: 'Robotic Knee & Hip Replacement, Spine Fusion, ACL',
              hospitals: 'Apollo, Manipal, Ashwini Hospital',
              success: '99% Mobility Recovery',
            },
            {
              title: 'Neurology & Spine Surgery',
              procedures: 'Craniotomy, DBS, Microdiscectomy, Stroke ICU',
              hospitals: 'SUM Ultimate, Apollo, Ashwini Cuttack',
              success: '24/7 Neuro-Trauma Care',
            },
            {
              title: 'Organ Transplant',
              procedures: 'Living Donor Kidney & Liver Transplant, Corneal',
              hospitals: 'Apollo Bhubaneswar, AIIMS, SUM Ultimate',
              success: '95%+ Graft Survival',
            },
            {
              title: 'Dental & Aesthetics',
              procedures: 'All-on-4 Implants, Titanium Implants, Rhinoplasty',
              hospitals: 'KIMS, Apollo, Specialized Clinics',
              success: 'Same-Week Procedures',
            },
          ].map((spec) => (
            <div
              key={spec.title}
              className="p-6 rounded-2xl bg-neutral-900/75 backdrop-blur-md border border-neutral-800 hover:border-cyan-500/40 transition-all"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <Stethoscope className="w-6 h-6 text-cyan-400" />
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/20">
                  {spec.success}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{spec.title}</h3>
              <p className="text-xs text-neutral-300 mb-2">
                <strong className="text-neutral-200">Procedures:</strong> {spec.procedures}
              </p>
              <p className="text-xs text-neutral-400">
                <strong className="text-neutral-300">Top Hubs:</strong> {spec.hospitals}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Leading Hubs in Odisha (Dedicated Section) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-neutral-800/80">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Top Medical Destinations
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
            Leading Hubs in Odisha
          </h2>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base">
            Direct flight connectivity, NABH/JCI accredited hospitals, and dedicated patient
            concierge support across Odisha’s major cities.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              city: 'Bhubaneswar',
              tag: 'Capital Medical Hub',
              hospitals: 'AIIMS, Apollo, KIMS, SUM Ultimate, Manipal',
              connectivity: 'Biju Patnaik International Airport (BBI) — 15 min to hospitals',
              focus: 'Cardiac Sciences, Oncology, Organ Transplant, Robotics',
            },
            {
              city: 'Cuttack',
              tag: 'Trauma & Neuro Hub',
              hospitals: 'Ashwini Hospital, SCB Medical Super-Specialty',
              connectivity: '40 min from Bhubaneswar Airport via NH-16',
              focus: 'Neurosurgery, Orthopedics, Emergency Trauma Care',
            },
            {
              city: 'Rourkela',
              tag: 'Western Odisha Hub',
              hospitals: 'Hi-Tech Medical College, Ispat General Hospital',
              connectivity: 'Rourkela Airport (RRK) & Rail Junction',
              focus: 'Multi-Specialty Surgery, Critical Care & Diagnostics',
            },
          ].map((dest) => (
            <div
              key={dest.city}
              className="p-6 rounded-2xl bg-neutral-900/75 backdrop-blur-md border border-neutral-800 hover:border-emerald-500/40 transition-all space-y-3"
            >
              <div className="flex items-center justify-between">
                <MapPin className="w-6 h-6 text-emerald-400" />
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300">
                  {dest.tag}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">{dest.city}, Odisha</h3>
              <p className="text-xs text-neutral-300">
                <strong className="text-white">Hospitals:</strong> {dest.hospitals}
              </p>
              <p className="text-xs text-neutral-400">
                <strong className="text-neutral-300">Connectivity:</strong> {dest.connectivity}
              </p>
              <p className="text-xs text-neutral-400">
                <strong className="text-neutral-300">Key Focus:</strong> {dest.focus}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. How Do We Work */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-neutral-800/80">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Simple Process
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-white">How Do We Work</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Share Reports', desc: 'Upload your diagnosis or scans securely.' },
            { step: '02', title: 'Get Lowest Quote', desc: 'Compare USA vs. Odisha hospital costs in 24h.' },
            { step: '03', title: 'Video Consult', desc: 'Speak directly with senior Odisha doctors.' },
            { step: '04', title: 'Travel & Recover', desc: 'Enjoy seamless hotel stay & cab pickup.' },
          ].map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-2xl bg-neutral-900/75 border border-neutral-800"
            >
              <span className="text-2xl font-black text-cyan-400">{item.step}</span>
              <h3 className="mt-2 text-base font-bold text-white">{item.title}</h3>
              <p className="mt-1 text-xs text-neutral-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Case Studies (Dedicated Section) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-neutral-800/80">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Proven Outcomes
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">Case Studies</h2>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base">
            Real patient journeys showcasing clinical excellence and major cost savings in Odisha.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: 'Complex Cardiac Bypass (CABG) — Saved 91% vs. USA Quote',
              patient: '58-year-old Male • UAE',
              hospital: 'Apollo Hospitals, Bhubaneswar',
              cost: '$5,400 (vs. $95,000 in USA)',
              outcome: 'Discharged in 7 days with full cardiac rehabilitation.',
            },
            {
              title: 'Robotic Total Knee Replacement — Pain-Free in 3 Weeks',
              patient: '64-year-old Female • UK',
              hospital: 'SUM Ultimate Medicare, Bhubaneswar',
              cost: '$4,900 (vs. $48,000 in USA)',
              outcome: 'Avoided 14-month waitlist; walking independently.',
            },
            {
              title: 'Living Donor Kidney Transplant with Zero Complications',
              patient: '42-year-old Male • Nigeria',
              hospital: 'AIIMS Bhubaneswar',
              cost: '$12,500 (vs. $210,000 in USA)',
              outcome: 'Both donor and recipient recovered smoothly in 12 days.',
            },
            {
              title: 'Minimally Invasive Brain Tumor Microsurgery',
              patient: '36-year-old Female • Kazakhstan',
              hospital: 'KIMS Bhubaneswar',
              cost: '$6,800 (vs. $115,000 in USA)',
              outcome: 'Complete tumor resection with 24/7 interpreter support.',
            },
          ].map((cs) => (
            <div
              key={cs.title}
              className="p-6 rounded-2xl bg-neutral-900/75 backdrop-blur-md border border-neutral-800 hover:border-cyan-500/40 transition-all space-y-2"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-emerald-400">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="w-4 h-4" />
                  {cs.hospital}
                </span>
                <span className="text-cyan-400">{cs.cost}</span>
              </div>
              <h3 className="text-base font-bold text-white">{cs.title}</h3>
              <p className="text-xs text-neutral-400">{cs.patient}</p>
              <p className="text-xs text-neutral-300 pt-1">{cs.outcome}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Latest Blog (Dedicated Section) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-neutral-800/80">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Health Insights
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">Latest Blog</h2>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base">
            Guides on Odisha healthcare, treatment cost comparisons, and preparing for online
            consultations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              category: 'Medical Travel',
              title: 'Why Odisha is Emerging as a Top Medical Destination in India',
              excerpt: 'Explore how AIIMS, Apollo, KIMS, and SUM Ultimate deliver world-class care.',
              date: 'Dec 2026 • 4 min read',
            },
            {
              category: 'Cost Guide',
              title: 'USA vs. India Surgery Costs: Complete 2026 Breakdown',
              excerpt: 'Compare cardiac, orthopedic, and transplant costs with zero hidden fees.',
              date: 'Nov 2026 • 5 min read',
            },
            {
              category: 'Telemedicine',
              title: 'How to Prepare for Your Online Specialist Video Consultation',
              excerpt: 'Checklist of reports, scans, and questions to ask your doctor online.',
              date: 'Nov 2026 • 3 min read',
            },
            {
              category: 'Patient Care',
              title: 'Hotel & Cab Facilities: Making Your Recovery Stress-Free',
              excerpt: 'How our Bhubaneswar & Cuttack concierge desk supports patients and families.',
              date: 'Oct 2026 • 4 min read',
            },
          ].map((post) => (
            <div
              key={post.title}
              className="p-6 rounded-2xl bg-neutral-900/75 backdrop-blur-md border border-neutral-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 text-[11px] font-bold mb-3">
                  {post.category}
                </span>
                <h3 className="text-sm font-bold text-white mb-2">{post.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{post.excerpt}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-neutral-800 flex items-center gap-2 text-[11px] text-neutral-500">
                <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                {post.date}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. FAQ */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-neutral-800/80">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Common Questions
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-3">
          {[
            {
              q: 'How much does the online doctor consultation cost?',
              a: 'Your initial medical opinion, hospital matching, and USA vs. India cost comparison are 100% free ($0).',
            },
            {
              q: 'Are hotel and cab facilities included?',
              a: 'Yes, we offer partner hotel stays near Odisha hospitals and 24/7 airport & hospital cab transfers.',
            },
            {
              q: 'How do you ensure the lowest quotes?',
              a: 'We negotiate directly with NABH & JCI accredited hospitals in Odisha without any hidden markup.',
            },
          ].map((faq, idx) => (
            <div
              key={faq.q}
              className="rounded-2xl bg-neutral-900/75 border border-neutral-800 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 text-sm font-bold text-white cursor-pointer"
              >
                {faq.q}
                <ChevronDown
                  className={`w-4 h-4 text-cyan-400 transition-transform ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-4 text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Book Now Modal: Hospitals + Hotels (Premium, Medium, Low) */}
      {showBookModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="relative w-full max-w-5xl bg-neutral-950 border border-neutral-800 rounded-2xl shadow-2xl max-h-[90vh] flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-900/70">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                  <CalendarCheck className="w-5 h-5 text-cyan-400" />
                  Book Hospital &amp; Recovery Hotel
                </h2>
                <p className="text-xs text-neutral-400">
                  Select an accredited hospital and choose a Premium, Medium, or Low-budget hotel stay.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowBookModal(false)}
                aria-label="Close booking modal"
                className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-8">
              {bookingConfirmed ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
                  <h3 className="text-2xl font-bold text-white">Booking Request Received!</h3>
                  <p className="text-sm text-neutral-300 max-w-md mx-auto">
                    Our Odisha Care Desk has received your preference
                    {selectedBookingHospital ? ` for ${selectedBookingHospital.name}` : ''}
                    {selectedBookingHotel ? ` with stay at ${selectedBookingHotel.name} (${selectedBookingHotel.tier})` : ''}.
                    We will contact you within 2 hours to finalize your appointment and stay.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowBookModal(false)}
                    className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  {/* 1. All Hospitals List */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-cyan-400" />
                        1. All Accredited Hospitals ({HOSPITALS.length})
                      </h3>
                      {selectedBookingHospital && (
                        <span className="text-xs text-emerald-400 font-medium">
                          Selected: {selectedBookingHospital.name}
                        </span>
                      )}
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {HOSPITALS.map((hospital) => {
                        const isSelected = selectedBookingHospital?.id === hospital.id;
                        return (
                          <button
                            key={hospital.id}
                            type="button"
                            onClick={() => setSelectedBookingHospital(hospital)}
                            className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-cyan-500/15 border-cyan-400 shadow-lg shadow-cyan-500/10'
                                : 'bg-neutral-900/70 border-neutral-800 hover:border-neutral-700'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-sm font-bold text-white leading-snug">
                                {hospital.name}
                              </h4>
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 shrink-0">
                                <Star className="w-3.5 h-3.5 fill-amber-400" />
                                {hospital.googleRating}
                              </span>
                            </div>
                            <p className="text-xs text-neutral-400 mt-1 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-cyan-400" />
                              {hospital.city}, {hospital.state}
                            </p>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {hospital.specialties.slice(0, 3).map((spec) => (
                                <span
                                  key={spec}
                                  className="px-2 py-0.5 rounded-md bg-neutral-800 text-[10px] text-neutral-300"
                                >
                                  {spec}
                                </span>
                              ))}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Hotel Lists with Premium, Medium, Low */}
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-base font-bold text-white flex items-center gap-2">
                          <Hotel className="w-4 h-4 text-emerald-400" />
                          2. Patient &amp; Attendant Hotels
                        </h3>
                        {selectedBookingHotel && (
                          <span className="text-xs text-emerald-400 font-medium">
                            Selected: {selectedBookingHotel.name} ({selectedBookingHotel.tier})
                          </span>
                        )}
                      </div>

                      {/* Tier Filter */}
                      <div className="flex flex-wrap gap-2">
                        {['All', 'Premium', 'Medium', 'Low'].map((tier) => (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setHotelTier(tier)}
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                              hotelTier === tier
                                ? 'bg-emerald-500 text-slate-950'
                                : 'bg-neutral-900 text-neutral-300 border border-neutral-800 hover:border-neutral-700'
                            }`}
                          >
                            {tier === 'Low' ? 'Low / Budget' : tier}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {filteredHotels.map((hotel) => {
                        const isSelected = selectedBookingHotel?.id === hotel.id;
                        const tierBadgeColor =
                          hotel.tier === 'Premium'
                            ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                            : hotel.tier === 'Medium'
                              ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                              : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';

                        return (
                          <button
                            key={hotel.id}
                            type="button"
                            onClick={() => setSelectedBookingHotel(hotel)}
                            className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-emerald-500/15 border-emerald-400 shadow-lg shadow-emerald-500/10'
                                : 'bg-neutral-900/70 border-neutral-800 hover:border-neutral-700'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${tierBadgeColor}`}
                              >
                                {hotel.tier}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400">
                                <Star className="w-3.5 h-3.5 fill-amber-400" />
                                {hotel.rating}
                              </span>
                            </div>
                            <h4 className="text-sm font-bold text-white mt-2">{hotel.name}</h4>
                            <p className="text-xs text-cyan-300 font-semibold mt-1">
                              {hotel.pricePerNight} <span className="text-neutral-400 font-normal">/ night</span>
                            </p>
                            <p className="text-[11px] text-neutral-400 mt-1">{hotel.distance}</p>
                            <div className="flex flex-wrap gap-1 mt-2.5">
                              {hotel.amenities.slice(0, 2).map((item) => (
                                <span
                                  key={item}
                                  className="px-2 py-0.5 rounded-md bg-neutral-800 text-[10px] text-neutral-300"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Modal Footer */}
            {!bookingConfirmed && (
              <div className="px-6 py-4 border-t border-neutral-800 bg-neutral-900/70 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-neutral-400">
                  {selectedBookingHospital
                    ? `Hospital: ${selectedBookingHospital.name}`
                    : 'Select a hospital'}
                  {' • '}
                  {selectedBookingHotel
                    ? `Hotel: ${selectedBookingHotel.name} (${selectedBookingHotel.tier})`
                    : 'Select a hotel (optional)'}
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowBookModal(false)}
                    className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={!selectedBookingHospital}
                    onClick={() => setBookingConfirmed(true)}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 text-xs font-bold transition-all cursor-pointer"
                  >
                    Confirm Booking Request
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
