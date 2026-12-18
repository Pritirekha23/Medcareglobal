import { useState } from 'react';
import { Stethoscope, MapPin, Award, Clock, Languages, PhoneCall } from 'lucide-react';
import { DOCTORS } from '../data/medicalData';

export default function DoctorsSection({ onBookDoctor }) {
  const [filter, setFilter] = useState('All');
  const specialties = ['All', 'Cardiology', 'Neurology', 'Orthopedics', 'Internal Medicine'];

  const filtered = DOCTORS.filter(
    (doc) => filter === 'All' || doc.specialty.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <section id="doctors" className="py-16 lg:py-20 bg-transparent border-b border-neutral-800/80 animate-fade-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Odisha’s Top Specialists
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
            Consult Senior Doctors Online
          </h1>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base">
            Connect directly with board-certified specialists from Odisha’s leading hospitals for
            second opinions and treatment planning.
          </p>
        </div>

        {/* Specialty Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {specialties.map((spec) => (
            <button
              key={spec}
              type="button"
              onClick={() => setFilter(spec)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                filter === spec
                  ? 'bg-cyan-500 text-black border-cyan-400'
                  : 'bg-neutral-900/70 text-neutral-300 border-neutral-800 hover:border-cyan-500/50'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((doc) => (
            <div
              key={doc.id}
              className="bg-neutral-900/75 backdrop-blur-md p-6 rounded-2xl border border-neutral-800 hover:border-cyan-500/50 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center border border-cyan-500/20 shrink-0">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/20 text-[11px] font-bold">
                    {doc.consultFee}
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-white">{doc.name}</h2>
                  <p className="text-xs font-semibold text-cyan-400 mt-0.5">{doc.specialty}</p>
                  <p className="text-xs text-neutral-400 mt-1">{doc.qualification}</p>
                </div>

                <div className="pt-3 border-t border-neutral-800 space-y-2 text-xs text-neutral-300">
                  <p className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                    {doc.hospital} ({doc.city})
                  </p>
                  <p className="flex items-center gap-2">
                    <Award className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                    {doc.experience} Experience
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                    {doc.availability}
                  </p>
                  <p className="flex items-center gap-2">
                    <Languages className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                    {doc.languages.join(', ')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onBookDoctor?.({ name: `${doc.name} (${doc.hospital})` })}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-black font-bold text-xs transition-all cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                Book Video Consultation
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
