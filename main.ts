// rubiks-cube-solver: entry point. Node 22 runs `node /bot/main.ts`: it reads every
// /input/<id>/cube.txt (Kociemba facelets) and writes /output/<id>/solution.txt with the
// shortest solution the search finds, in the half-turn metric, moves separated by spaces.
// The solver lives in solver.mjs; this file only drives it with one fixed node budget per
// cube, split over the move orderings, so two runs write the same bytes.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName, solveTwoPhase } from './solver.mjs';

// Fixed node budget per cube: one ordering, 30M nodes. (Measured on the practice set:
// 2.4M nodes scores ~634k, 10M ~654k, 30M ~662k, 50M ~670k in ~26s; 30M keeps the
// whole run near 14s, far inside the 60s wall even on a slower sandbox CPU.)
const ORDER_BUDGETS = [30000000];

function solveCube(cube) {
  let best = null;
  for (let o = 0; o < ORDER_BUDGETS.length; o++) {
    const { moves } = solveTwoPhase(cube, { maxLength: 22, nodes: ORDER_BUDGETS[o], order: o });
    if (moves !== null && (best === null || moves.length < best.length)) best = moves;
    if (best !== null && best.length <= 16) break;
  }
  return best;
}

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for (const id of readdirSync(I).sort()) {
  const facelets = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(facelets);
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const moves = solveCube(cube);
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
