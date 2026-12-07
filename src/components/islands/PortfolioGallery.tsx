import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Locale } from '../../i18n/ui';
import { buildWhatsAppUrl } from '../../lib/whatsapp';

export type PortfolioCategory = 'biab' | 'gellack' | 'gel-x';
export type AspectVariant = 'portrait' | 'square' | 'wide';

export interface PortfolioGalleryItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  aspectVariant: AspectVariant;
  image: { src: string; width: number; height: number };
  alt: string;
  technique: string;
  estimatedDuration: string;
  bookingHints: { charlottenburg: string; prenzlauerBerg: string };
  featured: boolean;
  order: number;
}

export interface PortfolioGalleryStrings {
  filtersLabel: string;
  filters: { all: string; biab: string; gellack: string; gelX: string };
  badges: { biab: string; gellack: string; gelX: string };
  lightbox: {
    whatToBook: string;
    charlottenburg: string;
    prenzlauerBerg: string;
    duration: string;
    bookThisLook: string;
    waSendInspo: string;
    close: string;
    externalNotice: string;
  };
}

interface Props {
  locale: Locale;
  items: PortfolioGalleryItem[];
  ui: PortfolioGalleryStrings;
}

type FilterId = 'all' | PortfolioCategory;

const CATEGORY_KEY: Record<PortfolioCategory, 'biab' | 'gellack' | 'gelX'> = {
  biab: 'biab',
  gellack: 'gellack',
  'gel-x': 'gelX',
};

const ASPECT_CLASS: Record<AspectVariant, string> = {
  portrait: 'aspect-[4/5]',
  square: 'aspect-square',
  wide: 'aspect-[16/10]',
};

const SPAN_CLASS: Record<AspectVariant, string> = {
  portrait: 'md:col-span-4',
  square: 'md:col-span-4',
  wide: 'md:col-span-8',
};

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

const ICON_PROPS = {
  width: 26,
  height: 26,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
} as const;

function CategoryIcon({ filter }: { filter: FilterId }) {
  switch (filter) {
    case 'biab':
      // Gel droplet — builder gel consistency
      return (
        <svg {...ICON_PROPS}>
          <path d="M12 3.2c-2.7 3.1-5.1 6.9-5.1 9.9a5.1 5.1 0 0 0 10.2 0c0-3-2.4-6.8-5.1-9.9Z" />
        </svg>
      );
    case 'gellack':
      // Polish brush
      return (
        <svg {...ICON_PROPS}>
          <path d="M8 16 16.5 7.5a2.1 2.1 0 0 0-3-3L5 13l3 3Z" />
          <path d="M5 13l3 3M5.4 16.6 4.6 20l3.4-.8" />
          <path d="M15.5 4.5 17 3M19 6l1.5-1.5" />
        </svg>
      );
    case 'gel-x':
      // Almond nail outline — extensions
      return (
        <svg {...ICON_PROPS}>
          <path d="M12 21c-3.7 0-6.1-3-6.1-7.3C5.9 8.4 9 3.4 12 3.4s6.1 5 6.1 10.3C18.1 18 15.7 21 12 21Z" />
          <path d="M9.6 10.4c1.6.8 3.2.8 4.8 0" />
        </svg>
      );
    case 'all':
    default:
      // Four-point sparkle
      return (
        <svg {...ICON_PROPS}>
          <path d="M12 3.4c.5 3 1.3 4.6 2.2 5.5.9.9 2.5 1.7 5.5 2.1-3 .4-4.6 1.3-5.5 2.2-.9.9-1.7 2.5-2.2 5.5-.5-3-1.3-4.6-2.2-5.5-.9-.9-2.5-1.8-5.5-2.2 3-.4 4.6-1.2 5.5-2.1.9-.9 1.7-2.5 2.2-5.5Z" />
        </svg>
      );
  }
}

function getFocusableElements(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
    )
  ).filter(
    (el) =>
      el.tabIndex !== -1 &&
      !el.hasAttribute('disabled') &&
      el.getAttribute('aria-hidden') !== 'true'
  );
}

