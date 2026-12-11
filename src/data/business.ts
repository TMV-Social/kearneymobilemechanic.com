// Everything the page says about the business lives here, so Isaiah's answers
// can be dropped in without touching the layout. Source: Isaiah's "Business
// details" note and the first conversation.

export const business = {
  // Flip to true once Isaiah has approved the site. While false, search engines
  // are asked not to index it, so the draft preview link stays out of Google.
  launched: false,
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
  // What people actually notice, mapped to the job it usually is. Most people
  // don't know the job, only the symptom. DRAFT: Isaiah should approve the hints.
  symptoms: [
    {
      id: 'brakes',
      label: 'Brakes squeak or grind',
      job: 'brakes',
      hint: 'Squeaking usually means the pads are wearing thin. Grinding means get them looked at soon.',
    },
    {
      id: 'no-start',
      label: 'Won’t start or just clicks',
      job: 'battery',
      hint: 'Clicking, slow cranking or dim lights usually point to the battery.',
    },
    {
      id: 'oil',
      label: 'Due for an oil change',
      job: 'oil',
      hint: 'Most cars go 3,000 to 5,000 miles between changes. Check the sticker on your windshield.',
    },
    {
      id: 'rough',
      label: 'Runs rough or shakes',
      job: 'plugs',
      hint: 'Shaking at idle or a flashing check engine light can be worn spark plugs or coils.',
    },
    {
      id: 'unsure',
      label: 'Something else or not sure',
      job: null,
      hint: 'Tell me what you hear, see or smell. That’s enough to start.',
    },
  ],
  parkedOptions: ['At home', 'At work', 'Somewhere else'],
  whenOptions: ['As soon as I can', 'This week', 'I’m flexible'],
  // Real customer reviews go here. A review marked `placeholder: true` is a
  // made-up stand-in for the layout: it only renders on the dev server and is
  // left out of every production build, so it can never go live by accident.
  reviews: [
    {
      quote:
        'My brakes were squealing and I couldn’t get to a shop during the week. Isaiah came to my work, showed me the worn pads and had it done before my lunch break was over.',
      name: 'Sample customer',
      town: 'Kearney',
      placeholder: true,
    },
  ] as { quote: string; name: string; town: string; placeholder?: boolean }[],
  // DRAFT: Isaiah should approve these answers.
  faq: [
    {
      q: 'Do I have to bring my car anywhere?',
      a: 'No. I drive to wherever it’s parked: your driveway, your work lot, the curb out front.',
    },
    {
      q: 'What if I don’t know what’s wrong?',
      a: 'That’s normal. Tell me what you hear, see or feel, and I’ll track it down. No dumb questions.',
    },
    {
      q: 'When should I get an oil change?',
      a: 'Most cars go 3,000 to 5,000 miles. Check the sticker on your windshield or your owner’s manual, or text me and ask.',
    },
    {
      q: 'How much is travel?',
      a: 'Nothing in Kearney. Outside town it’s 50¢ a mile, there and back. Your town is in the list below.',
    },
    {
      q: 'How do I pay?',
      a: 'Cash, Cash App, Venmo or PayPal. No checks.',
    },
  ],
  // Towns within 45 road miles of Kearney. Miles are one-way driving distance,
  // town center to town center (OpenStreetMap routing, December 2026).
  // ZIPs from the US Postal Service list (zippopotam.us). Kearney has several
  // (68845, 68847 and more), so the visitor types theirs.
  // DRAFT: Isaiah should confirm he'll drive to each one.
  towns: [
    { name: 'Kearney', miles: 0, zip: '' },
    { name: 'Riverdale', miles: 8, zip: '68870' },
    { name: 'Odessa', miles: 9, zip: '68861' },
    { name: 'Gibbon', miles: 13, zip: '68840' },
    { name: 'Amherst', miles: 15, zip: '68812' },
    { name: 'Elm Creek', miles: 15, zip: '68836' },
    { name: 'Axtell', miles: 17, zip: '68924' },
    { name: 'Pleasanton', miles: 18, zip: '68866' },
    { name: 'Shelton', miles: 19, zip: '68876' },
    { name: 'Minden', miles: 21, zip: '68959' },
    { name: 'Funk', miles: 23, zip: '68940' },
    { name: 'Miller', miles: 24, zip: '68858' },
    { name: 'Overton', miles: 24, zip: '68863' },
    { name: 'Wood River', miles: 26, zip: '68883' },
    { name: 'Wilcox', miles: 27, zip: '68982' },
    { name: 'Ravenna', miles: 29, zip: '68869' },
    { name: 'Holdrege', miles: 30, zip: '68949' },
    { name: 'Kenesaw', miles: 32, zip: '68956' },
    { name: 'Lexington', miles: 40, zip: '68850' },
    { name: 'Juniata', miles: 41, zip: '68955' },
    { name: 'Doniphan', miles: 45, zip: '68832' },
  ],
} as const;

/** Travel charge in whole dollars for a one-way distance from Kearney. */
export function travelCharge(miles: number): number {
  const counted = business.travelRoundTrip ? miles * 2 : miles;
  return Math.round(counted * business.travelPerMile);
}

/**
 * A sensible "when" for the job, so not every request lands as ASAP.
 * Most jobs can wait for this week; a car that won't start away from home
 * leaves someone stuck, so that one goes to the front of the line.
 */
export function suggestWhen(symptomId: string, parked: string) {
  const stuck = symptomId === 'no-start' && parked !== 'At home';
  if (stuck)
    return {
      when: 'As soon as I can',
      why: 'A car that won’t start away from home usually can’t wait.',
    };
  if (symptomId === 'no-start')
    return {
      when: 'This week',
      why: 'It’s at home, so it can usually wait a day or two.',
    };
  if (symptomId === 'oil')
    return { when: 'This week', why: 'An oil change can wait a few days.' };
  return { when: 'This week', why: 'Most jobs like this can wait a few days.' };
}

export const defaultTextBody =
  'Hi Isaiah, I found your website. My vehicle is a (year, make, model) and it is ';

export const smsHrefFor = (body: string) =>
  `sms:${business.phone.e164}?&body=${encodeURIComponent(body)}`;

export const telHref = `tel:${business.phone.e164}`;
// "?&body=" is the form both iOS and Android Messages accept.
export const smsHref = smsHrefFor(defaultTextBody);
