import test from "node:test";
import assert from "node:assert/strict";
import { bestHand, categoryOf, buildPots, settle, shuffledDeck } from "./poker.ts";

// helper: "As Kh" -> card index (rank 2..14, suits c d h s)
const card = (s: string) => "cdhs".indexOf(s[1]) * 13 + ("23456789TJQKA".indexOf(s[0]));
const hand = (s: string) => bestHand(s.split(" ").map(card));

test("hand categories", () => {
  assert.equal(categoryOf(hand("As Ks Qs Js Ts 2c 3d")), 9);
  assert.equal(categoryOf(hand("9h 8h 7h 6h 5h Ac Ad")), 8);
  assert.equal(categoryOf(hand("9h 9d 9s 9c 5h 2c 3d")), 7);
  assert.equal(categoryOf(hand("9h 9d 9s 5c 5h 2c 3d")), 6);
  assert.equal(categoryOf(hand("2h 9h 4h 6h Kh 7c 3d")), 5);
  assert.equal(categoryOf(hand("Ah 2d 3s 4c 5h 9c Kd")), 4); // wheel
  assert.equal(categoryOf(hand("9h 9d 9s 4c 5h 2c Kd")), 3);
  assert.equal(categoryOf(hand("9h 9d 4s 4c 5h 2c Kd")), 2);
  assert.equal(categoryOf(hand("9h 9d 4s 3c 5h 2c Kd")), 1);
  assert.equal(categoryOf(hand("9h Td 4s 3c 5h 2c Kd")), 0);
});

test("ordering and ties", () => {
  assert.ok(hand("Ah Kd Qs Jc 9h 2c 3d") > hand("Ah Kd Qs Jc 8h 2c 3d")); // kicker
  assert.ok(hand("6h 5d 4s 3c 2h Kc Kd") > hand("Ah 2d 3s 4c 5h 9c Kd")); // 6-high > wheel
  assert.equal(hand("Ah Kd Qs Jc 9h 2c 3d"), hand("As Kh Qd Jh 9c 2d 3c")); // exact tie
});

test("side pots with multiple all-ins", () => {
  const pots = buildPots([
    { id: "A", committed: 100, folded: false },
    { id: "B", committed: 300, folded: false },
    { id: "C", committed: 300, folded: false },
    { id: "D", committed: 50, folded: true },
  ]);
  assert.deepEqual(pots, [
    { amount: 350, eligible: ["A", "B", "C"] },
    { amount: 400, eligible: ["B", "C"] },
  ]);
  const won = settle(pots, { A: 10, B: 5, C: 5 }, ["A", "B", "C"]);
  assert.deepEqual(won, { A: 350, B: 200, C: 200 }); // A wins main, B/C split side
});

test("split pot odd chip and chip conservation", () => {
  const pots = buildPots([
    { id: "A", committed: 101, folded: false },
    { id: "B", committed: 100, folded: false },
  ]);
  const won = settle(pots, { A: 7, B: 7 }, ["A", "B"]);
  assert.equal(Object.values(won).reduce((a, b) => a + b, 0), 201);
});

test("shuffle is a permutation", () => {
  const d = shuffledDeck();
  assert.equal(new Set(d).size, 52);
});
