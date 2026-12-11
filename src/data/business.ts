// Everything the page says about the business lives here, so Isaiah's answers
// can be dropped in without touching the layout. Source: Isaiah's "Business
// details" note.

export const business = {
  name: "Kendall's Mobile Auto Repair",
  owner: 'Isaiah Kendall',
  phone: {
    display: '(308) 737-7373',
    e164: '+13087377373',
  },
  area: {
    base: 'Kearney',
    region: 'NE',
    radiusMiles: 45,
    // Kearney, Nebraska, for search engines' service-area circle.
    lat: 40.6993,
    lng: -99.0832,
  },
  travel: 'Free in Kearney, 50¢ a mile outside it',
  laborRate: '$60 an hour',
  // Straight from Isaiah: "Cash, Cash app, Venmo, Paypal, No Checks".
  payments: ['Cash', 'Cash App', 'Venmo', 'PayPal'],
  jobs: [
    {
      title: 'Oil change',
      line: 'Labor only. Oil and filter are extra.',
      price: '$50',
    },
    {
      title: 'Brake rotors and pads',
      line: 'About four hours of work.',
      price: 'About $240',
    },
    {
      title: 'Spark plugs and coils',
      line: 'Billed at the hourly labor rate.',
      price: 'By the hour',
    },
    {
      title: 'Batteries',
      line: 'Billed at the hourly labor rate.',
      price: 'By the hour',
    },
  ],
} as const;

const textBody =
  'Hi Isaiah, I found your website. My vehicle is a (year, make, model) and it is ';

export const telHref = `tel:${business.phone.e164}`;
// "?&body=" is the form both iOS and Android Messages accept.
export const smsHref = `sms:${business.phone.e164}?&body=${encodeURIComponent(textBody)}`;
