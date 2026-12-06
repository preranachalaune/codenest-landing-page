import { Award, Headphones, Server, Sparkles } from 'lucide-react';
import { DELIVERY_STEPS, WHY_CHOOSE_ITEMS } from '../data/codenest';
import { SectionHeader } from './SectionHeader';

const WHY_ICON_MAP = {
  award: Award,
  server: Server,
  sparkles: Sparkles,
  headphones: Headphones,
};

export const WhyChoose = () => {
  return (
    <section
      id="why-codenest"
      className="relative border-t border-slate-200 bg-white py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why Choose CodeNest"
          title="Built for Longevity, Security & Measurable ROI"
          description="Businesses choose Code Nest Nepal Pvt. Ltd. because we combine senior architectural discipline with responsive local partnership."
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = WHY_ICON_MAP[item.iconName];
            return (
              <article
                key={item.id}
                className="surface-card surface-card-hover relative flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-2xl font-bold text-slate-200">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <span className="font-mono text-xs font-semibold text-cyan-700">
                    {item.metric}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* 4-Step Delivery Workflow */}
        <div className="surface-card mt-12 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-cyan-700 uppercase">
                Delivery Workflow
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-950">
                How We Ship Reliable Systems
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-500">
              Clean Git workflow · Code Reviews · Automated Builds
            </span>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_STEPS.map((phase) => (
              <div
                key={phase.step}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <span className="font-mono text-xs font-bold text-emerald-800">
                  PHASE {phase.step}
                </span>
                <div className="mt-1 font-display text-base font-bold text-slate-950">
                  {phase.label}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{phase.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};