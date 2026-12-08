import { bestHand, buildPots, settle, shuffledDeck } from "./poker.ts";

export type Phase = "preflop" | "flop" | "turn" | "river" | "complete";
export type Action =
  | { type: "fold" | "check" | "call" | "allin" }
  | { type: "bet" | "raise"; to: number }; // `to` = total bet for this round

interface P {
  id: string; stack: number; bet: number; committed: number;
  folded: boolean; allIn: boolean; acted: boolean; locked: boolean; hole: number[];
}

/** One authoritative hand of Texas Hold'em. Chips are virtual. */
export class Hand {
  players: P[];
  dealer: number;
  phase: Phase = "preflop";
  board: number[] = [];
  currentBet = 0;
  minRaise: number;
  toAct = -1;
  seq = 0; // bump on every accepted action; clients must echo it (blocks duplicates)
  showdown = false;
  result: Record<string, number> | null = null;
  private deck: number[];
  private di = 0;
  private bb: number;

  constructor(seats: { id: string; stack: number }[], dealer: number, sb: number, bb: number, deck = shuffledDeck()) {
    if (seats.length < 2) throw new Error("Хамгийн багадаа 2 тоглогч хэрэгтэй");
    this.players = seats.map((s) => ({ ...s, bet: 0, committed: 0, folded: false, allIn: false, acted: false, locked: false, hole: [] }));
    this.dealer = dealer; this.bb = bb; this.minRaise = bb; this.deck = deck;
    const n = this.players.length;
    const sbI = n === 2 ? dealer : (dealer + 1) % n;
    const bbI = (sbI + 1) % n;
    this.post(sbI, sb); this.post(bbI, bb);
    this.currentBet = Math.max(...this.players.map((p) => p.bet));
    for (let r = 0; r < 2; r++) for (let k = 0; k < n; k++) this.players[(sbI + k) % n].hole.push(this.deck[this.di++]);
    this.toAct = this.nextNeeding(n === 2 ? sbI : (bbI + 1) % n);
    this.progress();
  }

  private post(i: number, amt: number) {
    const p = this.players[i]; const a = Math.min(amt, p.stack);
    p.stack -= a; p.bet += a; p.committed += a;
    if (p.stack === 0) p.allIn = true;
  }
  private needs(p: P) { return !p.folded && !p.allIn && (!p.acted || p.bet < this.currentBet); }
  private nextNeeding(from: number) {
    const n = this.players.length;
    for (let k = 0; k < n; k++) { const i = (from + k) % n; if (this.needs(this.players[i])) return i; }
    return -1;
  }
  private roundDone() {
    const live = this.players.filter((p) => !p.folded);
    if (live.length === 1) return true;
    const act = live.filter((p) => !p.allIn);
    return act.every((p) => p.bet === this.currentBet && (p.acted || act.length <= 1));
  }

  act(playerId: string, seq: number, a: Action) {
    if (this.phase === "complete") throw new Error("Гар дууссан");
    if (seq !== this.seq) throw new Error("Хуучирсан эсвэл давхардсан үйлдэл");
    const idx = this.toAct;
    const p = this.players[idx];
    if (!p || p.id !== playerId) throw new Error("Таны ээлж биш");
    const toCall = this.currentBet - p.bet;
    const max = p.bet + p.stack;
    switch (a.type) {
      case "fold": p.folded = true; break;
      case "check": if (toCall > 0) throw new Error("Check хийх боломжгүй"); break;
      case "call": if (toCall <= 0) throw new Error("Call хийх зүйл алга"); this.post(idx, toCall); break;
      case "allin": max > this.currentBet ? this.raise(idx, max) : this.post(idx, p.stack); break;
      case "bet": case "raise": {
        if (!Number.isInteger(a.to)) throw new Error("Буруу дүн");
        if (p.locked) throw new Error("Raise хийх эрхгүй (богино all-in)");
        if (a.to > max || a.to <= this.currentBet) throw new Error("Буруу дүн");
        if (a.to < this.currentBet + this.minRaise && a.to !== max) throw new Error("Хамгийн бага raise-аас бага");
        this.raise(idx, a.to); break;
      }
    }
    p.acted = true;
    this.seq++;
    this.toAct = this.nextNeeding((idx + 1) % this.players.length);
    this.progress();
  }

  private raise(idx: number, to: number) {
    const p = this.players[idx]; const size = to - this.currentBet;
    this.post(idx, to - p.bet); this.currentBet = to;
    const full = size >= this.minRaise;
    if (full) this.minRaise = size;
    this.players.forEach((q, i) => {
      if (i === idx) return;
      if (full) { q.acted = false; q.locked = false; }
      else if (q.acted) { q.acted = false; q.locked = true; } // short all-in: may call/fold only
    });
  }

  /** Called when the turn timer expires: check if free, otherwise fold. */
  timeout() {
    const p = this.players[this.toAct]; if (!p) return;
    this.act(p.id, this.seq, { type: this.currentBet === p.bet ? "check" : "fold" });
  }

  private progress() {
    const n = this.players.length;
    for (;;) {
      if (this.players.filter((p) => !p.folded).length === 1) return this.finish();
      if (!this.roundDone()) return;
      if (this.phase === "river") return this.finish();
      for (const p of this.players) { p.bet = 0; p.acted = false; p.locked = false; }
      this.currentBet = 0; this.minRaise = this.bb;
      if (this.phase === "preflop") { this.phase = "flop"; this.deal(3); }
      else if (this.phase === "flop") { this.phase = "turn"; this.deal(1); }
      else { this.phase = "river"; this.deal(1); }
      this.toAct = this.nextNeeding((this.dealer + 1) % n);
    }
  }
  private deal(k: number) { for (let i = 0; i < k; i++) this.board.push(this.deck[this.di++]); }

  private finish() {
    const live = this.players.filter((p) => !p.folded);
    this.phase = "complete"; this.toAct = -1;
    const scores: Record<string, number> = {};
    if (live.length > 1) {
      this.showdown = true;
      while (this.board.length < 5) this.deal(1);
      for (const p of live) scores[p.id] = bestHand([...p.hole, ...this.board]);
    } else scores[live[0].id] = 1;
    const pots = buildPots(this.players.map((p) => ({ id: p.id, committed: p.committed, folded: p.folded })));
    const n = this.players.length;
    const order = Array.from({ length: n }, (_, k) => this.players[(this.dealer + 1 + k) % n].id);
    this.result = settle(pots, scores, order);
    for (const p of this.players) { p.stack += this.result[p.id] ?? 0; p.bet = 0; }
  }

  /** The ONLY shape that may be sent to a client. Other players' hole cards are hidden until showdown. */
  view(viewerId: string) {
    return {
      phase: this.phase, board: [...this.board], seq: this.seq,
      pot: this.players.reduce((s, p) => s + p.committed, 0),
      currentBet: this.currentBet, minRaise: this.minRaise,
      toAct: this.toAct >= 0 ? this.players[this.toAct].id : null,
      result: this.result,
      players: this.players.map((p) => ({
        id: p.id, stack: p.stack, bet: p.bet, folded: p.folded, allIn: p.allIn,
        hole: p.id === viewerId || (this.showdown && !p.folded) ? [...p.hole] : null,
      })),
    };
  }
}
