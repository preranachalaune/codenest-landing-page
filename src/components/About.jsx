import { Compass, Target, Check, Building2 } from 'lucide-react';
import { ABOUT_DATA } from '../data/codenest';
import { SectionHeader } from './SectionHeader';

export const About = () => {
  return (
    <section id="about" className="relative border-t border-slate-200 bg-white py-20 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Story Column */}
          <div className="min-w-0 lg:col-span-6">
            <SectionHeader eyebrow={ABOUT_DATA.eyebrow} title={ABOUT_DATA.title} />

            <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-lg">
              {ABOUT_DATA.intro}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {ABOUT_DATA.secondary}
            </p>

            {/* Engineering Principles */}
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {ABOUT_DATA.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm text-slate-700"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Vision, Mission & Presence Column */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="surface-card surface-card-hover rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200">
                  <Compass className="h-5 w-5" />
                </span>
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-cyan-700 uppercase">
                    Long-Term Direction
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    {ABOUT_DATA.vision.title}
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {ABOUT_DATA.vision.statement}
              </p>
            </div>

            <div className="surface-card surface-card-hover rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200">
                  <Target className="h-5 w-5" />
                </span>
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-emerald-800 uppercase">
                    Daily Commitment
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    {ABOUT_DATA.mission.title}
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {ABOUT_DATA.mission.statement}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-cyan-300">
                  <Building2 className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-950">
                    Registered Company in Nepal
                  </div>
                  <div className="text-xs text-slate-600">
                    Mirchaiya Municipality-3, Siraha, Nepal
                  </div>
                </div>
              </div>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-900">
                Pvt. Ltd. Registered
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};