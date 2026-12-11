import { Store } from 'lucide-react';
import type { IndustryPageData } from '../industryPageModel';

export const ecommerceIndustry: IndustryPageData = {
  key: 'ecommerce',
  name: 'Ecommerce',
  icon: Store,
  image:
    'https://images.pexels.com/photos/6995252/pexels-photo-6995252.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
  visuals: {
    productGallery: [
      'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
      'https://images.pexels.com/photos/4389370/pexels-photo-4389370.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
      'https://images.pexels.com/photos/4968384/pexels-photo-4968384.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
    ],
    ops: 'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&h=700&w=1000',
  },
  productSectionTitle: 'Your ecommerce payment stack',
  productSectionLede:
    'Online checkout, mobile money, pay links, and developer tools, chosen for carts, catalogs, and fulfillment teams.',
  ctaStackHint: 'Shopify, WooCommerce, headless storefronts, and social commerce',
  heroEyebrow: 'Ecommerce & retail',
  heroTitle: 'One checkout for cards',
  heroTitleAccent: 'and mobile money.',
  heroLede:
    'Whether you run a Shopify store, a WooCommerce site, or a custom marketplace, customers expect to pay the way they already do, M-PESA, Airtel Money, Visa, Mastercard, without leaving a broken checkout or waiting days to know if an order is really paid.',
  heroStats: [
    { value: '1 hub', label: 'All payment methods' },
    { value: 'Real time', label: 'Order-level status' },
    { value: 'Webhooks', label: 'Automate fulfillment' },
  ],
  audienceHeadline: 'Built for how online stores actually run',
  audienceBody:
    'Mamlaka Hub & Spoke is for teams selling online in Kenya and across East Africa, D2C brands, multichannel retailers, and platforms onboarding merchants who all need the same thing: payments that match orders, refunds that are traceable, and finance reports that do not live in spreadsheets forever.',
  personas: [
    {
      role: 'Founder / GM',
      goal: 'Offer M-PESA and cards without negotiating separate contracts for each method.',
    },
    {
      role: 'Operations',
      goal: 'See paid vs pending per order before releasing stock or booking delivery.',
    },
    {
      role: 'Finance',
      goal: 'Close the month with settlements tied to order IDs, not manual MPESA message matching.',
    },
    {
      role: 'Engineering',
      goal: 'Integrate once via API or plugins, get webhooks when money moves, sandbox before go-live.',
    },
  ],
  challenges: [
    {
      title: 'Checkout drop-off',
      body: 'Shoppers abandon when M-PESA is missing, card errors are vague, or they are sent to a different site to pay.',
      impact: 'Lost revenue on the last step of the funnel, often your highest-intent traffic.',
      solution: {
        title: 'One checkout, every method',
        body: 'Card payments and mobile money on the same hub, hosted or API checkout with clear errors so customers finish the cart without switching apps or sites.',
      },
    },
    {
      title: '“Paid” is unclear',
      body: 'Support gets screenshots of M-PESA messages; ops is not sure which cart the payment belongs to.',
      impact: 'Delayed dispatch, duplicate shipments, and angry customers on WhatsApp.',
      solution: {
        title: 'Order ID on every payment',
        body: 'Your cart reference flows through STK, paybill, and card, dashboard and webhooks show paid, pending, or failed per order so ops ships with confidence.',
      },
    },
    {
      title: 'Refunds and partial captures',
      body: 'Returns, cancelled lines, and promo adjustments rarely map cleanly to wallet and card statements.',
      impact: 'Finance spends days reconciling instead of forecasting cash.',
      solution: {
        title: 'Refunds tied to the original sale',
        body: 'Issue refunds from the same transaction record; exports group sales and reversals by order reference for month-end close.',
      },
    },
    {
      title: 'Too many integrations',
      body: 'Each new payment method or country means another vendor, dashboard, and engineering cycle.',
      impact: 'Roadmap time goes to plumbing instead of product and growth.',
      solution: {
        title: 'One integration, many spokes',
        body: 'Connect once via API or start with pay-by-link, turn on methods as you grow without new merchant agreements for each rail.',
      },
    },
  ],
  workflowTitle: 'From cart to fulfilled order',
  workflowLede:
    'A typical flow for an online store on Mamlaka, your stack may differ, but the status and reconciliation story stays the same.',
  workflowSteps: [
    {
      title: 'Connect your storefront',
      description:
        'Use our API, payment links, or partner plugins to attach checkout to your cart. Test in sandbox with sample orders and webhooks.',
    },
    {
      title: 'Customer pays their way',
      description:
        'At checkout they pick card or mobile money. STK push, paybill, or card fields stay inside your branded experience where supported.',
    },
    {
      title: 'You get a clear signal',
      description:
        'Success, failure, and timeout states hit your dashboard and webhooks with the same order reference your store already uses.',
    },
    {
      title: 'Fulfill and reconcile',
      description:
        'Ops releases the order when status is paid. Finance exports settlements matched to those references, refunds included.',
    },
  ],
  productFits: [
    {
      productKey: 'card-payments',
      title: 'Card payments',
      summary: 'Accept Visa and Mastercard for local and international shoppers with authorization and capture you can explain to finance.',
      bullets: [
        'Hosted or integrated checkout that fits your store theme',
        'Clear decline reasons for support, not generic errors',
        'Refunds and voids tied to the original order reference',
      ],
    },
    {
      productKey: 'mobile-money',
      title: 'Mobile money',
      summary: 'Meet Kenyan buyers where they are, M-PESA and Airtel Money with references that map to order numbers.',
      bullets: [
        'STK push and paybill flows suited to ecommerce timelines',
        'Automatic matching of payer to cart when references are structured',
        'Same dashboard view as card, one reconciliation export',
      ],
    },
    {
      productKey: 'pay-by-link',
      title: 'Pay by link',
      summary: 'No dev sprint required, send a payable link for phone orders, B2B invoices, or abandoned-cart recovery.',
      bullets: [
        'Share via SMS, email, or WhatsApp with amount and description pre-filled',
        'Card and wallet options on the same link',
        'Track opened, paid, and expired links for sales follow-up',
      ],
    },
    {
      productKey: 'api-integrations',
      title: 'API & webhooks',
      summary: 'Developers embed payments and listen for events without polling M-PESA inboxes.',
      bullets: [
        'REST APIs for create payment, refund, and query status',
        'Webhooks for paid, failed, and refunded, retry-safe handling documented',
        'Sandbox keys so you ship checkout changes with confidence',
      ],
    },
    {
      productKey: 'virtual-cards',
      title: 'Virtual cards',
      summary: 'Separate operational spend from customer checkout, ads, SaaS, and supplier payments on controlled cards.',
      bullets: [
        'Issue cards for marketing and tooling with spend limits',
        'Keep customer settlement accounts distinct from team expenses',
        'Visibility for finance when scaling ad spend with revenue',
      ],
    },
  ],
  opsTitle: 'Finance and ops on the same page',
  opsBody:
    'Ecommerce breaks when support, warehouse, and finance each trust a different source of truth. Mamlaka is designed so the order ID in your store is the same reference in payment status, webhooks, and settlement files.',
  opsBullets: [
    'Filter transactions by date, method, status, and your order reference',
    'Export CSV for accounting tools, map columns once, reuse monthly',
    'Refund trail stays linked to the original sale for audit and chargeback response',
    'Role-based access so support sees status without exposing settlement bank details',
  ],
  scenarios: [
    {
      title: 'Peak sale (Black Friday / flash drop)',
      image:
        'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&h=720&w=960',
      body:
        'A peak sale is a short window when traffic and order volume jump far above normal, often with limited stock and tight fulfillment SLAs. Every minute of unclear payment status means either shipping unpaid orders or leaving paid customers waiting. On Mamlaka, each checkout attempt maps to your store order ID in real time, webhooks drive fulfillment queues, and finance sees one settlement view instead of reconciling separate card and mobile money reports.',
    },
    {
      title: 'Social commerce & WhatsApp orders',
      image:
        'https://images.pexels.com/photos/4389370/pexels-photo-4389370.jpeg?auto=compress&cs=tinysrgb&h=720&w=960',
      body:
        'Social commerce is when the sale happens in chat or DMs, not on your main storefront, so there is no built-in checkout unless you add one. A WhatsApp order means the customer agrees in-message and pays via a link you send with SKU, price, and shipping already set. Pay-by-link and WhatsApp pay post to the same hub as web checkout, so ops marks the order paid from one dashboard and the same webhook fires as for your site.',
    },
    {
      title: 'Diaspora and international cards',
      image:
        'https://images.pexels.com/photos/4968384/pexels-photo-4968384.jpeg?auto=compress&cs=tinysrgb&h=720&w=960',
      body:
        'Diaspora buyers are customers abroad paying for gifts or bulk orders back home, usually with international cards, while local shoppers prefer M-PESA or mobile money. Running two separate processors splits support and month-end close. One Mamlaka hub lets you offer M-PESA domestically and cards for overseas shoppers on the same order reference, with one status story when someone asks where their payment went.',
    },
  ],
  faqs: [
    {
      question: 'Do I need separate integrations for M-PESA and cards?',
      answer:
        'No. Hub & Spoke gives you one merchant relationship and one integration surface. You enable the methods you need; checkout and reporting stay unified.',
    },
    {
      question: 'How do webhooks work with my store?',
      answer:
        'When a payment succeeds or fails, we POST to your endpoint with the amount, method, and your order reference. You mark the order paid and trigger shipping, same pattern for Shopify custom apps, WooCommerce, or headless storefronts.',
    },
    {
      question: 'What if a customer pays the wrong amount on M-PESA?',
      answer:
        'Structured references and amount validation reduce mismatches. When they happen, support can see the transaction in the hub, tie it to the cart or issue a refund, instead of hunting SMS screenshots.',
    },
    {
      question: 'Can we start with links before full API checkout?',
      answer:
        'Yes. Many stores start with pay-by-link for manual or high-touch orders, then add API checkout when engineering bandwidth opens. Status and reconciliation work the same either way.',
    },
  ],
};