export default function PortfolioGallery({ locale, items, ui }: Props) {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [activeItem, setActiveItem] = useState<PortfolioGalleryItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const filters = useMemo<{ id: FilterId; label: string }[]>(
    () => [
      { id: 'all', label: ui.filters.all },
      { id: 'biab', label: ui.filters.biab },
      { id: 'gellack', label: ui.filters.gellack },
      { id: 'gel-x', label: ui.filters.gelX },
    ],
    [ui.filters]
  );

  const visibleItems = useMemo(
    () => (activeFilter === 'all' ? items : items.filter((entry) => entry.category === activeFilter)),
    [activeFilter, items]
  );

  const closeLightbox = useCallback(() => setActiveItem(null), []);
  const openLightbox = useCallback((item: PortfolioGalleryItem) => setActiveItem(item), []);

  // Focus trap, scroll lock, Escape-to-close and focus restoration.
  useEffect(() => {
    if (!activeItem) return;

    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const raf = requestAnimationFrame(() => dialogRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusables = getFocusableElements(dialogRef.current);
      if (focusables.length === 0) {
        event.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [activeItem, closeLightbox]);

  const handleBookThisLook = () => {
    if (!activeItem) return;
    const lookTitle = activeItem.title;
    closeLightbox();
    window.dispatchEvent(new CustomEvent('open-booking-router', { detail: { lookTitle } }));

    // Immediate visual feedback until BookingRouterModal (Block 3.2) mounts.
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => {
      const target = document.getElementById('locations') ?? document.getElementById('about');
      target?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    });
  };

  return (
    <div>
      {/* Instagram-Highlight style circular category filters */}
      <div
        role="group"
        aria-label={ui.filtersLabel}
        className="flex flex-wrap items-start justify-center gap-5 md:justify-start"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <div key={filter.id} className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex h-16 w-16 min-h-[48px] min-w-[48px] items-center justify-center rounded-full border-2 transition-all duration-200 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${FOCUS_RING} ${
                  isActive
                    ? 'border-ink bg-accent text-ink'
                    : 'border-brand/30 bg-surface text-brand hover:border-brand/50'
                }`}
              >
                <CategoryIcon filter={filter.id} />
              </button>
              <span className={`text-center text-xs font-bold leading-tight ${isActive ? 'text-ink' : 'text-brand'}`}>
                {filter.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Asymmetric Bento (desktop) / staggered 2-col (mobile) grid */}
      <ul className="mt-8 grid grid-cols-2 items-start gap-3 md:grid-cols-12 md:gap-5">
        {visibleItems.map((item, index) => (
          <li
            key={item.id}
            className={`min-w-0 ${SPAN_CLASS[item.aspectVariant]} ${index % 2 === 1 ? 'mt-5 md:mt-0' : ''}`}
          >
            <button
              type="button"
              onClick={() => openLightbox(item)}
              aria-haspopup="dialog"
              className={`card-hover group flex w-full flex-col overflow-hidden rounded-3xl border border-ink/20 bg-surface p-3 text-left ${FOCUS_RING}`}
            >
              <div className={`relative w-full overflow-hidden rounded-2xl ${ASPECT_CLASS[item.aspectVariant]}`}>
                <img
                  src={item.image.src}
                  alt={item.alt}
                  width={item.image.width}
                  height={item.image.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span className="absolute left-2.5 top-2.5 inline-flex items-center rounded-full border border-ink/15 bg-canvas px-2.5 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-brand">
                  {ui.badges[CATEGORY_KEY[item.category]]}
                </span>
              </div>
              <div className="px-1 pb-1 pt-3">
                <p className="font-sans text-sm font-bold leading-snug text-ink">{item.title}</p>
                <p className="mt-0.5 text-xs text-muted">{item.estimatedDuration}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {/* Accessible lightbox — rendered via portal to escape the transformed grid */}
      {activeItem && typeof document !== 'undefined'
        ? createPortal(
            <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-4">
              <div aria-hidden="true" onClick={closeLightbox} className="absolute inset-0 bg-ink/70" />

              <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="portfolio-lightbox-title"
                tabIndex={-1}
                className={`relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-ink/20 bg-surface sm:rounded-3xl ${FOCUS_RING}`}
              >
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label={ui.lightbox.close}
                  className={`absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-ink bg-canvas text-ink transition-colors duration-200 ease-out hover:bg-blush-soft ${FOCUS_RING}`}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6 18 18M18 6 6 18" />
                  </svg>
                </button>

                <div className="overflow-y-auto">
                  <div className={`relative w-full overflow-hidden ${ASPECT_CLASS[activeItem.aspectVariant]}`}>
                    <img
                      src={activeItem.image.src}
                      alt={activeItem.alt}
                      width={activeItem.image.width}
                      height={activeItem.image.height}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center rounded-full border border-ink/15 bg-canvas px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-brand">
                      {ui.badges[CATEGORY_KEY[activeItem.category]]}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 id="portfolio-lightbox-title" className="font-sans text-xl font-bold leading-tight text-brand">
                      {activeItem.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{activeItem.technique}</p>
                    <p className="mt-2 text-sm text-muted">
                      <span className="font-semibold text-brand">{ui.lightbox.duration}:</span>{' '}
                      {activeItem.estimatedDuration}
                    </p>

                    <div className="mt-5 rounded-2xl border border-brand/20 bg-canvas p-4">
                      <p className="font-sans text-sm font-bold text-brand">{ui.lightbox.whatToBook}</p>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl border border-ink/15 bg-surface p-3">
                          <p className="font-sans text-xs font-bold uppercase tracking-[0.08em] text-brand">
                            {ui.lightbox.charlottenburg}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-ink">{activeItem.bookingHints.charlottenburg}</p>
                        </div>
                        <div className="rounded-2xl border border-ink/15 bg-surface p-3">
                          <p className="font-sans text-xs font-bold uppercase tracking-[0.08em] text-brand">
                            {ui.lightbox.prenzlauerBerg}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-ink">{activeItem.bookingHints.prenzlauerBerg}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleBookThisLook}
                        className={`inline-flex min-h-12 items-center justify-center rounded-full border border-ink bg-accent px-6 py-3 text-sm font-semibold text-ink transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-accent-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${FOCUS_RING}`}
                      >
                        {ui.lightbox.bookThisLook}
                      </button>
                      <a
                        href={buildWhatsAppUrl({ locale, lookTitle: activeItem.title })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-12 items-center justify-center rounded-full border border-brand bg-transparent px-6 py-3 text-sm font-semibold text-brand transition-colors duration-200 ease-out hover:bg-blush-soft/60 ${FOCUS_RING}`}
                      >
                        {ui.lightbox.waSendInspo}
                      </a>
                    </div>
                    <p className="mt-3 text-xs text-muted">{ui.lightbox.externalNotice}</p>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}

