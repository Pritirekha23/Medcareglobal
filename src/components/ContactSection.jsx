import { useState, useEffect } from 'react';
import { Phone, Mail, MessageSquare, MapPin, CheckCircle2, Send } from 'lucide-react';

export default function ContactSection({ preselectedHospital }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    hospital: preselectedHospital?.name || 'Any Top Rated Hospital',
    notes: '',
  });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (preselectedHospital?.name) {
      setForm((prev) => ({ ...prev, hospital: preselectedHospital.name }));
    }
  }, [preselectedHospital]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSent(true);
    setTimeout(() => setSent(false), 4500);
    setForm({
      name: '',
      email: '',
      phone: '',
      hospital: 'Any Top Rated Hospital',
      notes: '',
    });
  };

  return (
    <section id="contact" className="py-16 lg:py-20 bg-transparent animate-fade-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                24/7 Patient Support
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
                Contact Our Care Team
              </h2>
              <p className="mt-3 text-neutral-400 text-sm sm:text-base leading-relaxed">
                Have medical reports ready or need help choosing the right hospital? Reach out
                anytime for a free, confidential consultation.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-neutral-900/70 backdrop-blur-md border border-neutral-800">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">24/7 Helpline</p>
                  <p className="text-sm text-neutral-400">+91 98100 00000 (Odisha &amp; Global Desk)</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-neutral-900/70 backdrop-blur-md border border-neutral-800">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">WhatsApp Assistance</p>
                  <p className="text-sm text-neutral-400">Instant report sharing &amp; video consults</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-neutral-900/70 backdrop-blur-md border border-neutral-800">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Email Support</p>
                  <p className="text-sm text-neutral-400">care@medcareglobal.example</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-neutral-900/70 backdrop-blur-md border border-neutral-800">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Odisha Coordination Hub</p>
                  <p className="text-sm text-neutral-400">Bhubaneswar, Odisha, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="bg-neutral-900/75 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-neutral-800 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-6">
                Schedule Your Online Consultation
              </h3>

              {sent ? (
                <div className="py-12 text-center space-y-3 bg-black/50 rounded-2xl border border-neutral-800 p-6">
                  <CheckCircle2 className="w-12 h-12 text-cyan-400 mx-auto" />
                  <h4 className="text-lg font-bold text-white">Consultation Request Sent!</h4>
                  <p className="text-sm text-neutral-300 max-w-md mx-auto">
                    Thank you for contacting us. A dedicated case manager will email and WhatsApp
                    you with available doctor slots shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-4 py-2.5 rounded-xl border border-neutral-700 bg-black/60 text-white placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-neutral-700 bg-black/60 text-white placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98100 00000"
                        className="w-full px-4 py-2.5 rounded-xl border border-neutral-700 bg-black/60 text-white placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1">
                        Preferred Hospital
                      </label>
                      <input
                        type="text"
                        value={form.hospital}
                        onChange={(e) => setForm({ ...form, hospital: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-neutral-700 bg-black/60 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1">
                      Medical History / Questions
                    </label>
                    <textarea
                      rows={4}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Share your diagnosis, preferred dates, or questions for the doctor..."
                      className="w-full px-4 py-2.5 rounded-xl border border-neutral-700 bg-black/60 text-white placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-black font-bold text-sm transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Submit Consultation Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
