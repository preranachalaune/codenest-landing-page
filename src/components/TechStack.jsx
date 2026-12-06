import { Code2 } from 'lucide-react';
import { TECH_STACK_GROUPS } from '../data/codenest';
import { SectionHeader } from './SectionHeader';

export const TechStack = () => {
  return (
    <section
      id="tech-stack"
      className="relative border-t border-slate-200 bg-white py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technology Stack"
          title="Modern Tools Chosen for Speed, Safety & Scale"
          description="We standardize on battle-tested frameworks and cloud infrastructure so your platform stays fast, maintainable, and easy for teams to evolve."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {TECH_STACK_GROUPS.map((group) => (
            <div key={group.id} className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    {group.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">{group.summary}</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200">
                  <Code2 className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {group.technologies.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 transition-colors hover:border-cyan-500/50 hover:bg-white"
                  >
                    <div className="text-sm font-semibold text-slate-900">{tech.name}</div>
                    <div className="mt-0.5 font-mono text-[11px] font-medium text-cyan-700">
                      {tech.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};