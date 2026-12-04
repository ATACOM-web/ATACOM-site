import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { CategoryFilter, PRODUCT_CATEGORIES, ProductCategory } from '../data/atacomData';
import { ResilientImage } from './ResilientImage';

interface CatalogSectionProps {
  onSelectCategoryForQuote: (category: Exclude<CategoryFilter, 'all'>, note: string) => void;
}

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'Tất cả danh mục' },
  { id: 'computing', label: 'Máy tính & Ngoại vi' },
  { id: 'network', label: 'Hạ tầng Mạng' },
  { id: 'software', label: 'Phần mềm bản quyền' },
  { id: 'measurement', label: 'Điện tử & Đo lường' },
];

function TechnicalVectorVisual({ id }: { id: 'software' | 'measurement' }) {
  if (id === 'software') {
    return (
      <div className="h-56 w-full bg-slate-50 border-b border-slate-200 p-6 flex items-center justify-center">
        <svg
          viewBox="0 0 360 130"
          className="w-full h-full max-w-[340px]"
          fill="none"
          aria-hidden="true"
        >
          <rect x="8" y="14" width="104" height="102" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
          <rect x="20" y="28" width="44" height="6" rx="2" fill="#1D4ED8" />
          <rect x="20" y="44" width="80" height="5" rx="2" fill="#CBD5E1" />
          <rect x="20" y="56" width="68" height="5" rx="2" fill="#E2E8F0" />
          <rect x="20" y="76" width="80" height="24" rx="4" fill="#F1F5F9" stroke="#E2E8F0" />
          <circle cx="34" cy="88" r="5" fill="#1D4ED8" />
          <rect x="46" y="85" width="42" height="5" rx="2" fill="#64748B" />

          <path d="M112 65 H138" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M222 65 H248" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3" />

          <rect x="138" y="24" width="84" height="82" rx="6" fill="#0F172A" />
          <rect x="150" y="38" width="60" height="6" rx="2" fill="#60A5FA" />
          <rect x="150" y="52" width="48" height="4" rx="2" fill="#475569" />
          <rect x="150" y="64" width="54" height="4" rx="2" fill="#475569" />
          <rect x="150" y="80" width="60" height="14" rx="3" fill="#1E293B" />
          <rect x="156" y="85" width="32" height="4" rx="1.5" fill="#93C5FD" />

          <rect x="248" y="14" width="104" height="102" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
          <rect x="260" y="28" width="52" height="6" rx="2" fill="#0F172A" />
          <rect x="260" y="45" width="80" height="16" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
          <rect x="260" y="67" width="80" height="16" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
          <rect x="260" y="89" width="80" height="16" rx="3" fill="#EFF6FF" stroke="#BFDBFE" />
        </svg>
      </div>
    );
  }

  return (
    <div className="h-56 w-full bg-slate-50 border-b border-slate-200 p-6 flex items-center justify-center">
      <svg
        viewBox="0 0 360 130"
        className="w-full h-full max-w-[340px]"
        fill="none"
        aria-hidden="true"
      >
        <rect x="12" y="16" width="336" height="98" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
        <path
          d="M28 84 L74 62 L116 74 L164 42 L208 56 L256 34 L302 48 L332 30"
          stroke="#1D4ED8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="28" y1="32" x2="332" y2="32" stroke="#F1F5F9" />
        <line x1="28" y1="54" x2="332" y2="54" stroke="#F1F5F9" />
        <line x1="28" y1="76" x2="332" y2="76" stroke="#F1F5F9" />
        <line x1="28" y1="98" x2="332" y2="98" stroke="#E2E8F0" />
        <circle cx="164" cy="42" r="4" fill="#1D4ED8" />
        <circle cx="256" cy="34" r="4" fill="#0F172A" />
        <rect x="28" y="22" width="68" height="6" rx="2" fill="#94A3B8" />
        <rect x="268" y="22" width="64" height="6" rx="2" fill="#CBD5E1" />
      </svg>
    </div>
  );
}

export function CatalogSection({ onSelectCategoryForQuote }: CatalogSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  const visibleCategories: ProductCategory[] =
    activeFilter === 'all'
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section id="thiet-bi" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + interactive filter tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700 tracking-wide mb-2">
              Danh mục thiết bị &amp; giải pháp
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 balance-text">
              Cung ứng đồng bộ từ thiết bị đầu cuối đến hạ tầng mạng lõi
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Lọc theo nhóm sản phẩm"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start lg:self-auto lg:shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {visibleCategories.map((category, idx) => {
            const isMarquee = activeFilter === 'all' && idx === 0;
            const colSpanClass =
              activeFilter !== 'all'
                ? 'lg:col-span-12'
                : isMarquee
                  ? 'lg:col-span-7'
                  : idx === 1
                    ? 'lg:col-span-5'
                    : 'lg:col-span-6';

            return (
              <article
                key={category.id}
                className={`${colSpanClass} bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between`}
              >
                <div className="flex-1 flex flex-col">
                  {/* Visual header with uniform row height */}
                  {category.image ? (
                    <div
                      className={
                        activeFilter !== 'all'
                          ? 'h-64 sm:h-72 w-full bg-slate-100 border-b border-slate-200 overflow-hidden'
                          : 'h-56 w-full bg-slate-100 border-b border-slate-200 overflow-hidden'
                      }
                    >
                      <ResilientImage
                        src={category.image}
                        alt={category.imageAlt || category.title}
                        className="w-full h-full object-cover"
                        fallbackTitle={category.title}
                        fallbackSubtitle={category.metadataLine}
                      />
                    </div>
                  ) : (
                    <TechnicalVectorVisual
                      id={category.id === 'software' ? 'software' : 'measurement'}
                    />
                  )}

                  {/* Content body */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-mono font-medium text-blue-700 tabular-nums">
                        {category.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{category.metadataLine}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-tight text-slate-950 leading-snug lg:min-h-[3.25rem]">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed lg:min-h-[4.25rem]">
                      {category.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                      {category.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700 leading-snug"
                        >
                          <Check
                            className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                            strokeWidth={2}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer action row */}
                <div className="px-6 py-4 sm:px-7 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Thương hiệu tiêu biểu:{' '}
                    <span className="text-slate-800 font-medium">
                      {category.brands.join(' · ')}
                    </span>
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectCategoryForQuote(
                        category.id,
                        `Quan tâm danh mục: ${category.title}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm"
                  >
                    Nhận báo giá nhóm này
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
