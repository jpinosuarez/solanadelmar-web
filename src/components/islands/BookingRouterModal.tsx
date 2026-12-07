import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Locale } from '../../i18n/ui';
import { getLocationById, type StudioLocation } from '../../data/locations';
import { buildWhatsAppUrl } from '../../lib/whatsapp';

export type BookingLocationId = StudioLocation['id'];

export interface BookingModalStrings {
  badge: string;
  close: string;
  selectedLook: string;
  step1Title: string;
  step1Subtitle: string;
  optionCharlottenburgStudio: string;
  optionCharlottenburgSub: string;
  optionPrenzlauerStudio: string;
  optionPrenzlauerSub: string;
  badgeDirect: string;
  badgeGuide: string;
  guardTitle: string;
  guardSubtitle: string;
  step1: string;
  step2: string;
  step3: string;
  ctaUnframed: string;
  backToLocations: string;
  waRescueCta: string;
  externalNotice: string;
}

interface Props {
  locale: Locale;
  ui: BookingModalStrings;
}

type RouterEventDetail = { lookTitle?: string; locationId?: BookingLocationId };
type View = 'select' | 'guard';

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

const CHARLOTTENBURG = getLocationById('charlottenburg');
const PRENZLAUER_BERG = getLocationById('prenzlauer-berg');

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

export default function BookingRouterModal({ locale, ui }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<View>('select');
  const [lookTitle, setLookTitle] = useState<string | undefined>(undefined);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const closeModal = useCallback(() => setIsOpen(false), []);

  // Listen for the global booking-router event dispatched by any CTA.
  useEffect(() => {
    const handleOpenRouter = (event: Event) => {
      const detail = (event as CustomEvent<RouterEventDetail>).detail ?? {};
      setLookTitle(detail.lookTitle);
      setView(detail.locationId === 'prenzlauer-berg' ? 'guard' : 'select');
      setIsOpen(true);
    };
    window.addEventListener('open-booking-router', handleOpenRouter);
    return () => window.removeEventListener('open-booking-router', handleOpenRouter);
  }, []);

  // Focus trap, scroll lock, Escape-to-close and focus restoration.
  useEffect(() => {
    if (!isOpen) return;

    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const raf = requestAnimationFrame(() => dialogRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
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
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  const waUrl = buildWhatsAppUrl({ locale, lookTitle });

  return typeof document !== 'undefined'
    ? createPortal(
        <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-4">
          <div aria-hidden="true" onClick={closeModal} className="absolute inset-0 bg-ink/70" />

          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            tabIndex={-1}
            className={`relative z-10 flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border border-ink/20 bg-surface sm:rounded-3xl ${FOCUS_RING}`}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label={ui.close}
              className={`absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-ink bg-canvas text-ink transition-colors duration-200 ease-out hover:bg-blush-soft ${FOCUS_RING}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                <path d="M6 6 18 18M18 6 6 18" />
              </svg>
            </button>

            <div className="overflow-y-auto p-5 sm:p-6">
              <span className="inline-flex items-center rounded-full border border-ink bg-brand px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-canvas">
                {ui.badge}
              </span>

              {lookTitle && (
                <p className="mt-4 rounded-2xl border border-ink/15 bg-canvas px-4 py-3 text-sm text-ink">
                  <span className="font-bold text-brand">{ui.selectedLook}</span> {lookTitle}
                </p>
              )}

              {view === 'select' ? (
                <div>
                  <h2
                    id="booking-modal-title"
                    className="mt-4 font-sans text-2xl font-bold leading-tight text-brand"
                  >
                    {ui.step1Title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{ui.step1Subtitle}</p>

                  <div className="mt-5 space-y-3">
                    <a
                      href={CHARLOTTENBURG.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeModal}
                      className={`card-hover flex flex-col rounded-2xl border border-brand/25 bg-canvas p-4 ${FOCUS_RING}`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="font-sans text-base font-bold text-brand">
                          {CHARLOTTENBURG.neighborhood}
                        </span>
                        <span className="inline-flex shrink-0 items-center rounded-full border border-ink/15 bg-surface px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.1em] text-brand">
                          {ui.badgeDirect}
                        </span>
                      </span>
                      <span className="mt-0.5 font-sans text-xs font-semibold text-muted">
                        {ui.optionCharlottenburgStudio}
                      </span>
                      <span className="mt-1.5 text-xs text-muted">{ui.optionCharlottenburgSub}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setView('guard')}
                      className={`card-hover flex w-full flex-col rounded-2xl border border-brand/25 bg-canvas p-4 text-left ${FOCUS_RING}`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="font-sans text-base font-bold text-brand">
                          {PRENZLAUER_BERG.neighborhood}
                        </span>
                        <span className="inline-flex shrink-0 items-center rounded-full border border-ink/15 bg-surface px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.1em] text-brand">
                          {ui.badgeGuide}
                        </span>
                      </span>
                      <span className="mt-0.5 font-sans text-xs font-semibold text-muted">
                        {ui.optionPrenzlauerStudio}
                      </span>
                      <span className="mt-1.5 text-xs text-muted">{ui.optionPrenzlauerSub}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="mt-4 flex items-center gap-3">
                    <div
                      data-photo-slot="booking-guard-avatar"
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-ink bg-brand font-sans text-lg font-extrabold text-accent"
                    >
                      SM
                    </div>
                    <div>
                      <h2
                        id="booking-modal-title"
                        className="font-sans text-lg font-bold leading-tight text-brand"
                      >
                        {ui.guardTitle}
                      </h2>
                      <p className="mt-1 font-sans text-xs font-semibold text-muted">
                        {PRENZLAUER_BERG.neighborhood} · {PRENZLAUER_BERG.studioName}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{ui.guardSubtitle}</p>

                  <ol className="mt-4 space-y-3">
                    {[ui.step1, ui.step2, ui.step3].map((step, index) => (
                      <li
                        key={index}
                        className="rounded-2xl border border-brand/20 bg-canvas p-4 text-sm leading-relaxed text-ink"
                      >
                        {step}
                      </li>
                    ))}
                  </ol>

                  <div className="mt-6">
                    <a
                      href={PRENZLAUER_BERG.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeModal}
                      className={`inline-flex min-h-12 w-full items-center justify-center rounded-full border border-ink bg-accent px-6 py-3 text-sm font-semibold text-ink transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-accent-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${FOCUS_RING}`}
                    >
                      {ui.ctaUnframed}
                    </a>
                    <p className="mt-2 text-center text-xs text-muted">{ui.externalNotice}</p>

                    <button
                      type="button"
                      onClick={() => setView('select')}
                      className={`mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-full border border-brand bg-transparent px-6 py-3 text-sm font-semibold text-brand transition-colors duration-200 ease-out hover:bg-blush-soft/60 ${FOCUS_RING}`}
                    >
                      {ui.backToLocations}
                    </button>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-ink/20 bg-canvas px-6 py-3 text-sm font-semibold text-brand transition-colors duration-200 ease-out hover:bg-blush-soft/60 ${FOCUS_RING}`}
                    >
                      {ui.waRescueCta}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )
    : null;
}
