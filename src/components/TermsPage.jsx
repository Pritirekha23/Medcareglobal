export default function TermsPage() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-200">
      <div className="bg-neutral-900/75 backdrop-blur-md border border-neutral-800 rounded-2xl p-6 sm:p-10 space-y-6">
        <div className="border-b border-neutral-800 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">Legal</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-neutral-400 mt-2">Last updated: December 2026</p>
        </div>

        <div className="space-y-5 text-sm leading-relaxed text-neutral-300">
          <div>
            <h2 className="text-lg font-bold text-white mb-2">1. Acceptance of Terms</h2>
            <p>
              By accessing or using AveniqoGlobal, you agree to be bound by these Terms &amp;
              Conditions. If you do not agree with any part of these terms, please discontinue use
              of our platform and services.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">2. Medical Disclaimer</h2>
            <p>
              AveniqoGlobal facilitates online doctor consultations, hospital comparisons, and
              treatment cost estimates with accredited hospitals in Odisha. Information provided on
              this website is for informational and care-coordination purposes only and does not
              replace in-person clinical examination, emergency care, or formal medical diagnosis.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">3. Consultations &amp; Cost Estimates</h2>
            <p>
              Treatment cost estimates shared by our care desk are indicative ranges based on
              standard clinical protocols. Final billing is determined by the treating hospital
              after physical evaluation, diagnostic tests, room category selection, and actual
              medical consumables used.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">4. Hotel &amp; Travel Assistance</h2>
            <p>
              We assist patients and attendants in coordinating nearby accommodation (Premium,
              Medium, and Budget/Low tiers) and airport/hospital transfers. Hotel availability,
              check-in policies, and room tariffs are governed by the respective hospitality
              partners.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">5. User Responsibilities</h2>
            <p>
              You agree to provide accurate contact details and truthful medical history when
              requesting consultations or bookings. Misuse of the platform, unauthorized scraping,
              or fraudulent inquiries are strictly prohibited.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">6. Contact Us</h2>
            <p>
              For questions regarding these Terms &amp; Conditions, please contact our Odisha Care
              Desk at <span className="text-cyan-400">care@Aveniqoglobal.example</span> or call{' '}
              <span className="text-cyan-400">+91 78479 33957</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
