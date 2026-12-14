import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SUDOKU_SETTINGS,
  checkSudokuConflicts,
  findSmartSudokuHint,
  generateKillerSudoku,
  generateSudoku,
  getKillerCageCombinations,
  solveCustomSudoku,
} from "../lib/sudoku.ts";

test("generates uniquely solvable classic Sudoku and finds smart hints", () => {
  const { puzzle, solution } = generateSudoku("hard");
  assert.equal(puzzle.length, 9);
  assert.equal(solution.length, 9);

  const solved = solveCustomSudoku(puzzle);
  assert.equal(solved.status, "unique");
  assert.deepEqual(solved.solution, solution);

  const hint = findSmartSudokuHint(puzzle, puzzle, solution, [0, 0]);
  assert.ok(hint, "Expected a smart hint on an unsolved hard puzzle");
  assert.equal(solution[hint.cell[0]][hint.cell[1]], hint.value);
});

test("generates Killer cages covering all 81 cells and computes cage combinations", () => {
  const killer = generateKillerSudoku("hard");
  assert.ok(killer.cages.length > 0);

  let coveredCells = 0;
  for (const cage of killer.cages) {
    coveredCells += cage.cells.length;
    const actualSum = cage.cells.reduce(
      (acc, [r, c]) => acc + killer.solution[r][c],
      0
    );
    assert.equal(actualSum, cage.sum);
  }
  assert.equal(coveredCells, 81);

  assert.deepEqual(getKillerCageCombinations(15, 2), ["6+9", "7+8"]);
  assert.equal(DEFAULT_SUDOKU_SETTINGS.showRemainingCount, true);
});

test("detects row/col/box conflicts", () => {
  const board = Array.from({ length: 9 }, () => Array(9).fill(0));
  board[0][0] = 5;
  board[0][8] = 5;
  const conflicts = checkSudokuConflicts(board);
  assert.equal(conflicts.has("0-0"), true);
  assert.equal(conflicts.has("0-8"), true);
});
