import { FormEvent, ReactNode, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Banknote,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  Code2,
  CreditCard,
  Globe2,
  LockKeyhole,
  Menu,
  MessageCircle,
  Play,
  QrCode,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Users,
  WalletCards,
  X,
  Zap,
} from 'lucide-react';

type IconComponent = typeof ArrowRight;
type Page = 'home' | 'products' | 'product' | 'faq' | 'policy' | 'onboarding' | 'about' | 'blog' | 'blog-post';
type ProductKey = 'virtual-cards' | 'qr-payments' | 'card-payments' | 'mobile-money' | 'pay-by-link' | 'pay-by-whatsapp' | 'api-integrations';

type AudienceBenefit = { audience: string; icon: IconComponent; benefits: string[] };
type Benefit = { icon: IconComponent; title: string; description: string };
type Step = { title: string; description: string };
type Stat = { value: string; label: string };

type Product = {
  key: ProductKey;
  name: string;
  eyebrow: string;
  description: string;
  detail: string;
  icon: IconComponent;
  color: string;
  highlights: string[];
  image: string;
  howItWorks: Step[];
  benefits: Benefit[];
  audienceBenefits: AudienceBenefit[];
  stats: Stat[];
  useCases: string[];
};

const products: Product[] = [
  {
    key: 'virtual-cards',
    name: 'Virtual cards',
    eyebrow: 'Spend with confidence',
    description: 'Issue secure, flexible virtual cards for teams, customers, and modern commerce.',
    detail: 'Create cards in seconds, set smarter controls, and give every spend a clear purpose.',
    icon: WalletCards,
    color: 'lilac',
    highlights: ['Instant issuance', 'Spend controls', 'Real-time visibility'],
    image: 'https://images.pexels.com/photos/5198284/pexels-photo-5198284.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    howItWorks: [
      { title: 'Create your card', description: 'Set up a virtual card in seconds with your preferred limits, currency, and spending controls.' },
      { title: 'Assign and share', description: 'Give cards to team members, customers, or tie them to a specific purpose like advertising or subscriptions.' },
      { title: 'Track every spend', description: 'Monitor transactions in real time with clear insights, instant freeze, and full reconciliation.' },
    ],
    benefits: [
      { icon: ShieldCheck, title: 'Secure by design', description: 'Each card is isolated with controls that limit exposure and protect your funds.' },
      { icon: Zap, title: 'Instant issuance', description: 'No waiting for plastic. Cards are ready the moment you need them.' },
      { icon: BarChart3, title: 'Real-time visibility', description: 'See every transaction as it happens, with dashboards built for action.' },
      { icon: LockKeyhole, title: 'Spend controls', description: 'Set limits, freeze cards instantly, and manage risk on your terms.' },
    ],
    audienceBenefits: [
      { audience: 'For startups', icon: Sparkles, benefits: ['Issue cards instantly without bureaucracy', 'Manage team spending with simple dashboards', 'No minimum balance or monthly fees to start'] },
      { audience: 'For enterprises', icon: BarChart3, benefits: ['Department-level spend controls and approvals', 'Real-time visibility across all teams', 'Automated reconciliation with your accounting tools'] },
      { audience: 'For platforms', icon: Code2, benefits: ['Issue cards to your users programmatically', 'Build embedded finance into your product', 'Full API access with webhooks for every event'] },
    ],
    stats: [
      { value: '10,000+', label: 'Cards issued' },
      { value: '99.9%', label: 'Platform uptime' },
      { value: '24/7', label: 'Transaction monitoring' },
    ],
    useCases: ['Team expenses', 'Customer payouts', 'Online advertising', 'Subscription management', 'Vendor payments'],
  },
  {
    key: 'qr-payments',
    name: 'Pay with QR',
    eyebrow: 'Scan. Pay. Done.',
    description: 'Let customers pay in a tap with fast, familiar QR experiences built for Kenya.',
    detail: 'Make checkout feel effortless for in-store, outdoor, and social commerce.',
    icon: QrCode,
    color: 'mint',
    highlights: ['Fast checkout', 'No hardware needed', 'Easy reconciliation'],
    image: 'https://images.pexels.com/photos/4226272/pexels-photo-4226272.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    howItWorks: [
      { title: 'Generate your QR', description: 'Create a QR code tied to your business account in seconds, no technical setup required.' },
      { title: 'Customer scans', description: 'Customers scan with any smartphone and choose how they want to pay, card or mobile money.' },
      { title: 'Get paid instantly', description: 'Receive instant payment confirmation with automatic reconciliation on your dashboard.' },
    ],
    benefits: [
      { icon: Zap, title: 'No hardware', description: 'Just print, display, or share your QR. No POS terminal, no monthly fees.' },
      { icon: Smartphone, title: 'Universal', description: 'Works with any phone that has a camera and a mobile money or card wallet.' },
      { icon: Check, title: 'Instant confirmation', description: 'Know you have been paid the moment the transaction completes.' },
      { icon: BarChart3, title: 'Easy reconciliation', description: 'Every payment is tracked, matched, and ready for your records.' },
    ],
    audienceBenefits: [
      { audience: 'For retailers', icon: Store, benefits: ['No POS hardware to buy or maintain', 'Faster checkout queues during peak hours', 'Automatic daily reconciliation'] },
      { audience: 'For market vendors', icon: Smartphone, benefits: ['Accept digital payments with just a printed QR', 'No bank account required to get started', 'Build a digital transaction history'] },
      { audience: 'For events', icon: Users, benefits: ['Handle high-volume transactions without terminals', 'Track every stall and vendor separately', 'Real-time sales dashboard on your phone'] },
    ],
    stats: [
      { value: '3s', label: 'Average scan-to-pay' },
      { value: 'KSh 0', label: 'Hardware cost' },
      { value: '100%', label: 'Digital flow' },
    ],
    useCases: ['In-store retail', 'Market stalls', 'Restaurants and cafes', 'Events and pop-ups', 'Social sellers'],
  },
  {
    key: 'card-payments',
    name: 'Card payments',
    eyebrow: 'Every card, one connection',
    description: 'Accept local and international cards with a payment experience your customers trust.',
    detail: 'One reliable connection for online, in-app, and assisted card payments.',
    icon: CreditCard,
    color: 'peach',
    highlights: ['Visa & Mastercard', 'Built-in protection', 'Clear settlements'],
    image: 'https://images.pexels.com/photos/5239818/pexels-photo-5239818.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    howItWorks: [
      { title: 'Connect once', description: 'Integrate card acceptance through a single connection, no multiple acquirer relationships to manage.' },
      { title: 'Accept payments', description: 'Take payments online, in-app, or assisted with a checkout experience customers recognise and trust.' },
      { title: 'Settle clearly', description: 'Receive settlements with transparent reporting, so you always know what you earned and when.' },
    ],
    benefits: [
      { icon: Globe2, title: 'International cards', description: 'Accept Visa and Mastercard from customers in Kenya and around the world.' },
      { icon: ShieldCheck, title: 'Built-in protection', description: 'Fraud detection and secure authentication on every single transaction.' },
      { icon: Banknote, title: 'Clear settlements', description: 'Know exactly when and how much you will be paid, no surprises.' },
      { icon: Clock3, title: 'Fast processing', description: 'Authorisations in seconds, so your customers never wait around.' },
    ],
    audienceBenefits: [
      { audience: 'For e-commerce', icon: Globe2, benefits: ['One integration for every card type', 'Higher conversion with a trusted checkout', 'Support for international customers'] },
      { audience: 'For service businesses', icon: Banknote, benefits: ['Take deposits and full payments remotely', 'Send payment links with card support', 'Clear settlement schedules'] },
      { audience: 'For platforms', icon: Code2, benefits: ['Multi-merchant card processing under one agreement', 'Unified reporting across all merchants', 'Webhook notifications for every transaction'] },
    ],
    stats: [
      { value: 'Visa', label: '& Mastercard accepted' },
      { value: '2s', label: 'Authorization speed' },
      { value: 'Daily', label: 'Settlement schedule' },
    ],
    useCases: ['E-commerce stores', 'In-app payments', 'Call centres', 'Service businesses', 'Subscription billing'],
  },
  {
    key: 'mobile-money',
    name: 'Mobile money',
    eyebrow: 'The way Kenya pays',
    description: 'Connect to mobile money and make collections easy for every kind of customer.',
    detail: 'Give customers a payment method they already know, with updates you can act on.',
    icon: Smartphone,
    color: 'blue',
    highlights: ['M-PESA ready', 'Payment prompts', 'Live status updates'],
    image: 'https://images.pexels.com/photos/7621359/pexels-photo-7621359.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    howItWorks: [
      { title: 'Request payment', description: 'Initiate a mobile money payment request to your customer with the amount and your details pre-filled.' },
      { title: 'Customer approves', description: 'Your customer receives a prompt on their phone and confirms the payment with a simple PIN entry.' },
      { title: 'Confirm and reconcile', description: 'Payment status updates in real time on your dashboard, with automatic reconciliation for every transaction.' },
    ],
    benefits: [
      { icon: Smartphone, title: 'M-PESA ready', description: 'The payment method Kenya knows best, connected and ready to go.' },
      { icon: Zap, title: 'Payment prompts', description: 'STK push gets your customer\'s attention fast, right on their phone.' },
      { icon: Check, title: 'Live status', description: 'Know if a payment succeeded, failed, or is pending, the moment it happens.' },
      { icon: Users, title: 'Built for everyone', description: 'Works for customers without cards or bank accounts, reaching more people.' },
    ],
    audienceBenefits: [
      { audience: 'For small businesses', icon: Store, benefits: ['Collect from anyone with a phone', 'No bank account needed for customers', 'Instant payment confirmation'] },
      { audience: 'For schools and Saccos', icon: Users, benefits: ['Automate fee and contribution collection', 'Track who has paid in real time', 'Send automatic payment reminders'] },
      { audience: 'For enterprises', icon: BarChart3, benefits: ['Reach all of Kenya with one integration', 'Bulk payment requests to customers', 'Live status updates for every transaction'] },
    ],
    stats: [
      { value: '40M+', label: 'M-PESA users reachable' },
      { value: 'Real-time', label: 'STK push delivery' },
      { value: 'Instant', label: 'Payment confirmation' },
    ],
    useCases: ['Retail and wholesale', 'Bill payments', 'School fees', 'Micro-businesses', 'Sacco collections'],
  },
  {
    key: 'pay-by-link',
    name: 'Pay by link',
    eyebrow: 'Turn a message into a checkout',
    description: 'Create a payment link and share it anywhere your customer is already talking to you.',
    detail: 'Perfect for invoices, social selling, service businesses, and quick collections.',
    icon: Send,
    color: 'yellow',
    highlights: ['Share anywhere', 'Branded checkout', 'Track every payment'],
    image: 'https://images.pexels.com/photos/6995252/pexels-photo-6995252.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    howItWorks: [
      { title: 'Create a link', description: 'Generate a payment link with the amount, your business details, and a reference in under a minute.' },
      { title: 'Share anywhere', description: 'Send the link via SMS, email, WhatsApp, or social media, wherever your customer already is.' },
      { title: 'Get paid', description: 'Your customer opens the link, pays with card or mobile money, and you get notified instantly.' },
    ],
    benefits: [
      { icon: Send, title: 'Share anywhere', description: 'No website needed. Just create a link and send it to your customer.' },
      { icon: Globe2, title: 'Branded checkout', description: 'Your link, your brand, your customer\'s trust, no third-party redirect.' },
      { icon: BarChart3, title: 'Track every payment', description: 'See who paid, who has not, and send reminders with one click.' },
      { icon: Clock3, title: 'Quick to create', description: 'Generate a payment link in under a minute, right from your dashboard.' },
    ],
    audienceBenefits: [
      { audience: 'For freelancers', icon: Sparkles, benefits: ['Get paid without a website', 'Send professional payment requests', 'Track who has paid and who has not'] },
      { audience: 'For social sellers', icon: Smartphone, benefits: ['Turn Instagram and Facebook DMs into sales', 'No checkout page to build', 'Customers pay with card or mobile money'] },
      { audience: 'For service businesses', icon: Store, benefits: ['Send invoices customers can pay in one click', 'Automatic payment reminders', 'Branded checkout that builds trust'] },
    ],
    stats: [
      { value: '60s', label: 'To create a link' },
      { value: 'No', label: 'Website required' },
      { value: 'Auto', label: 'Payment reminders' },
    ],
    useCases: ['Invoices', 'Social selling', 'Freelancers', 'Service businesses', 'Pre-orders'],
  },
  {
    key: 'pay-by-whatsapp',
    name: 'Pay by WhatsApp',
    eyebrow: 'Close the conversation',
    description: 'Move from "I\'m interested" to paid without sending customers away from WhatsApp.',
    detail: 'Keep the relationship personal while making payment simple and secure.',
    icon: MessageCircle,
    color: 'green',
    highlights: ['Chat-first payments', 'Simple requests', 'Faster conversion'],
    image: 'https://images.pexels.com/photos/821222/pexels-photo-821222.png?auto=compress&cs=tinysrgb&h=650&w=940',
    howItWorks: [
      { title: 'Start the chat', description: 'Talk to your customer on WhatsApp the way you normally would, no new app or tool to learn.' },
      { title: 'Send a payment request', description: 'Share a payment request without leaving the conversation, with amount and details pre-filled.' },
      { title: 'Close the deal', description: 'Your customer pays right in the chat. You confirm, say thank you, and move on to the next one.' },
    ],
    benefits: [
      { icon: MessageCircle, title: 'Chat-first', description: 'Keep the personal touch of a real conversation, no awkward redirects.' },
      { icon: Zap, title: 'Faster conversion', description: 'Fewer steps means fewer dropped sales and more customers who follow through.' },
      { icon: Check, title: 'Simple requests', description: 'One message is all it takes to turn interest into a completed payment.' },
      { icon: Users, title: 'Meet customers where they are', description: 'WhatsApp is where Kenya chats. Now it is where Kenya pays too.' },
    ],
    audienceBenefits: [
      { audience: 'For social commerce', icon: Smartphone, benefits: ['Close sales in the chat where they started', 'No redirect to a separate checkout page', 'Customers pay with card or mobile money'] },
      { audience: 'For customer service', icon: MessageCircle, benefits: ['Resolve orders and collect payment in one conversation', 'Send payment requests alongside support', 'Keep a complete chat history with each customer'] },
      { audience: 'For small businesses', icon: Store, benefits: ['Personal service with professional payment tools', 'No website or POS needed', 'Get paid faster with fewer steps'] },
    ],
    stats: [
      { value: '90%+', label: 'WhatsApp reach in Kenya' },
      { value: '1', label: 'Message to get paid' },
      { value: '0', label: 'Redirects required' },
    ],
    useCases: ['Social commerce', 'Customer service', 'Personal sellers', 'Small businesses', 'Order confirmations'],
  },
  {
    key: 'api-integrations',
    name: 'API integrations',
    eyebrow: 'Build your payment advantage',
    description: 'Connect aggregators and platforms to a flexible payments layer that scales with you.',
    detail: 'A clean, developer-friendly foundation for collections, payouts, and reconciliation.',
    icon: Code2,
    color: 'lavender',
    highlights: ['One API', 'Webhooks included', 'Sandbox access'],
    image: 'https://images.pexels.com/photos/8834116/pexels-photo-8834116.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    howItWorks: [
      { title: 'Get your keys', description: 'Sign up and receive your API keys with full access to our sandbox environment for testing.' },
      { title: 'Build and test', description: 'Integrate in our sandbox with clear documentation, code examples, and full webhook testing.' },
      { title: 'Go live', description: 'Move to production and start processing real payments with monitoring and support from day one.' },
    ],
    benefits: [
      { icon: Code2, title: 'One API', description: 'Collect, pay out, and reconcile through a single, well-documented integration.' },
      { icon: Zap, title: 'Webhooks included', description: 'Real-time updates pushed to your server, no polling, no delays.' },
      { icon: Globe2, title: 'Built to scale', description: 'From your first request to millions of transactions, the infrastructure holds up.' },
      { icon: ShieldCheck, title: 'Secure by default', description: 'Authenticated, encrypted, and monitored, security is built in, not bolted on.' },
    ],
    audienceBenefits: [
      { audience: 'For aggregators', icon: Users, benefits: ['One API to offer payments to your merchants', 'Multi-merchant management and reporting', 'Webhook notifications for every transaction'] },
      { audience: 'For fintechs', icon: Code2, benefits: ['Build on reliable infrastructure with webhooks', 'Full sandbox access for testing', 'Scalable from first request to millions'] },
      { audience: 'For SaaS platforms', icon: Globe2, benefits: ['Embed payments into your product seamlessly', 'Unified reconciliation across payment methods', 'Clear documentation and developer support'] },
    ],
    stats: [
      { value: '1', label: 'API for everything' },
      { value: '99.9%', label: 'Uptime SLA' },
      { value: 'Full', label: 'Sandbox access' },
    ],
    useCases: ['Aggregators', 'Platforms and marketplaces', 'Fintechs', 'SaaS companies', 'Loyalty programs'],
  },
];

