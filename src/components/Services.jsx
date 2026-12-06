import {
  ArrowUpRight,
  Cloud,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { SERVICES_LIST } from '../data/codenest';
import { SectionHeader } from './SectionHeader';

const ICON_MAP = {
  globe: Globe,
  cloud: Cloud,
  cpu: Cpu,
  layers: Layers,
  shopping: ShoppingBag,
  shield: ShieldCheck,
};

export const Services = ({ onSelectService }) => {
  return (
    <section id="services" className="relative border-t border-slate-200 bg-white py-20 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Capabilities & Services"
            title="End-to-End Digital Engineering for Modern Organizations"
            description="Every engagement combines disciplined software architecture, bespoke interface craft, and dependable post-launch support."
          />
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-900 transition-colors hover:border-cyan-600 hover:bg-cyan-50 lg:self-auto"
          >
            Request Service Proposal
            <ArrowUpRight className="h-4 w-4 text-cyan-700" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <article
                key={service.id}
                className="surface-card surface-card-hover group flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200 transition-colors group-hover:bg-cyan-50 group-hover:text-cyan-700 group-hover:ring-cyan-200">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-cyan-700 uppercase">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-slate-950 transition-colors group-hover:text-emerald-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    onClick={() => onSelectService(service.title)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 transition-colors hover:text-cyan-700"
                  >
                    Discuss {service.title}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};