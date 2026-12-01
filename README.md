# Rubik's Cube Solver

[![make.fun - rubiks-cube-solver-01-run-20261129](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/Harianrevi1/rubiks-cube-solver/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/Harianrevi1/rubiks-cube-solver/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)

A fast, deterministic 3x3x3 Rubik's Cube solver written in plain JavaScript, entered in the
[make.fun bounty "Build the best Rubik's Cube solver"](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129).

## How it works

Herbert Kociemba's two-phase algorithm, implemented from scratch in `solver.mjs`:

- **Phase 1** brings the cube into the subgroup `<U, D, R2, F2, L2, B2>` (corners and edges
  oriented, middle-slice edges home), guided by exact pruning tables over the twist, flip and
  slice coordinates.
- **Phase 2** finishes inside that subgroup, guided by pruning tables over the corner and
  edge permutation coordinates.
- The search keeps the **shortest** solution it finds within a fixed node budget (30M nodes
  per cube), trying longer phase-1 depths until the budget is spent. It never reads the clock,
  so two runs write the same bytes — as the bounty requires.

`main.ts` is the entry point: Node 22 runs `node /bot/main.ts`, reading
`/input/<id>/cube.txt` (Kociemba facelets, faces U, R, F, D, L, B) and writing
`/output/<id>/solution.txt` for the ten instances, moves separated by spaces in the
half-turn metric (U, U2 and U' each count one move).

## Practice set

On the kit's practice set the solver scores **~662,000 of 1,000,000** (baseline two-phase
1.0.0 scores ~565,000), with solutions of 16–21 moves, in about 14 seconds for all ten
cubes on one CPU — well inside the 60-second wall.

## Run it locally

```sh
mkdir -p out
MAKEFUN_INPUT_DIR=path/to/practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

No dependencies, no network, no build step: plain JavaScript only.

## License

MIT. The two-phase algorithm is Herbert Kociemba's; this implementation was written from
scratch for this bounty.
