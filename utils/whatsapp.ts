export type WhatsAppIntent = 'support' | 'custom' | 'sales';

export const WHATSAPP_SUPPORT_PHONE = '601110854405';

const WHATSAPP_PREFILL_MESSAGES: Record<'bm' | 'en', Record<WhatsAppIntent, string>> = {
  bm: {
    support: 'Hai team sesifoto, saya nak tanya sikit pasal sistem booking studio.',
    custom: 'Hai team sesifoto, studio kami nak tanya pasal setup khas / multi-cawangan.',
    sales: 'Hai team sesifoto, saya nak tanya lanjut pasal pelan dan setup studio.',
  },
  en: {
    support: 'Hi Sesifoto team, I have a question about the studio booking system.',
    custom: "Hi Sesifoto team, we'd like to ask about a custom / multi-branch studio setup.",
    sales: "Hi Sesifoto team, I'd like to know more about studio plans and setup.",
  },
};

export const getWhatsAppSupportUrl = (
  language: 'bm' | 'en' = 'bm',
  intent: WhatsAppIntent = 'support'
): string => {
  const message = WHATSAPP_PREFILL_MESSAGES[language][intent];
  return `https://wa.me/${WHATSAPP_SUPPORT_PHONE}?text=${encodeURIComponent(message)}`;
};
