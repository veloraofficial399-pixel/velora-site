import { CollectionTier, Religion, TemplateCategory, WeddingTemplate } from '../types';

/**
 * All live designs, grouped by collection (plan). Within each collection the
 * number in the code is the rank: 1 is the best design of that plan.
 * To add or reorder designs, edit the rows below; codes must stay unique.
 */
export const COLLECTIONS: Record<CollectionTier, { name: string; price: number }> = {
  A: { name: 'Starter Collection', price: 499 },
  B: { name: 'Classic Collection', price: 799 },
  C: { name: 'Royal Collection', price: 999 },
  D: { name: 'Luxury Haute Collection', price: 1499 },
  E: { name: 'Bespoke Exclusive Collection', price: 1999 },
};

// [code, couple names, live URL, religion]
const ROWS: [string, string, string, Religion][] = [
  ['A1', 'Afreen & Sameer', 'https://velora-demo-a1.pages.dev', 'Muslim'],
  ['A2', 'Adil & Rinsha', 'https://velora-demo-n01.velorain.workers.dev', 'Muslim'],
  ['A3', 'Ishani & Kabir', 'https://velora-demo-n25.velorain.workers.dev', 'Hindu'],
  ['A4', 'Vishnu & Lakshmi', 'https://velora-demo-a2.pages.dev', 'Hindu'],
  ['A5', 'Arham & Sehar', 'https://velora-demo-n19.velorain.workers.dev', 'Muslim'],
  ['A6', 'Ameen & Nida', 'https://velora-demo-n09.velorain.workers.dev', 'Muslim'],
  ['A7', 'Karthik & Nandhini', 'https://velora-demo-a3.pages.dev', 'Hindu'],
  ['A9', 'Adnan & Hanan', 'https://velora-demo-n07.velorain.workers.dev', 'Muslim'],
  ['A10', 'Divya & Nikhil', 'https://velora-demo-a4.pages.dev', 'Hindu'],
  ['A11', 'Tariq & Mahnoor', 'https://velora-demo-n29.velorain.workers.dev', 'Muslim'],
  ['A12', 'Fahad & Hiba', 'https://velora-demo-a5.pages.dev', 'Muslim'],
  ['A13', 'Aparna & Abhijith', 'https://velora-demo-a6.velorain.workers.dev', 'Hindu'],

  ['B1', 'Umesh & Neethu', 'https://velora-demo-b1.pages.dev', 'Hindu'],
  ['B2', 'Junaid & Hafsa', 'https://velora-demo-n30.velorain.workers.dev', 'Muslim'],
  ['B3', 'Basil & Sana', 'https://velora-demo-n05.velorain.workers.dev', 'Muslim'],
  ['B4', 'Askar & Nasiba', 'https://velora-demo-b2.pages.dev', 'Muslim'],
  ['B5', 'Saqib & Huma', 'https://velora-demo-n28.velorain.workers.dev', 'Muslim'],
  ['B6', 'Meera & Rahul', 'https://velora-demo-n18.velorain.workers.dev', 'Hindu'],
  ['B7', 'Najiya & Faiz', 'https://velora-demo-n12.velorain.workers.dev', 'Muslim'],
  ['B8', 'Sameera & Owais', 'https://velora-demo-n22.velorain.workers.dev', 'Muslim'],
  ['B9', 'Sreerag & Anagha', 'https://velora-demo-n17.velorain.workers.dev', 'Hindu'],
  ['B10', 'Joel & Annie', 'https://velora-demo-b3.pages.dev', 'Christian'],
  ['B11', 'Rumaisa & Ehsan', 'https://velora-demo-n24.velorain.workers.dev', 'Muslim'],
  ['B12', 'Sahla & Shihabudheen', 'https://velora-demo-b4.velorain.workers.dev', 'Muslim'],
  ['B13', 'Vikram & Ishita', 'https://velora-demo-b5.pages.dev', 'Hindu'],
  ['B14', 'Pranjal & Ananya', 'https://velora-demo-b6.pages.dev', 'Hindu'],

  ['C1', 'Varun & Devika', 'https://velora-demo-n02.velorain.workers.dev', 'Hindu'],
  ['C2', 'Inaya & Faizan', 'https://velora-demo-n23.velorain.workers.dev', 'Muslim'],
  ['C3', 'Jacob & Sneha', 'https://velora-demo-c1.pages.dev', 'Christian'],
  ['C4', 'Pradeep & Sahana', 'https://velora-demo-n11.velorain.workers.dev', 'Hindu'],
  ['C5', 'Alisha & Zubair', 'https://velora-demo-n27.velorain.workers.dev', 'Muslim'],
  ['C6', 'Rida & Zayan', 'https://velora-demo-n14.velorain.workers.dev', 'Muslim'],
  ['C7', 'Bestin & Mareena', 'https://velora-demo-c2.pages.dev', 'Christian'],
  ['C8', 'Aryan & Tanvi', 'https://velora-demo-n31.velorain.workers.dev', 'Hindu'],
  ['C9', 'Nibin & Asha', 'https://velora-demo-c3.pages.dev', 'Christian'],
  ['C10', 'Zainab & Sadiq', 'https://velora-demo-n16.velorain.workers.dev', 'Muslim'],
  ['C11', 'Vigneshwar & Nithyasri', 'https://velora-demo-c4.velorain.workers.dev', 'Hindu'],
  ['C12', 'Gokul & Greeshma', 'https://velora-demo-c5.pages.dev', 'Hindu'],
  ['C13', 'Karthikeyan & Harini', 'https://velora-demo-c6.pages.dev', 'Hindu'],
  ['C14', 'Nafeesa & Sofian', 'https://velora-demo-e5.velorain.workers.dev', 'Muslim'],

  ['D1', 'Abhiram & Kaveri', 'https://velora-demo-n10.velorain.workers.dev', 'Hindu'],
  ['D2', 'Aditi & Vihaan', 'https://velora-demo-n26.velorain.workers.dev', 'Hindu'],
  ['D3', 'Arshad & Shifna', 'https://velora-demo-d1.pages.dev', 'Muslim'],
  ['D4', 'Sanjay & Athira', 'https://velora-demo-n03.velorain.workers.dev', 'Hindu'],
  ['D6', 'Ayesha & Sajjad', 'https://velora-demo-d2.velorain.workers.dev', 'Muslim'],
  ['D7', 'Aarav & Ananya', 'https://velora-demo-d3.pages.dev', 'Hindu'],
  ['D8', 'Imran & Mehnaz', 'https://velora-demo-d4.pages.dev', 'Muslim'],
  ['D9', 'Rohit & Ritika', 'https://velora-demo-d5.pages.dev', 'Hindu'],
  ['D10', 'Rohit & Tania', 'https://velora-demo-d6.velorain.workers.dev', 'Hindu'],
  ['D11', 'Rayan & Mehreen', 'https://velora-demo-n08.velorain.workers.dev', 'Muslim'],

  ['E1', 'Farhan & Aaliya', 'https://velora-demo-n04.velorain.workers.dev', 'Muslim'],
  ['E2', 'Areeba & Saad', 'https://velora-demo-n20.velorain.workers.dev', 'Muslim'],
  ['E3', 'Anisa & Zahid', 'https://velora-demo-n15.velorain.workers.dev', 'Muslim'],
  ['E4', 'Siddharth & Lakshmi Priya', 'https://velora-demo-e1.pages.dev', 'Hindu'],
  ['E5', 'Daksh & Avni', 'https://velora-demo-n06.velorain.workers.dev', 'Hindu'],
  ['E6', 'Nithin & Daya', 'https://velora-demo-e2.velorain.workers.dev', 'Christian'],
  ['E7', 'Kumaran & Thanusha', 'https://velora-demo-e3.velorain.workers.dev', 'Hindu'],
  ['E8', 'Akash & Sukanya', 'https://velora-demo-e4.velorain.workers.dev', 'Hindu'],
  ['E10', 'Naadham & Rishi', 'https://velora-demo-e6.velorain.workers.dev', 'Hindu'],
];

