import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartPulse,
  ShieldPlus,
  Bone,
  Brain,
  Activity,
  Sparkles,
  DollarSign,
  Clock,
  Bed,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { DEPARTMENT_COSTS } from '../data/medicalData';

const ICON_MAP = {
  HeartPulse,
  ShieldPlus,
  Bone,
  Brain,
  Activity,
  Sparkles,
};

export default function CostSection() {
  const [activeDept, setActiveDept] = useState(DEPARTMENT_COSTS[0].department);

  const currentDept =
    DEPARTMENT_COSTS.find((d) => d.department === activeDept) || DEPARTMENT_COSTS[0];

  return (
    <section id="cost" className="py-16 lg:py-20 bg-transparent border-b border-neutral-800/80 animate-fade-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Transparent Pricing
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
            Treatment Cost by Department
          </h2>
          <p className="mt-3 text-neutral-400 text-sm sm:text-base">
            Select a medical department to compare estimated procedure costs, typical hospital stay,
            and expected recovery timelines.
          </p>
        </div>

        {/* Department Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {DEPARTMENT_COSTS.map((dept) => {
            const Icon = ICON_MAP[dept.icon] || Activity;
            const isActive = dept.department === activeDept;
            return (
              <button
                key={dept.department}
                type="button"
                onClick={() => setActiveDept(dept.department)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500 text-black border-cyan-400 shadow-lg shadow-cyan-500/20'
                    : 'bg-neutral-900/70 text-neutral-300 border-neutral-800 hover:border-cyan-500/50 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {dept.department}
              </button>
            );
          })}
        </div>

        {/* Cost Table Card */}
        <div className="bg-neutral-900/75 backdrop-blur-md rounded-3xl border border-neutral-800 overflow-hidden shadow-xl">
          <div className="p-6 sm:p-8 border-b border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-white">{currentDept.department}</h3>
              <p className="text-sm text-neutral-400 mt-1">{currentDept.description}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/20 text-xs font-bold self-start">
              <DollarSign className="w-3.5 h-3.5" />
              All-inclusive Estimates (USD)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-800 text-xs font-bold uppercase tracking-wider text-neutral-400 bg-black/40">
                  <th className="py-3.5 px-6">Procedure</th>
                  <th className="py-3.5 px-6">USA Cost (Avg)</th>
                  <th className="py-3.5 px-6">India (Odisha) Cost</th>
                  <th className="py-3.5 px-6">Savings</th>
                  <th className="py-3.5 px-6">Hospital Stay</th>
                  <th className="py-3.5 px-6">Recovery Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800">
                {currentDept.procedures.map((proc) => (
                  <tr key={proc.name} className="hover:bg-cyan-500/5 transition-colors">
                    <td className="py-4 px-6 text-sm font-semibold text-white">{proc.name}</td>
                    <td className="py-4 px-6 text-sm text-neutral-400 line-through">{proc.usaCost}</td>
                    <td className="py-4 px-6 text-sm font-bold text-cyan-400">{proc.costRange}</td>
                    <td className="py-4 px-6 text-xs font-bold text-emerald-400">{proc.savings}</td>
                    <td className="py-4 px-6 text-sm text-neutral-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Bed className="w-4 h-4 text-neutral-500" />
                        {proc.stay}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-neutral-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-neutral-500" />
                        {proc.recovery}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Our Service Fee & How to Proceed */}
        {/* <div className="mt-14 grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 p-8 rounded-3xl bg-neutral-900/75 backdrop-blur-md border border-neutral-800 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Our Transparent Fee
              </span>
              <h3 className="mt-2 text-2xl font-extrabold text-white">
                How Much Do We Charge?
              </h3>
              <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                We believe medical guidance should be accessible. You pay the hospital directly—never
                an inflated middleman bill.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-neutral-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">$0 (Free)</strong> — Online medical opinion,
                    hospital matching &amp; USA vs. India cost comparison.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">$150 Flat Care Pass (Optional)</strong> — Covers
                    airport cab pickup, hotel booking assistance &amp; dedicated on-ground
                    coordinator in Odisha.
                  </span>
                </li>
              </ul>
            </div>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-black font-bold text-sm transition-all"
            >
              Start Your Case Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 p-8 rounded-3xl bg-neutral-900/75 backdrop-blur-md border border-neutral-800">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Step-by-Step Guide
            </span>
            <h3 className="mt-2 text-2xl font-extrabold text-white">How You Can Proceed</h3>
            <div className="mt-6 grid sm:grid-cols-2 gap-5">
              {[
                {
                  num: '01',
                  title: 'Share Medical Reports',
                  desc: 'Submit your diagnosis or scans via our Contact page or WhatsApp.',
                },
                {
                  num: '02',
                  title: 'Compare USA vs. India Quote',
                  desc: 'Receive a written treatment plan from Odisha’s top hospitals within 24 hours.',
                },
                {
                  num: '03',
                  title: 'Video Consult with Doctor',
                  desc: 'Speak directly with your assigned specialist before booking flights.',
                },
                {
                  num: '04',
                  title: 'Confirm Hotel & Cab',
                  desc: 'We arrange your medical visa letter, airport cab pickup, and hotel stay.',
                },
              ].map((step) => (
                <div key={step.num} className="p-4 rounded-2xl bg-black/50 border border-neutral-800">
                  <span className="text-xl font-black text-cyan-400">{step.num}</span>
                  <h4 className="mt-1 text-sm font-bold text-white">{step.title}</h4>
                  <p className="mt-1 text-xs text-neutral-400 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
