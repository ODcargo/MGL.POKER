import { randomInt } from "node:crypto";

// Card = 0..51. rank = 2..14 (c % 13 + 2), suit = floor(c / 13).
export const rankOf = (c: number) => (c % 13) + 2;
export const suitOf = (c: number) => Math.floor(c / 13);

export const HAND_NAMES_MN = [
  "Өндөр хөзөр", "Нэг хос", "Хоёр хос", "Гурвал", "Straight",
  "Flush", "Full House", "Дөрвөл", "Straight Flush", "Royal Flush",
];

/** Fisher-Yates shuffle using a CSPRNG. Runs on the server only. */
export function shuffledDeck(): number[] {
  const d = Array.from({ length: 52 }, (_, i) => i);
  for (let i = d.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [d[i], d[j]] = [d[j], d[i]];
  }
  return d;
}

/** Score of exactly 5 cards. Higher is better; ties are exact equals. */
export function eval5(cards: number[]): number {
  const ranks = cards.map(rankOf).sort((a, b) => b - a);
  const flush = cards.every((c) => suitOf(c) === suitOf(cards[0]));
  const counts = new Map<number, number>();
  for (const r of ranks) counts.set(r, (counts.get(r) ?? 0) + 1);
  // Group by (count desc, rank desc) so tiebreakers compare correctly.
  const groups = [...counts.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0]);
  let order = groups.map(([r]) => r);
  const shape = groups.map(([, n]) => n).join("");

  let straightHigh = 0;
  if (groups.length === 5) {
    if (ranks[0] - ranks[4] === 4) straightHigh = ranks[0];
    else if (ranks.join() === "14,5,4,3,2") { straightHigh = 5; order = [5, 4, 3, 2, 1]; }
  }

  let cat: number;
  if (straightHigh && flush) cat = straightHigh === 14 ? 9 : 8;
  else if (shape === "41") cat = 7;
  else if (shape === "32") cat = 6;
  else if (flush) cat = 5;
  else if (straightHigh) cat = 4;
  else if (shape === "311") cat = 3;
  else if (shape === "221") cat = 2;
  else if (shape === "2111") cat = 1;
  else cat = 0;

  while (order.length < 5) order.push(0); // fixed width so categories never collide
  return order.reduce((s, r) => s * 15 + r, cat);
}

/** Best 5-of-7 (or of 5..7) cards. Returns score; category = floor(score / 15^5). */
export function bestHand(cards: number[]): number {
  let best = -1;
  const n = cards.length;
  const pick: number[] = [];
  const rec = (start: number) => {
    if (pick.length === 5) { best = Math.max(best, eval5(pick.map((i) => cards[i]))); return; }
    for (let i = start; i < n; i++) { pick.push(i); rec(i + 1); pick.pop(); }
  };
  rec(0);
  return best;
}
export const categoryOf = (score: number) => Math.floor(score / 15 ** 5);

export interface Contribution { id: string; committed: number; folded: boolean }
export interface Pot { amount: number; eligible: string[] }

/** Main pot + side pots from total chips committed per player. */
export function buildPots(players: Contribution[]): Pot[] {
  const levels = [...new Set(players.filter((p) => p.committed > 0).map((p) => p.committed))].sort((a, b) => a - b);
  const pots: Pot[] = [];
  let prev = 0;
  for (const lvl of levels) {
    const amount = players.reduce((s, p) => s + Math.max(0, Math.min(p.committed, lvl) - prev), 0);
    const eligible = players.filter((p) => !p.folded && p.committed >= lvl).map((p) => p.id);
    if (amount > 0) {
      // Fold-only layers (no eligible players) roll into the previous pot.
      if (eligible.length === 0 && pots.length) pots[pots.length - 1].amount += amount;
      else if (pots.length && pots[pots.length - 1].eligible.join() === eligible.join()) pots[pots.length - 1].amount += amount;
      else pots.push({ amount, eligible });
    }
    prev = lvl;
  }
  return pots;
}

/** Awards each pot to its best eligible hand(s). Odd chips go to earliest seats. Returns id -> winnings. */
export function settle(pots: Pot[], scores: Record<string, number>, seatOrder: string[]): Record<string, number> {
  const won: Record<string, number> = {};
  for (const pot of pots) {
    const top = Math.max(...pot.eligible.map((id) => scores[id]));
    const winners = seatOrder.filter((id) => pot.eligible.includes(id) && scores[id] === top);
    const share = Math.floor(pot.amount / winners.length);
    let rem = pot.amount - share * winners.length;
    for (const id of winners) { won[id] = (won[id] ?? 0) + share + (rem-- > 0 ? 1 : 0); }
  }
  return won;
}