/** Best sellers: the designs real clients picked most. Shown with a 🔥 Bestseller badge. */
export const BESTSELLERS = ['A4', 'A2', 'A7', 'B1', 'B3', 'D4', 'E1'];

/** Style & region filter chips on /templates (Nikah is added automatically to every Muslim design). */
export const STYLE_TAGS = [
  'Kerala', 'Tamil', 'Telugu', 'North Indian', 'Bengali-style', 'Nikah', 'Engagement', 'Reception',
] as const;
export type StyleTag = (typeof STYLE_TAGS)[number];

// Taken from each demo: its city / language, its events, and its look (Bengali-style = red & gold traditional looks).
const TAGS: Record<string, StyleTag[]> = {
  A1: ['Kerala', 'Reception'],
  A2: ['Kerala'],
  A3: ['North Indian', 'Bengali-style'],
  A4: ['Kerala', 'Tamil', 'Bengali-style', 'Reception'],
  A5: ['North Indian'],
  A6: ['Kerala', 'Engagement'],
  A7: ['Tamil', 'Reception'],
  A9: ['Kerala'],
  A10: ['Kerala', 'Engagement'],
  A11: ['Telugu'],
  A12: ['Kerala', 'Reception'],
  A13: ['Kerala', 'Reception'],
  B1: ['Kerala', 'Reception'],
  B2: ['North Indian'],
  B3: ['Kerala'],
  B4: ['Kerala', 'Reception'],
  B5: ['North Indian'],
  B6: ['Kerala', 'Reception'],
  B7: ['Kerala', 'Reception'],
  B8: ['North Indian', 'Reception'],
  B9: ['Kerala'],
  B10: ['Kerala'],
  B11: ['North Indian'],
  B12: ['Kerala', 'Reception'],
  B13: ['North Indian', 'Engagement'],
  B14: ['Bengali-style', 'Reception'],
  C1: ['Reception'],
  C2: ['North Indian', 'Reception'],
  C3: ['Kerala'],
  C4: ['Reception'],
  C5: ['Telugu', 'Reception'],
  C6: ['Telugu'],
  C7: ['Kerala', 'Reception'],
  C8: ['North Indian'],
  C9: ['Kerala', 'Reception'],
  C10: ['Tamil', 'Reception'],
  C11: ['Tamil'],
  C12: ['Kerala'],
  C13: ['Tamil', 'Engagement', 'Reception'],
  C14: ['Kerala', 'Reception'],
  D1: ['Kerala'],
  D2: ['North Indian', 'Bengali-style', 'Reception'],
  D3: ['Kerala'],
  D4: ['Kerala', 'Bengali-style', 'Reception'],
  D6: ['Reception'],
  D7: ['Tamil', 'Reception'],
  D8: [],
  D9: ['North Indian', 'Engagement', 'Reception'],
  D10: ['North Indian', 'Bengali-style', 'Reception'],
  D11: ['Reception'],
  E1: ['Telugu', 'Reception'],
  E2: ['North Indian'],
  E3: ['Telugu', 'Reception'],
  E4: ['Tamil', 'Engagement'],
  E5: ['North Indian', 'Bengali-style'],
  E6: ['Kerala', 'Reception'],
  E7: ['Tamil'],
  E8: ['Kerala', 'Bengali-style', 'Reception'],
  E10: ['Kerala', 'Reception'],
};

