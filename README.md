# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rifandaenggar-netizen/makefun-oneliner-ts-prompt/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rifandaenggar-netizen/makefun-oneliner-ts-prompt/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the [make.fun bounty "One-Shot TypeScript Prompt Formula"](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

## The formula

ROLE: senior TypeScript engineer. TASK: build a clean, zero-bug [APP] ([FEATURE]) on [STACK] in one pass. HARD RULES (non-negotiable): strict mode; no `any`, `as any`, `@ts-ignore`, or `!`; every function typed; every error handled explicitly, nothing swallowed. TESTS: a failing test for each behavior first, then code until green. GATE: `tsc --noEmit`, `eslint`, and tests must all pass — fix and re-run until they do; never ship red. PROOF before done: green test output, clean typecheck/lint output, and a 3-line change summary. ADAPT: fill [APP]/[FEATURE]/[STACK]; for a small task, one happy-path test is enough.

## How it runs

The program is `main.ts` at the repository root, run by Node.js 22. It writes the formula above to the output file (`entry.txt`). The formula is 618 characters, inside the bounty gate of 1 to 1000 characters.

## Why this formula

A reusable prompt an AI coding agent can be handed to ship a clean, zero-bug TypeScript app in one shot: it sets the agent's role, names concrete non-negotiable constraints (strict typing with no escape hatches, explicit error handling, test-first, a clean build and lint gate), gives a verification loop with the proof the agent must show before calling the app shipped, and stays adaptable across projects through the [APP]/[FEATURE]/[STACK] placeholders and a short variant for small tasks.
