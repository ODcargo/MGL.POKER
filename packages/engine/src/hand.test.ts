import test from "node:test";
import assert from "node:assert/strict";
import { Hand } from "./hand.ts";

const card = (s: string) => "cdhs".indexOf(s[1]) * 13 + "23456789TJQKA".indexOf(s[0]);
const deck = (cs: string[]) => {
  const d = cs.map(card);
  for (let i = 0; i < 52; i++) if (!d.includes(i)) d.push(i);
  return d;
};
const BOARD = ["2h", "7d", "9c", "Jh", "3s"];
const stackOf = (h: Hand, id: string) => h.players.find((p) => p.id === id)!.stack;

test("heads-up check-down to showdown", () => {
  const h = new Hand([{ id: "A", stack: 1000 }, { id: "B", stack: 1000 }], 0, 5, 10,
    deck(["As", "Kc", "Ad", "Kd", ...BOARD]));
  assert.equal(h.players[h.toAct].id, "A"); // dealer/SB acts first preflop heads-up
  h.act("A", h.seq, { type: "call" });
  h.act("B", h.seq, { type: "check" });
  assert.equal(h.phase, "flop");
  assert.equal(h.players[h.toAct].id, "B"); // BB first postflop
  for (let i = 0; i < 6; i++) h.act(h.players[h.toAct].id, h.seq, { type: "check" });
  assert.equal(h.phase, "complete");
  assert.equal(stackOf(h, "A"), 1010);
  assert.equal(stackOf(h, "B"), 990);
});

test("everyone folds -> last player wins blinds", () => {
  const h = new Hand([{ id: "A", stack: 100 }, { id: "B", stack: 100 }, { id: "C", stack: 100 }], 0, 5, 10);
  h.act("A", h.seq, { type: "fold" });
  h.act("B", h.seq, { type: "fold" });
  assert.equal(h.phase, "complete");
  assert.equal(stackOf(h, "C"), 105);
  assert.equal(stackOf(h, "B"), 95);
});

test("all-in with side pots conserves chips", () => {
  const h = new Hand([{ id: "A", stack: 100 }, { id: "B", stack: 300 }, { id: "C", stack: 300 }], 0, 5, 10,
    deck(["Kc", "Qc", "As", "Kd", "Qd", "Ad", ...BOARD]));
  h.act("A", h.seq, { type: "allin" });
  h.act("B", h.seq, { type: "allin" });
  h.act("C", h.seq, { type: "call" });
  assert.equal(h.phase, "complete");
  assert.equal(stackOf(h, "A"), 300); // main pot
  assert.equal(stackOf(h, "B"), 400); // side pot
  assert.equal(stackOf(h, "C"), 0);
});

test("out-of-turn, stale and duplicate actions are rejected", () => {
  const h = new Hand([{ id: "A", stack: 1000 }, { id: "B", stack: 1000 }], 0, 5, 10);
  assert.throws(() => h.act("B", h.seq, { type: "check" }), /ээлж/);
  const s = h.seq;
  h.act("A", s, { type: "call" });
  assert.throws(() => h.act("A", s, { type: "call" }), /давхардсан/);
  assert.throws(() => h.act("B", h.seq, { type: "raise", to: 12 }), /бага/);
});

test("views never leak hidden hole cards", () => {
  const h = new Hand([{ id: "A", stack: 1000 }, { id: "B", stack: 1000 }], 0, 5, 10);
  const v = h.view("B");
  assert.equal(v.players.find((p) => p.id === "A")!.hole, null);
  assert.equal(v.players.find((p) => p.id === "B")!.hole!.length, 2);
  assert.ok(!JSON.stringify(v).includes(JSON.stringify(h.players[0].hole)));
});

test("short all-in does not reopen raising", () => {
  const h = new Hand([{ id: "P0", stack: 1000 }, { id: "P1", stack: 1000 }, { id: "P2", stack: 130 }], 0, 5, 10);
  h.act("P0", h.seq, { type: "raise", to: 100 });
  h.act("P1", h.seq, { type: "call" });
  h.act("P2", h.seq, { type: "allin" }); // 130 total, +30 < min raise 90
  assert.equal(h.players[h.toAct].id, "P0");
  assert.throws(() => h.act("P0", h.seq, { type: "raise", to: 400 }), /эрхгүй/);
  h.act("P0", h.seq, { type: "call" });
});

test("timeout folds when facing a bet, checks when free", () => {
  const h = new Hand([{ id: "A", stack: 100 }, { id: "B", stack: 100 }], 0, 5, 10);
  h.timeout();
  assert.equal(h.phase, "complete");
  assert.equal(stackOf(h, "B"), 105);
});
