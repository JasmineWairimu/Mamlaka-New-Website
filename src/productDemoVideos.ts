import type { ProductKey } from './productTypes';

export type ProductDemo = {
  /** Optional local file: public/videos/demos/{key}.mp4 */
  localSrc: string;
  /** Fallback stock clip until you add your own demo */
  remoteSrc: string;
  label: string;
};

export const productDemoVideos: Record<ProductKey, ProductDemo> = {
  'virtual-cards': {
    localSrc: '/videos/demos/virtual-cards.mp4',
    remoteSrc:
      'https://assets.mixkit.co/videos/preview/mixkit-contactless-payment-with-a-credit-card-and-a-smartphone-4456-large.mp4',
    label: 'Issue a card and pay in seconds',
  },
  'qr-payments': {
    localSrc: '/videos/demos/qr-payments.mp4',
    remoteSrc: 'https://assets.mixkit.co/videos/preview/mixkit-scanning-qr-code-with-a-smartphone-4331-large.mp4',
    label: 'Scan, choose a method, and confirm payment',
  },
  'card-payments': {
    localSrc: '/videos/demos/card-payments.mp4',
    remoteSrc:
      'https://assets.mixkit.co/videos/preview/mixkit-person-using-a-credit-card-to-pay-in-a-store-4455-large.mp4',
    label: 'Accept cards with a trusted checkout',
  },
  'mobile-money': {
    localSrc: '/videos/demos/mobile-money.mp4',
    remoteSrc:
      'https://assets.mixkit.co/videos/preview/mixkit-woman-paying-with-her-smartphone-515-large.mp4',
    label: 'STK push, PIN, and instant confirmation',
  },
  'pay-by-link': {
    localSrc: '/videos/demos/pay-by-link.mp4',
    remoteSrc:
      'https://assets.mixkit.co/videos/preview/mixkit-hands-holding-smartphone-with-green-screen-8576-large.mp4',
    label: 'Share a link and get paid anywhere',
  },
  'pay-by-whatsapp': {
    localSrc: '/videos/demos/pay-by-whatsapp.mp4',
    remoteSrc:
      'https://assets.mixkit.co/videos/preview/mixkit-young-woman-using-a-smartphone-3271-large.mp4',
    label: 'Request payment without leaving the chat',
  },
  'api-integrations': {
    localSrc: '/videos/demos/api-integrations.mp4',
    remoteSrc:
      'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-monitor-close-up-1728-large.mp4',
    label: 'Integrate, test in sandbox, and go live',
  },
};