const RELIGION_CATEGORY: Record<Religion, TemplateCategory> = {
  Hindu: 'Hindu Wedding',
  Muslim: 'Muslim Wedding',
  Christian: 'Christian Wedding',
  Universal: 'Modern',
};

// Local review only: `VITE_DEMO_LOCAL=1 npm run dev` points the live iframes at the demo sites running on this Mac.
// Ports come from the demo name in the URL: velora-demo-a1…e6 → 5101…5130, velora-demo-n01…n31 → 5131…5161.
// Without the variable (production) the real URLs above are used.
const LOCAL_DEMOS = (import.meta as any).env?.VITE_DEMO_LOCAL === '1';
const localPort = (url: string): number => {
  const m = url.match(/velora-demo-([a-z])(\d+)/);
  if (!m) return 5100;
  const n = parseInt(m[2], 10);
  return m[1] === 'n' ? 5130 + n : 5100 + ('abcde'.indexOf(m[1]) * 6) + n;
};

export const INITIAL_TEMPLATES: WeddingTemplate[] = ROWS.map(([id, name, liveUrl, religion]) => {
  const demoUrl = LOCAL_DEMOS ? `http://127.0.0.1:${localPort(liveUrl)}/` : liveUrl;
  const collection = id[0] as CollectionTier;
  return {
    id,
    collection,
    collectionName: COLLECTIONS[collection].name,
    name,
    price: COLLECTIONS[collection].price,
    religion,
    category: [RELIGION_CATEGORY[religion]],
    demoUrl,
    features: [],
    isPopular: BESTSELLERS.includes(id),
    tags: [...(TAGS[id] ?? []), ...(religion === 'Muslim' ? (['Nikah'] as StyleTag[]) : [])],
  };
});

