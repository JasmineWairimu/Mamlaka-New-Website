/** Privacy policy structure (Cellulant-style), adapted for Mamlaka Hub & Spoke */

export const PRIVACY_LAST_UPDATED = 'October 2025';

export const PRIVACY_CONTACT = {
  company: 'Mamlaka Hub & Spoke',
  location: 'Nairobi, Kenya',
  email: 'privacy@mamlaka.com',
  phone: '+254 700 000 000',
  responseDays: '2 business days',
};

export type PrivacyNavItem = { id: string; label: string };

export const privacyNavItems: PrivacyNavItem[] = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'basis-processing', label: 'Basis for processing' },
  { id: 'collection', label: 'Collection of data' },
  { id: 'using-information', label: 'Using your information' },
  { id: 'storage-protection', label: 'Storage & protection' },
  { id: 'processing-information', label: 'Processing & sharing' },
  { id: 'your-rights', label: 'Your rights' },
  { id: 'software', label: 'Software' },
  { id: 'cross-border', label: 'Cross-border transfers' },
  { id: 'cookies', label: 'Cookie policy' },
  { id: 'data-retention', label: 'Data retention' },
  { id: 'third-party-links', label: 'Third-party links' },
  { id: 'security-shared', label: 'Security of shared data' },
  { id: 'exceptions', label: 'Exceptions' },
  { id: 'violation', label: 'Violation' },
  { id: 'dispute-resolution', label: 'Dispute resolution' },
  { id: 'updates', label: 'Updates' },
  { id: 'contact', label: 'Contact us' },
  { id: 'applicable-laws', label: 'Applicable laws' },
];

export const retentionScheduleRows: { type: string; period: string }[] = [
  { type: 'Transaction records', period: '10 years' },
  { type: 'Risk management records', period: '2 years' },
  { type: 'Compliance and regulatory records', period: '5 years after termination/expiry' },
  { type: 'Customer support interactions', period: '1 year' },
  { type: 'System logs', period: '1 year' },
  { type: 'Intellectual property documents', period: 'Permanent' },
  { type: 'Accounting and financial records', period: '10 years' },
  { type: 'Contracts and agreements', period: '7 years after termination/expiry' },
  { type: 'Corporate records', period: '6 years' },
  { type: 'Electronic documents', period: '6 years' },
  { type: 'Legal files and papers', period: 'Permanent' },
  { type: 'Payroll records', period: '6 years' },
  { type: 'Personnel records', period: '6 years' },
  { type: 'Tax records', period: '10 years' },
  { type: 'General correspondence', period: '10 years' },
  { type: 'Corporate policies', period: '6 years after cancellation or expiry' },
  { type: 'Customer KYC records', period: '7 years after cessation of relationship' },
];

export const applicableLawRows: { law: string; country: string }[] = [
  { law: 'Data Protection Act, 2019', country: 'Kenya' },
  { law: 'Nigeria Data Protection Act, 2023', country: 'Nigeria' },
  { law: 'Data Protection Act, 2012 (Act 843)', country: 'Ghana' },
  { law: 'Protection of Personal Information Act (POPIA)', country: 'South Africa' },
  { law: 'Personal Data Protection and Privacy Act, 2019', country: 'Uganda' },
  { law: 'Personal Data Protection Act, 2022', country: 'Tanzania' },
  { law: 'Data Protection Act, 2018', country: 'Rwanda' },
];
