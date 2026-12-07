import type { Locale } from '../i18n/ui';

const DEFAULT_WHATSAPP_PHONE = '4915225391849';

/**
 * Builds a privacy-friendly WhatsApp Click-to-Chat URL with a localized prefilled message.
 * Expects PUBLIC_WHATSAPP_PHONE in international digits-only format (no '+' or leading zeros).
 */
export function buildWhatsAppUrl(options: {
  locale: Locale;
  lookTitle?: string;
  phoneNumber?: string;
}): string {
  const rawPhone =
    options.phoneNumber ??
    (import.meta.env.PUBLIC_WHATSAPP_PHONE as string | undefined) ??
    DEFAULT_WHATSAPP_PHONE;
  const sanitizedPhone = rawPhone.replace(/\D/g, '');

  let message: string;
  if (options.lookTitle) {
    message =
      options.locale === 'de'
        ? `Hallo Solana! Ich habe das Set „${options.lookTitle}“ in deinem Portfolio gesehen und würde mir gerne einen ähnlichen Look buchen. Welchen Service soll ich dafür auswählen?`
        : `Hi Solana! I saw the "${options.lookTitle}" set in your portfolio and would love to book a similar look. Could you let me know which service option I should select?`;
  } else {
    message =
      options.locale === 'de'
        ? 'Hallo Solana! Ich war gerade auf deiner Website und bin mir unsicher, welchen Service ich für meinen nächsten Termin in Berlin genau auswählen soll.'
        : 'Hi Solana! I visited your website and would love to check which service to book for my next nail appointment in Berlin.';
  }

  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;
}