type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  content: string[];
};

const blogPosts: BlogPost[] = [
  {
    slug: 'mobile-money-transforming-africa',
    title: 'How mobile money is transforming business in Africa',
    excerpt: 'From market stalls to enterprise platforms, mobile money has become the backbone of African commerce. Here is what that means for your business.',
    category: 'Payments',
    author: 'Amina Wanjiku',
    date: 'Sep 24, 2026',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/4226272/pexels-photo-4226272.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    content: [
      'Mobile money is no longer just a way to send money to family. It has become the foundation of commerce across Africa, powering everything from market stall payments to enterprise payroll systems.',
      'In Kenya alone, M-PESA processes millions of transactions daily. For businesses, this means your customers already trust and expect mobile money as a payment option. The question is not whether to accept it, but how to do it in a way that is reliable, fast, and easy to reconcile.',
      'At Mamlaka, we have built our mobile money integration to handle the realities of doing business in Kenya. STK push prompts get your customer\'s attention immediately. Real-time status updates mean you know whether a payment succeeded the moment it happens. And automatic reconciliation means your books stay clean without manual work.',
      'The businesses that win in the mobile money era are the ones that make payment feel effortless. No waiting, no confusion, no follow-up. Just a prompt, a PIN, and a confirmation. That is the standard we hold ourselves to.',
    ],
  },
  {
    slug: 'qr-payments-no-hardware-needed',
    title: 'Why QR payments are the fastest path to digital checkout',
    excerpt: 'No POS terminal, no monthly fees, no waiting. QR codes are quietly becoming the simplest way for businesses to accept digital payments.',
    category: 'Payments',
    author: 'David Otieno',
    date: 'Sep 18, 2026',
    readTime: '4 min read',
    image: 'https://images.pexels.com/photos/5239806/pexels-photo-5239806.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    content: [
      'Not every business needs a POS terminal. For market vendors, pop-up shops, and social sellers, the cost and complexity of traditional hardware can be a barrier to accepting digital payments.',
      'QR payments remove that barrier entirely. You print a code, display it, and customers scan with their phone to pay. No hardware to buy, no monthly fees to pay, no terminal to maintain.',
      'The beauty of QR is its simplicity. Customers already know how to scan codes. The payment flow is familiar: scan, choose a method, confirm. The whole process takes seconds.',
      'For businesses, the benefits go beyond cost savings. Every QR payment is tracked and reconciled automatically. You get a clear record of who paid, when, and how much. No more counting cash at the end of the day or chasing missing payments.',
    ],
  },
  {
    slug: 'virtual-cards-for-teams',
    title: 'Virtual cards: a smarter way to manage team spending',
    excerpt: 'Plastic cards are slow, inflexible, and hard to control. Virtual cards give your team the power to spend without the risk.',
    category: 'Spend management',
    author: 'Grace Mwangi',
    date: 'Sep 10, 2026',
    readTime: '6 min read',
    image: 'https://images.pexels.com/photos/5198284/pexels-photo-5198284.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    content: [
      'Managing team expenses with physical cards is a headache. You wait weeks for cards to arrive, you have no real-time visibility into spending, and when a card is lost or compromised, the whole process starts over.',
      'Virtual cards solve these problems. You create a card in seconds, set spending limits, and assign it to a person or a purpose. Need a card just for online advertising? Done. Want to cap a team member\'s monthly spending at a specific amount? Easy.',
      'The real power is visibility. Every transaction shows up in real time. You see where money is going as it happens, not at the end of the month when the statement arrives. If something looks wrong, you freeze the card instantly.',
      'For growing businesses, virtual cards are not just a convenience. They are a control mechanism. They let you give your team the autonomy to spend while keeping the guardrails that protect your business.',
    ],
  },
  {
    slug: 'pay-by-link-selling-on-social',
    title: 'How to turn social media DMs into sales with payment links',
    excerpt: 'Your customers are already chatting with you on WhatsApp and Instagram. Payment links let you close the sale without sending them away.',
    category: 'Commerce',
    author: 'Brian Kamau',
    date: 'Sep 3, 2026',
    readTime: '4 min read',
    image: 'https://images.pexels.com/photos/6995252/pexels-photo-6995252.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    content: [
      'Social commerce is booming in Kenya. People browse Instagram, find a product they like, and send a DM to the seller. The conversation goes back and forth, and then comes the awkward part: how does the customer pay?',
      'Traditionally, the seller shares a phone number and asks for an M-PESA transfer. The customer has to open their phone, navigate to the right menu, enter the number, enter the amount, and hope they got it right. It works, but it is clunky.',
      'Payment links make this seamless. You create a link with the amount and your business details, send it in the chat, and the customer pays with one tap. No phone numbers, no amount errors, no "I sent it to the wrong number" messages.',
      'The result is faster conversion. Fewer steps between interest and payment means fewer customers who drop off. And because every link is tracked, you know exactly who paid and who needs a reminder.',
    ],
  },
  {
    slug: 'building-trust-in-payments',
    title: 'Building trust in digital payments: what matters most',
    excerpt: 'Trust is the foundation of every payment. Here is how we think about security, reliability, and transparency at Mamlaka.',
    category: 'Security',
    author: 'Amina Wanjiku',
    date: 'Aug 27, 2026',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/8834116/pexels-photo-8834116.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    content: [
      'Every payment is an act of trust. Your customer trusts that their money will reach you. You trust that the platform will deliver it. When that trust breaks, the whole system breaks with it.',
      'At Mamlaka, we think about trust in three layers: security, reliability, and transparency. Security means every transaction is encrypted, authenticated, and monitored for fraud. Reliability means the platform is up when you need it, with 99.9% uptime. Transparency means you always know what happened, why, and what comes next.',
      'But trust is not just about technology. It is about communication. When a payment fails, your customer needs to know why. When a settlement is delayed, you need to know when it will arrive. Silent failures erode trust faster than any outage.',
      'That is why we invest heavily in real-time status updates, clear error messages, and responsive support. Trust is built in moments of friction, not just when everything works perfectly.',
    ],
  },
  {
    slug: 'api-first-payment-infrastructure',
    title: 'Why we built an API-first payment platform',
    excerpt: 'Payments are infrastructure. They should be programmable, reliable, and invisible. Here is our philosophy on building for developers.',
    category: 'Developers',
    author: 'David Otieno',
    date: 'Aug 20, 2026',
    readTime: '6 min read',
    image: 'https://images.pexels.com/photos/11316617/pexels-photo-11316617.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    content: [
      'Payment infrastructure should be like electricity: always on, always reliable, and invisible until something goes wrong. That is the standard we hold ourselves to at Mamlaka.',
      'Building an API-first platform means every capability is accessible through code. Collections, payouts, reconciliation, webhooks. No manual dashboards required for routine operations. Your code talks to our code, and the payment happens.',
      'We also believe in developer experience. Clear documentation, code examples in the languages you actually use, a sandbox that mirrors production, and webhooks that fire reliably. These are not nice-to-haves. They are the difference between a smooth integration and a weeks-long project.',
      'The goal is simple: when you build on Mamlaka, payments should be the easiest part of your product, not the hardest.',
    ],
  },
];

