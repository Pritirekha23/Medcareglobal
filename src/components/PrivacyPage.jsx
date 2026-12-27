export default function PrivacyPage() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-200">
      <div className="bg-neutral-900/75 backdrop-blur-md border border-neutral-800 rounded-2xl p-6 sm:p-10 space-y-6">
        <div className="border-b border-neutral-800 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Data Protection
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">Privacy Policy</h1>
          <p className="text-xs text-neutral-400 mt-2">Last updated: December 2026</p>
        </div>

        <div className="space-y-5 text-sm leading-relaxed text-neutral-300">
          <div>
            <h2 className="text-lg font-bold text-white mb-2">1. Information We Collect</h2>
            <p>
              When you request an online consultation, hospital appointment, or hotel booking, we
              may collect your name, phone number, email address, preferred medical specialty, and
              any health notes you voluntarily share with our care coordinators.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">2. How We Use Your Information</h2>
            <p>
              Your information is used strictly to connect you with relevant specialists, prepare
              indicative treatment cost estimates, coordinate hospital admissions, and arrange
              patient accommodation or transport in Odisha.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">3. Sharing with Medical &amp; Stay Partners</h2>
            <p>
              We share your inquiry details only with the accredited hospitals, doctors, or
              accommodation partners you select or request coordination with. We never sell or rent
              your personal or medical data to third-party advertisers.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">4. Data Security</h2>
            <p>
              We implement reasonable administrative and technical safeguards to protect your
              personal information from unauthorized access, disclosure, or misuse.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white mb-2">5. Your Rights</h2>
            <p>
              You may request access to, correction of, or deletion of your personal information at
              any time by contacting our care team at{' '}
              <span className="text-cyan-400">care@Aveniqoglobal.example</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
