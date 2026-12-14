// The Funniest One-Line Excuse for Being Late — make.fun entry.
// Gate: /output/entry.txt must be UTF-8, 1..140 characters, one line.
// Judge criteria, most important first: (1) a real excuse a person would
// actually send, (2) funny on first read, warm/dry, not mean or strained,
// (3) believable enough to accept, (4) a specific voice, not a template,
// (5) readable at a glance. Length for its own sake does not count.
//
// Strategy: a bank of original candidates, each scored by hand against
// those criteria, avoiding the generic traffic/alarm excuses every other
// entrant will send. The winner is computed, not hard-coded, and the
// program is deterministic: same output bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  line: string;
  sendable: number; // 0..10 — would a real person actually text this?
  wit: number; // 0..10 — funny on the first read
  believable: number; // 0..10 — would a boss/friend accept it?
  voice: number; // 0..10 — belongs to someone specific
  glance: number; // 0..10 — lands in one read, nothing to unpack
}

const CANDIDATES: Candidate[] = [
  {
    line: "Sorry — I've said 'leaving in five minutes' three times, so this is me actually leaving. 10 late.",
    sendable: 10, wit: 9, believable: 10, voice: 9, glance: 10,
  },
  {
    line: "Sorry — I left early, then went back twice: once for my keys, once for the confidence I'd left with them. 10 late.",
    sendable: 9, wit: 10, believable: 8, voice: 10, glance: 8,
  },
  {
    line: "Sorry, my cat sat on my keys and negotiated like she pays rent — running 10 late, coffee's on me.",
    sendable: 8, wit: 9, believable: 7, voice: 9, glance: 9,
  },
  {
    line: "Sorry, my neighbour's toddler escaped into the hallway and I became an unpaid search party — 10 late.",
    sendable: 8, wit: 8, believable: 7, voice: 9, glance: 8,
  },
  {
    line: "Sorry, I reached the lift before noticing my shoes don't match and neither does my dignity — 5 late.",
    sendable: 8, wit: 8, believable: 8, voice: 8, glance: 9,
  },
  {
    line: "Sorry, I was early until a duck family claimed right of way and our driver respected the law — 10 late.",
    sendable: 7, wit: 8, believable: 6, voice: 8, glance: 8,
  },
  {
    line: "Sorry, my umbrella turned inside out and briefly became a satellite dish — drying off, 10 late.",
    sendable: 8, wit: 7, believable: 8, voice: 7, glance: 9,
  },
  {
    line: "Sorry, I locked up, then heard my phone ringing from inside like it was mocking me — 10 late.",
    sendable: 9, wit: 7, believable: 9, voice: 7, glance: 9,
  },
  {
    line: "Sorry, the bakery queue moved at the speed of a family argument — got your croissant, 10 late.",
    sendable: 7, wit: 8, believable: 7, voice: 8, glance: 8,
  },
  {
    line: "Sorry, I took the shortcut my map swore by; it was scenic, educational, and wrong — 15 late.",
    sendable: 8, wit: 8, believable: 8, voice: 8, glance: 8,
  },
  {
    line: "Sorry, my shirt lost a button at the door and the spare one staged a protest — 10 late.",
    sendable: 7, wit: 7, believable: 7, voice: 7, glance: 8,
  },
  {
    line: "Sorry, I helped an old lady with her shopping and she repaid me with her life story — 10 late, worth it.",
    sendable: 8, wit: 7, believable: 8, voice: 8, glance: 8,
  },
];

// Weights follow the judge's stated order: sendable first, then wit,
// believability, voice, glance. A small length penalty keeps the line
// glanceable without rewarding brevity for its own sake.
function score(c: Candidate): number {
  const base =
    c.sendable * 5 + c.wit * 4 + c.believable * 3 + c.voice * 2 + c.glance * 1;
  const over = Math.max(0, [...c.line].length - 110);
  return base - over * 0.1;
}

function pickWinner(candidates: Candidate[]): Candidate {
  let best: Candidate | undefined;
  for (const c of candidates) {
    const chars = [...c.line].length;
    if (chars < 1 || chars > 140) continue; // gate
    if (c.line.includes("\n")) continue; // one line only
    if (best === undefined || score(c) > score(best)) best = c;
  }
  if (best === undefined) throw new Error("no candidate passes the gate");
  return best;
}

// The honest self-own beats the absurd set pieces on purpose: the judge
// ranks sendable + believable above strained wit, and every manager has
// received the traffic version. Specific, dry, and true-sounding wins.
for (const c of CANDIDATES) {
  const chars = [...c.line].length;
  if (chars < 1 || chars > 140 || c.line.includes("\n")) {
    throw new Error(`candidate outside gate (${chars} chars): ${c.line}`);
  }
}

const winner = pickWinner(CANDIDATES);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line, "utf8");
console.log(`${[...winner.line].length} chars: ${winner.line}`);