const faqs = [
  ['What is Mamlaka Hub & Spoke?', 'Mamlaka Hub & Spoke is a Kenyan payment service provider helping businesses accept, send, and manage digital payments through one trusted platform.'],
  ['Which payment methods can I accept?', 'You can accept card payments, mobile money, QR payments, payment links, and payments initiated through WhatsApp.'],
  ['Can I use Mamlaka for my online business?', 'Yes. Pay by link works without a website, while our APIs help ecommerce stores, platforms, and aggregators build a connected checkout.'],
  ['How quickly can I get started?', 'Tell us about your business and the way you want to collect payments. Our team will guide you through the right onboarding path.'],
  ['Is my money and customer data safe?', 'We design every payment flow with secure connections, clear status updates, and controls that help you manage risk responsibly.'],
  ['Do you support developers and aggregators?', 'Yes. Our integrations are built for teams that want dependable payment infrastructure, clear documentation, and responsive support.'],
];

const partners = ['Safaricom', 'KCB', 'Visa', 'mastercard', 'EQUITEL', 'Kopo Kopo'];
const supportedCountries = [
  { name: 'Kenya', code: 'KE', methods: 'M-PESA, cards, bank transfer', count: '18' },
  { name: 'Nigeria', code: 'NG', methods: 'Cards, bank transfer, wallets', count: '14' },
  { name: 'Zambia', code: 'ZM', methods: 'Mobile money, cards', count: '8' },
  { name: 'Ghana', code: 'GH', methods: 'Mobile money, cards', count: '9' },
  { name: 'Rwanda', code: 'RW', methods: 'Mobile money, cards', count: '7' },
  { name: 'Tanzania', code: 'TZ', methods: 'Mobile money, cards', count: '10' },
  { name: 'Uganda', code: 'UG', methods: 'Mobile money, bank transfer', count: '8' },
  { name: 'South Africa', code: 'ZA', methods: 'Cards, bank transfer', count: '16' },
];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`brand ${compact ? 'brand-compact' : ''}`} href="#home" aria-label="Mamlaka Hub and Spoke home">
      <span className="brand-mark"><img src="/images/Yeshara_Graphic_Designs_(23).png" alt="" /></span>
      {!compact && <span className="brand-name"><strong>mamlaka</strong><small>hub & spoke</small></span>}
    </a>
  );
}

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); observer.disconnect(); }
    }, { threshold: 0.12 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${inView ? 'revealed' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function App() {
  const [page, setPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<ProductKey>('virtual-cards');
  const [menuOpen, setMenuOpen] = useState(false);
  const [emailPopup, setEmailPopup] = useState(true);
  const [cookieBanner, setCookieBanner] = useState(true);
  const [selectedBlogPost, setSelectedBlogPost] = useState(blogPosts[0].slug);

  useEffect(() => {
    const syncRoute = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('product/')) {
        const key = hash.split('/')[1] as ProductKey;
        if (products.some((p) => p.key === key)) setSelectedProduct(key);
        setPage('product');
      } else {
        if (hash.startsWith('blog/')) {
          const slug = hash.split('/')[1];
          if (blogPosts.some((p) => p.slug === slug)) setSelectedBlogPost(slug);
          setPage('blog-post');
        } else {
          setPage(['home', 'products', 'faq', 'policy', 'onboarding', 'about', 'blog'].includes(hash) ? hash as Page : 'home');
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    syncRoute();
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  const goTo = (nextPage: Page, product?: ProductKey) => {
    if (product) setSelectedProduct(product);
    setMenuOpen(false);
    window.location.hash = nextPage;
  };

  const goToProduct = (key: ProductKey) => {
    setSelectedProduct(key);
    setMenuOpen(false);
    window.location.hash = `product/${key}`;
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Logo />
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
            <ProductNavDropdown onProduct={goToProduct} />
            <a href="#blog" onClick={() => setMenuOpen(false)}>Blog</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); setMenuOpen(false); if (page !== 'home') { window.location.hash = 'home'; setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 100); } else { document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); } }}>About us</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
            <a href="#policy" onClick={() => setMenuOpen(false)}>Policies</a>
          </nav>
          <div className="header-actions">
            <a className="button button-small button-dark" href="#onboarding">Start onboarding <ArrowRight size={15} /></a>
            <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
      </header>

      <main>
        {page === 'home' && <HomePage onProduct={goToProduct} onStart={() => goTo('onboarding')} />}
        {page === 'products' && <ProductsPage onProduct={goToProduct} onStart={() => goTo('onboarding')} />}
        {page === 'product' && <ProductPage productKey={selectedProduct} onProduct={setSelectedProduct} onStart={() => goTo('onboarding')} />}
        {page === 'about' && <AboutPage onStart={() => goTo('onboarding')} />}
        {page === 'faq' && <FaqPage onStart={() => goTo('onboarding')} />}
        {page === 'policy' && <PolicyPage />}
        {page === 'onboarding' && <OnboardingPage />}
        {page === 'blog' && <BlogPage onPost={(slug) => { setSelectedBlogPost(slug); window.location.hash = `blog/${slug}`; }} />}
        {page === 'blog-post' && <BlogPostPage slug={selectedBlogPost} onBack={() => { window.location.hash = 'blog'; }} onPost={(slug) => { setSelectedBlogPost(slug); window.location.hash = `blog/${slug}`; }} />}
      </main>

      <footer className="site-footer">
        <div className="footer-compliance"><div className="footer-compliance-heading"><ShieldCheck size={22} /><h2>Compliance certified</h2></div><div className="compliance-badges"><div className="compliance-badge"><ShieldCheck size={25} /><strong>ISO 9001</strong><small>Quality management</small></div><div className="compliance-badge"><ShieldCheck size={25} /><strong>ISO 27001</strong><small>Information security</small></div><div className="compliance-badge"><ShieldCheck size={25} /><strong>PCI DSS</strong><small>Payment security</small></div><div className="compliance-badge"><ShieldCheck size={25} /><strong>ISO 27701</strong><small>Privacy management</small></div></div><p className="compliance-note">Mamlaka Hub & Spoke is committed to secure, responsible payment infrastructure.</p></div>
        <div className="container footer-main">
          <div><Logo /><p>Payments that move<br />business forward.</p></div>
          <div className="footer-links"><div><span>Explore</span><a href="#products">Products</a><a href="#blog">Blog</a><a href="#faq">FAQs</a><a href="#policy">Policies</a></div><div><span>Get started</span><a href="#onboarding">Start onboarding</a><a href="#onboarding">Contact us</a><button onClick={() => setEmailPopup(true)}>Join our updates</button></div></div>
          <div className="footer-aside"><span>Built for the pace of Kenya.</span><a className="social-circle" href="#onboarding" aria-label="Contact Mamlaka"><MessageCircle size={17} /></a></div>
        </div>
        <div className="container footer-bottom"><span>© 2024 Mamlaka Hub & Spoke. All rights reserved.</span><span>Kenya · East Africa</span></div>
      </footer>

      {emailPopup && <EmailPopup onClose={() => setEmailPopup(false)} />}
      {cookieBanner && <CookieBanner onClose={() => setCookieBanner(false)} />}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HOME PAGE, Cellulant-style layout
   1. Full-bleed hero with bg image
   2. Partner strip
   3. "Chase bold goals" dark section with image
   4. "Built for Africa" light section with image
   5. Stats / transformation section
   6. Collections / Payouts / Payment Services triptych
   7. Industry solutions
   8. Testimonial
   9. Developer section
   10. CTA
   ═══════════════════════════════════════════════════════════════ */

function HomePage({ onProduct, onStart }: { onProduct: (key: ProductKey) => void; onStart: () => void }) {
  return <>
    <HeroSection />
    <PartnerStrip />
    <BridgesSection />
    <BuiltForAfricaSection />
    <TransformationSection />
    <PaymentTriptych onProduct={onProduct} />
    <IndustrySolutions onProduct={onProduct} />
    <TestimonialSection />
    <DeveloperSection />
    <CtaSection />
  </>;
}

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-bg" style={{ backgroundImage: 'url(https://images.pexels.com/photos/5198284/pexels-photo-5198284.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400)' }} />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <div className="hero-text">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Seamless digital payments</div>
          <h1>Connecting the world<br />to Africa with <em>seamless<br />payments.</em></h1>
          <p className="hero-lede">Accelerate your business with trusted payment innovation. One platform, every payment method, built for the way Africa transacts.</p>
          <div className="hero-actions">
            <a className="button button-mint" href="#onboarding">Accelerate your business <ArrowRight size={17} /></a>
            <a className="play-link" href="#products"><span className="play-icon"><Play size={13} fill="currentColor" /></span> Explore our products</a>
          </div>
        </div>
      </div>
      <div className="scroll-cue"><span /> Scroll to explore</div>
    </section>
  );
}

function PartnerStrip() {
  return (
    <section className="partner-strip">
      <div className="container partner-inner">
        <span className="partner-label">Trusted by Market Leaders</span>
        <div className="partner-row">{partners.map((partner) => <span key={partner} className="partner-wordmark">{partner}</span>)}</div>
      </div>
    </section>
  );
}

function BridgesSection() {
  return (
    <section className="bridges-section">
      <div className="container bridges-grid">
        <Reveal className="bridges-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> Building bridges to prosperity</div>
          <h2>Chase bold goals.<br /><em>We'll power the payments<br />that get you there.</em></h2>
          <p>From a QR scan in Nairobi to an API call across East Africa, Mamlaka gives your business one clear way to collect, connect, and grow, with the trust and reliability Africa's market leaders rely on.</p>
          <a className="button button-dark" href="#onboarding">Talk to our team <ArrowRight size={16} /></a>
        </Reveal>
        <Reveal delay={100} className="bridges-image-wrap">
          <div className="bridges-image" style={{ backgroundImage: 'url(https://images.pexels.com/photos/11316617/pexels-photo-11316617.jpeg?auto=compress&cs=tinysrgb&h=650&w=940)' }} />
        </Reveal>
      </div>
    </section>
  );
}

function BuiltForAfricaSection() {
  return (
    <section className="built-africa-section">
      <div className="container built-africa-grid">
        <Reveal className="built-africa-image-wrap">
          <div className="built-africa-image" style={{ backgroundImage: 'url(https://images.pexels.com/photos/5835274/pexels-photo-5835274.jpeg?auto=compress&cs=tinysrgb&h=650&w=940)' }} />
        </Reveal>
        <Reveal delay={100} className="built-africa-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> Built for Africa, made for you</div>
          <h2>From M-PESA to <em>mastercard.</em></h2>
          <p>Every payment method your customers use, connected through one platform that understands the African market. We help ambitious businesses scale efficiently and securely across the continent.</p>
          <div className="built-africa-features">
            <span><Zap size={18} /> Fast settlement, no waiting</span>
            <span><ShieldCheck size={18} /> Secure on every transaction</span>
            <span><Users size={18} /> Support from real people</span>
            <span><Globe2 size={18} /> Built for Africa and beyond</span>
          </div>
          <a className="button button-primary" href="#products">See all products <ArrowRight size={16} /></a>
        </Reveal>
      </div>
    </section>
  );
}

function TransformationSection() {
  return (
    <section className="transformation-section" id="about">
      <div className="container">
        <Reveal>
          <div className="transformation-heading">
            <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> At the heart of Africa's economic transformation</div>
            <h2>We enable leading businesses to <em>scale efficiently and securely</em> across the continent.</h2>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="transformation-stats">
            <div><strong>1.5B+</strong><span>Annual transactions</span></div>
            <div><strong>200+</strong><span>Payment methods</span></div>
            <div><strong>24</strong><span>Countries</span></div>
            <div><strong>99.9%</strong><span>Platform uptime</span></div>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <p className="transformation-body">Mamlaka's robust and trusted technology smoothly processes millions of transactions daily and provides a single, simplified access point to multiple countries, licences, and partnerships.</p>
        </Reveal>
      </div>
    </section>
  );
}

function PaymentTriptych({ onProduct }: { onProduct: (key: ProductKey) => void }) {
  const pillars = [
    { tag: 'COLLECTIONS', title: 'Seamlessly collect payments across Africa', desc: 'Accept payments through mobile money, cards, QR codes, and payment links, all through one integration.', icon: Banknote, product: 'mobile-money' as ProductKey, image: 'https://images.pexels.com/photos/4226272/pexels-photo-4226272.jpeg?auto=compress&cs=tinysrgb&h=500&w=700' },
    { tag: 'PAYOUTS', title: 'Pay anyone, any method, anywhere', desc: 'Disburse funds across Africa to mobile money, bank accounts, and virtual cards with fast, reliable settlement.', icon: WalletCards, product: 'virtual-cards' as ProductKey, image: 'https://images.pexels.com/photos/5198284/pexels-photo-5198284.jpeg?auto=compress&cs=tinysrgb&h=500&w=700' },
    { tag: 'PAYMENT SERVICES', title: 'Technology beyond payment processing', desc: 'Build on a clean, developer-friendly API with webhooks, reconciliation, and real-time monitoring built in.', icon: Code2, product: 'api-integrations' as ProductKey, image: 'https://images.pexels.com/photos/8834116/pexels-photo-8834116.jpeg?auto=compress&cs=tinysrgb&h=500&w=700' },
  ];
  return (
    <section className="triptych-section">
      <div className="container">
        <Reveal>
          <div className="triptych-heading">
            <div className="eyebrow"><span className="eyebrow-dot" /> Reimagining payments, unlocking opportunities</div>
            <h2>Build stronger customer connections.<br /><em>Enter new markets with confidence.</em></h2>
          </div>
        </Reveal>
        <div className="triptych-grid">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.tag} delay={i * 100}>
                <button className="triptych-card" onClick={() => onProduct(pillar.product)}>
                  <div className="triptych-card-image" style={{ backgroundImage: `url(${pillar.image})` }}>
                    <div className="triptych-card-overlay" />
                    <span className="triptych-card-tag">{pillar.tag}</span>
                    <span className="triptych-card-icon"><Icon size={22} /></span>
                  </div>
                  <div className="triptych-card-body">
                    <h3>{pillar.title}</h3>
                    <p>{pillar.desc}</p>
                    <span className="triptych-card-link">Learn more <ArrowRight size={15} /></span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function IndustrySolutions({ onProduct }: { onProduct: (key: ProductKey) => void }) {
  const industries = [
    { name: 'Ecommerce', icon: Store, product: 'card-payments' as ProductKey, image: 'https://images.pexels.com/photos/6995252/pexels-photo-6995252.jpeg?auto=compress&cs=tinysrgb&h=400&w=600' },
    { name: 'Airlines', icon: Send, product: 'card-payments' as ProductKey, image: 'https://images.pexels.com/photos/17068518/pexels-photo-17068518.jpeg?auto=compress&cs=tinysrgb&h=400&w=600' },
    { name: 'Hospitality', icon: Users, product: 'mobile-money' as ProductKey, image: 'https://images.pexels.com/photos/14036251/pexels-photo-14036251.jpeg?auto=compress&cs=tinysrgb&h=400&w=600' },
    { name: 'Insurance', icon: ShieldCheck, product: 'pay-by-link' as ProductKey, image: 'https://images.pexels.com/photos/7734574/pexels-photo-7734574.jpeg?auto=compress&cs=tinysrgb&h=400&w=600' },
    { name: 'School', icon: BarChart3, product: 'mobile-money' as ProductKey, image: 'https://images.pexels.com/photos/36467885/pexels-photo-36467885.jpeg?auto=compress&cs=tinysrgb&h=400&w=600' },
    { name: 'Travel & Tourism', icon: Globe2, product: 'pay-by-link' as ProductKey, image: 'https://images.pexels.com/photos/16448674/pexels-photo-16448674.jpeg?auto=compress&cs=tinysrgb&h=400&w=600' },
  ];
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
    }
  };
  return (
    <section className="industry-solutions">
      <div className="container">
        <Reveal>
          <div className="industry-heading">
            <div>
              <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Fueling growth across diverse industries</div>
              <h2>Your industry moves fast.<br /><em>We help you move faster.</em></h2>
              <p className="industry-sub">Our payment solutions flex to your industry and fuel your ambitions.</p>
            </div>
            <div className="industry-actions">
              <a className="button button-mint" href="#products">View all industries <ArrowRight size={16} /></a>
              <a className="industry-outline-button" href="#onboarding">Get started with Mamlaka <ArrowRight size={16} /></a>
            </div>
          </div>
        </Reveal>
        <div className="industry-carousel-wrapper">
          <button className="industry-carousel-arrow industry-carousel-prev" onClick={() => scroll(-1)} aria-label="Scroll left"><ChevronLeft size={20} /></button>
          <div className="industry-carousel" ref={scrollRef}>
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <button key={industry.name} className="industry-image-card" onClick={() => onProduct(industry.product)}>
                  <div className="industry-image-card-photo" style={{ backgroundImage: `url(${industry.image})` }} />
                  <div className="industry-image-card-overlay" />
                  <span className="industry-image-card-icon"><Icon size={20} /></span>
                  <div className="industry-image-card-label">
                    <strong>{industry.name}</strong>
                    <span className="industry-image-card-arrow"><ArrowUpRight size={16} /></span>
                  </div>
                </button>
              );
            })}
          </div>
          <button className="industry-carousel-arrow industry-carousel-next" onClick={() => scroll(1)} aria-label="Scroll right"><ChevronRight size={20} /></button>
        </div>
      </div>
    </section>
  );
}

