import type { Locale } from '../i18n/ui';

export type ServiceCategory = 'biab' | 'gellack' | 'gel-x';
export type BookingPlatform = 'easyweek' | 'treatwell';

export interface StudioLocation {
  id: 'charlottenburg' | 'prenzlauer-berg';
  neighborhood: string;
  studioName: string;
  platform: BookingPlatform;
  bookingUrl: string;
  mapsQueryUrl: string;
  requiresBookingGuard: boolean;
  specialistNameInPlatform: string;
  tierNameInPlatform?: string;
  serviceEquivalents: Record<
    ServiceCategory,
    {
      platformLabel: string;
      priceHint: string;
      durationHint: string;
      removalIncluded: boolean;
      note: Record<Locale, string>;
    }
  >;
}

export const STUDIO_LOCATIONS: readonly StudioLocation[] = [
  {
    id: 'charlottenburg',
    neighborhood: 'Charlottenburg',
    studioName: 'Bravas Nails',
    platform: 'easyweek',
    bookingUrl: 'https://booking.easyweek.de/brava-nails/team/338318/356669',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=Brava+Nails+Charlottenburg+Berlin',
    requiresBookingGuard: false,
    specialistNameInPlatform: 'Solana',
    serviceEquivalents: {
      biab: {
        platformLabel: 'Builder Gel / BIAB Color (or BIAB Natural)',
        priceHint: '55 € (Infill 57–65 €)',
        durationHint: '1h 10m – 1h 20m',
        removalIncluded: false,
        note: {
          en: 'Infill options (up to 21 days or 22+ days) apply to existing Brava sets.',
          de: 'Auffüllservices (bis 21 Tage oder 22+ Tage) gelten für bestehende Brava-Sets.',
        },
      },
      gellack: {
        platformLabel: 'Shellac Complete (or Shellac Express)',
        priceHint: '40 € (Express 30 €)',
        durationHint: '30–40 min',
        removalIncluded: false,
        note: {
          en: 'Removal of previous product is not included and must be booked separately.',
          de: 'Das Removal des vorherigen Produkts ist nicht enthalten und muss separat gebucht werden.',
        },
      },
      'gel-x': {
        platformLabel: 'Gel X Extension (or Infill Gel X Extension)',
        priceHint: '65 € (Infill 75 €)',
        durationHint: '1h 20m – 1h 40m',
        removalIncluded: false,
        note: {
          en: 'Single nail repair available via "One Nail Rebuild" (10 € · 10 min).',
          de: 'Einzelnagel-Reparatur verfügbar als „One Nail Rebuild“ (10 € · 10 Min.).',
        },
      },
    },
  },
  {
    id: 'prenzlauer-berg',
    neighborhood: 'Prenzlauer Berg',
    studioName: 'Unframed',
    platform: 'treatwell',
    bookingUrl: 'https://buchung.treatwell.de/ort/unfraemed-berlin/',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=Unframed+Prenzlauer+Berg+Berlin',
    requiresBookingGuard: true,
    specialistNameInPlatform: 'Solana',
    tierNameInPlatform: 'Nail Artist',
    serviceEquivalents: {
      biab: {
        platformLabel:
          'Kombinierte Maniküre + eine Farbe → mit BIAB/Builder Gel + eine Farbe (inkl Removal)',
        priceHint: 'from 75 €',
        durationHint: '~1h 20m',
        removalIncluded: true,
        note: {
          en: 'Removal included. Select tier "Nail Artist" in "EXPERTEN WÄHLEN", then pick "Solana".',
          de: 'Inkl. Removal. Im Fenster „EXPERTEN WÄHLEN“ die Stufe „Nail Artist“ und dann „Solana“ wählen.',
        },
      },
      gellack: {
        platformLabel:
          'Kombinierte Maniküre + eine Farbe → mit Gellack + eine Farbe (inkl Removal)',
        priceHint: 'from 65 €',
        durationHint: '~1h 20m',
        removalIncluded: true,
        note: {
          en: 'Removal included. For art/chrome pick "+ Simple Design/Chrome" or "+ Medium Design".',
          de: 'Inkl. Removal. Für Designs „+ Simple Design/Chrome“ oder „+ Medium Design“ wählen.',
        },
      },
      'gel-x': {
        platformLabel: 'Extensions / Custom Design (Confirm via Unframed menu or WhatsApp)',
        priceHint: 'On menu / WhatsApp',
        durationHint: '1h 30m+',
        removalIncluded: false,
        note: {
          en: 'Message Solana on WhatsApp before booking extensions at Unframed to confirm timing.',
          de: 'Schreib Solana vorab per WhatsApp, um die passende Option für Verlängerungen bei Unframed zu klären.',
        },
      },
    },
  },
] as const;

export function getLocationById(id: StudioLocation['id']): StudioLocation {
  const found = STUDIO_LOCATIONS.find((loc) => loc.id === id);
  if (!found) {
    throw new Error(`Unknown studio location id: ${id}`);
  }
  return found;
}