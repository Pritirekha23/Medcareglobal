import { Award, Globe2, HeartHandshake, FileCheck2, Hotel, Car } from 'lucide-react';
import { CONSULTATION_STEPS } from '../data/medicalData';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-20 bg-transparent border-b border-neutral-800/80 animate-fade-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            About MedCare Global
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
            Bridging Patients to World-Class Healthcare
          </h2>
          <p className="mt-4 text-neutral-400 text-base leading-relaxed">
            Inspired by leading medical travel platforms, we empower patients worldwide to consult
            board-certified specialists online, compare accredited hospitals by verified Google
            ratings, and access transparent treatment pricing.
          </p>
        </div>

        {/* 3 Value Pillars */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-neutral-900/70 backdrop-blur-md border border-neutral-800 hover:border-cyan-500/40 transition-all">
            <Award className="w-8 h-8 text-cyan-400 mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">NABH &amp; JCI Accredited</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Every partner hospital is vetted for international clinical safety standards,
              infection control, and proven surgical outcomes.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-neutral-900/70 backdrop-blur-md border border-neutral-800 hover:border-cyan-500/40 transition-all">
            <FileCheck2 className="w-8 h-8 text-cyan-400 mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">Transparent Cost Estimates</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              No hidden charges. Compare department-wise procedure costs upfront before you book
              your consultation or travel.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-neutral-900/70 backdrop-blur-md border border-neutral-800 hover:border-cyan-500/40 transition-all">
            <Globe2 className="w-8 h-8 text-cyan-400 mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">End-to-End Care Desk</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              From medical visa invitations and language interpreters to airport pickup and
              post-discharge tele-follow-ups.
            </p>
          </div>
        </div>

        {/* Services: Hotel & Cab Facility */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Patient Concierge Services
            </span>
            <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
              Hotel &amp; Cab Facilities in Odisha
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-neutral-900/75 backdrop-blur-md border border-neutral-800 hover:border-cyan-500/40 transition-all flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0 border border-cyan-500/20">
                <Hotel className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-2">Hotel &amp; Recovery Stay Facility</h4>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Verified partner hotels and serviced apartments within 10 minutes of AIIMS, Apollo,
                  KIMS, and SUM Ultimate in Bhubaneswar &amp; Cuttack—featuring patient-friendly
                  meals, wheelchair access, and attendant accommodation.
                </p>
              </div>
            </div>
            <div className="p-6 sm:p-8 rounded-2xl bg-neutral-900/75 backdrop-blur-md border border-neutral-800 hover:border-cyan-500/40 transition-all flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                <Car className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-2">24/7 Cab &amp; Airport Pickup Facility</h4>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Dedicated AC cab transfers from Biju Patnaik International Airport (BBI) to your
                  hotel and daily hospital-to-hotel shuttles for consultations, diagnostics, and
                  discharge.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step Process */}
        <div className="bg-neutral-900/75 backdrop-blur-md border border-neutral-800 rounded-3xl p-8 sm:p-10 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-2xl font-bold">How Online Consultation Works</h3>
              <p className="text-sm text-slate-400 mt-1">
                Simple 4-step journey from your home to recovery
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-300 bg-teal-500/15 px-3.5 py-1.5 rounded-full border border-teal-400/20">
              <HeartHandshake className="w-4 h-4" />
              Zero Service Fee for Patients
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONSULTATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-400/40 transition-colors"
              >
                <span className="text-3xl font-black text-teal-400/80">{item.step}</span>
                <h4 className="mt-3 text-base font-bold text-white">{item.title}</h4>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
