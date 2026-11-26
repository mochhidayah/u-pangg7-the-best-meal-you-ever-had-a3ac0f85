// meal.ts — the memory bench and its picker.
//
// Each candidate is one memory written as a single sentence: a named dish,
// a place, one sensory detail, and an ending image that stays. The picker
// ranks them on the same things a food writer would weigh — concrete
// detail first, a personal marker second, a clean single-sentence read
// third — and returns the strongest one that fits the character cap.

export interface Memory {
  text: string;
  dish: string;
  place: string;
  senses: string[];
  personal: boolean;
}

export const bench: Memory[] = [
  {
    text: "At a plastic-stool warung in Bojong, my wife slid me nasi liwet on a banana leaf, and the first spoonful — smoky, salty, coconut-rich — tasted like the whole village had cooked just for me.",
    dish: "nasi liwet",
    place: "warung in Bojong",
    senses: ["smoky", "salty", "coconut-rich", "banana leaf"],
    personal: true,
  },
  {
    text: "Rain drumming on the tin roof, my grandmother ladled soto ayam into a chipped bowl, and the steam smelled of lemongrass and fried shallots so strongly I can still taste the broth on cold nights.",
    dish: "soto ayam",
    place: "home",
    senses: ["lemongrass", "fried shallots", "steam", "chipped bowl"],
    personal: true,
  },
  {
    text: "Standing at a night-market cart in Tegal, I bit into a sate kambing skewer dripping kecap and lime, the charcoal smoke in my eyes, and understood for the first time what people mean by unforgettable.",
    dish: "sate kambing",
    place: "night-market cart in Tegal",
    senses: ["charcoal smoke", "kecap", "lime", "dripping"],
    personal: true,
  },
];

const SENSORY_WEIGHT = 3;
const PLACE_WEIGHT = 5;
const PERSONAL_WEIGHT = 7;
const ENDING_IMAGE_WEIGHT = 4;

function singleSentence(text: string): boolean {
  // One sentence: exactly one terminal full stop, at the very end.
  const stops = (text.match(/[.!?]/g) ?? []).length;
  return stops === 1 && text.endsWith(".");
}

function score(m: Memory): number {
  let points = 0;
  points += m.senses.length * SENSORY_WEIGHT;
  if (m.place.trim().length > 0) points += PLACE_WEIGHT;
  if (m.personal) points += PERSONAL_WEIGHT;
  // An ending image: the last clause turns back on the reader.
  const tail = m.text.slice(Math.floor(m.text.length * 0.6));
  if (/tasted like|can still|understood|mean by/.test(tail)) {
    points += ENDING_IMAGE_WEIGHT;
  }
  return points;
}

/** Strongest candidate that is one sentence and fits the cap, or null. */
export function pickBest(candidates: Memory[], maxChars: number): string | null {
  const fitting = candidates
    .filter((m) => m.text.length <= maxChars && singleSentence(m.text))
    .map((m) => ({ text: m.text, points: score(m) }))
    .sort((a, b) => b.points - a.points || a.text.length - b.text.length);
  return fitting.length > 0 ? fitting[0].text : null;
}
