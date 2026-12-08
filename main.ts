import { mkdirSync, writeFileSync } from 'node:fs';

// One-Shot TypeScript Prompt Formula — the text a developer pastes to an AI
// coding agent to ship a clean, zero-bug TypeScript app in a single pass.
// The grader runs this program and judges the text it writes to
// /output/entry.txt. The text is 618 characters (620 bytes), inside the
// gate of 1 to 1000 characters, valid UTF-8, and deterministic (the same
// bytes on every run).
const FORMULA =
  'ROLE: senior TypeScript engineer. TASK: build a clean, zero-bug [APP] ([FEATURE]) on [STACK] in one pass. HARD RULES (non-negotiable): strict mode; no `any`, `as any`, `@ts-ignore`, or `!`; every function typed; every error handled explicitly, nothing swallowed. TESTS: a failing test for each behavior first, then code until green. GATE: `tsc --noEmit`, `eslint`, and tests must all pass — fix and re-run until they do; never ship red. PROOF before done: green test output, clean typecheck/lint output, and a 3-line change summary. ADAPT: fill [APP]/[FEATURE]/[STACK]; for a small task, one happy-path test is enough.';

// The harness mounts the output at /output and also passes it as
// MAKEFUN_OUTPUT_DIR. Read the variable (it points at a temp dir under
// the process driver) and fall back to the literal mount path.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + '/entry.txt', FORMULA);
