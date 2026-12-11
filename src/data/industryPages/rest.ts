import { BarChart3, Globe2, Send, ShieldCheck, Users } from 'lucide-react';
import type { IndustryPageData } from '../industryPageModel';

export const otherIndustries: IndustryPageData[] = [
  {
    key: 'airlines',
    name: 'Airlines',
    icon: Send,
    image:
      'https://images.pexels.com/photos/17068518/pexels-photo-17068518.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    visuals: {
      productGallery: [
        'https://images.pexels.com/photos/912050/pexels-photo-912050.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
        'https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
        'https://images.pexels.com/photos/46148/aircraft-jet-landing-cloud-46148.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
      ],
      ops: 'https://images.pexels.com/photos/62623/wing-plane-flying-airplane-62623.jpeg?auto=compress&cs=tinysrgb&h=700&w=1000',
    },
    productSectionTitle: 'Your airline payment stack',
    productSectionLede:
      'GDS, direct channels, ancillaries, and refunds, hub products aligned to ticketing and revenue accounting.',
    ctaStackHint: 'IBE, GDS, DCS, and revenue management systems',
    heroEyebrow: 'Airlines & aviation',
    heroTitle: 'Bookings at scale.',
    heroTitleAccent: 'Refunds you can audit.',
    heroLede:
      'Carriers, agencies, and aviation partners need card rails that survive promo peaks, change fees that collect cleanly, and refund records finance can defend.',
    heroStats: [
      { value: 'Peak ready', label: 'High-volume windows' },
      { value: 'API-first', label: 'Booking engines' },
      { value: 'Traceable', label: 'Refund & change fees' },
    ],
    audienceHeadline: 'For airlines and travel sellers',
    audienceBody:
      'Ticketing teams, revenue management, and finance share one hub for collections, ancillaries, and agency flows across East Africa and partner markets.',
    personas: [
      { role: 'Revenue / digital', goal: 'Keep checkout up during fare wars and holiday peaks.' },
      { role: 'Contact center', goal: 'Explain payment and refund status with one system of record.' },
      { role: 'Finance', goal: 'Settlement files that tie to PNR or booking references.' },
      { role: 'IT', goal: 'APIs into existing reservation and payment orchestration layers.' },
    ],
    challenges: [
      {
        title: 'Surge traffic',
        body: 'Short sales windows spike authorizations and timeouts.',
        impact: 'Lost seats when checkout fails silently.',
        solution: {
          title: 'Capacity built for peaks',
          body: 'Card rails and monitoring tuned for promo windows, failed auths surface in the dashboard before inventory locks incorrectly.',
        },
      },
      {
        title: 'Schedule changes',
        body: 'Reissues and refunds must be tied to the original ticket payment.',
        impact: 'Customer trust and audit risk.',
        solution: {
          title: 'Refund lineage on the ticket',
          body: 'Every change fee and refund references the original auth so contact center and finance tell one story.',
        },
      },
      {
        title: 'Agency settlements',
        body: 'Commissions and interline partners need predictable payout timing.',
        impact: 'Partner disputes and delayed reporting.',
        solution: {
          title: 'Partner references on payouts',
          body: 'API and virtual-card controls route agency and partner movements with booking IDs finance can audit.',
        },
      },
    ],
    workflowTitle: 'Ticket sale to settlement',
    workflowLede: 'How payments move from booking to finance on the hub.',
    workflowSteps: [
      { title: 'Authorize at book', description: 'Card or link payment tied to booking reference at checkout or agency portal.' },
      { title: 'Capture or adjust', description: 'Capture on ticket issue; partial captures for changes where applicable.' },
      { title: 'Notify ops', description: 'Webhooks or dashboard status for failed payments before seat release.' },
      { title: 'Settle & report', description: 'Batch settlements mapped to booking IDs for finance and partners.' },
    ],
    productFits: [
      {
        productKey: 'card-payments',
        title: 'Card payments',
        summary: 'Card acceptance for web, agency, and corporate booking channels.',
        bullets: ['Authorization/capture aligned to ticketing', 'Refunds linked to original auth', 'Support-friendly decline messaging'],
      },
      {
        productKey: 'api-integrations',
        title: 'API & webhooks',
        summary: 'Embed pay and refund into reservation and OTA flows.',
        bullets: ['Booking reference on every call', 'Event-driven status for ops', 'Sandbox for release testing'],
      },
      {
        productKey: 'pay-by-link',
        title: 'Pay by link',
        summary: 'Collect change fees, ancillaries, or offline agency payments.',
        bullets: ['Share by SMS or email', 'Card + wallet on one link', 'Expiry and reminder friendly'],
      },
      {
        productKey: 'virtual-cards',
        title: 'Virtual cards',
        summary: 'Controlled spend for GDS fees, tools, and partner settlements.',
        bullets: ['Limits per department', 'Separate from passenger collections', 'Export for audit'],
      },
    ],
    opsTitle: 'Audit-ready operations',
    opsBody: 'Airline finance needs every refund and fee traceable to a booking. The hub keeps references consistent from sale to settlement.',
    opsBullets: ['Booking-level transaction history', 'Refund lineage on original payments', 'Exports for regulatory and partner reporting', 'Access controls for agency vs HQ teams'],
    scenarios: [
      {
        title: 'Promo fare day',
        image:
          'https://images.pexels.com/photos/912050/pexels-photo-912050.jpeg?auto=compress&cs=tinysrgb&h=720&w=960',
        body:
          'A promo fare day is a limited-time sale when search and booking traffic spikes and authorizations fail if rails or checkout cannot keep up. Seats must not be held on failed payments, and revenue needs visibility before inventory locks. Mamlaka surfaces failed auths against the PNR in the dashboard and via webhooks so ops releases seats only when payment succeeds.',
      },
      {
        title: 'Disruption refunds',
        image:
          'https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg?auto=compress&cs=tinysrgb&h=720&w=960',
        body:
          'Disruption refunds are passenger credits or card reversals owed when flights cancel or rebook, and each must tie back to the original ticket payment for audit and customer service. Manual card files per PNR slow contact centers and finance. The hub initiates refunds from the original transaction record with status per booking reference so support and accounting share one thread.',
      },
    ],
    faqs: [
      { question: 'Can agencies pay through the same hub?', answer: 'Yes, links and API flows can carry agency and booking references for shared reconciliation.' },
      { question: 'How are refunds handled?', answer: 'Refunds reference the original transaction so finance and support see a single thread per ticket.' },
    ],
  },
  {
    key: 'hospitality',
    name: 'Hospitality',
    icon: Users,
    image:
      'https://images.pexels.com/photos/14036251/pexels-photo-14036251.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    visuals: {
      productGallery: [
        'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
        'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
        'https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
      ],
      ops: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&h=700&w=1000',
    },
    productSectionTitle: 'Your hospitality payment stack',
    productSectionLede:
      'Front desk, OTA deposits, events, and F&B, pay at property and pre-auth flows for guest journeys.',
    ctaStackHint: 'PMS, channel managers, POS, and booking engines',
    heroEyebrow: 'Hotels & venues',
    heroTitle: 'Guest pay at the desk,',
    heroTitleAccent: 'by QR, or before arrival.',
    heroLede:
      'Properties collect deposits, room charges, F&B, and events, often mixing mobile money, cards, and payment links for remote guests.',
    heroStats: [
      { value: 'Desk + remote', label: 'One hub' },
      { value: 'QR ready', label: 'On-property pay' },
      { value: 'Night audit', label: 'Clear batches' },
    ],
    audienceHeadline: 'For hotels, lodges, and venues',
    audienceBody:
      'Front office, F&B, and finance stop juggling separate apps for M-PESA, cards, and invoice links.',
    personas: [
      { role: 'Front office', goal: 'Fast check-in pay without training on three terminals.' },
      { role: 'F&B / events', goal: 'QR and mobile money at bar and banquet.' },
      { role: 'Finance', goal: 'Night audit with method and folio references aligned.' },
      { role: 'Reservations', goal: 'Deposit links before guest arrival.' },
    ],
    challenges: [
      {
        title: 'Split payment moments',
        body: 'Deposit online, balance at desk, extras at restaurant, different tools.',
        impact: 'Guest friction and posting errors.',
        solution: {
          title: 'One hub across the stay',
          body: 'Pay-by-link for deposits, M-PESA and cards at desk, QR at outlets, same folio reference throughout.',
        },
      },
      {
        title: 'International guests',
        body: 'Cards expected; locals prefer mobile money.',
        impact: 'Two reconciliation paths.',
        solution: {
          title: 'Cards and wallets together',
          body: 'Guests pay the way they expect; finance exports one settlement view by method and business date.',
        },
      },
      {
        title: 'Staff turnover',
        body: 'Complex POS training slows service.',
        impact: 'Queues at peak check-in.',
        solution: {
          title: 'Simple staff flows',
          body: 'Consistent QR and mobile-money steps with instant confirmation, less memorizing multiple terminal apps.',
        },
      },
    ],
    workflowTitle: 'Guest journey payments',
    workflowLede: 'From booking deposit to checkout settlement.',
    workflowSteps: [
      { title: 'Deposit link', description: 'Send pay-by-link with reservation ID for pre-arrival guarantee.' },
      { title: 'Check-in', description: 'Collect balance via M-PESA, card, or QR at desk with folio reference.' },
      { title: 'On-property', description: 'QR at outlets posts to the same merchant account with clear labels.' },
      { title: 'Close folio', description: 'Finance reconciles methods against PMS export using shared references.' },
    ],
    productFits: [
      {
        productKey: 'mobile-money',
        title: 'Mobile money',
        summary: 'M-PESA and Airtel at reception and events.',
        bullets: ['Guest-friendly STK flows', 'Reference tied to folio or room', 'Same dashboard as other methods'],
      },
      {
        productKey: 'qr-payments',
        title: 'Pay with QR',
        summary: 'Scan-to-pay at pool bar, spa, and conference breakouts.',
        bullets: ['No extra hardware where phones suffice', 'Staff see confirmation instantly', 'Reconciliation by outlet tag'],
      },
      {
        productKey: 'card-payments',
        title: 'Card payments',
        summary: 'International cards at front desk and POS.',
        bullets: ['Chip and online card where supported', 'Refunds to folio line items', 'Support sees auth vs capture state'],
      },
      {
        productKey: 'pay-by-link',
        title: 'Pay by link',
        summary: 'Deposits, group blocks, and corporate billing.',
        bullets: ['Email before arrival', 'Partial payments for events', 'Track unpaid balances'],
      },
    ],
    opsTitle: 'Night audit without guesswork',
    opsBody: 'Finance matches PMS folios to hub transactions by reference and business date.',
    opsBullets: ['Daily settlement by method', 'Folio or reservation ID on transactions', 'Refund trail for no-shows and adjustments', 'Property-level reporting for groups'],
    scenarios: [
      {
        title: 'Conference block',
        image:
          'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&h=720&w=960',
        body:
          'A conference block is a group room and event package sold to an organiser under one master folio, while individual guests still spend on incidentals at the property. Finance needs the organiser deposit on a master reference and separate capture for bar, spa, or laundry without mixing ledgers. A master pay link for the block plus QR or desk payments for incidentals all reconcile in the hub against reservation IDs your PMS export expects.',
      },
      {
        title: 'Safari lodge remote pay',
        image:
          'https://images.pexels.com/photos/1179225/pexels-photo-1179225.jpeg?auto=compress&cs=tinysrgb&h=720&w=960',
        body:
          'Safari lodge remote pay is when a guest books from abroad and must pay a deposit before arrival, often by card, then settles the balance on local mobile money at camp where card terminals are unreliable. Without one reference across both steps, front desk cannot see what is already paid. Deposit links for international cards and M-PESA at check-in share the same booking ID in Mamlaka so the folio reflects funded status before keys are issued.',
      },
    ],
    faqs: [
      { question: 'Can we use QR without new POS hardware?', answer: 'Yes, QR flows work with printed codes and staff verification on the hub dashboard.' },
      { question: 'How do deposits show on the folio?', answer: 'Use reservation references on links and desk payments so finance maps to PMS exports.' },
    ],
  },
  {
    key: 'insurance',
    name: 'Insurance',
    icon: ShieldCheck,
    image:
      'https://images.pexels.com/photos/7734574/pexels-photo-7734574.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    visuals: {
      productGallery: [
        'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
        'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
        'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
      ],
      ops: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&h=700&w=1000',
    },
    productSectionTitle: 'Your insurance payment stack',
    productSectionLede:
      'Premium collection, renewals, and agent float, recurring and one-off payments tied to policy lifecycle.',
    ctaStackHint: 'policy admin, agency portals, and bancassurance channels',
    heroEyebrow: 'Insurance',
    heroTitle: 'Premiums in.',
    heroTitleAccent: 'Claims out. Records intact.',
    heroLede:
      'Insurers and brokers collect recurring premiums, mid-term adjustments, and disburse claims with regulators and policyholders watching every step.',
    heroStats: [
      { value: 'Recurring', label: 'Premium cycles' },
      { value: 'Compliant', label: 'Audit trails' },
      { value: 'Multi-channel', label: 'Agent & digital' },
    ],
    audienceHeadline: 'For insurers, brokers, and MGAs',
    audienceBody:
      'Premium collection and claims disbursement on rails that agents and customers already trust, with reporting finance can stand behind.',
    personas: [
      { role: 'Underwriting ops', goal: 'Bind cover only when premium status is confirmed.' },
      { role: 'Agency network', goal: 'Simple pay links and mobile money for walk-in clients.' },
      { role: 'Claims', goal: 'Traceable outbound payments with beneficiary references.' },
      { role: 'Compliance', goal: 'Immutable history from quote to settlement.' },
    ],
    challenges: [
      {
        title: 'Premium leakage',
        body: 'Lapsed policies when reminders and pay methods fragment.',
        impact: 'Revenue and cover gaps.',
        solution: {
          title: 'Renewal links + M-PESA',
          body: 'Policy-number references on links and mobile money with reminders, bind when premium clears via webhook.',
        },
      },
      {
        title: 'Claims speed',
        body: 'Beneficiaries expect mobile money or bank payout quickly.',
        impact: 'NPS and regulatory scrutiny.',
        solution: {
          title: 'Traceable claim payouts',
          body: 'Outbound payments recorded against claim IDs with status your team and regulators can follow.',
        },
      },
      {
        title: 'Agent reconciliation',
        body: 'Many agents, many methods, one head office view.',
        impact: 'Delayed commission and bordereaux.',
        solution: {
          title: 'Agent tags on every premium',
          body: 'Head office rolls up collections by agency reference for commission and bordereaux cycles.',
        },
      },
    ],
    workflowTitle: 'Policy to payout',
    workflowLede: 'Premium in, claim out, same hub visibility.',
    workflowSteps: [
      { title: 'Quote & bind', description: 'Payment link or portal pay with policy number reference.' },
      { title: 'Renewal cycle', description: 'Automated reminders with mobile money and card options.' },
      { title: 'Adjustments', description: 'Top-up links for endorsements with audit trail.' },
      { title: 'Claim disbursement', description: 'Outbound payment recorded against claim ID.' },
    ],
    productFits: [
      {
        productKey: 'pay-by-link',
        title: 'Pay by link',
        summary: 'Renewals, endorsements, and agent-assisted sales.',
        bullets: ['Policy number in reference field', 'Reminders for unpaid links', 'Card and wallet on one URL'],
      },
      {
        productKey: 'mobile-money',
        title: 'Mobile money',
        summary: 'Mass-market premium collection.',
        bullets: ['STK for quick renewal', 'Matches payer to policy when referenced', 'Dashboard for agent offices'],
      },
      {
        productKey: 'api-integrations',
        title: 'API & webhooks',
        summary: 'Embed pay in customer and agent portals.',
        bullets: ['Bind cover on webhook success', 'Idempotent payment creation', 'Sandbox for UAT with core policy admin'],
      },
      {
        productKey: 'card-payments',
        title: 'Card payments',
        summary: 'Corporate and diaspora policyholders.',
        bullets: ['Higher-ticket annual premiums', 'Refunds for cancellations tied to policy', 'Export for finance close'],
      },
    ],
    opsTitle: 'Compliance-friendly records',
    opsBody: 'Every premium and claim movement carries references your core systems and auditors expect.',
    opsBullets: ['Policy and claim IDs on transactions', 'Separate views for agency vs direct', 'Retention aligned to regulatory needs', 'Refund and reversal history preserved'],
    scenarios: [
      {
        title: 'Annual renewal campaign',
        image:
          'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&h=720&w=960',
        body:
          'An annual renewal campaign is a timed outreach when policies come up for renewal and each policyholder owes a specific premium amount. Ops must see who paid, who is partial, and who still needs a reminder without merging SMS and bank lists. Bulk pay links carry policy numbers and exact amounts; the hub dashboard shows unpaid cohorts daily and exports tie premium to policy ID for finance.',
      },
      {
        title: 'Micro-insurance mobile',
        image:
          'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&h=720&w=960',
        body:
          'Micro-insurance mobile covers small, frequent premiums collected on M-PESA or wallet rails where customers expect instant confirmation and cover to start when money moves. Manual reconciliation between telco messages and policy admin breaks at scale. Low-ticket mobile money renewals fire a webhook on success so your policy system can bind or extend cover automatically from the same transaction record.',
      },
    ],
    faqs: [
      { question: 'Can bind be automated on payment?', answer: 'Yes, APIs and webhooks let policy admin systems update status when premium clears.' },
      { question: 'Do you support agent float reconciliation?', answer: 'Agent references on transactions roll up to head-office reporting for commission cycles.' },
    ],
  },
  {
    key: 'school',
    name: 'School',
    icon: BarChart3,
    image:
      'https://images.pexels.com/photos/36467885/pexels-photo-36467885.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    visuals: {
      productGallery: [
        'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
        'https://images.pexels.com/photos/8199562/pexels-photo-8199562.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
        'https://images.pexels.com/photos/8199563/pexels-photo-8199563.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
      ],
      ops: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&h=700&w=1000',
    },
    productSectionTitle: 'Your school fees payment stack',
    productSectionLede:
      'Term fees, transport, and activities, M-PESA and bank rails parents already use, with reconciliation for bursars.',
    ctaStackHint: 'SIS, fee portals, and parent communication apps',
    heroEyebrow: 'Schools & education',
    heroTitle: 'Fees parents already know how to pay.',
    heroTitleAccent: 'Registers bursars can trust.',
    heroLede:
      'Term fees, transport, trips, and activities, guardians pay by phone; bursars need every shilling matched to the right student.',
    heroStats: [
      { value: 'M-PESA', label: 'Guardian-first' },
      { value: 'Per student', label: 'Structured refs' },
      { value: 'Term close', label: 'Fast reconciliation' },
    ],
    audienceHeadline: 'For schools, colleges, and training centres',
    audienceBody:
      'Stop term-start queues and week-long statement matching, give finance live paid vs outstanding by student.',
    personas: [
      { role: 'Bursar', goal: 'Close term books without manual MPESA registers.' },
      { role: 'Admin', goal: 'Send fee links per class or student.' },
      { role: 'Parents', goal: 'Pay from phone in minutes with clear receipt.' },
      { role: 'IT', goal: 'Sync status to school management software via API.' },
    ],
    challenges: [
      {
        title: 'Wrong references',
        body: 'Guardians omit admission numbers on M-PESA.',
        impact: 'Unallocated cash and follow-up calls.',
        solution: {
          title: 'Structured admission refs',
          body: 'Links and STK flows enforce student IDs, payments auto-allocate in the bursar dashboard.',
        },
      },
      {
        title: 'Many fee types',
        body: 'Tuition, lunch, trip, one family, multiple lines.',
        impact: 'Spreadsheet chaos.',
        solution: {
          title: 'Separate codes, one ledger',
          body: 'Issue links per fee type with the same student reference; finance sees one row per child.',
        },
      },
      {
        title: 'Term peaks',
        body: 'Opening week overwhelms the accounts office.',
        impact: 'Delayed confirmations for boarding and transport.',
        solution: {
          title: 'Self-serve guardian pay',
          body: 'Pre-term links plus QR at the gate, real-time paid lists so boarding clears faster.',
        },
      },
    ],
    workflowTitle: 'Term fee collection',
    workflowLede: 'From fee structure to student ledger.',
    workflowSteps: [
      { title: 'Publish fees', description: 'Generate links or billing codes per student or fee type.' },
      { title: 'Guardian pays', description: 'M-PESA, link, or QR at office with admission number enforced.' },
      { title: 'Auto-match', description: 'Dashboard shows paid vs expected per student in real time.' },
      { title: 'Term close', description: 'Export for board reporting and arrears follow-up lists.' },
    ],
    productFits: [
      {
        productKey: 'mobile-money',
        title: 'Mobile money',
        summary: 'Primary rail for guardian payments.',
        bullets: ['Admission number as reference', 'Instant confirmation to admin', 'Bulk view by class or form'],
      },
      {
        productKey: 'pay-by-link',
        title: 'Pay by link',
        summary: 'Per-student or per-term invoices by SMS/email.',
        bullets: ['Breakdown of fee lines', 'Partial pay where policy allows', 'Reminder for outstanding balances'],
      },
      {
        productKey: 'qr-payments',
        title: 'Pay with QR',
        summary: 'Walk-in payments at accounts office.',
        bullets: ['Queue-friendly scan flow', 'Same student reference rules', 'Receipt visible to clerk immediately'],
      },
      {
        productKey: 'api-integrations',
        title: 'API & webhooks',
        summary: 'Sync to school management systems.',
        bullets: ['Webhook on successful fee post', 'Reduce double entry', 'Sandbox for vendor UAT'],
      },
    ],
    opsTitle: 'Bursar dashboard reality',
    opsBody: 'See who paid, who partially paid, and who needs a call, by student, not by scrolling SMS.',
    opsBullets: ['Arrears list export', 'Split fees (tuition vs transport) on references', 'Historical terms for audits', 'Role access for accounts vs principals'],
    scenarios: [
      {
        title: 'Opening week',
        image:
          'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&h=720&w=960',
        body:
          'Opening week is the first days of term when parents arrive to pay fees, some with links sent in advance and others paying at the gate under pressure. Bursars need admission numbers on every payment whether it came by M-PESA, QR at the desk, or a link sent weeks earlier. QR at reception and term-fee links share student references in the hub so the same ledger shows paid, partial, or outstanding before a child is cleared.',
      },
      {
        title: 'Trip installment',
        image:
          'https://images.pexels.com/photos/8199562/pexels-photo-8199562.jpeg?auto=compress&cs=tinysrgb&h=720&w=960',
        body:
          'A trip installment is a separate fee for an expedition or activity, not the main tuition invoice, but finance still must allocate it to the correct student. Mixing trip and tuition on one paybill reference creates reconciliation errors at month-end. A dedicated pay link for the trip amount with the student admission number keeps tuition balances unchanged while trip payments appear as their own line in exports.',
      },
    ],
    faqs: [
      { question: 'Can one parent pay for multiple children?', answer: 'Use separate links or references per admission number so each payment allocates correctly.' },
      { question: 'What if they pay the wrong amount?', answer: 'Partial payments show against expected balance; bursar can request top-up link or arrange adjustment.' },
    ],
  },
  {
    key: 'travel-tourism',
    name: 'Travel & Tourism',
    icon: Globe2,
    image:
      'https://images.pexels.com/photos/16448674/pexels-photo-16448674.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    visuals: {
      productGallery: [
        'https://images.pexels.com/photos/16448674/pexels-photo-16448674.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
        'https://images.pexels.com/photos/1179225/pexels-photo-1179225.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
        'https://images.pexels.com/photos/315566/pexels-photo-315566.jpeg?auto=compress&cs=tinysrgb&h=520&w=640',
      ],
      ops: 'https://images.pexels.com/photos/1179225/pexels-photo-1179225.jpeg?auto=compress&cs=tinysrgb&h=700&w=1000',
    },
    productSectionTitle: 'Your travel & tourism payment stack',
    productSectionLede:
      'Safari deposits, package tours, and agent networks, links, cards, and mobile money for high-trust bookings.',
    ctaStackHint: 'tour ops software, OTA listings, and WhatsApp sales',
    heroEyebrow: 'Travel & tourism',
    heroTitle: 'Sell on web, WhatsApp,',
    heroTitleAccent: 'and agent desk, one hub.',
    heroLede:
      'Tour operators and DMCs take deposits on safari packages, group tours, and custom itineraries across channels that do not share a single checkout.',
    heroStats: [
      { value: 'Deposits', label: 'Balance links' },
      { value: 'WhatsApp', label: 'Agent sales' },
      { value: 'Cards + M-PESA', label: 'Domestic & intl' },
    ],
    audienceHeadline: 'For operators, DMCs, and travel platforms',
    audienceBody:
      'Collect deposits and balances where the conversation happens, then settle suppliers with clear booking references.',
    personas: [
      { role: 'Sales / agent', goal: 'Close in chat with a pay link in seconds.' },
      { role: 'Operations', goal: 'Know which departures are fully funded before confirming hotels.' },
      { role: 'Finance', goal: 'Match client payments to supplier payables.' },
      { role: 'Marketing', goal: 'Campaign links for fixed departures with caps.' },
    ],
    challenges: [
      {
        title: 'Channel sprawl',
        body: 'Instagram DM, WhatsApp, and website each with different pay steps.',
        impact: 'Lost bookings and manual tracking.',
        solution: {
          title: 'Links + WhatsApp pay',
          body: 'Same booking reference whether the customer pays on web, in chat, or from an agent desk, one dashboard for ops.',
        },
      },
      {
        title: 'Deposit discipline',
        body: 'Safari and group departures need deposits before locking inventory.',
        impact: 'Supplier penalties and overbooking risk.',
        solution: {
          title: 'Deposit then balance links',
          body: 'Configure deposit amount and auto-remind for balance before departure; funded status triggers supplier holds.',
        },
      },
      {
        title: 'FX and method mix',
        body: 'Local M-PESA plus international cards on the same itinerary.',
        impact: 'Two finance workflows.',
        solution: {
          title: 'M-PESA and cards on one hub',
          body: 'Domestic and international pay on the same itinerary ID, finance exports by method without separate processors.',
        },
      },
    ],
    workflowTitle: 'Inquiry to departure',
    workflowLede: 'Deposit, balance, and supplier readiness.',
    workflowSteps: [
      { title: 'Quote', description: 'Agent sends link with itinerary ID and deposit amount.' },
      { title: 'Deposit paid', description: 'Webhook or alert triggers hotel hold and ops checklist.' },
      { title: 'Balance reminder', description: 'Second link before travel date with same booking reference.' },
      { title: 'Reconcile trip', description: 'Finance closes P&L per departure using hub export.' },
    ],
    productFits: [
      {
        productKey: 'pay-by-link',
        title: 'Pay by link',
        summary: 'Deposits and balances for every itinerary.',
        bullets: ['Itinerary reference on link', 'Partial pay schedules', 'Expiry before departure date'],
      },
      {
        productKey: 'pay-by-whatsapp',
        title: 'Pay by WhatsApp',
        summary: 'Close sales inside the chat thread.',
        bullets: ['Request payment without leaving conversation', 'Same reconciliation as web links', 'Ideal for agent-led sales'],
      },
      {
        productKey: 'card-payments',
        title: 'Card payments',
        summary: 'International travellers and corporate bookings.',
        bullets: ['Higher package values', 'Refund policy aligned to tour terms', 'Clear status for ops'],
      },
      {
        productKey: 'mobile-money',
        title: 'Mobile money',
        summary: 'Domestic weekend and local group tours.',
        bullets: ['M-PESA for mass market', 'Reference tied to departure code', 'Combined reporting with links'],
      },
    ],
    opsTitle: 'Trip-level visibility',
    opsBody: 'Know funded vs at-risk departures before you confirm beds and guides.',
    opsBullets: ['Booking reference on every inbound pay', 'Deposit vs balance tagging', 'Refund trail for cancelled departures', 'Export by travel date range'],
    scenarios: [
      {
        title: 'Group safari deposit',
        image:
          'https://images.pexels.com/photos/16448674/pexels-photo-16448674.jpeg?auto=compress&cs=tinysrgb&h=720&w=960',
        body:
          'A group safari deposit is the upfront portion guests pay to hold seats on a fixed departure before lodges and guides are confirmed, usually a set percentage of the package price. Ops should not confirm beds until that deposit clears under the same itinerary reference as the final balance. A deposit pay link on sign-up plus an automated balance link before departure both carry the booking code so funded status is visible before vouchers go out.',
      },
      {
        title: 'Last-minute WhatsApp sale',
        image:
          'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&h=720&w=960',
        body:
          'A last-minute WhatsApp sale is when an agent closes a tour in a chat thread and the customer pays on their phone minutes before travel, without visiting a website checkout. Ops must see paid vs pending before issuing tickets or vouchers, same as web sales. Pay-by-WhatsApp or a link sent in-thread posts to the hub with the itinerary ID so fulfillment matches chat and desk channels.',
      },
    ],
    faqs: [
      { question: 'Can one link cover deposit only?', answer: 'Yes, set amount and description for deposit; issue a second link for balance with the same booking reference.' },
      { question: 'Does WhatsApp pay reconcile like web?', answer: 'All channels feed the same hub dashboard and exports keyed to your booking ID.' },
    ],
  },
];