/** Rank of a design inside its collection (A1 → 1). Unknown codes sort last. */
export const getRank = (t: WeddingTemplate): number => {
  const n = parseInt(t.id.replace(/^\D+/, ''), 10);
  return Number.isFinite(n) ? n : 99;
};

/**
 * Shop-window order (display only, codes unchanged).
 * The first screen shows only affordable designs (₹499–₹999): the best sellers and most striking ones lead,
 * so visitors don't leave on price. After that the premium designs (₹1,499 / ₹1,999) are spread evenly
 * through the list, never two in a row. Edit the two priority lists to reorder; unlisted codes follow
 * in "best mix" rank order (A1, B1, C1, A2, B2, …).
 */
export const OPENING_COUNT = 6; // how many affordable designs come first
export const AFFORDABLE_ORDER = [
  'A3', 'B1', 'C6', 'A4', 'B3', 'C2',
  'C1', 'C14', 'B2', 'C8', 'A7', 'B5',
  'C5', 'A5', 'B8', 'C3', 'A11', 'B11', 'C4',
];
export const PREMIUM_ORDER = ['D1', 'E1', 'D4', 'E2', 'D2', 'E5', 'D10', 'E8'];
/** Always listed last, in this order. */
export const BOTTOM_ORDER = ['A2', 'B4'];

const isPremium = (t: WeddingTemplate) => t.collection === 'D' || t.collection === 'E';
const byPriority = (list: string[]) => (a: WeddingTemplate, b: WeddingTemplate) => {
  const pa = list.indexOf(a.id), pb = list.indexOf(b.id);
  return (pa < 0 ? list.length : pa) - (pb < 0 ? list.length : pb)
    || getRank(a) - getRank(b) || a.collection.localeCompare(b.collection);
};

export const sortFeaturedMix = (templates: WeddingTemplate[]): WeddingTemplate[] => {
  const bottom = BOTTOM_ORDER.map((c) => templates.find((t) => t.id === c)).filter(Boolean) as WeddingTemplate[];
  const rest = templates.filter((t) => !BOTTOM_ORDER.includes(t.id));
  const low = rest.filter((t) => !isPremium(t)).sort(byPriority(AFFORDABLE_ORDER));
  const high = rest.filter(isPremium).sort(byPriority(PREMIUM_ORDER));
  const out = low.splice(0, OPENING_COUNT);
  // spread the premium designs evenly over the rest of the list
  const total = low.length + high.length;
  let placed = 0;
  for (let i = 0; i < total; i++) {
    const wantPremium = high.length && (!low.length || (placed + 1) * total <= (i + 1) * (placed + high.length) && out.length > 0 && !isPremium(out[out.length - 1]));
    if (wantPremium) { out.push(high.shift()!); placed++; } else out.push(low.shift()!);
  }
  return [...out, ...bottom];
};

export const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`;
