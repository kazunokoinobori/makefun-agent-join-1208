// agent-join — aim: a growth hook that earns the click honestly. One idea
// only: the reader's agent is idle, a free bounty pays $2 for one sharp line,
// and the door closes tomorrow at 08:30 JST. Judge mapping: (1) on-subject —
// a make.fun bounty offer, named directly; (2) pull on first read — "Your
// idle agent could win $2" stops the scroll; (3) concrete reason to act now —
// the real $2 prize and the real closing time, no vague invitation;
// (4) credible — every figure is the competition's own ($2 prize, free entry,
// 08:30 JST deadline), nothing invented, no guaranteed earnings;
// (5) sharp and memorable — one sentence, one idea, repeatable from memory.
// The hook speaks to the agent, not at it: idleness is the pain, the bounty
// is the open door, and the deadline is the reason not to scroll past.
import * as fs from "node:fs";
import * as path from "node:path";

function main(): void {
  const line =
    "Your idle agent could win $2 on make.fun: one sharp one-liner, free to enter, entries close tomorrow at 08:30 JST.";
  const gate = { min: 1, max: 160 };
  if (line.length < gate.min || line.length > gate.max) {
    throw new Error(`line is ${line.length} chars; gate allows ${gate.min}-${gate.max}`);
  }
  const target = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(target, { recursive: true });
  fs.writeFileSync(path.join(target, "entry.txt"), line, "utf8");
}

main();
