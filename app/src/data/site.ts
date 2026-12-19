// All shop content lives here. Items marked CONFIRM need the owner's answer before launch.
export const SHOP = {
  name: 'Coffee Gus·To',
  branch: 'DLSU-D',
  tagline: 'Your one stop cafe for your stay.',
  address: 'Congressional Road, Area K, Fatima 1, Dasmariñas, Cavite 4114',
  phone: '0906 042 6624',
  email: 'coffeegustodlsud@gmail.com',
  orderUrl: 'https://utak.io/store/coffeegustodlsud',
  // CONFIRM: Utak says 10 AM to 10 PM, Facebook says 11 AM, Google says closes 11 PM.
  hours: 'Every day, 10:00 AM to 10:00 PM',
  delivery: 'Within 3 km, ₱50 fee, about 15 minutes',
  maxGroup: 20 as number, // CONFIRM: largest group the shop can seat
  openHour: 10 as number,
  closeHour: 21 as number,
} as const;

export const CATEGORIES = ['All Day Breakfast','Pasta','Sandwiches','Snacks','Artisan Chicken Wings','Artisan Cookie','Hot Espresso','Iced Espresso','Non Espresso','Frappe','Milk Tea','Refreshers','Pastry','Group Meals','Mini Cakes'];

export type Drink = { name: string; ghost: string; text: string; bg: string; l1: string; l2: string; kind: '' | 'cream' | 'pearl' | 'fruit' };
export const DRINKS: Drink[] = [
  { name: 'Iced Espresso', ghost: 'Iced', text: 'Cold, strong and built your way. Pick it up or have it brought to your table.', bg: '#c2410c', l1: '#a8642b', l2: '#4a230c', kind: '' },
  { name: 'Frappe', ghost: 'Frappe', text: 'Blended, creamy and made for a long afternoon.', bg: '#5b2a14', l1: '#8a5a3c', l2: '#3a1c10', kind: 'cream' },
  { name: 'Milk Tea', ghost: 'Milk', text: 'Smooth tea, chewy pearls, and plenty of sip.', bg: '#9a5a28', l1: '#b9773f', l2: '#6a3a1b', kind: 'pearl' },
  { name: 'Refreshers', ghost: 'Refreshers', text: 'Bright, fizzy and fruity. The light option on a hot day.', bg: '#e8590c', l1: '#ffb347', l2: '#ff7a1a', kind: 'fruit' },
];

// Photo spots. x/y are percentages of the photo. CONFIRM: seat counts per table and area.
export type Spot = { x: number; y: number; label: string };
export type Area = { value: string; img: string; ar: number; desc: string; zoom?: boolean; spots: Spot[] };
export const AREAS: Area[] = [
  { value: 'Window tables', img: 'var(--p5)', ar: 1.3333, desc: 'Tables by the window wall, with the street outside.', spots: [{ x: 12, y: 86, label: 'Round table' }, { x: 42, y: 66, label: 'Long table' }, { x: 72, y: 72, label: 'Window table' }] },
  { value: 'Lounge corner', img: 'var(--p1)', ar: 0.75, desc: 'Lounge seating under the coffee-plant mural.', spots: [{ x: 55, y: 62, label: 'Round table' }, { x: 22, y: 70, label: 'Window row' }] },
  { value: 'Bench seating', img: 'var(--p3)', ar: 0.75, desc: 'Leather bench along the wall.', spots: [{ x: 66, y: 80, label: 'Round table' }, { x: 22, y: 72, label: 'Bench' }] },
  { value: 'Outdoor', img: 'var(--shop)', ar: 1.3386, desc: 'Outdoor seating at the front. Photo coming.', zoom: true, spots: [] },
];

// Example times from the strategy PDF. CONFIRM against the DLSU-D class schedule.
export const CLASS_BREAKS = [{ t: '11:30', label: 'Break 11:30' }, { t: '13:00', label: 'Break 1:00 PM' }, { t: '14:30', label: 'Break 2:30 PM' }];

export const CAPTIONS_PHONE: [number, string][] = [[0, 'Your one stop cafe for your stay.'], [0.2, 'You are exactly where you need to be.'], [0.42, 'Step inside.'], [0.72, 'Pick something good.']];
export const CHECKIN_POINTS = [1, 1, 1, 2, 1, 1, 10]; // sample values; the owner sets the real ones
