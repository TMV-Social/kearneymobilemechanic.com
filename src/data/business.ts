// Everything the page says about the business lives here, so Isaiah's answers
// can be dropped in without touching the layout. Source: Isaiah's "Business
// details" note and the first conversation.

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
  // Isaiah: "No mileage charge to those in Kearney. 50 cents a mile to those
  // outside of Kearney." Counted round trip (confirmed with Cody).
  travelPerMile: 0.5,
  travelRoundTrip: true,
  laborRate: 60,
  // Straight from Isaiah: "Cash, Cash app, Venmo, Paypal, No Checks".
  payments: ['Cash', 'Cash App', 'Venmo', 'PayPal'],
  jobs: [
    {
      id: 'oil',
      title: 'Oil change',
      price: '$50',
      priceNote: 'labor, oil and filter extra',
      labor: 50,
    },
    {
      id: 'brakes',
      title: 'Brake rotors and pads',
      price: '$240',
      priceNote: 'estimated, about four hours',
      labor: 240,
    },
    {
      id: 'plugs',
      title: 'Spark plugs and coils',
      price: '$60',
      priceNote: 'an hour',
      labor: null,
    },
    {
      id: 'battery',
      title: 'Batteries',
      price: '$60',
      priceNote: 'an hour',
      labor: null,
    },
  ],
  // Towns within 45 road miles of Kearney. Miles are one-way driving distance,
  // town center to town center (OpenStreetMap routing, December 2026).
  // DRAFT: Isaiah should confirm he'll drive to each one.
  towns: [
    { name: 'Kearney', miles: 0 },
    { name: 'Riverdale', miles: 8 },
    { name: 'Odessa', miles: 9 },
    { name: 'Gibbon', miles: 13 },
    { name: 'Amherst', miles: 15 },
    { name: 'Elm Creek', miles: 15 },
    { name: 'Axtell', miles: 17 },
    { name: 'Pleasanton', miles: 18 },
    { name: 'Shelton', miles: 19 },
    { name: 'Minden', miles: 21 },
    { name: 'Funk', miles: 23 },
    { name: 'Miller', miles: 24 },
    { name: 'Overton', miles: 24 },
    { name: 'Wood River', miles: 26 },
    { name: 'Wilcox', miles: 27 },
    { name: 'Ravenna', miles: 29 },
    { name: 'Holdrege', miles: 30 },
    { name: 'Kenesaw', miles: 32 },
    { name: 'Lexington', miles: 40 },
    { name: 'Juniata', miles: 41 },
    { name: 'Doniphan', miles: 45 },
  ],
} as const;

/** Travel charge in whole dollars for a one-way distance from Kearney. */
export function travelCharge(miles: number): number {
  const counted = business.travelRoundTrip ? miles * 2 : miles;
  return Math.round(counted * business.travelPerMile);
}

export const defaultTextBody =
  'Hi Isaiah, I found your website. My vehicle is a (year, make, model) and it is ';

export const smsHrefFor = (body: string) =>
  `sms:${business.phone.e164}?&body=${encodeURIComponent(body)}`;

export const telHref = `tel:${business.phone.e164}`;
// "?&body=" is the form both iOS and Android Messages accept.
export const smsHref = smsHrefFor(defaultTextBody);
