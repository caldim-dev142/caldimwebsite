import test from "node:test";
import assert from "node:assert/strict";
import {
  applyChessMove,
  buildChessPGN,
  createInitialChessState,
  detectChessOpening,
  findBestChessMove,
  getLegalChessMovesForSquare,
  replayChessMoves,
} from "../lib/chess.ts";

function playCoordMove(
  state: ReturnType<typeof createInitialChessState>,
  fr: number,
  fc: number,
  tr: number,
  tc: number
) {
  const move = getLegalChessMovesForSquare(fr, fc, state.board, state.enPassantTarget).find(
    (m) => m.to[0] === tr && m.to[1] === tc
  );
  assert.ok(move, `Expected legal move from [${fr},${fc}] to [${tr},${tc}]`);
  return applyChessMove(state, move);
}

test("detects openings, builds PGN, replays history, and runs AI Levels 1-5", () => {
  let state = createInitialChessState();
  state = playCoordMove(state, 6, 4, 4, 4); // e4
  state = playCoordMove(state, 1, 4, 3, 4); // e5
  state = playCoordMove(state, 7, 6, 5, 5); // Nf3
  state = playCoordMove(state, 0, 1, 2, 2); // Nc6
  state = playCoordMove(state, 7, 5, 4, 2); // Bc4

  assert.equal(detectChessOpening(state.historyMoves), "Italian Game");

  for (const level of [1, 2, 3, 4, 5] as const) {
    const move = findBestChessMove(state, level);
    assert.ok(move, `AI level ${level} should return a legal move`);
  }

  const ai5 = findBestChessMove(state, 5);
  assert.ok(ai5);
  state = applyChessMove(state, ai5);

  const replayed = replayChessMoves(state.historyMoves, 2);
  assert.equal(replayed.board[4][4]?.type, "p");
  assert.equal(replayed.board[3][4]?.type, "p");

  const pgn = buildChessPGN(state, "cpu", "w", 5);
  assert.ok(pgn.includes('[Opening "'));
  assert.ok(pgn.includes("1. e4 e5"));
});

test("disambiguates SAN notation when two knights can reach the same square", () => {
  let state = createInitialChessState();
  state = playCoordMove(state, 6, 3, 4, 3); // d4
  state = playCoordMove(state, 1, 3, 3, 3); // d5
  state = playCoordMove(state, 7, 6, 5, 5); // Nf3
  state = playCoordMove(state, 1, 4, 2, 4); // e6
  state = playCoordMove(state, 7, 1, 6, 3); // Nbd2

  const last = state.historyMoves[state.historyMoves.length - 1];
  assert.equal(last?.san, "Nbd2");
});

test("handles scholar mate checkmate detection", () => {
  let state = createInitialChessState();
  state = playCoordMove(state, 6, 4, 4, 4); // e4
  state = playCoordMove(state, 1, 4, 3, 4); // e5
  state = playCoordMove(state, 7, 5, 4, 2); // Bc4
  state = playCoordMove(state, 0, 1, 2, 2); // Nc6
  state = playCoordMove(state, 7, 3, 3, 7); // Qh5
  state = playCoordMove(state, 0, 6, 2, 5); // Nf6??
  state = playCoordMove(state, 3, 7, 1, 5); // Qxf7#

  assert.equal(state.winner, "w");
  assert.equal(state.winReason, "Checkmate");
  assert.ok(state.historyMoves[state.historyMoves.length - 1]?.san.endsWith("#"));
});
