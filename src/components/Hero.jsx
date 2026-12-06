import { useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Terminal, Zap } from 'lucide-react';
import { HERO_BLUEPRINTS, HERO_STATS } from '../data/codenest';

export const Hero = ({ onStartProject }) => {
  const [activeMode, setActiveMode] = useState('web');
  const activeBlueprint =
    HERO_BLUEPRINTS.find((item) => item.id === activeMode) ?? HERO_BLUEPRINTS[0];

  return (
    <section id="home" className="relative overflow-hidden bg-white pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="min-w-0 animate-fade-up lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-cyan-600" />
              <span className="font-mono text-xs font-semibold tracking-wider text-emerald-900 uppercase">
                Code Nest Nepal Pvt. Ltd. · Est. 2019
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
              Engineering{' '}
              <span className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-cyan-600 bg-clip-text text-transparent">
                Resilient Software
              </span>{' '}
              &amp; Digital Platforms
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              We partner with ambitious businesses, institutions, and startups across Nepal and
              beyond to craft custom websites, scalable SaaS products, enterprise ERPs, and
              dependable IT ecosystems built for real-world growth.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                onClick={() => onStartProject()}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-emerald-900 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-emerald-900/15 transition-all hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4 text-cyan-300 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-all hover:border-cyan-600 hover:text-emerald-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
              >
                Explore Products
              </a>
            </div>

            {/* Trust Metrics */}
            <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-4">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl font-bold text-slate-950 sm:text-[1.65rem]">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive White Architecture Card */}
          <div className="min-w-0 animate-fade-up lg:col-span-6">
            <div className="surface-card relative overflow-hidden rounded-2xl p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-900 text-cyan-300">
                    <Terminal className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-xs font-semibold text-emerald-900">
                      ARCHITECTURE MATRIX
                    </div>
                    <div className="text-xs text-slate-500">
                      codenestnep.com.np · Solution Blueprint
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-800 ring-1 ring-cyan-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-600" />
                  {activeBlueprint.code}
                </span>
              </div>

              {/* Interactive Tabs */}
              <div
                role="tablist"
                aria-label="CodeNest Architecture Blueprints"
                className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-100 p-1.5"
              >
                {HERO_BLUEPRINTS.map((mode) => {
                  const isActive = mode.id === activeBlueprint.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveMode(mode.id)}
                      className={
                        'rounded-lg px-3 py-2 text-xs font-semibold transition-all sm:text-sm ' +
                        (isActive
                          ? 'bg-white text-emerald-900 shadow-sm ring-1 ring-slate-200'
                          : 'text-slate-600 hover:text-slate-900')
                      }
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Blueprint Details */}
              <div className="mt-5">
                <h2 className="font-display text-lg font-bold text-slate-950 sm:text-xl">
                  {activeBlueprint.headline}
                </h2>

                <div className="mt-3 flex flex-wrap gap-2">
                  {activeBlueprint.stackTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-900"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Modules */}
                <div className="mt-5 space-y-3">
                  {activeBlueprint.modules.map((mod) => (
                    <div
                      key={mod.title}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition-colors hover:border-cyan-500/40"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
                        <div>
                          <div className="text-sm font-semibold text-slate-900">{mod.title}</div>
                          <div className="text-xs text-slate-500">{mod.detail}</div>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
                        {mod.status}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer Telemetry */}
                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-200 pt-4">
                  <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200/70">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                      Reliability
                    </div>
                    <div className="mt-1 font-mono text-sm font-bold text-slate-900">
                      {activeBlueprint.uptime}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200/70">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      <Zap className="h-3.5 w-3.5 text-cyan-600" />
                      Response
                    </div>
                    <div className="mt-1 font-mono text-sm font-bold text-slate-900">
                      {activeBlueprint.latency}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200/70">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      <Layers className="h-3.5 w-3.5 text-emerald-700" />
                      Delivery
                    </div>
                    <div className="mt-1 font-mono text-sm font-bold text-cyan-700">
                      Full-Cycle
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};