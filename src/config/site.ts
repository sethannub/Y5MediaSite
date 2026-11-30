// Everything the site says about the company lives here.

export const site = {
  name: 'Y5Media',
  tagline: 'WiFi advertising and lead generation in the UAE',
  description:
    'Y5Media delivers buyer leads for every industry, from property and travel to luxury cars, through Y5Leads, and helps brands reach people across the UAE with Y5Ads in malls, cafés, homes and staff accommodation.',

  analytics: {
    ga4Id: (import.meta.env.PUBLIC_GA4_ID as string | undefined) ?? '',
  },

  indexable: true,

  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    {
      label: 'Services',
      href: '/#services',
      children: [
        { label: 'Y5Leads', href: '/y5leads', note: 'Buyer leads, ready to call' },
        { label: 'Y5Campaigns', href: '/y5campaigns', note: 'Email campaigns, done for you' },
        { label: 'Y5Ads', href: '/y5ads', note: 'Ads on WiFi login screens' },
      ],
    },
    { label: 'Industries', href: '/industries' },
    { label: 'Contact', href: '/contact' },
  ],

  cta: { label: 'Talk to us', href: '/contact' },

  // Where every product's start button goes: all campaigns run through this platform.
  platform: 'https://portal.y5media.net',

  signup: { label: 'Sign up', href: 'https://portal.y5media.net/register' },

  logins: [
    { label: 'Y5Leads', note: 'Buyer leads', href: 'https://portal.y5media.net/login' },
    { label: 'Y5Ads', note: 'Campaign reports', href: 'https://wifiads.y5media.net' as string },
  ],

  contact: {
    email: 'info@y5media.net',
    phone: '+971 4 566 2317',
    phoneHref: '+97145662317',
    address: ['2nd Floor, EDB Building', 'Rebat St., Al Garhoud', 'Dubai, UAE'],
    hours: 'Monday to Friday, 8am to 5pm',
    founded: 2020,
  },

  social: [] as { label: string; href: string }[],
} as const;

export const products = {
  wifi: {
    name: 'Y5Ads',
    href: '/y5ads',
    tagline: 'Reach people where they connect',
    summary:
      'Your banner or video plays on the WiFi login screen in malls, cafés, homes and staff accommodation across the UAE. People see it the moment they connect, tap through to your site, and you watch the results come in.',
    points: [
      'Target audiences by location',
      'Banner and video ad formats',
      'Drive visits to your website or offer',
      'Track impressions, clicks and devices',
    ],
  },
  leads: {
    name: 'Y5Leads',
    href: '/y5leads',
    apps: {
      ios: 'https://apps.apple.com/ae/app/id6830639111',
      android: 'https://play.google.com/store/apps/details?id=net.y5media.leads',
    },
    tagline: 'Buyer leads for every industry, ready to call',
    summary:
      'Customers interested in what you sell are matched to your product or service and delivered straight to your Y5Leads dashboard, ready to call, and we can push them to your own CRM.',
    points: [
      'Leads matched to your projects and budget',
      'Leads open in your portal as they arrive',
      'Call, WhatsApp or copy to your CRM in one click',
      'Report a bad lead and get your credits back',
    ],
  },
  campaigns: {
    name: 'Y5Campaigns',
    href: '/y5campaigns',
    tagline: 'Email campaigns, built and sent for you',
    summary:
      'Send us your logo, photos and offer, and pick the industry you want to reach. We design the email, send it to the right inboxes across the UAE and show you who opened and clicked.',
    points: [
      'Designed by our team from your content',
      'Sent to the industry you choose',
      'Nothing goes out until you approve the proof',
      'Live report of opens and clicks',
    ],
  },
} as const;

// Y5Campaigns pricing, per email. Keep in step with config/pricing.php in the Y5Leads app.
// 1 credit = AED 1; prices exclude 5% VAT.
export const campaignPricing = {
  minEmails: 100000,
  vat: 5,
  sizes: [100000, 250000, 500000, 1000000, 2000000],
  tiers: [
    { from: 100000, label: '100K to 499K emails', rate: 0.1836 },
    { from: 500000, label: '500K to 999K emails', rate: 0.1744 },
    { from: 1000000, label: '1M emails or more', rate: 0.1652 },
  ],
} as const;

// Y5Leads pricing. 1 credit = AED 1; prices exclude 5% VAT.
// New packs from 3 Nov 2026 are on the website only; the Y5Leads app's Credits page
// still sells the old packs until it is updated to match.
export const leadPricing = {
  perLead: 250,
  vat: 5,
  packs: [
    // Limited Trial: time-limited onboarding offer, shows the standard rate struck through.
    { name: 'Limited Trial', credits: 1000, discount: 60, validMonths: 1, projects: 1, offer: 'Limited-time onboarding offer', showWas: true },
    { name: 'Growth', credits: 5000, discount: 20, validMonths: 2, projects: 2, offer: '', showWas: false },
    { name: 'Scale', credits: 10000, discount: 40, validMonths: 3, projects: 4, offer: '', showWas: false },
  ],
} as const;

export const aed = (n: number): string => 'AED ' + Math.round(n).toLocaleString('en-US');
