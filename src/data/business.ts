// Everything the page says about the business lives here, so Isaiah's answers
// can be dropped in without touching the layout.

export const business = {
  name: "Kendall's Mobile Auto Repair",
  owner: 'Isaiah Kendall',
  phone: {
    display: '(308) 737-7373',
    e164: '+13087377373',
  },
  // Straight from Isaiah: "Cash, Cash app, Venmo, Paypal, No Checks".
  payments: ['Cash', 'Cash App', 'Venmo', 'PayPal'],
  // The towns Isaiah covers. Empty until he confirms them; while empty the page
  // shows a dashed "to be announced" blank instead of a guess.
  towns: [] as string[],
  // DRAFT: typical mobile-mechanic jobs, written for Isaiah to confirm, cut or
  // add to before the site goes live. The transcript never lists them in text.
  jobs: [
    {
      title: 'Brakes',
      line: 'Pads, rotors and calipers swapped where the car sits.',
    },
    {
      title: 'Won’t start',
      line: 'Batteries, starters and alternators tested and replaced.',
    },
    {
      title: 'Check engine light',
      line: 'Codes read and the cause tracked down.',
    },
    {
      title: 'Oil and fluids',
      line: 'Oil changes, coolant, belts and hoses.',
    },
    {
      title: 'Engine work',
      line: 'Gaskets, intake manifolds and top-end repairs.',
    },
  ],
} as const;

const textBody =
  'Hi Isaiah, I found your website. My vehicle is a (year, make, model) and it is ';

export const telHref = `tel:${business.phone.e164}`;
// "?&body=" is the form both iOS and Android Messages accept.
export const smsHref = `sms:${business.phone.e164}?&body=${encodeURIComponent(textBody)}`;
