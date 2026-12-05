// Everything the site says lives here, so copy changes never touch components.

export const site = {
  name: 'Xypher Labs',
  tagline: 'Everyday problems, decoded.',
  email: 'xypherlabs.dev@gmail.com',
  playUrl: 'https://play.google.com/store/apps/dev?id=5900765015751377896',
  country: 'India',
};

export const nav = [
  { label: 'Apps', href: '#apps' },
  { label: 'Approach', href: '#approach' },
  { label: 'Lab', href: '#lab' },
  { label: 'Contact', href: '#contact' },
];

export type App = {
  id: string;
  name: string;
  playName: string;
  category: string;
  smart?: string;
  tagline: string;
  description: string;
  features: string[];
  url: string;
  icon: string;
  shots: string[];
  bg: string;
  accent: string;
};

/**
 * Colours for the installs chart, one per app in this fixed order. Stepped for the dark band and
 * checked for colour-blind separation as neighbours in exactly this sequence, so keep the order.
 */
export const chartOrder = [
  { id: 'applock', color: '#199E70' },
  { id: 'autotally', color: '#C98500' },
  { id: 'sipience', color: '#3987E5' },
  { id: 'qrscan', color: '#D55181' },
  { id: 'chargesage', color: '#9085E9' },
  { id: 'lunova', color: '#D95926' },
] as const;

// Copy is taken from each app's Google Play listing.
export const apps: App[] = [
  {
    id: 'autotally',
    name: 'AutoTally',
    playName: 'Expense & Budget: AutoTally',
    category: 'Finance',
    smart: 'On-device parsing',
    tagline: 'Stop typing every expense.',
    description:
      'Reads the transaction alerts your bank already sends and turns them into a complete spending record. No bank login, no account, and your money data stays on your phone.',
    features: ['Bank alerts become transactions', 'Budgets, bills and subscriptions', 'Unsure entries wait for one tap'],
    url: 'https://play.google.com/store/apps/details?id=com.autotally.app',
    icon: 'apps/autotally-icon.webp',
    shots: ['apps/autotally-1.jpg', 'apps/autotally-2.jpg', 'apps/autotally-3.jpg'],
    bg: '#0A1A4A',
    accent: '#FFC531',
  },
  {
    id: 'applock',
    name: 'AppLock Vault',
    playName: 'AppLock Vault: Privacy Guard',
    category: 'Privacy',
    smart: 'AI face unlock',
    tagline: 'Lock apps. Stay private.',
    description:
      'Locks any app with fingerprint, PIN, pattern or your face, hides photos and videos in an encrypted vault, and quietly snaps whoever gets your PIN wrong.',
    features: ['Fingerprint, PIN, pattern or face', 'AES-256 encrypted photo vault', 'Intruder selfie on wrong attempts'],
    url: 'https://play.google.com/store/apps/details?id=com.vaultx.applock',
    icon: 'apps/applock-icon.webp',
    shots: ['apps/applock-1.jpg', 'apps/applock-2.jpg', 'apps/applock-3.jpg'],
    bg: '#04160C',
    accent: '#2BE375',
  },
  {
    id: 'chargesage',
    name: 'ChargeSage',
    playName: 'ChargeSage : Battery Monitor',
    category: 'Tools',
    smart: 'Learns your curve',
    tagline: 'Honest numbers for every charge.',
    description:
      'Shows your real charging speed in live watts, scores every charge against your own history and measures true battery health in mAh. No fake boosting, and your battery history never leaves your phone.',
    features: ['Live watts, current and time to full', 'Battery health measured in mAh', 'Stop-at-80% alarm and charging animations'],
    url: 'https://play.google.com/store/apps/details?id=com.chargesage.app',
    icon: 'apps/chargesage-icon.webp',
    shots: ['apps/chargesage-1.jpg', 'apps/chargesage-2.jpg', 'apps/chargesage-3.jpg'],
    bg: '#190B33',
    accent: '#FFB547',
  },
  {
    id: 'sipience',
    name: 'Sipience',
    playName: 'Sipience : Water Reminder',
    category: 'Health',
    smart: 'Gemini assistant',
    tagline: 'Hydrate smarter.',
    description:
      'A water reminder that adapts to your day. Goals shift with the weather and how active you are, and an AI assistant answers your hydration questions.',
    features: ['Reminders with quiet hours', 'Goals that adapt to weather and activity', 'Track coffee, tea, juice and more'],
    url: 'https://play.google.com/store/apps/details?id=com.xypherlabs.sipience',
    icon: 'apps/sipience-icon.webp',
    shots: ['apps/sipience-1.jpg', 'apps/sipience-2.jpg', 'apps/sipience-3.jpg'],
    bg: '#06233A',
    accent: '#45C8FF',
  },
  {
    id: 'lunova',
    name: 'Lunova',
    playName: 'Lunova: AI Girlfriend & Chat',
    category: 'Entertainment',
    smart: 'Speaks your language',
    tagline: 'Someone to talk to.',
    description:
      'An AI companion app with 100 characters, each with their own personality, story and way of talking. Write in English, Hindi, Hinglish or any other language and they reply in the same one. No email or phone number needed. For adults 18+.',
    features: ['100 AI companions to chat with', 'Replies in your language and script', 'Voice calls, voice notes and photos'],
    url: 'https://play.google.com/store/apps/details?id=com.lunova.app',
    icon: 'apps/lunova-icon.webp',
    shots: ['apps/lunova-1.jpg', 'apps/lunova-2.jpg', 'apps/lunova-3.jpg'],
    bg: '#230A1C',
    accent: '#FF7A9C',
  },
  {
    id: 'qrscan',
    name: 'QR & Barcode Scanner',
    playName: 'QR Scanner & Barcode Scanner',
    category: 'Utility',
    smart: 'ML Kit vision',
    tagline: 'Any code. Instantly.',
    description:
      'Reads any QR code or barcode the moment you point at it, warns you before you open a risky link, and makes styled QR codes for Wi-Fi, contacts and links. No account, and it all works offline.',
    features: ['EAN, UPC, Code 128, Data Matrix and more', 'Link safety check before you tap', 'Styled QR codes for Wi-Fi and contacts'],
    url: 'https://play.google.com/store/apps/details?id=com.xypher.qrscanpro',
    icon: 'apps/qr-icon.webp',
    shots: ['apps/qr-1.jpg', 'apps/qr-2.jpg', 'apps/qr-3.jpg'],
    bg: '#15120A',
    accent: '#FFD21F',
  },
];

export const principles = [
  {
    title: 'Useful first',
    body: 'Every app starts with one everyday problem: tracking money, guarding private apps, drinking enough water, charging your phone right. If a feature does not help with that problem, it does not ship.',
  },
  {
    title: 'Private by default',
    body: 'No bank logins and no forced accounts. Wherever we can, your data is processed and kept on your own phone.',
  },
  {
    title: 'AI where it helps',
    body: 'AI does the fiddly parts: reading bank alerts, recognising your face, adapting goals to the weather. Everywhere else it stays out of your way.',
  },
];

export const stack = [
  'Kotlin',
  'Jetpack Compose',
  'Material 3',
  'Coroutines',
  'Hilt',
  'Room',
  'DataStore',
  'WorkManager',
  'Firebase',
  'ML Kit',
  'Gemini API',
  'TensorFlow Lite',
];

// Shown in the Lab terminal. Edit freely: these describe experiments, not announced products.
export const experiments = [
  { id: 'on-device-ocr', what: 'reads cards and receipts offline', status: 'testing' },
  { id: 'doc-assistant', what: 'answers questions about your PDFs', status: 'prototype' },
];