function TestimonialSection() {
  return (
    <section className="testimonial-section">
      <div className="container">
        <Reveal>
          <div className="testimonial-heading">
            <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> What our customers say about us</div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="testimonial-card">
            <div className="testimonial-quote-mark">"</div>
            <blockquote>"Mamlaka's payment system is seamless, reliable, and efficient. It has simplified our transactions, improved customer experience, and provided the flexibility we need. Highly recommended!"</blockquote>
            <div className="testimonial-author">
              <div className="testimonial-avatar">AW</div>
              <div><strong>Amina Wanjiku</strong><span>CEO, Wanjiku Retail Group</span></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function DeveloperSection() {
  return (
    <section className="developer-section">
      <div className="container developer-grid">
        <Reveal className="developer-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> Develop seamless payments, fast</div>
          <h2>Build with <em>one API.</em></h2>
          <p>Our platform lets you build a single access point to accept or make payments and connect to our global transactional alert ecosystem.</p>
          <ul className="developer-list">
            <li><Check size={16} /> Collect payments using any payment channel of choice</li>
            <li><Check size={16} /> Disburse funds across Africa to mobile money, bank, and more</li>
            <li><Check size={16} /> Send transactional alerts or regular messages</li>
          </ul>
          <div className="developer-actions">
            <a className="button button-primary" href="#onboarding">Start onboarding <ArrowRight size={16} /></a>
            <a className="arrow-link" href="#products">View documentation <ArrowRight size={15} /></a>
          </div>
        </Reveal>
        <Reveal delay={100} className="developer-visual">
          <div className="code-window">
            <div className="code-window-top">
              <span /><span /><span />
              <small>payment-api.ts</small>
            </div>
            <pre className="code-body"><code>{`import { Mamlaka } from '@mamlaka/sdk';

const client = new Mamlaka({
  apiKey: process.env.MAMLAKA_KEY,
  environment: 'sandbox',
});

// Collect a payment
const payment = await client.collections.create({
  amount: 5000,
  currency: 'KES',
  method: 'm-pesa',
  phone: '+254700000000',
});

// Disburse a payout
const payout = await client.payouts.create({
  amount: 12000,
  currency: 'KES',
  method: 'bank',
  account: '0123456789',
});`}</code></pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div className="cta-spark"><Sparkles size={22} /></div>
        <div>
          <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Together, we build bridges to prosperity</div>
          <h2>Ready to accelerate <em>your business?</em></h2>
          <p>Tell us what you're building. We'll show you a simpler way forward with trusted payment innovation.</p>
        </div>
        <a className="button button-mint" href="#onboarding">Start a conversation <ArrowRight size={17} /></a>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PRODUCTS PAGE
   ═══════════════════════════════════════════════════════════════ */

function ProductNavDropdown({ onProduct }: { onProduct: (key: ProductKey) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handler = (event: MouseEvent) => { if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);
  return <div className="nav-product-dropdown" ref={ref}>
    <button className="nav-product-trigger" onClick={() => setOpen(!open)}>Products <ChevronDown size={14} className={open ? 'nav-chevron-open' : ''} /></button>
    {open && <div className="nav-product-menu">{products.map((product) => { const Icon = product.icon; return <button key={product.key} onClick={() => { setOpen(false); onProduct(product.key); }}><span><Icon size={16} /></span><strong>{product.name}</strong><ArrowRight size={13} /></button>; })}</div>}
  </div>;
}

function ProductsPage({ onProduct, onStart }: { onProduct: (key: ProductKey) => void; onStart: () => void }) {
  return <>
    <section className="page-hero"><div className="container page-hero-inner"><div><div className="eyebrow"><span className="eyebrow-dot" /> Explore the platform</div><h1>One hub.<br /><em>Every way to pay.</em></h1><p>Purpose-built payment products for businesses ready to go further.</p></div><div className="page-hero-side"><span>07</span><small>ways to help<br />your business grow</small></div></div></section>
    <section className="products-overview">
      <div className="container">
        <Reveal><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> All products</div><h2>Choose your <em>payment flow.</em></h2></div></div></Reveal>
        <div className="products-grid-full">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <Reveal key={product.key} delay={index * 60}>
                <button className={`product-row-card ${product.color}`} onClick={() => onProduct(product.key)}>
                  <span className="product-icon"><Icon size={24} /></span>
                  <div className="row-card-body"><div className="row-card-eyebrow">{product.eyebrow}</div><h3>{product.name}</h3><p>{product.description}</p></div>
                  <ArrowRight size={18} className="row-card-arrow" />
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
    <section className="product-bottom-cta"><div className="container"><h2>Have a payment challenge?</h2><p>Let's find the right flow for your business.</p><button className="button button-primary" onClick={onStart}>Talk to our team <ArrowRight size={16} /></button></div></section>
  </>;
}

function ProductPage({ productKey, onProduct, onStart }: { productKey: ProductKey; onProduct: (key: ProductKey) => void; onStart: () => void }) {
  const product = products.find((item) => item.key === productKey) ?? products[0];
  const Icon = product.icon;
  const index = products.findIndex((item) => item.key === productKey);
  const changeProduct = (direction: number) => onProduct(products[(index + direction + products.length) % products.length].key);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [productKey]);

  return <>
    <section className="product-hero-image-section">
      <div className="product-hero-image" style={{ backgroundImage: `url(${product.image})` }}>
        <div className="product-hero-overlay" />
        <div className="container product-hero-content">
          <div className={`product-hero-badge ${product.color}`}><span className="product-icon"><Icon size={22} /></span></div>
          <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> {product.eyebrow}</div>
          <h1>{product.name}</h1>
          <p>{product.detail}</p>
          <a className="button button-mint" href="#onboarding">Start onboarding <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>

    <section className="how-it-works-section">
      <div className="container">
        <Reveal><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> Step by step</div><h2>How <em>{product.name}</em> works</h2></div></div></Reveal>
        <div className="steps-grid">
          {product.howItWorks.map((step, stepIndex) => (
            <Reveal key={step.title} delay={stepIndex * 100}>
              <div className="step-card"><span className="step-number">{String(stepIndex + 1).padStart(2, '0')}</span><h3>{step.title}</h3><p>{step.description}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="why-use-section">
      <div className="container">
        <Reveal><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> The Mamlaka advantage</div><h2>Why use Mamlaka <em>{product.name}</em></h2></div></div></Reveal>
        <div className="benefits-grid">
          {product.benefits.map((benefit, bIndex) => {
            const BenefitIcon = benefit.icon;
            return (
              <Reveal key={benefit.title} delay={bIndex * 80}>
                <div className="benefit-card"><span className="benefit-icon"><BenefitIcon size={20} /></span><h3>{benefit.title}</h3><p>{benefit.description}</p></div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>

    <section className="audience-benefits-section">
      <div className="container">
        <Reveal><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> Who benefits</div><h2>Benefits for <em>every kind of business.</em></h2></div></div></Reveal>
        <div className="audience-grid">
          {product.audienceBenefits.map((audience, aIndex) => {
            const AudienceIcon = audience.icon;
            return (
              <Reveal key={audience.audience} delay={aIndex * 100}>
                <div className="audience-card">
                  <div className="audience-header"><span className="audience-icon"><AudienceIcon size={20} /></span><h3>{audience.audience}</h3></div>
                  <ul className="audience-benefits-list">
                    {audience.benefits.map((b) => <li key={b}><Check size={15} /> {b}</li>)}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>

    <section className="product-stats-band"><div className="container stats-grid">{product.stats.map((stat) => <div className="stat-item" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div></section>

    <section className="use-cases-section">
      <div className="container">
        <Reveal><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> Built for your world</div><h2>Who <em>{product.name}</em> is for</h2></div></div></Reveal>
        <Reveal delay={100}><div className="use-cases-grid">{product.useCases.map((useCase) => <div className="use-case-chip" key={useCase}><Check size={16} />{useCase}</div>)}</div></Reveal>
      </div>
    </section>

    <ProductContactSection product={product} />

    <section className="product-nav-section">
      <div className="container product-nav-inner">
        <button className="product-nav-btn" onClick={() => changeProduct(-1)}><ChevronLeft size={18} /> Previous product</button>
        <span>{String(index + 1).padStart(2, '0')} / 07</span>
        <button className="product-nav-btn" onClick={() => changeProduct(1)}>Next product <ChevronRight size={18} /></button>
      </div>
    </section>
  </>;
}

function ProductContactSection({ product }: { product: Product }) {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSent(true); };
  return <section className="product-contact-section" id="product-contact"><div className="container product-contact-grid"><div className="contact-copy"><div className="eyebrow"><span className="eyebrow-dot" /> Start onboarding</div><h2>Get started with <em>{product.name}</em></h2><p>Tell us about your business and we will connect you with a Mamlaka specialist who knows {product.name.toLowerCase()} inside out.</p><div className="contact-options"><span><MessageCircle size={17} /> Talk to a real person on our team</span><span><Clock3 size={17} /> A response within one business day</span><span><ShieldCheck size={17} /> Your details stay private and secure</span></div></div><div className="contact-form-card">{sent ? <div className="success-state"><span className="success-icon"><Check /></span><h2>We have got it.</h2><p>Thanks for your interest in {product.name}. Someone from our team will be in touch soon.</p><a className="arrow-link" href="#home">Back to home <ArrowRight size={16} /></a></div> : <form onSubmit={submit}><div className="form-heading"><span>01</span><h2>Tell us about you.</h2></div><label>Your name<input required placeholder="e.g. Amina Wanjiku" /></label><label>Work email<input required type="email" placeholder="you@company.com" /></label><label>Company name<input required placeholder="Your business name" /></label><label>Anything else? <span className="optional">Optional</span><textarea placeholder="Tell us what you are building..." rows={3} /></label><button className="button button-primary form-submit" type="submit">Send enquiry <ArrowRight size={16} /></button><small className="form-note">By submitting, you agree to our privacy policy.</small></form>}</div></div></section>;
}

/* ═══════════════════════════════════════════════════════════════
   ABOUT PAGE
   ═══════════════════════════════════════════════════════════════ */

function AboutPage({ onStart }: { onStart: () => void }) {
  return <>
    <section className="page-hero short"><div className="container page-hero-inner"><div><div className="eyebrow"><span className="eyebrow-dot" /> Our story</div><h1>About <em>Mamlaka.</em></h1><p>Building Kenya's payment infrastructure, one transaction at a time.</p></div></div></section>
    <section className="about-section">
      <div className="container">
        <Reveal><div className="about-image-banner" style={{ backgroundImage: 'url(https://images.pexels.com/photos/5239818/pexels-photo-5239818.jpeg?auto=compress&cs=tinysrgb&h=650&w=940)' }} /></Reveal>
        <Reveal delay={100}><div className="about-content"><h2>We believe payments should be <em>simple.</em></h2><p>Mamlaka Hub & Spoke was founded to give Kenyan businesses a payment platform that understands the local market, from M-PESA to international cards, from market stalls to enterprise platforms. We connect every way to pay through one trusted hub.</p><p>Our team has built and scaled payment systems across East Africa. We know the challenges businesses face, and we design every product to solve them.</p></div></Reveal>
        <Reveal delay={150}><div className="about-values">
          <div className="about-value"><span className="benefit-icon"><ShieldCheck size={20} /></span><h3>Trust</h3><p>Security and reliability in every transaction.</p></div>
          <div className="about-value"><span className="benefit-icon"><Zap size={20} /></span><h3>Speed</h3><p>Fast settlement and instant payment confirmation.</p></div>
          <div className="about-value"><span className="benefit-icon"><Users size={20} /></span><h3>People</h3><p>Real support from people who understand your business.</p></div>
        </div></Reveal>
        <Reveal delay={200}><div className="about-cta"><a className="button button-primary" href="#onboarding">Start onboarding <ArrowRight size={16} /></a></div></Reveal>
      </div>
    </section>
  </>;
}

/* ═══════════════════════════════════════════════════════════════
   FAQ PAGE
   ═══════════════════════════════════════════════════════════════ */

function FaqPage({ onStart }: { onStart: () => void }) {
  const [open, setOpen] = useState<number | null>(0);
  return <>
    <section className="page-hero short faq-hero">
      <div className="faq-hero-image" style={{ backgroundImage: 'url(https://images.pexels.com/photos/8867198/pexels-photo-8867198.jpeg?auto=compress&cs=tinysrgb&h=650&w=940)' }} />
      <div className="page-hero-overlay" />
      <div className="container page-hero-inner">
        <div><div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> We're here to help</div><h1>Questions?<br /><em>Let's talk.</em></h1><p>Everything you need to know before your next move.</p></div>
      </div>
    </section>
    <section className="faq-section">
      <div className="container faq-grid">
        <div className="faq-aside"><span className="sidebar-label">Frequently asked</span><h2>Clear answers.<br /><em>Fewer unknowns.</em></h2><p>Can't find what you're looking for? Our team is only a message away.</p><button className="arrow-link" onClick={onStart}>Ask our team <ArrowRight size={16} /></button></div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <div className={`faq-item ${open === index ? 'open' : ''}`} key={question}>
              <button onClick={() => setOpen(open === index ? null : index)}><span>{question}</span>{open === index ? <X size={18} /> : <PlusIcon />}</button>
              {open === index && <p>{answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  </>;
}

function PlusIcon() { return <span className="plus-icon"><span /><span /></span>; }

/* ═══════════════════════════════════════════════════════════════
   POLICY PAGE
   ═══════════════════════════════════════════════════════════════ */

function PolicyPage() {
  return <>
    <section className="page-hero short policy-hero">
      <div className="policy-hero-image" style={{ backgroundImage: 'url(https://images.pexels.com/photos/11391947/pexels-photo-11391947.jpeg?auto=compress&cs=tinysrgb&h=650&w=940)' }} />
      <div className="page-hero-overlay" />
      <div className="container page-hero-inner">
        <div><div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Trust is the foundation</div><h1>Our policies,<br /><em>plainly put.</em></h1><p>How we protect the people and businesses that trust us.</p></div>
      </div>
    </section>
    <section className="policy-section">
      <div className="container policy-grid">
        <aside className="policy-nav"><span className="sidebar-label">On this page</span><a className="active" href="#privacy">Privacy policy</a><a href="#terms">Terms of service</a><a href="#security">Security</a><small>Last updated<br />August 2024</small></aside>
        <div className="policy-content">
          <article id="privacy"><span className="article-number">01</span><h2>Privacy policy</h2><p>Your privacy matters. This policy explains the information we collect, why we collect it, and the choices you have when using Mamlaka Hub & Spoke.</p><h3>What we collect</h3><p>We collect information you provide when you contact us, onboard your business, or use our services. This can include your name, business details, contact information, and payment-related information needed to provide a secure service.</p><h3>How we use it</h3><p>We use information to provide and improve our services, communicate with you, prevent fraud, and meet our legal obligations. We do not sell your personal information.</p></article>
          <article id="terms"><span className="article-number">02</span><h2>Terms of service</h2><p>By using Mamlaka services, you agree to use them lawfully, provide accurate information, and keep account access secure. Specific product terms may apply to different payment methods.</p></article>
          <article id="security"><span className="article-number">03</span><h2>Security</h2><p>We treat security as an ongoing practice. We use controlled access, encrypted connections, monitoring, and operational processes designed to help protect customer and payment information.</p></article>
        </div>
      </div>
    </section>
  </>;
}

/* ═══════════════════════════════════════════════════════════════
   ONBOARDING PAGE
   ═══════════════════════════════════════════════════════════════ */

function OnboardingPage() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSent(true); };
  return <section className="onboarding-page"><div className="container onboarding-grid"><div className="onboarding-copy"><div className="eyebrow"><span className="eyebrow-dot" /> Let's build what's next</div><h1>Start your <em>onboarding.</em></h1><p>Tell us a little about your business and we'll connect you with the right Mamlaka specialist.</p><div className="onboarding-notes"><span><Clock3 size={17} /> A response within one business day</span><span><Users size={17} /> A real person on the other side</span><span><ShieldCheck size={17} /> Your details stay private</span></div></div><div className="onboarding-card">{sent ? <div className="success-state"><span className="success-icon"><Check /></span><h2>We've got it.</h2><p>Thanks for reaching out. Someone from our team will be in touch soon.</p><a className="arrow-link" href="#home">Back to home <ArrowRight size={16} /></a></div> : <form onSubmit={submit}><div className="form-heading"><span>01</span><h2>Tell us about you.</h2></div><label>Your name<input required placeholder="e.g. Amina Wanjiku" /></label><label>Work email<input required type="email" placeholder="you@company.com" /></label><label>Company name<input required placeholder="Your business name" /></label><label>What can we help with?<select defaultValue=""><option value="" disabled>Select a product</option>{products.map((product) => <option key={product.key}>{product.name}</option>)}<option>Something else</option></select></label><label>Anything else? <span className="optional">Optional</span><textarea placeholder="Tell us what you're building..." rows={3} /></label><button className="button button-primary form-submit" type="submit">Send enquiry <ArrowRight size={16} /></button><small className="form-note">By submitting, you agree to our privacy policy.</small></form>}</div></div></section>;
}

/* ═══════════════════════════════════════════════════════════════
   BLOG PAGE
   ═══════════════════════════════════════════════════════════════ */

function BlogPage({ onPost }: { onPost: (slug: string) => void }) {
  const [featured, ...rest] = blogPosts;
  return <>
    <section className="page-hero short blog-hero">
      <div className="blog-hero-image" style={{ backgroundImage: 'url(https://images.pexels.com/photos/6694563/pexels-photo-6694563.jpeg?auto=compress&cs=tinysrgb&h=650&w=940)' }} />
      <div className="page-hero-overlay" />
      <div className="container page-hero-inner">
        <div><div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Insights and ideas</div><h1>The Mamlaka<br /><em>blog.</em></h1><p>Thinking on payments, commerce, and building for Africa.</p></div>
      </div>
    </section>
    <section className="blog-section">
      <div className="container">
        <Reveal>
          <button className="blog-featured-card" onClick={() => onPost(featured.slug)}>
            <div className="blog-featured-image" style={{ backgroundImage: `url(${featured.image})` }} />
            <div className="blog-featured-body">
              <span className="blog-category">{featured.category}</span>
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <div className="blog-meta"><span>{featured.author}</span><span>{featured.date}</span><span>{featured.readTime}</span></div>
              <span className="blog-read-more">Read article <ArrowRight size={15} /></span>
            </div>
          </button>
        </Reveal>
        <div className="blog-list-heading">
          <div className="eyebrow"><span className="eyebrow-dot" /> More articles</div>
        </div>
        <div className="blog-grid">
          {rest.map((post, index) => (
            <Reveal key={post.slug} delay={index * 80}>
              <button className="blog-card" onClick={() => onPost(post.slug)}>
                <div className="blog-card-image" style={{ backgroundImage: `url(${post.image})` }}>
                  <span className="blog-category blog-category-overlay">{post.category}</span>
                </div>
                <div className="blog-card-body">
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="blog-meta"><span>{post.author}</span><span>{post.readTime}</span></div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  </>;
}

function BlogPostPage({ slug, onBack, onPost }: { slug: string; onBack: () => void; onPost: (slug: string) => void }) {
  const post = blogPosts.find((p) => p.slug === slug) ?? blogPosts[0];
  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [slug]);
  return <>
    <section className="blog-post-hero">
      <div className="blog-post-hero-image" style={{ backgroundImage: `url(${post.image})` }} />
      <div className="blog-post-hero-overlay" />
      <div className="container blog-post-hero-content">
        <button className="blog-back-btn" onClick={onBack}><ChevronLeft size={16} /> Back to blog</button>
        <span className="blog-category blog-category-light">{post.category}</span>
        <h1>{post.title}</h1>
        <div className="blog-meta blog-meta-light"><span>{post.author}</span><span>{post.date}</span><span>{post.readTime}</span></div>
      </div>
    </section>
    <section className="blog-post-section">
      <div className="container blog-post-container">
        <div className="blog-post-content">
          <p className="blog-post-lede">{post.excerpt}</p>
          {post.content.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
        </div>
        <aside className="blog-post-aside">
          <div className="blog-author-card">
            <div className="blog-author-avatar">{post.author.split(' ').map((n) => n[0]).join('')}</div>
            <div><strong>{post.author}</strong><span>Mamlaka Hub & Spoke</span></div>
          </div>
          <div className="blog-share-card">
            <span className="sidebar-label">Share this article</span>
            <div className="blog-share-buttons">
              <button aria-label="Share on WhatsApp"><MessageCircle size={18} /></button>
              <button aria-label="Share via email"><Send size={18} /></button>
              <button aria-label="Copy link"><ArrowUpRight size={18} /></button>
            </div>
          </div>
        </aside>
      </div>
    </section>
    <section className="blog-related-section">
      <div className="container">
        <Reveal><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> Keep reading</div><h2>Related <em>articles.</em></h2></div></div></Reveal>
        <div className="blog-grid">
          {related.map((post, index) => (
            <Reveal key={post.slug} delay={index * 80}>
              <button className="blog-card" onClick={() => onPost(post.slug)}>
                <div className="blog-card-image" style={{ backgroundImage: `url(${post.image})` }}>
                  <span className="blog-category blog-category-overlay">{post.category}</span>
                </div>
                <div className="blog-card-body">
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="blog-meta"><span>{post.author}</span><span>{post.readTime}</span></div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  </>;
}

/* ═══════════════════════════════════════════════════════════════
   EMAIL POPUP & COOKIE BANNER
   ═══════════════════════════════════════════════════════════════ */

function EmailPopup({ onClose }: { onClose: () => void }) {
  const [joined, setJoined] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setJoined(true); };
  return <div className="popup-backdrop" role="dialog" aria-modal="true"><div className="email-popup email-popup-large"><button className="popup-close" onClick={onClose} aria-label="Close popup"><X size={18} /></button>{joined ? <div className="popup-success"><span className="success-icon"><Check /></span><h3>You're on the list.</h3><p>We'll keep you in the loop with useful things, not noise.</p><button className="arrow-link" onClick={onClose}>Close <X size={15} /></button></div> : <><div className="popup-image" style={{ backgroundImage: 'url(https://images.pexels.com/photos/7970843/pexels-photo-7970843.jpeg?auto=compress&cs=tinysrgb&h=650&w=940)' }}><div className="popup-image-caption"><span><Sparkles size={16} /></span> The Mamlaka brief</div></div><div className="popup-content"><div className="eyebrow"><span className="eyebrow-dot" /> Good ideas, in your inbox</div><h3>Keep your business <em>moving.</em></h3><p>Payments news, product drops, and practical ways to move your business forward.</p><form onSubmit={submit}><input required type="email" placeholder="Your email address" /><button aria-label="Subscribe"><ArrowRight size={18} /></button></form><small>No spam. Just the good stuff.</small></div></>}</div></div>;
}

function CookieBanner({ onClose }: { onClose: () => void }) {
  return <div className="cookie-banner"><div className="cookie-copy"><span className="cookie-icon"><ShieldCheck size={17} /></span><div><strong>We use cookies</strong><p>We use cookies to improve your experience and understand how our site is used. You can choose to accept or decline.</p></div></div><div className="cookie-actions"><button className="cookie-decline" onClick={onClose}>Decline</button><button className="button button-primary cookie-accept" onClick={onClose}>Accept cookies <Check size={15} /></button></div></div>;
}

export default App;
