import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Layers3, Sparkles } from 'lucide-react';
import { PRODUCTS_LIST } from '../data/codenest';
import { SectionHeader } from './SectionHeader';

const CATEGORIES = [
  'All Solutions',
  'Education & ERP',
  'Hospitality',
  'Enterprise & Commerce',
];

export const Products = ({ onSelectProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState('All Solutions');

  const visibleProducts =
    selectedCategory === 'All Solutions'
      ? PRODUCTS_LIST
      : PRODUCTS_LIST.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="products"
      className="relative border-t border-slate-200 bg-slate-50/60 py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Products & Solutions"
            title="The CodeNest Software Ecosystem"
            description="Production-ready platforms engineered for Nepalese institutions, hospitality operators, and fast-moving enterprises."
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter CodeNest Products"
            className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xs"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'bg-emerald-900 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="surface-card surface-card-hover flex flex-col justify-between rounded-2xl p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 font-mono text-xs font-semibold text-cyan-800 ring-1 ring-cyan-200">
                    <Sparkles className="h-3.5 w-3.5" />
                    {product.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-800">
                    <Layers3 className="h-3.5 w-3.5" />
                    {product.deployment}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-slate-950">
                  {product.name}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-cyan-700">{product.tagline}</p>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {product.description}
                </p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {product.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <span className="font-mono text-xs text-slate-500">
                  Category: <span className="font-semibold text-slate-800">{product.category}</span>
                </span>
                <a
                  href="#contact"
                  onClick={() => onSelectProduct(product.name)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-emerald-800"
                >
                  Request Live Demo
                  <ArrowUpRight className="h-4 w-4 text-cyan-300" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};