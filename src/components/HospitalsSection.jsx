import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, MapPin, BedDouble, ArrowRight } from 'lucide-react';
import { HOSPITALS } from '../data/medicalData';

export default function HospitalsSection() {
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [minRating, setMinRating] = useState(0);
  const navigate = useNavigate();

  const specialties = ['All', 'Cardiology', 'Oncology', 'Orthopedics', 'Neurology', 'Organ Transplant'];

  const filteredHospitals = useMemo(() => {
    return [...HOSPITALS]
      .filter((h) => h.googleRating >= minRating)
      .filter((h) => selectedSpecialty === 'All' || h.specialties.includes(selectedSpecialty))
      .sort((a, b) => b.googleRating - a.googleRating || b.reviewCount - a.reviewCount);
  }, [selectedSpecialty, minRating]);

  return (
    <section id="hospitals" className="py-16 lg:py-20 bg-transparent border-b border-neutral-800/80 animate-fade-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Odisha Hospitals • Ranked by Google Rating
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
              Top Accredited Hospitals in Odisha
            </h2>
            <p className="mt-2 text-neutral-400 text-sm sm:text-base max-w-2xl">
              Click any hospital below to open its dedicated full-details page with Google rating,
              lead doctors, facilities, and online consultation booking.
            </p>
          </div>

          {/* Rating Filter */}
          <div className="flex items-center gap-2 bg-neutral-900/80 p-1.5 rounded-xl border border-neutral-800 self-start">
            {[
              { label: 'All Ratings', value: 0 },
              { label: '4.7★ & above', value: 4.7 },
              { label: '4.8★ & above', value: 4.8 },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setMinRating(opt.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  minRating === opt.value
                    ? 'bg-cyan-500 text-black'
                    : 'text-neutral-300 hover:bg-neutral-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Specialty Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {specialties.map((spec) => (
            <button
              key={spec}
              type="button"
              onClick={() => setSelectedSpecialty(spec)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                selectedSpecialty === spec
                  ? 'bg-cyan-500 text-black border-cyan-400'
                  : 'bg-neutral-900/70 text-neutral-300 border-neutral-800 hover:border-cyan-500/50'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>

        {/* Hospital Cards Grid */}
        {filteredHospitals.length === 0 ? (
          <div className="p-10 bg-neutral-900/70 rounded-2xl border border-neutral-800 text-center text-sm text-neutral-400">
            No Odisha hospitals match the selected filter. Try lowering the minimum rating.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHospitals.map((hospital) => (
              <button
                key={hospital.id}
                type="button"
                onClick={() => navigate(`/hospitals/${hospital.id}`)}
                className="text-left bg-neutral-900/75 backdrop-blur-md p-6 rounded-2xl border border-neutral-800 hover:border-cyan-500/60 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/10 transition-all flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/20">
                      {hospital.badge}
                    </span>
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-300 font-bold text-sm shrink-0">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {hospital.googleRating.toFixed(1)}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {hospital.name}
                  </h3>
                  <p className="text-xs text-neutral-400 flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                    {hospital.city}, {hospital.state} • {hospital.reviewCount.toLocaleString()} Google reviews
                  </p>

                  <p className="text-xs text-neutral-400 mt-3 line-clamp-2 leading-relaxed">
                    {hospital.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {hospital.accreditation.map((acc) => (
                      <span
                        key={acc}
                        className="px-2 py-0.5 rounded bg-black/50 border border-neutral-800 text-neutral-300 text-[11px] font-semibold"
                      >
                        {acc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-neutral-800 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 text-neutral-400 font-medium">
                    <BedDouble className="w-3.5 h-3.5 text-cyan-400" />
                    {hospital.beds}+ Beds
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-cyan-400 group-hover:translate-x-0.5 transition-transform">
                    View Full Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
