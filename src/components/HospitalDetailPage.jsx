import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Star,
  MapPin,
  BedDouble,
  Calendar,
  Award,
  CheckCircle2,
  Stethoscope,
  Building2,
  ArrowLeft,
  PhoneCall,
  Hotel,
  Car,
} from 'lucide-react';
import { HOSPITALS } from '../data/medicalData';

export default function HospitalDetailPage({ onSelectHospitalForConsult }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const hospital = HOSPITALS.find((h) => h.id === id);

  if (!hospital) {
    return (
      <section className="py-20 bg-transparent animate-fade-up">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-4">
          <h1 className="text-2xl font-bold text-white">Hospital Not Found</h1>
          <p className="text-neutral-400 text-sm">
            The requested Odisha hospital profile could not be found.
          </p>
          <Link
            to="/hospitals"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 text-black text-sm font-bold hover:bg-cyan-400"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Odisha Hospitals
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-transparent animate-fade-up">
      {/* Full-width Editorial Header Band */}
      <div className={`bg-gradient-to-r ${hospital.accent} border-b border-neutral-800`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 text-white">
          <button
            type="button"
            onClick={() => navigate('/hospitals')}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/85 hover:text-white mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Odisha Hospitals
          </button>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/85 mb-2">
                <Building2 className="w-4 h-4" />
                Odisha Hospital • Full Profile
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{hospital.name}</h1>
              <p className="text-sm sm:text-base text-white/90 flex items-center gap-1.5 mt-2">
                <MapPin className="w-4 h-4" />
                {hospital.city}, {hospital.state}, {hospital.country}
              </p>
            </div>

            <div className="bg-black/35 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 text-center">
              <div className="flex items-center justify-center gap-1.5 text-2xl font-black">
                <Star className="w-6 h-6 fill-amber-300 text-amber-300" />
                {hospital.googleRating.toFixed(1)}
              </div>
              <p className="text-xs text-white/90 mt-0.5">
                {hospital.reviewCount.toLocaleString()} Google Reviews
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Page Content (No outer card — clean split layout on black canvas) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left 8 Columns: Full Details */}
          <div className="lg:col-span-8 space-y-10">
            <div className="pb-8 border-b border-neutral-800">
              <h2 className="text-xl font-bold text-white mb-3">Hospital Overview</h2>
              <p className="text-neutral-300 text-base leading-relaxed">{hospital.description}</p>
            </div>

            {/* Specialties */}
            <div className="pb-8 border-b border-neutral-800">
              <h2 className="text-xl font-bold text-white mb-4">Centers of Excellence</h2>
              <div className="flex flex-wrap gap-2.5">
                {hospital.specialties.map((spec) => (
                  <span
                    key={spec}
                    className="px-4 py-1.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/25 text-xs font-semibold"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div className="pb-8 border-b border-neutral-800">
              <h2 className="text-xl font-bold text-white mb-4">Key Clinical Highlights</h2>
              <ul className="space-y-3">
                {hospital.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-neutral-300 text-sm sm:text-base">
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lead Specialists */}
            <div className="pb-8 border-b border-neutral-800">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-cyan-400" />
                Lead Specialists
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {hospital.topDoctors.map((doc) => (
                  <div key={doc.name} className="pl-4 border-l-2 border-cyan-500">
                    <p className="text-base font-bold text-white">{doc.name}</p>
                    <p className="text-sm text-neutral-400 mt-1">{doc.role}</p>
                    <span className="inline-block mt-2 text-xs font-semibold text-cyan-300">
                      {doc.exp} Experience
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Advanced Technology */}
            <div>
              <h2 className="text-xl font-bold text-white mb-4">Advanced Technology &amp; Facilities</h2>
              <div className="flex flex-wrap gap-2.5">
                {hospital.facilities.map((fac) => (
                  <span
                    key={fac}
                    className="px-4 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs font-semibold"
                  >
                    {fac}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Sticky Quick Facts & Services Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="p-6 rounded-2xl bg-neutral-900/75 backdrop-blur-md border border-neutral-800 space-y-5">
              <h3 className="text-base font-bold text-white border-b border-neutral-800 pb-3">
                Hospital Quick Facts
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <BedDouble className="w-5 h-5 text-cyan-400 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-white">{hospital.beds}+ Beds</p>
                    <p className="text-xs text-neutral-400">Inpatient Capacity</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-cyan-400 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-white">Est. {hospital.established}</p>
                    <p className="text-xs text-neutral-400">Years of Care</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-cyan-400 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-white">{hospital.accreditation.join(', ')}</p>
                    <p className="text-xs text-neutral-400">Accreditations</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-800 space-y-3">
                <div className="flex items-center gap-2 text-xs text-neutral-300">
                  <Hotel className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Partner Hotel Stay Nearby</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-300">
                  <Car className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>24/7 Airport &amp; Hospital Cab Facility</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectHospitalForConsult?.(hospital)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-black font-bold text-sm transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                Book Online Consult
              </button>
              <Link
                to="/cost"
                className="block w-full text-center px-5 py-3 rounded-xl bg-black/60 border border-neutral-700 hover:border-cyan-500/50 text-neutral-200 font-semibold text-sm transition-colors"
              >
                Compare USA vs India Cost
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
