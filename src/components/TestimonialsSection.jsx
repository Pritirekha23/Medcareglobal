import { Quote, Star, MapPin, Building2 } from 'lucide-react';
import { PATIENT_STORIES } from '../data/medicalData';

export default function TestimonialsSection() {
  return (
    <section id="stories" className="py-16 lg:py-20 bg-transparent border-b border-neutral-800/80 animate-fade-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Patient Stories
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
            Verified Patient Testimonials
          </h2>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base">
            Real recovery stories from international patients who started with an online
            consultation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PATIENT_STORIES.map((story) => (
            <div
              key={story.id}
              className="bg-neutral-900/75 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-neutral-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: story.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-neutral-500 font-medium">{story.date}</span>
                </div>

                <Quote className="w-7 h-7 text-cyan-400/30 mb-2" />
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed italic">
                  “{story.quote}”
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-white">{story.patientName}</p>
                  <p className="text-xs text-neutral-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                    {story.country} • {story.treatment}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/20 text-xs font-semibold">
                  <Building2 className="w-3.5 h-3.5" />
                  {story.hospital}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
