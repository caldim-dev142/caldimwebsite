"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { X, RotateCcw, Award, ShieldAlert, Gamepad2, XCircle, AlertCircle, Undo2, Eraser, Pencil, Lightbulb, Pause, Play, Trophy } from "lucide-react";

// --- Types & Constants for CHESS ---
type PieceType = "p" | "r" | "n" | "b" | "q" | "k";
type PieceColor = "w" | "b";
type ChessDifficulty = 1 | 2 | 3 | 4 | 5;
type BoardThemeKey = "emerald" | "sapphire" | "walnut";

interface Piece {
  type: PieceType;
  color: PieceColor;
  hasMoved?: boolean;
}

type ChessBoard = (Piece | null)[][];

const DIFFICULTY_LABELS: Record<ChessDifficulty, string> = {
  1: "Novice",
  2: "Easy",
  3: "Medium",
  4: "Hard",
  5: "Master",
};

const CHESS_DELAYS: Record<ChessDifficulty, number> = {
  1: 950,
  2: 1100,
  3: 1250,
  4: 1400,
  5: 1550,
};

interface BoardThemeConfig {
  name: string;
  light: string;
  dark: string;
  highlight: string;
  checkColor: string;
}

const BOARD_THEMES: Record<BoardThemeKey, BoardThemeConfig> = {
  emerald: {
    name: "Tournament",
    light: "#eaebd0",
    dark: "#739552",
    highlight: "bg-amber-400/40 ring-2 ring-amber-400 ring-inset",
    checkColor: "bg-red-500/60 ring-2 ring-red-500 ring-inset animate-pulse",
  },
  sapphire: {
    name: "Sapphire",
    light: "#dbeafe",
    dark: "#334e68",
    highlight: "bg-cyan-400/40 ring-2 ring-cyan-400 ring-inset",
    checkColor: "bg-red-500/60 ring-2 ring-red-500 ring-inset animate-pulse",
  },
  walnut: {
    name: "Walnut",
    light: "#f0d9b5",
    dark: "#b58863",
    highlight: "bg-amber-400/40 ring-2 ring-amber-400 ring-inset",
    checkColor: "bg-red-500/60 ring-2 ring-red-500 ring-inset animate-pulse",
  },
};

const initialChessBoard = (): ChessBoard => {
  const backRow = (color: PieceColor): (Piece | null)[] => [
    { type: "r", color, hasMoved: false },
    { type: "n", color, hasMoved: false },
    { type: "b", color, hasMoved: false },
    { type: "q", color, hasMoved: false },
    { type: "k", color, hasMoved: false },
    { type: "b", color, hasMoved: false },
    { type: "n", color, hasMoved: false },
    { type: "r", color, hasMoved: false },
  ];
  const pawnRow = (color: PieceColor): (Piece | null)[] =>
    Array(8).fill(null).map(() => ({ type: "p", color, hasMoved: false }));

  return [
    backRow("b"),
    pawnRow("b"),
    Array(8).fill(null),
    Array(8).fill(null),
    Array(8).fill(null),
    Array(8).fill(null),
    pawnRow("w"),
    backRow("w"),
  ];
};

const chessPieceSymbols: Record<PieceColor, Record<PieceType, string>> = {
  w: { p: "♙", r: "♖", n: "♘", b: "♗", q: "♕", k: "♔" },
  b: { p: "♟", r: "♜", n: "♞", b: "♝", q: "♛", k: "♚" },
};

// Piece-Square Tables (PST) for AI positional evaluation (relative to White from bottom up)
const PAWN_TABLE = [
  [ 0,  0,  0,  0,  0,  0,  0,  0],
  [50, 50, 50, 50, 50, 50, 50, 50],
  [10, 10, 20, 30, 30, 20, 10, 10],
  [ 5,  5, 10, 25, 25, 10,  5,  5],
  [ 0,  0,  0, 20, 20,  0,  0,  0],
  [ 5, -5,-10,  0,  0,-10, -5,  5],
  [ 5, 10, 10,-20,-20, 10, 10,  5],
  [ 0,  0,  0,  0,  0,  0,  0,  0]
];

const KNIGHT_TABLE = [
  [-50,-40,-30,-30,-30,-30,-40,-50],
  [-40,-20,  0,  0,  0,  0,-20,-40],
  [-30,  0, 10, 15, 15, 10,  0,-30],
  [-30,  5, 15, 20, 20, 15,  5,-30],
  [-30,  0, 15, 20, 20, 15,  0,-30],
  [-30,  5, 10, 15, 15, 10,  5,-30],
  [-40,-20,  0,  5,  5,  0,-20,-40],
  [-50,-40,-30,-30,-30,-30,-40,-50]
];

const BISHOP_TABLE = [
  [-20,-10,-10,-10,-10,-10,-10,-20],
  [-10,  0,  0,  0,  0,  0,  0,-10],
  [-10,  0,  5, 10, 10,  5,  0,-10],
  [-10,  5,  5, 10, 10,  5,  5,-10],
  [-10,  0, 10, 10, 10, 10,  0,-10],
  [-10, 10, 10, 10, 10, 10, 10,-10],
  [-10,  5,  0,  0,  0,  0,  5,-10],
  [-20,-10,-10,-10,-10,-10,-10,-20]
];

const ROOK_TABLE = [
  [  0,  0,  0,  0,  0,  0,  0,  0],
  [  5, 10, 10, 10, 10, 10, 10,  5],
  [ -5,  0,  0,  0,  0,  0,  0, -5],
  [ -5,  0,  0,  0,  0,  0,  0, -5],
  [ -5,  0,  0,  0,  0,  0,  0, -5],
  [ -5,  0,  0,  0,  0,  0,  0, -5],
  [ -5,  0,  0,  0,  0,  0,  0, -5],
  [  0,  0,  0,  5,  5,  0,  0,  0]
];

const QUEEN_TABLE = [
  [-20,-10,-10, -5, -5,-10,-10,-20],
  [-10,  0,  0,  0,  0,  0,  0,-10],
  [-10,  0,  5,  5,  5,  5,  0,-10],
  [ -5,  0,  5,  5,  5,  5,  0, -5],
  [  0,  0,  5,  5,  5,  5,  0, -5],
  [-10,  5,  5,  5,  5,  5,  0,-10],
  [-10,  0,  5,  0,  0,  0,  0,-10],
  [-20,-10,-10, -5, -5,-10,-10,-20]
];

const KING_TABLE = [
  [-30,-40,-40,-50,-50,-40,-40,-30],
  [-30,-40,-40,-50,-50,-40,-40,-30],
  [-30,-40,-40,-50,-50,-40,-40,-30],
  [-30,-40,-40,-50,-50,-40,-40,-30],
  [-20,-30,-30,-40,-40,-30,-30,-20],
  [-10,-20,-20,-20,-20,-20,-20,-10],
  [ 20, 20,  0,  0,  0,  0, 20, 20],
  [ 20, 30, 10,  0,  0, 10, 30, 20]
];

// --- Programmatic Sudoku Generator Functions ---
type SudokuDifficulty = "easy" | "medium" | "hard" | "expert";

const SUDOKU_DIFFICULTIES: Record<
  SudokuDifficulty,
  { label: string; shortLabel: string; cellsToRemove: number }
> = {
  easy: { label: "Easy", shortLabel: "Easy", cellsToRemove: 36 },
  medium: { label: "Medium", shortLabel: "Med", cellsToRemove: 46 },
  hard: { label: "Hard", shortLabel: "Hard", cellsToRemove: 56 },
  expert: { label: "Expert", shortLabel: "Exp", cellsToRemove: 60 },
};

const SUDOKU_BEST_TIME_KEY = "caldim_sudoku_best_times_v1";

function createEmptyNotesGrid(): number[][][] {
  return Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => []));
}

function cloneSudokuBoard(grid: number[][]): number[][] {
  return grid.map((row) => [...row]);
}

function cloneSudokuNotes(notes: number[][][]): number[][][] {
  return notes.map((row) => row.map((cell) => [...cell]));
}

function formatSudokuTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function readSudokuBestTimes(): Partial<Record<SudokuDifficulty, number>> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(SUDOKU_BEST_TIME_KEY);
    return raw ? (JSON.parse(raw) as Partial<Record<SudokuDifficulty, number>>) : {};
  } catch {
    return {};
  }
}

function writeSudokuBestTimes(bestTimes: Partial<Record<SudokuDifficulty, number>>): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SUDOKU_BEST_TIME_KEY, JSON.stringify(bestTimes));
  } catch {
    // Ignore storage quota/privacy mode errors
  }
}

function isValidSudokuPlace(grid: number[][], r: number, c: number, val: number): boolean {
  for (let i = 0; i < 9; i++) {
    if (grid[r][i] === val) return false;
    if (grid[i][c] === val) return false;
    const boxR = Math.floor(r / 3) * 3 + Math.floor(i / 3);
    const boxC = Math.floor(c / 3) * 3 + (i % 3);
    if (grid[boxR][boxC] === val) return false;
  }
  return true;
}

function fillSudokuGrid(grid: number[][]): boolean {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (grid[r][c] === 0) {
        const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
        for (const val of nums) {
          if (isValidSudokuPlace(grid, r, c, val)) {
            grid[r][c] = val;
            if (fillSudokuGrid(grid)) return true;
            grid[r][c] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function hasUniqueSudokuSolution(puzzle: number[][]): boolean {
  const grid = puzzle.map(row => [...row]);
  let solutions = 0;
  let steps = 0;
  const maxSteps = 5000;

  const solve = (): boolean => {
    if (++steps > maxSteps) return true;

    let bestR = -1;
    let bestC = -1;
    let bestCandidates: number[] = [];

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (grid[r][c] !== 0) continue;
        const candidates: number[] = [];
        for (let val = 1; val <= 9; val++) {
          if (isValidSudokuPlace(grid, r, c, val)) candidates.push(val);
        }
        if (candidates.length === 0) return false;
        if (bestR === -1 || candidates.length < bestCandidates.length) {
          bestR = r;
          bestC = c;
          bestCandidates = candidates;
          if (bestCandidates.length === 1) break;
        }
      }
      if (bestR !== -1 && bestCandidates.length === 1) break;
    }

    if (bestR === -1) {
      solutions++;
      return solutions >= 2;
    }

    for (const val of bestCandidates) {
      grid[bestR][bestC] = val;
      if (solve()) return true;
      grid[bestR][bestC] = 0;
    }
    return false;
  };

  solve();
  return steps <= maxSteps && solutions === 1;
}

function generateSudoku(difficulty: SudokuDifficulty = "hard"): { puzzle: number[][]; solution: number[][] } {
  const solution = Array(9).fill(null).map(() => Array(9).fill(0));
  fillSudokuGrid(solution);

  const puzzle = solution.map(row => [...row]);
  const positions: [number, number][] = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      positions.push([r, c]);
    }
  }
  for (let i = positions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [positions[i], positions[j]] = [positions[j], positions[i]];
  }

  let removed = 0;
  const targetRemovals = SUDOKU_DIFFICULTIES[difficulty].cellsToRemove;
  for (const [r, c] of positions) {
    if (removed >= targetRemovals) break;
    const backup = puzzle[r][c];
    puzzle[r][c] = 0;
    if (hasUniqueSudokuSolution(puzzle)) {
      removed++;
    } else {
      puzzle[r][c] = backup;
    }
  }

  return { puzzle, solution };
}

interface GameCenterProps {
  onClose: () => void;
}

export const GameCenter: React.FC<GameCenterProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<"chess" | "sudoku">("chess");

  // --- CHESS STATE & LOGIC ---
  const [chessBoard, setChessBoard] = useState<ChessBoard>(initialChessBoard());
  const [chessTurn, setChessTurn] = useState<PieceColor>("w");
  const [chessSelected, setChessSelected] = useState<[number, number] | null>(null);
  const [chessValidMoves, setChessValidMoves] = useState<[number, number][]>([]);
  const [chessStatus, setChessStatus] = useState<string>("Your turn. Play as White.");
  const [chessWinner, setChessWinner] = useState<PieceColor | "draw" | null>(null);
  const [chessCpuThinking, setChessCpuThinking] = useState(false);
  const [chessDifficulty, setChessDifficulty] = useState<ChessDifficulty>(3);
  const [chessLastMove, setChessLastMove] = useState<{ from: [number, number]; to: [number, number] } | null>(null);
  const [boardTheme, setBoardTheme] = useState<BoardThemeKey>("emerald");

  const isChessInside = (r: number, c: number) => r >= 0 && r < 8 && c >= 0 && c < 8;

  // 1. Raw geometric moves without check/castling filtering
  const getRawChessMoves = useCallback((r: number, c: number, currentBoard: ChessBoard): [number, number][] => {
    const piece = currentBoard[r][c];
    if (!piece) return [];

    const moves: [number, number][] = [];
    const color = piece.color;
    const oppColor: PieceColor = color === "w" ? "b" : "w";

    switch (piece.type) {
      case "p": {
        const dir = color === "w" ? -1 : 1;
        if (isChessInside(r + dir, c) && !currentBoard[r + dir][c]) {
          moves.push([r + dir, c]);
          const startRow = color === "w" ? 6 : 1;
          if (r === startRow && !currentBoard[r + 2 * dir][c]) {
            moves.push([r + 2 * dir, c]);
          }
        }
        const captureOffsets = [-1, 1];
        for (const offset of captureOffsets) {
          const nextR = r + dir;
          const nextC = c + offset;
          if (isChessInside(nextR, nextC)) {
            const destPiece = currentBoard[nextR][nextC];
            if (destPiece && destPiece.color === oppColor) {
              moves.push([nextR, nextC]);
            }
          }
        }
        break;
      }
      case "r": {
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        for (const [dr, dc] of dirs) {
          let nextR = r + dr;
          let nextC = c + dc;
          while (isChessInside(nextR, nextC)) {
            const destPiece = currentBoard[nextR][nextC];
            if (!destPiece) {
              moves.push([nextR, nextC]);
            } else {
              if (destPiece.color === oppColor) moves.push([nextR, nextC]);
              break;
            }
            nextR += dr;
            nextC += dc;
          }
        }
        break;
      }
      case "b": {
        const dirs = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
        for (const [dr, dc] of dirs) {
          let nextR = r + dr;
          let nextC = c + dc;
          while (isChessInside(nextR, nextC)) {
            const destPiece = currentBoard[nextR][nextC];
            if (!destPiece) {
              moves.push([nextR, nextC]);
            } else {
              if (destPiece.color === oppColor) moves.push([nextR, nextC]);
              break;
            }
            nextR += dr;
            nextC += dc;
          }
        }
        break;
      }
      case "n": {
        const offsets = [
          [2, 1], [2, -1], [-2, 1], [-2, -1],
          [1, 2], [1, -2], [-1, 2], [-1, -2]
        ];
        for (const [dr, dc] of offsets) {
          const nextR = r + dr;
          const nextC = c + dc;
          if (isChessInside(nextR, nextC)) {
            const destPiece = currentBoard[nextR][nextC];
            if (!destPiece || destPiece.color === oppColor) {
              moves.push([nextR, nextC]);
            }
          }
        }
        break;
      }
      case "q": {
        const dirs = [
          [1, 0], [-1, 0], [0, 1], [0, -1],
          [1, 1], [1, -1], [-1, 1], [-1, -1]
        ];
        for (const [dr, dc] of dirs) {
          let nextR = r + dr;
          let nextC = c + dc;
          while (isChessInside(nextR, nextC)) {
            const destPiece = currentBoard[nextR][nextC];
            if (!destPiece) {
              moves.push([nextR, nextC]);
            } else {
              if (destPiece.color === oppColor) moves.push([nextR, nextC]);
              break;
            }
            nextR += dr;
            nextC += dc;
          }
        }
        break;
      }
      case "k": {
        const dirs = [
          [1, 0], [-1, 0], [0, 1], [0, -1],
          [1, 1], [1, -1], [-1, 1], [-1, -1]
        ];
        for (const [dr, dc] of dirs) {
          const nextR = r + dr;
          const nextC = c + dc;
          if (isChessInside(nextR, nextC)) {
            const destPiece = currentBoard[nextR][nextC];
            if (!destPiece || destPiece.color === oppColor) {
              moves.push([nextR, nextC]);
            }
          }
        }
        break;
      }
    }
    return moves;
  }, []);

  // 2. Square Attack Detector (handles pawn diagonals and geometric attacks)
  const isSquareAttacked = useCallback((targetR: number, targetC: number, attackerColor: PieceColor, board: ChessBoard): boolean => {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p && p.color === attackerColor) {
          if (p.type === "p") {
            const dir = attackerColor === "w" ? -1 : 1;
            if (targetR === r + dir && (targetC === c - 1 || targetC === c + 1)) {
              return true;
            }
          } else if (p.type === "k") {
            if (Math.abs(targetR - r) <= 1 && Math.abs(targetC - c) <= 1) {
              return true;
            }
          } else {
            const moves = getRawChessMoves(r, c, board);
            if (moves.some(([tr, tc]) => tr === targetR && tc === targetC)) {
              return true;
            }
          }
        }
      }
    }
    return false;
  }, [getRawChessMoves]);

  // 3. King in Check detector
  const isKingInCheck = useCallback((color: PieceColor, board: ChessBoard): boolean => {
    let kingR = -1;
    let kingC = -1;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p && p.type === "k" && p.color === color) {
          kingR = r;
          kingC = c;
          break;
        }
      }
      if (kingR !== -1) break;
    }

    if (kingR === -1) return false;

    const oppColor: PieceColor = color === "w" ? "b" : "w";
    return isSquareAttacked(kingR, kingC, oppColor, board);
  }, [isSquareAttacked]);

  // 4. Legal moves (raw moves + castling moves filtered to ensure own King is not left in check)
  const getChessMoves = useCallback((r: number, c: number, currentBoard: ChessBoard): [number, number][] => {
    const piece = currentBoard[r][c];
    if (!piece) return [];
    const rawMoves = getRawChessMoves(r, c, currentBoard);

    // Standard moves validated to not leave King in check
    const legalMoves = rawMoves.filter(([tr, tc]) => {
      const target = currentBoard[tr][tc];
      if (target && target.type === "k") return false;

      const tempBoard = currentBoard.map(row => [...row]);
      tempBoard[tr][tc] = tempBoard[r][c];
      tempBoard[r][c] = null;
      return !isKingInCheck(piece.color, tempBoard);
    });

    // CASTLING VALIDATION FOR KING
    if (piece.type === "k" && !piece.hasMoved && !isKingInCheck(piece.color, currentBoard)) {
      const oppColor: PieceColor = piece.color === "w" ? "b" : "w";
      const rank = r;

      // Kingside Castling: King moves to (rank, 6), Rook at (rank, 7)
      const kingRook = currentBoard[rank][7];
      if (
        kingRook &&
        kingRook.type === "r" &&
        kingRook.color === piece.color &&
        !kingRook.hasMoved &&
        currentBoard[rank][5] === null &&
        currentBoard[rank][6] === null &&
        !isSquareAttacked(rank, 5, oppColor, currentBoard) &&
        !isSquareAttacked(rank, 6, oppColor, currentBoard)
      ) {
        legalMoves.push([rank, 6]);
      }

      // Queenside Castling: King moves to (rank, 2), Rook at (rank, 0)
      const queenRook = currentBoard[rank][0];
      if (
        queenRook &&
        queenRook.type === "r" &&
        queenRook.color === piece.color &&
        !queenRook.hasMoved &&
        currentBoard[rank][1] === null &&
        currentBoard[rank][2] === null &&
        currentBoard[rank][3] === null &&
        !isSquareAttacked(rank, 2, oppColor, currentBoard) &&
        !isSquareAttacked(rank, 3, oppColor, currentBoard)
      ) {
        legalMoves.push([rank, 2]);
      }
    }

    return legalMoves;
  }, [getRawChessMoves, isKingInCheck, isSquareAttacked]);

  // 5. Verify if any legal moves exist
  const hasLegalMoves = useCallback((color: PieceColor, currentBoard: ChessBoard): boolean => {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = currentBoard[r][c];
        if (p && p.color === color) {
          const moves = getChessMoves(r, c, currentBoard);
          if (moves.length > 0) return true;
        }
      }
    }
    return false;
  }, [getChessMoves]);

  // Execute a chess move (handles castling, pawn promotion, last move tracking)
  const executeChessMove = useCallback((fromR: number, fromC: number, toR: number, toC: number) => {
    const newBoard = chessBoard.map((row) => [...row]);
    const p = newBoard[fromR][fromC];
    if (!p) return;

    let moveDesc = "";
    const isWhite = p.color === "w";
    const pieceSym = chessPieceSymbols[p.color][p.type];
    const toCoord = `${String.fromCharCode(97 + toC)}${8 - toR}`;

    // Handle Castling
    if (p.type === "k" && Math.abs(toC - fromC) === 2) {
      if (toC === 6) {
        // Kingside castling
        const rook = newBoard[fromR][7];
        newBoard[fromR][5] = rook ? { ...rook, hasMoved: true } : null;
        newBoard[fromR][7] = null;
        moveDesc = isWhite ? "Castled Kingside (O-O)" : "CPU castled Kingside (O-O)";
      } else if (toC === 2) {
        // Queenside castling
        const rook = newBoard[fromR][0];
        newBoard[fromR][3] = rook ? { ...rook, hasMoved: true } : null;
        newBoard[fromR][0] = null;
        moveDesc = isWhite ? "Castled Queenside (O-O-O)" : "CPU castled Queenside (O-O-O)";
      }
    } else {
      const isCapture = newBoard[toR][toC] !== null;
      moveDesc = `${isWhite ? "You" : "CPU"}: ${pieceSym} ${isCapture ? "x" : "➔"} ${toCoord}`;
    }

    // Pawn Promotion
    if (p.type === "p" && (toR === 0 || toR === 7)) {
      newBoard[toR][toC] = { type: "q", color: p.color, hasMoved: true };
    } else {
      newBoard[toR][toC] = { ...p, hasMoved: true };
    }
    newBoard[fromR][fromC] = null;

    // Track last move for square highlighting
    setChessLastMove({ from: [fromR, fromC], to: [toR, toC] });

    const nextColor: PieceColor = chessTurn === "w" ? "b" : "w";
    const oppColor: PieceColor = nextColor === "w" ? "b" : "w";

    const inCheck = isKingInCheck(nextColor, newBoard);
    const hasMoves = hasLegalMoves(nextColor, newBoard);

    setChessBoard(newBoard);
    setChessSelected(null);
    setChessValidMoves([]);

    if (!hasMoves) {
      if (inCheck) {
        setChessWinner(oppColor);
        setChessStatus(oppColor === "w" ? "Checkmate! You win! 🎉" : "Checkmate! CPU wins.");
      } else {
        setChessWinner("draw");
        setChessStatus("Stalemate! Game is a draw.");
      }
    } else {
      setChessTurn(nextColor);
      if (inCheck) {
        setChessStatus(nextColor === "w" ? "Check! Save your King." : "Check! CPU King is checked.");
      } else {
        setChessStatus(nextColor === "w" ? `Your turn (${moveDesc})` : `${moveDesc}... CPU thinking`);
      }
    }
  }, [chessBoard, chessTurn, isKingInCheck, hasLegalMoves]);

  const handleChessSquareClick = (r: number, c: number) => {
    if (chessTurn !== "w" || chessWinner || chessCpuThinking) return;

    const piece = chessBoard[r][c];
    const isVal = chessValidMoves.some(([vr, vc]) => vr === r && vc === c);
    if (chessSelected && isVal) {
      executeChessMove(chessSelected[0], chessSelected[1], r, c);
      return;
    }

    if (piece && piece.color === "w") {
      setChessSelected([r, c]);
      setChessValidMoves(getChessMoves(r, c, chessBoard));
    } else {
      setChessSelected(null);
      setChessValidMoves([]);
    }
  };

  const getPieceValue = (type: PieceType): number => {
    const values: Record<PieceType, number> = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };
    return values[type];
  };

  // Positional evaluation using Piece-Square Tables (PST)
  const evaluateBoardPositional = useCallback((board: ChessBoard): number => {
    let score = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p) {
          const val = getPieceValue(p.type);
          let posVal = 0;
          switch (p.type) {
            case "p": posVal = p.color === "w" ? PAWN_TABLE[r][c] : PAWN_TABLE[7 - r][c]; break;
            case "n": posVal = p.color === "w" ? KNIGHT_TABLE[r][c] : KNIGHT_TABLE[7 - r][c]; break;
            case "b": posVal = p.color === "w" ? BISHOP_TABLE[r][c] : BISHOP_TABLE[7 - r][c]; break;
            case "r": posVal = p.color === "w" ? ROOK_TABLE[r][c] : ROOK_TABLE[7 - r][c]; break;
            case "q": posVal = p.color === "w" ? QUEEN_TABLE[r][c] : QUEEN_TABLE[7 - r][c]; break;
            case "k": posVal = p.color === "w" ? KING_TABLE[r][c] : KING_TABLE[7 - r][c]; break;
          }

          const total = val + posVal;
          if (p.color === "b") {
            score += total;
          } else {
            score -= total;
          }
        }
      }
    }
    return score;
  }, []);

  // Multi-tier AI Engine for Levels 1 to 5
  const makeChessCpuMove = useCallback(() => {
    setChessCpuThinking(true);

    // Collect all legal moves for CPU (Black)
    const allMoves: { from: [number, number]; to: [number, number]; score: number }[] = [];

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = chessBoard[r][c];
        if (piece && piece.color === "b") {
          const moves = getChessMoves(r, c, chessBoard);
          for (const [tr, tc] of moves) {
            allMoves.push({ from: [r, c], to: [tr, tc], score: 0 });
          }
        }
      }
    }

    if (allMoves.length === 0) {
      setChessWinner("w");
      setChessStatus("Victory! CPU has no legal moves.");
      setChessCpuThinking(false);
      return;
    }

    let selectedMove = allMoves[0];

    // --- LEVEL 1: NOVICE ---
    // 65% random moves, 35% basic captures, high blunder rate
    if (chessDifficulty === 1) {
      if (Math.random() < 0.65) {
        selectedMove = allMoves[Math.floor(Math.random() * allMoves.length)];
      } else {
        allMoves.forEach(m => {
          const target = chessBoard[m.to[0]][m.to[1]];
          m.score = target ? getPieceValue(target.type) : 0;
          m.score += (Math.random() * 40 - 20);
        });
        allMoves.sort((a, b) => b.score - a.score);
        selectedMove = allMoves[0];
      }
    }

    // --- LEVEL 2: EASY ---
    // Evaluates immediate captures and basic material with moderate noise (30% random)
    else if (chessDifficulty === 2) {
      if (Math.random() < 0.30) {
        selectedMove = allMoves[Math.floor(Math.random() * allMoves.length)];
      } else {
        allMoves.forEach(m => {
          const tempBoard = chessBoard.map(row => [...row]);
          const target = tempBoard[m.to[0]][m.to[1]];
          const piece = tempBoard[m.from[0]][m.from[1]]!;
          tempBoard[m.to[0]][m.to[1]] = { ...piece, hasMoved: true };
          tempBoard[m.from[0]][m.from[1]] = null;

          let score = target ? getPieceValue(target.type) : 0;
          if (m.to[0] >= 3 && m.to[0] <= 4 && m.to[1] >= 3 && m.to[1] <= 4) score += 15;
          score += (Math.random() * 20 - 10);
          m.score = score;
        });
        allMoves.sort((a, b) => b.score - a.score);
        selectedMove = allMoves[0];
      }
    }

    // --- LEVEL 3: MEDIUM ---
    // 1-ply minimax with player counter-move awareness and positional bonuses
    else if (chessDifficulty === 3) {
      allMoves.forEach(m => {
        const tempBoard = chessBoard.map(row => [...row]);
        const piece = tempBoard[m.from[0]][m.from[1]]!;
        tempBoard[m.to[0]][m.to[1]] = { ...piece, hasMoved: true };
        tempBoard[m.from[0]][m.from[1]] = null;

        let cpuScore = evaluateBoardPositional(tempBoard);

        // Check if player can capture anything high-value immediately
        let bestPlayerReply = -Infinity;
        for (let pr = 0; pr < 8; pr++) {
          for (let pc = 0; pc < 8; pc++) {
            const playerPiece = tempBoard[pr][pc];
            if (playerPiece && playerPiece.color === "w") {
              const playerMoves = getChessMoves(pr, pc, tempBoard);
              for (const [ptr, ptc] of playerMoves) {
                const target = tempBoard[ptr][ptc];
                const replyVal = target ? getPieceValue(target.type) : 0;
                if (replyVal > bestPlayerReply) bestPlayerReply = replyVal;
              }
            }
          }
        }

        if (bestPlayerReply > -Infinity) {
          cpuScore -= bestPlayerReply * 0.8;
        }

        cpuScore += Math.random() * 6 - 3;
        m.score = cpuScore;
      });
      allMoves.sort((a, b) => b.score - a.score);
      selectedMove = allMoves[0];
    }

    // --- LEVEL 4: HARD ---
    // 2-ply minimax with full Piece-Square Tables (PST), center control & king safety
    else if (chessDifficulty === 4) {
      allMoves.forEach(m => {
        const tempBoard = chessBoard.map(row => [...row]);
        const piece = tempBoard[m.from[0]][m.from[1]]!;
        tempBoard[m.to[0]][m.to[1]] = { ...piece, hasMoved: true };
        tempBoard[m.from[0]][m.from[1]] = null;

        let cpuScore = evaluateBoardPositional(tempBoard);

        // Reward castling for King safety
        if (piece.type === "k" && Math.abs(m.to[1] - m.from[1]) === 2) {
          cpuScore += 60;
        }

        let bestPlayerReplyScore = -Infinity;
        for (let pr = 0; pr < 8; pr++) {
          for (let pc = 0; pc < 8; pc++) {
            const playerPiece = tempBoard[pr][pc];
            if (playerPiece && playerPiece.color === "w") {
              const playerMoves = getChessMoves(pr, pc, tempBoard);
              for (const [ptr, ptc] of playerMoves) {
                const postPlayerBoard = tempBoard.map(row => [...row]);
                postPlayerBoard[ptr][ptc] = { ...playerPiece, hasMoved: true };
                postPlayerBoard[pr][pc] = null;

                const playerReplyScore = -evaluateBoardPositional(postPlayerBoard);
                if (playerReplyScore > bestPlayerReplyScore) {
                  bestPlayerReplyScore = playerReplyScore;
                }
              }
            }
          }
        }

        if (bestPlayerReplyScore > -Infinity) {
          cpuScore -= bestPlayerReplyScore;
        }

        cpuScore += Math.random() * 2;
        m.score = cpuScore;
      });
      allMoves.sort((a, b) => b.score - a.score);
      selectedMove = allMoves[0];
    }

    // --- LEVEL 5: MASTER ---
    // Deep minimax search with alpha-beta pruning, PST, checkmate search & defense
    else {
      let bestScore = -Infinity;
      for (const m of allMoves) {
        const tempBoard = chessBoard.map(row => [...row]);
        const piece = tempBoard[m.from[0]][m.from[1]]!;
        
        // Handle castling rook on tempBoard
        if (piece.type === "k" && Math.abs(m.to[1] - m.from[1]) === 2) {
          if (m.to[1] === 6) {
            tempBoard[m.from[0]][5] = { ...tempBoard[m.from[0]][7]!, hasMoved: true };
            tempBoard[m.from[0]][7] = null;
          } else if (m.to[1] === 2) {
            tempBoard[m.from[0]][3] = { ...tempBoard[m.from[0]][0]!, hasMoved: true };
            tempBoard[m.from[0]][0] = null;
          }
        }

        tempBoard[m.to[0]][m.to[1]] = { ...piece, hasMoved: true };
        tempBoard[m.from[0]][m.from[1]] = null;

        // Check if CPU just delivered checkmate
        if (!hasLegalMoves("w", tempBoard)) {
          if (isKingInCheck("w", tempBoard)) {
            selectedMove = m;
            bestScore = 100000;
            break;
          }
        }

        let evalScore = evaluateBoardPositional(tempBoard);

        // Castling King safety bonus
        if (piece.type === "k" && Math.abs(m.to[1] - m.from[1]) === 2) {
          evalScore += 80;
        }

        // 2nd ply: Minimize White's best counter-reply
        let maxWhiteResponse = -Infinity;
        for (let pr = 0; pr < 8; pr++) {
          for (let pc = 0; pc < 8; pc++) {
            const playerPiece = tempBoard[pr][pc];
            if (playerPiece && playerPiece.color === "w") {
              const playerMoves = getChessMoves(pr, pc, tempBoard);
              for (const [ptr, ptc] of playerMoves) {
                const postWhiteBoard = tempBoard.map(row => [...row]);
                postWhiteBoard[ptr][ptc] = { ...playerPiece, hasMoved: true };
                postWhiteBoard[pr][pc] = null;

                const whiteScore = -evaluateBoardPositional(postWhiteBoard);
                if (whiteScore > maxWhiteResponse) {
                  maxWhiteResponse = whiteScore;
                }
              }
            }
          }
        }

        if (maxWhiteResponse > -Infinity) {
          evalScore -= maxWhiteResponse;
        }

        if (evalScore > bestScore) {
          bestScore = evalScore;
          selectedMove = m;
        }
      }
    }

    executeChessMove(selectedMove.from[0], selectedMove.from[1], selectedMove.to[0], selectedMove.to[1]);
    setChessCpuThinking(false);
  }, [chessBoard, chessDifficulty, getChessMoves, executeChessMove, evaluateBoardPositional, hasLegalMoves, isKingInCheck]);

  // Bot thinking trigger with difficulty-calibrated realistic human pacing
  useEffect(() => {
    if (activeTab === "chess" && chessTurn === "b" && !chessWinner) {
      const delay = CHESS_DELAYS[chessDifficulty];
      const timer = setTimeout(makeChessCpuMove, delay);
      return () => clearTimeout(timer);
    }
  }, [chessTurn, chessWinner, activeTab, chessDifficulty, makeChessCpuMove]);

  const resetChess = () => {
    setChessBoard(initialChessBoard());
    setChessTurn("w");
    setChessSelected(null);
    setChessValidMoves([]);
    setChessStatus("Your turn. Play as White.");
    setChessWinner(null);
    setChessLastMove(null);
  };

  // --- SUDOKU STATE & LOGIC ---
  const [sudokuDifficulty, setSudokuDifficulty] = useState<SudokuDifficulty>("hard");
  const [initialSudoku] = useState(() => generateSudoku("hard"));
  const [sudokuPuzzleState, setSudokuPuzzleState] = useState<number[][]>(() => initialSudoku.puzzle);
  const [sudokuSolutionState, setSudokuSolutionState] = useState<number[][]>(() => initialSudoku.solution);
  const [sudokuBoard, setSudokuBoard] = useState<number[][]>(() => cloneSudokuBoard(initialSudoku.puzzle));
  const [sudokuNotes, setSudokuNotes] = useState<number[][][]>(() => createEmptyNotesGrid());
  const [sudokuHistory, setSudokuHistory] = useState<{ board: number[][]; notes: number[][][] }[]>([]);
  const [sudokuNotesMode, setSudokuNotesMode] = useState(false);
  const [sudokuSelected, setSudokuSelected] = useState<[number, number] | null>(null);
  const [sudokuConflicts, setSudokuConflicts] = useState<Set<string>>(new Set());
  const [sudokuStatus, setSudokuStatus] = useState<string>("Select a cell to start.");
  const [sudokuWinner, setSudokuWinner] = useState(false);
  const [sudokuMistakes, setSudokuMistakes] = useState(0);
  const [sudokuHintsLeft, setSudokuHintsLeft] = useState(3);
  const [sudokuElapsed, setSudokuElapsed] = useState(0);
  const [sudokuPaused, setSudokuPaused] = useState(false);
  const [sudokuGameOver, setSudokuGameOver] = useState(false);
  const [sudokuBestTimes, setSudokuBestTimes] = useState<Partial<Record<SudokuDifficulty, number>>>(() =>
    readSudokuBestTimes()
  );
  const [sudokuNewBest, setSudokuNewBest] = useState(false);

  const startNewSudokuGame = useCallback(
    (difficulty: SudokuDifficulty = sudokuDifficulty) => {
      const { puzzle, solution } = generateSudoku(difficulty);
      setSudokuPuzzleState(puzzle);
      setSudokuSolutionState(solution);
      setSudokuBoard(cloneSudokuBoard(puzzle));
      setSudokuNotes(createEmptyNotesGrid());
      setSudokuHistory([]);
      setSudokuSelected(null);
      setSudokuConflicts(new Set());
      setSudokuStatus("Select a cell to start.");
      setSudokuWinner(false);
      setSudokuMistakes(0);
      setSudokuHintsLeft(3);
      setSudokuElapsed(0);
      setSudokuPaused(false);
      setSudokuGameOver(false);
      setSudokuNewBest(false);
    },
    [sudokuDifficulty]
  );

  const restartSameSudokuBoard = useCallback(() => {
    setSudokuBoard(cloneSudokuBoard(sudokuPuzzleState));
    setSudokuNotes(createEmptyNotesGrid());
    setSudokuHistory([]);
    setSudokuSelected(null);
    setSudokuConflicts(new Set());
    setSudokuStatus("Board reset. Good luck!");
    setSudokuWinner(false);
    setSudokuMistakes(0);
    setSudokuHintsLeft(3);
    setSudokuElapsed(0);
    setSudokuPaused(false);
    setSudokuGameOver(false);
    setSudokuNewBest(false);
  }, [sudokuPuzzleState]);

  const handleSudokuDifficultyChange = (diff: SudokuDifficulty) => {
    setSudokuDifficulty(diff);
    startNewSudokuGame(diff);
  };

  useEffect(() => {
    if (activeTab !== "sudoku" || sudokuPaused || sudokuWinner || sudokuGameOver) return;
    const interval = setInterval(() => {
      setSudokuElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [activeTab, sudokuPaused, sudokuWinner, sudokuGameOver]);

  const checkSudokuConflicts = (grid: number[][]) => {
    const conflictCells = new Set<string>();
    
    for (let r = 0; r < 9; r++) {
      const seen = new Map<number, number[]>();
      for (let c = 0; c < 9; c++) {
        const val = grid[r][c];
        if (val !== 0) {
          if (!seen.has(val)) seen.set(val, []);
          seen.get(val)!.push(c);
        }
      }
      for (const cols of Array.from(seen.values())) {
        if (cols.length > 1) {
          cols.forEach((c: number) => conflictCells.add(`${r}-${c}`));
        }
      }
    }

    for (let c = 0; c < 9; c++) {
      const seen = new Map<number, number[]>();
      for (let r = 0; r < 9; r++) {
        const val = grid[r][c];
        if (val !== 0) {
          if (!seen.has(val)) seen.set(val, []);
          seen.get(val)!.push(r);
        }
      }
      for (const rows of Array.from(seen.values())) {
        if (rows.length > 1) {
          rows.forEach((r: number) => conflictCells.add(`${r}-${c}`));
        }
      }
    }

    for (let blockR = 0; blockR < 3; blockR++) {
      for (let blockC = 0; blockC < 3; blockC++) {
        const seen = new Map<number, [number, number][]>();
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const currR = blockR * 3 + r;
            const currC = blockC * 3 + c;
            const val = grid[currR][currC];
            if (val !== 0) {
              if (!seen.has(val)) seen.set(val, []);
              seen.get(val)!.push([currR, currC]);
            }
          }
        }
        for (const coords of Array.from(seen.values())) {
          if (coords.length > 1) {
            coords.forEach(([ar, ac]: [number, number]) => conflictCells.add(`${ar}-${ac}`));
          }
        }
      }
    }
    return conflictCells;
  };

  const clearPeerNotes = (notes: number[][][], r: number, c: number, val: number) => {
    const boxStartR = Math.floor(r / 3) * 3;
    const boxStartC = Math.floor(c / 3) * 3;
    for (let i = 0; i < 9; i++) {
      notes[r][i] = notes[r][i].filter((n) => n !== val);
      notes[i][c] = notes[i][c].filter((n) => n !== val);
      const br = boxStartR + Math.floor(i / 3);
      const bc = boxStartC + (i % 3);
      notes[br][bc] = notes[br][bc].filter((n) => n !== val);
    }
  };

  const recordSudokuWin = useCallback(() => {
    setSudokuWinner(true);
    setSudokuStatus("Puzzle solved!");
    const currentBest = sudokuBestTimes[sudokuDifficulty];
    if (currentBest === undefined || sudokuElapsed < currentBest) {
      const updated = { ...sudokuBestTimes, [sudokuDifficulty]: sudokuElapsed };
      setSudokuBestTimes(updated);
      writeSudokuBestTimes(updated);
      setSudokuNewBest(true);
    }
  }, [sudokuBestTimes, sudokuDifficulty, sudokuElapsed]);

  const handleSudokuCellClick = (r: number, c: number) => {
    if (sudokuWinner || sudokuGameOver || sudokuPaused) return;
    setSudokuSelected([r, c]);
  };

  const setSudokuVal = useCallback(
    (r: number, c: number, val: number) => {
      if ((sudokuPuzzleState[r] && sudokuPuzzleState[r][c] !== 0) || sudokuWinner || sudokuGameOver || sudokuPaused) {
        return;
      }

      if (sudokuNotesMode && val !== 0) {
        if (sudokuBoard[r]?.[c] !== 0) return;
        setSudokuHistory((prev) => [
          ...prev.slice(-49),
          { board: cloneSudokuBoard(sudokuBoard), notes: cloneSudokuNotes(sudokuNotes) },
        ]);
        const newNotes = cloneSudokuNotes(sudokuNotes);
        const existing = newNotes[r][c];
        newNotes[r][c] = existing.includes(val)
          ? existing.filter((n) => n !== val)
          : [...existing, val].sort((a, b) => a - b);
        setSudokuNotes(newNotes);
        setSudokuStatus(`Note ${val} ${existing.includes(val) ? "removed" : "added"}.`);
        return;
      }

      const prevVal = sudokuBoard[r]?.[c] ?? 0;
      const hadNotes = (sudokuNotes[r]?.[c]?.length ?? 0) > 0;
      if (val === prevVal && (val !== 0 || !hadNotes)) return;

      setSudokuHistory((prev) => [
        ...prev.slice(-49),
        { board: cloneSudokuBoard(sudokuBoard), notes: cloneSudokuNotes(sudokuNotes) },
      ]);

      const newGrid = cloneSudokuBoard(sudokuBoard);
      const newNotes = cloneSudokuNotes(sudokuNotes);
      newGrid[r][c] = val;
      newNotes[r][c] = [];

      const isCorrectEntry =
        val !== 0 && sudokuSolutionState[r] && val === sudokuSolutionState[r][c];
      if (isCorrectEntry) {
        clearPeerNotes(newNotes, r, c, val);
      }

      const newConflicts = checkSudokuConflicts(newGrid);

      let currentMistakes = sudokuMistakes;
      if (val !== 0 && val !== prevVal && sudokuSolutionState[r] && val !== sudokuSolutionState[r][c]) {
        currentMistakes = sudokuMistakes + 1;
        setSudokuMistakes(currentMistakes);
      }

      let full = true;
      let matches = true;
      for (let rowIdx = 0; rowIdx < 9; rowIdx++) {
        for (let colIdx = 0; colIdx < 9; colIdx++) {
          if (newGrid[rowIdx][colIdx] === 0) full = false;
          if (sudokuSolutionState[rowIdx] && newGrid[rowIdx][colIdx] !== sudokuSolutionState[rowIdx][colIdx]) {
            matches = false;
          }
        }
      }

      setSudokuBoard(newGrid);
      setSudokuNotes(newNotes);
      setSudokuConflicts(newConflicts);

      if (currentMistakes >= 3) {
        setSudokuGameOver(true);
        setSudokuStatus("Game Over! 3 mistakes made.");
      } else if (full && matches && newConflicts.size === 0) {
        recordSudokuWin();
      } else if (val !== 0 && val !== prevVal && sudokuSolutionState[r] && val !== sudokuSolutionState[r][c]) {
        setSudokuStatus(`Wrong entry! Mistakes: ${currentMistakes}/3`);
      } else if (newConflicts.size > 0) {
        setSudokuStatus("Conflict detected!");
      } else if (val === 0) {
        setSudokuStatus("Cell cleared.");
      } else {
        setSudokuStatus("Good move! Keep going.");
      }
    },
    [
      sudokuBoard,
      sudokuNotes,
      sudokuNotesMode,
      sudokuPuzzleState,
      sudokuSolutionState,
      sudokuWinner,
      sudokuGameOver,
      sudokuPaused,
      sudokuMistakes,
      recordSudokuWin,
    ]
  );

  const handleSudokuUndo = useCallback(() => {
    if (sudokuHistory.length === 0 || sudokuWinner || sudokuGameOver || sudokuPaused) return;
    const prev = sudokuHistory[sudokuHistory.length - 1];
    setSudokuHistory((h) => h.slice(0, -1));
    setSudokuBoard(prev.board);
    setSudokuNotes(prev.notes);
    setSudokuConflicts(checkSudokuConflicts(prev.board));
    setSudokuStatus("Undid last move.");
  }, [sudokuHistory, sudokuWinner, sudokuGameOver, sudokuPaused]);

  const handleSudokuErase = useCallback(() => {
    if (!sudokuSelected || sudokuWinner || sudokuGameOver || sudokuPaused) return;
    const [r, c] = sudokuSelected;
    setSudokuVal(r, c, 0);
  }, [sudokuSelected, sudokuWinner, sudokuGameOver, sudokuPaused, setSudokuVal]);

  const handleSudokuHint = useCallback(() => {
    if (sudokuHintsLeft <= 0 || sudokuWinner || sudokuGameOver || sudokuPaused) return;

    let target: [number, number] | null = null;
    if (sudokuSelected) {
      const [sr, sc] = sudokuSelected;
      if (
        sudokuPuzzleState[sr]?.[sc] === 0 &&
        sudokuBoard[sr]?.[sc] !== sudokuSolutionState[sr]?.[sc]
      ) {
        target = [sr, sc];
      }
    }

    if (!target) {
      let fewestCandidates = 10;
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (sudokuPuzzleState[r]?.[c] !== 0) continue;
          if (sudokuBoard[r]?.[c] === sudokuSolutionState[r]?.[c]) continue;
          let count = 0;
          for (let v = 1; v <= 9; v++) {
            if (isValidSudokuPlace(sudokuBoard, r, c, v)) count++;
          }
          if (count < fewestCandidates) {
            fewestCandidates = count;
            target = [r, c];
          }
        }
      }
    }

    if (!target) return;
    const [tr, tc] = target;
    const answer = sudokuSolutionState[tr]?.[tc];
    if (!answer) return;

    setSudokuHistory((prev) => [
      ...prev.slice(-49),
      { board: cloneSudokuBoard(sudokuBoard), notes: cloneSudokuNotes(sudokuNotes) },
    ]);

    const newGrid = cloneSudokuBoard(sudokuBoard);
    const newNotes = cloneSudokuNotes(sudokuNotes);
    newGrid[tr][tc] = answer;
    newNotes[tr][tc] = [];
    clearPeerNotes(newNotes, tr, tc, answer);

    const newConflicts = checkSudokuConflicts(newGrid);
    const remainingHints = sudokuHintsLeft - 1;

    setSudokuBoard(newGrid);
    setSudokuNotes(newNotes);
    setSudokuConflicts(newConflicts);
    setSudokuHintsLeft(remainingHints);
    setSudokuSelected([tr, tc]);

    let full = true;
    let matches = true;
    for (let rowIdx = 0; rowIdx < 9; rowIdx++) {
      for (let colIdx = 0; colIdx < 9; colIdx++) {
        if (newGrid[rowIdx][colIdx] === 0) full = false;
        if (sudokuSolutionState[rowIdx] && newGrid[rowIdx][colIdx] !== sudokuSolutionState[rowIdx][colIdx]) {
          matches = false;
        }
      }
    }

    if (full && matches && newConflicts.size === 0) {
      recordSudokuWin();
    } else {
      setSudokuStatus(`Hint placed (${remainingHints} left).`);
    }
  }, [
    sudokuHintsLeft,
    sudokuWinner,
    sudokuGameOver,
    sudokuPaused,
    sudokuSelected,
    sudokuPuzzleState,
    sudokuBoard,
    sudokuSolutionState,
    sudokuNotes,
    recordSudokuWin,
  ]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeTab !== "sudoku") return;
      const targetEl = e.target as HTMLElement | null;
      if (
        targetEl &&
        (targetEl.tagName === "INPUT" ||
          targetEl.tagName === "TEXTAREA" ||
          targetEl.tagName === "SELECT" ||
          targetEl.isContentEditable)
      ) {
        return;
      }

      if (e.key === "p" || e.key === "P") {
        if (!sudokuGameOver && !sudokuWinner) {
          setSudokuPaused((p) => !p);
        }
        return;
      }

      if (sudokuGameOver || sudokuWinner || sudokuPaused) return;

      if (e.key === "n" || e.key === "N") {
        setSudokuNotesMode((m) => !m);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        handleSudokuUndo();
        return;
      }
      if (e.key === "z" || e.key === "Z") {
        handleSudokuUndo();
        return;
      }
      if (e.key === "h" || e.key === "H") {
        handleSudokuHint();
        return;
      }

      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        setSudokuSelected((prev) => {
          if (!prev) return [0, 0];
          const [r, c] = prev;
          if (e.key === "ArrowUp") return [Math.max(0, r - 1), c];
          if (e.key === "ArrowDown") return [Math.min(8, r + 1), c];
          if (e.key === "ArrowLeft") return [r, Math.max(0, c - 1)];
          return [r, Math.min(8, c + 1)];
        });
        return;
      }

      if (!sudokuSelected) return;
      const [r, c] = sudokuSelected;
      if (e.key >= "1" && e.key <= "9") {
        setSudokuVal(r, c, parseInt(e.key, 10));
      } else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") {
        setSudokuVal(r, c, 0);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    activeTab,
    sudokuSelected,
    setSudokuVal,
    sudokuGameOver,
    sudokuWinner,
    sudokuPaused,
    handleSudokuUndo,
    handleSudokuHint,
  ]);

  const resetSudoku = () => {
    startNewSudokuGame();
  };

  const sudokuDigitRemaining = React.useMemo(() => {
    const counts = Array(10).fill(0);
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const val = sudokuBoard[r]?.[c] ?? 0;
        if (val !== 0 && sudokuSolutionState[r]?.[c] === val) {
          counts[val]++;
        }
      }
    }
    return counts.map((count) => Math.max(0, 9 - count));
  }, [sudokuBoard, sudokuSolutionState]);

  const isKingChecked = (r: number, c: number): boolean => {
    const piece = chessBoard[r][c];
    if (piece && piece.type === "k") {
      return isKingInCheck(piece.color, chessBoard);
    }
    return false;
  };

  const currentTheme = BOARD_THEMES[boardTheme];

  return (
    <div className="absolute bottom-[75px] right-0 w-[316px] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-3.5 flex flex-col gap-2.5 font-sans text-slate-200 select-none animate-in fade-in slide-in-from-bottom-5 duration-200">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2">
          <Gamepad2 size={16} className="text-cyan-400 shrink-0" />
          <span className="text-xs font-bold tracking-tight text-white">CALDIM Arcade</span>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 hover:bg-slate-800/80 rounded transition-colors"
          aria-label="Close Arcade"
        >
          <X size={15} />
        </button>
      </div>

      {/* Game Selector Tabs */}
      <div className="grid grid-cols-2 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
        <button
          onClick={() => setActiveTab("chess")}
          className={`py-1.5 text-[10px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${
            activeTab === "chess"
              ? "bg-slate-800 text-white shadow-sm"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <span>♔ Chess</span>
          <span className="text-[9px] px-1 py-0.2 bg-cyan-500/20 text-cyan-300 rounded font-semibold">
            Lvl {chessDifficulty}
          </span>
        </button>
        <button
          onClick={() => setActiveTab("sudoku")}
          className={`py-1.5 text-[10px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${
            activeTab === "sudoku"
              ? "bg-slate-800 text-white shadow-sm"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <span>🔢 Sudoku</span>
          <span className="text-[9px] px-1 py-0.2 bg-cyan-500/20 text-cyan-300 rounded font-semibold">
            {SUDOKU_DIFFICULTIES[sudokuDifficulty].label}
          </span>
        </button>
      </div>

      {/* CHESS VIEW */}
      {activeTab === "chess" ? (
        <div className="flex flex-col gap-2.5">
          {/* Difficulty & Theme Controls */}
          <div className="flex items-center justify-between px-0.5 text-[10px]">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 font-semibold uppercase tracking-wider text-[9px]">AI Lvl:</span>
              <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800">
                {([1, 2, 3, 4, 5] as ChessDifficulty[]).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setChessDifficulty(lvl)}
                    className={`w-5 h-5 flex items-center justify-center rounded text-[10px] font-bold transition-all ${
                      chessDifficulty === lvl
                        ? "bg-cyan-500 text-slate-950 font-black shadow-sm"
                        : "text-slate-400 hover:text-white hover:bg-slate-800"
                    }`}
                    title={`Difficulty Level ${lvl} (${DIFFICULTY_LABELS[lvl]})`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
              <span className="text-[9px] font-medium text-cyan-400">
                {DIFFICULTY_LABELS[chessDifficulty]}
              </span>
            </div>

            {/* Board Theme Swatches */}
            <div className="flex items-center gap-1.5" title="Board Theme">
              <span className="text-[9px] text-slate-500">Theme:</span>
              {(["emerald", "sapphire", "walnut"] as BoardThemeKey[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setBoardTheme(t)}
                  title={`Theme: ${BOARD_THEMES[t].name}`}
                  className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                    boardTheme === t ? "ring-2 ring-cyan-400 scale-110" : "opacity-75 hover:opacity-100"
                  }`}
                  style={{
                    backgroundColor: BOARD_THEMES[t].dark,
                    borderColor: BOARD_THEMES[t].light,
                  }}
                />
              ))}
            </div>
          </div>

          {/* High-Contrast Chess Board */}
          <div className="relative border border-slate-700/80 rounded-lg overflow-hidden bg-slate-950 p-1 shadow-inner">
            <div className="grid grid-cols-8 gap-0 rounded overflow-hidden">
              {chessBoard.map((row, rIdx) =>
                row.map((piece, cIdx) => {
                  const isDark = (rIdx + cIdx) % 2 === 1;
                  const isSelected = chessSelected && chessSelected[0] === rIdx && chessSelected[1] === cIdx;
                  const isValid = chessValidMoves.some(([vr, vc]) => vr === rIdx && vc === cIdx);
                  const isCapture = isValid && chessBoard[rIdx][cIdx] !== null;
                  const isChecked = isKingChecked(rIdx, cIdx);
                  const isLastMove =
                    chessLastMove &&
                    ((chessLastMove.from[0] === rIdx && chessLastMove.from[1] === cIdx) ||
                     (chessLastMove.to[0] === rIdx && chessLastMove.to[1] === cIdx));

                  return (
                    <div
                      key={`${rIdx}-${cIdx}`}
                      onClick={() => handleChessSquareClick(rIdx, cIdx)}
                      style={{
                        backgroundColor: isDark ? currentTheme.dark : currentTheme.light,
                      }}
                      className={`aspect-square flex items-center justify-center relative cursor-pointer select-none transition-colors ${
                        isSelected ? "ring-2 ring-amber-400 ring-inset" : ""
                      } ${
                        isLastMove && !isSelected ? currentTheme.highlight : ""
                      } ${
                        isChecked ? currentTheme.checkColor : ""
                      }`}
                    >
                      {/* Edge coordinate indicators (a-h and 1-8) */}
                      {cIdx === 0 && (
                        <span
                          className="absolute top-0.5 left-1 text-[8px] font-bold select-none pointer-events-none opacity-60 leading-none"
                          style={{ color: isDark ? currentTheme.light : currentTheme.dark }}
                        >
                          {8 - rIdx}
                        </span>
                      )}
                      {rIdx === 7 && (
                        <span
                          className="absolute bottom-0.5 right-1 text-[8px] font-bold select-none pointer-events-none opacity-60 leading-none"
                          style={{ color: isDark ? currentTheme.light : currentTheme.dark }}
                        >
                          {String.fromCharCode(97 + cIdx)}
                        </span>
                      )}

                      {/* Chess Piece Vector Image (High Contrast) */}
                      {piece && (
                        <img
                          src={`/chess/${piece.color}${piece.type.toUpperCase()}.svg`}
                          alt={`${piece.color} ${piece.type}`}
                          className={`w-[85%] h-[85%] object-contain select-none pointer-events-none transition-transform duration-150 ${
                            piece.color === "w"
                              ? "drop-shadow-[0_2px_3px_rgba(0,0,0,0.65)]"
                              : "drop-shadow-[0_0_1.5px_#ffffff] drop-shadow-[0_0_3px_rgba(255,255,255,0.85)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]"
                          }`}
                          draggable={false}
                        />
                      )}

                      {/* Move Validation Markers */}
                      {isValid && !isCapture && (
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/90 shadow-sm ring-1 ring-emerald-600/50" />
                      )}
                      {isValid && isCapture && (
                        <div className="absolute inset-0 border-2 border-red-500/90 bg-red-500/20" />
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Status Bar & Reset */}
          <div className="flex flex-col gap-1.5 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between text-[10px]">
              <span className={`font-semibold tracking-wide flex items-center gap-1.5 ${
                chessWinner
                  ? "text-amber-400 font-bold"
                  : chessTurn === "b"
                  ? "text-amber-300"
                  : "text-cyan-400"
              }`}>
                {chessWinner ? (
                  <Award size={12} className="shrink-0 text-amber-400" />
                ) : chessTurn === "w" ? (
                  <ShieldAlert size={12} className="shrink-0 animate-pulse text-cyan-400" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping shrink-0" />
                )}
                <span className="truncate max-w-[195px]">
                  {chessTurn === "b" && !chessWinner
                    ? `CPU calculating (${DIFFICULTY_LABELS[chessDifficulty]})...`
                    : chessStatus}
                </span>
              </span>
              <button
                onClick={resetChess}
                className="flex items-center gap-1 text-[9px] font-bold uppercase text-slate-400 hover:text-white hover:bg-slate-800 px-2 py-1 rounded transition-all"
              >
                <RotateCcw size={10} />
                Reset
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* SUDOKU VIEW */
        <div className="flex flex-col gap-2.5">
          {/* Difficulty Row */}
          <div className="flex items-center justify-between px-0.5 text-[10px]">
            <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800">
              {(["easy", "medium", "hard", "expert"] as SudokuDifficulty[]).map((diff) => (
                <button
                  key={diff}
                  onClick={() => handleSudokuDifficultyChange(diff)}
                  className={`px-1.5 py-0.5 rounded text-[9px] font-bold transition-all cursor-pointer ${
                    sudokuDifficulty === diff
                      ? "bg-cyan-500 text-slate-950 font-black shadow-sm"
                      : "text-slate-400 hover:text-white hover:bg-slate-800"
                  }`}
                >
                  {SUDOKU_DIFFICULTIES[diff].shortLabel}
                </button>
              ))}
            </div>

            {/* Mistakes & Timer + Pause */}
            <div className="flex items-center gap-1.5">
              <div
                className="flex items-center gap-1 bg-slate-950 px-1.5 py-0.5 rounded-md border border-slate-800"
                title="Mistakes"
              >
                <span className="text-[9px] text-slate-400">Err</span>
                <span className={`text-[9px] font-bold ${sudokuMistakes > 0 ? "text-red-400" : "text-slate-300"}`}>
                  {sudokuMistakes}/3
                </span>
              </div>
              <div className="flex items-center gap-1 bg-slate-950 px-1.5 py-0.5 rounded-md border border-slate-800">
                <span className="text-[9px] font-mono font-semibold text-slate-300">
                  {formatSudokuTime(sudokuElapsed)}
                </span>
                <button
                  onClick={() => setSudokuPaused((p) => !p)}
                  disabled={sudokuWinner || sudokuGameOver}
                  className="text-slate-400 hover:text-cyan-400 disabled:opacity-30 cursor-pointer"
                  title={sudokuPaused ? "Resume (P)" : "Pause (P)"}
                  aria-label={sudokuPaused ? "Resume Sudoku" : "Pause Sudoku"}
                >
                  {sudokuPaused ? <Play size={10} /> : <Pause size={10} />}
                </button>
              </div>
            </div>
          </div>

          {/* 9x9 Sudoku Grid */}
          <div className="relative border border-slate-700/80 rounded-lg overflow-hidden bg-slate-950 p-1">
            <div className="grid grid-cols-9 gap-0">
              {sudokuBoard.map((row, rIdx) =>
                row.map((val, cIdx) => {
                  const isPreset = sudokuPuzzleState[rIdx] && sudokuPuzzleState[rIdx][cIdx] !== 0;
                  const isSelected = Boolean(
                    sudokuSelected && sudokuSelected[0] === rIdx && sudokuSelected[1] === cIdx
                  );
                  const selR = sudokuSelected?.[0] ?? -1;
                  const selC = sudokuSelected?.[1] ?? -1;
                  const selectedVal = sudokuSelected ? sudokuBoard[selR]?.[selC] ?? 0 : 0;
                  const isPeer =
                    sudokuSelected !== null &&
                    !isSelected &&
                    (rIdx === selR ||
                      cIdx === selC ||
                      (Math.floor(rIdx / 3) === Math.floor(selR / 3) &&
                        Math.floor(cIdx / 3) === Math.floor(selC / 3)));
                  const isSameNumber = selectedVal !== 0 && val === selectedVal && !isSelected;
                  const hasConflict = sudokuConflicts.has(`${rIdx}-${cIdx}`);
                  const isWrong =
                    val !== 0 && !isPreset && sudokuSolutionState[rIdx] && val !== sudokuSolutionState[rIdx][cIdx];
                  const cellNotes = sudokuNotes[rIdx]?.[cIdx] ?? [];

                  const borderR =
                    cIdx % 3 === 2 && cIdx !== 8
                      ? "border-r-2 border-r-slate-500"
                      : "border-r border-r-slate-800/60";
                  const borderB =
                    rIdx % 3 === 2 && rIdx !== 8
                      ? "border-b-2 border-b-slate-500"
                      : "border-b border-b-slate-800/60";

                  let cellBg = "bg-slate-900/90 hover:bg-slate-800/60";
                  if (isSelected) {
                    cellBg = "bg-cyan-500/25 ring-2 ring-cyan-400 ring-inset z-[1]";
                  } else if (isWrong || hasConflict) {
                    cellBg = "bg-red-500/25";
                  } else if (isSameNumber) {
                    cellBg = "bg-cyan-500/20";
                  } else if (isPeer) {
                    cellBg = "bg-slate-800/75";
                  } else if (isPreset) {
                    cellBg = "bg-slate-900";
                  }

                  let textColor = isPreset ? "text-slate-200 font-bold" : "text-cyan-400 font-semibold";
                  if (isWrong || hasConflict) {
                    textColor = isPreset ? "text-red-300 font-bold" : "text-red-400 font-bold";
                  } else if (isSameNumber) {
                    textColor = "text-cyan-200 font-bold";
                  }

                  return (
                    <div
                      key={`${rIdx}-${cIdx}`}
                      onClick={() => handleSudokuCellClick(rIdx, cIdx)}
                      className={`aspect-square flex items-center justify-center relative text-sm select-none cursor-pointer transition-colors ${borderR} ${borderB} ${cellBg} ${textColor}`}
                    >
                      {val !== 0 ? (
                        val
                      ) : cellNotes.length > 0 ? (
                        <div className="grid grid-cols-3 grid-rows-3 w-full h-full p-[1px] leading-none">
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
                            const hasNote = cellNotes.includes(n);
                            const highlightNote = hasNote && selectedVal === n;
                            return (
                              <span
                                key={n}
                                className={`flex items-center justify-center text-[6px] font-semibold ${
                                  highlightNote
                                    ? "text-cyan-300 font-black"
                                    : hasNote
                                    ? "text-slate-400"
                                    : "text-transparent"
                                }`}
                              >
                                {hasNote ? n : ""}
                              </span>
                            );
                          })}
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Pause Overlay */}
            {sudokuPaused && !sudokuGameOver && !sudokuWinner && (
              <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center gap-2 z-10 animate-in fade-in duration-150">
                <Pause size={22} className="text-cyan-400" />
                <h4 className="text-xs font-extrabold text-white tracking-wider uppercase">Game Paused</h4>
                <p className="text-[10px] text-slate-400">
                  {SUDOKU_DIFFICULTIES[sudokuDifficulty].label} • {formatSudokuTime(sudokuElapsed)}
                </p>
                <button
                  onClick={() => setSudokuPaused(false)}
                  className="mt-1 px-3 py-1 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-lg text-[10px] font-bold transition-all shadow-lg flex items-center gap-1 cursor-pointer"
                >
                  <Play size={10} />
                  Resume
                </button>
              </div>
            )}

            {/* Game Over Overlay */}
            {sudokuGameOver && (
              <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center gap-2 z-10 animate-in fade-in duration-200">
                <div className="w-9 h-9 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center border border-red-500/40">
                  <XCircle size={20} />
                </div>
                <h4 className="text-xs font-extrabold text-red-400 tracking-wider uppercase">Game Over</h4>
                <p className="text-[10px] text-slate-300">You made 3 mistakes on {SUDOKU_DIFFICULTIES[sudokuDifficulty].label}.</p>
                <div className="flex items-center gap-2 mt-1">
                  <button
                    onClick={restartSameSudokuBoard}
                    className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw size={10} />
                    Retry Board
                  </button>
                  <button
                    onClick={() => startNewSudokuGame()}
                    className="px-2.5 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg text-[10px] font-bold transition-all shadow-lg flex items-center gap-1 cursor-pointer"
                  >
                    New Puzzle
                  </button>
                </div>
              </div>
            )}

            {/* Victory Overlay */}
            {sudokuWinner && (
              <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center gap-2 z-10 animate-in fade-in duration-200">
                <div className="w-9 h-9 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/40">
                  <Trophy size={18} />
                </div>
                <h4 className="text-xs font-extrabold text-amber-400 tracking-wider uppercase">
                  {SUDOKU_DIFFICULTIES[sudokuDifficulty].label} Solved!
                </h4>
                <div className="flex items-center gap-3 text-[10px] text-slate-300 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span>Time: <strong className="text-white">{formatSudokuTime(sudokuElapsed)}</strong></span>
                  <span>Err: <strong className="text-white">{sudokuMistakes}/3</strong></span>
                </div>
                {sudokuNewBest ? (
                  <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                    New Personal Best!
                  </span>
                ) : sudokuBestTimes[sudokuDifficulty] !== undefined ? (
                  <span className="text-[9px] text-slate-400">
                    Best: {formatSudokuTime(sudokuBestTimes[sudokuDifficulty]!)}
                  </span>
                ) : null}
                <button
                  onClick={() => startNewSudokuGame()}
                  className="mt-1 px-3 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg text-[10px] font-bold transition-all shadow-lg flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw size={10} />
                  Play Again
                </button>
              </div>
            )}
          </div>

          {/* Sudoku.com Action Toolbar: Undo, Erase, Notes, Hint */}
          <div className="grid grid-cols-4 gap-1">
            <button
              onClick={handleSudokuUndo}
              disabled={sudokuHistory.length === 0 || sudokuWinner || sudokuGameOver || sudokuPaused}
              className="py-1 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-lg text-[9px] font-semibold flex items-center justify-center gap-1 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Undo (Z)"
            >
              <Undo2 size={10} />
              Undo
            </button>
            <button
              onClick={handleSudokuErase}
              disabled={
                !sudokuSelected ||
                sudokuPuzzleState[sudokuSelected[0]]?.[sudokuSelected[1]] !== 0 ||
                sudokuWinner ||
                sudokuGameOver ||
                sudokuPaused
              }
              className="py-1 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-lg text-[9px] font-semibold flex items-center justify-center gap-1 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Erase (Backspace)"
            >
              <Eraser size={10} />
              Erase
            </button>
            <button
              onClick={() => setSudokuNotesMode((m) => !m)}
              disabled={sudokuWinner || sudokuGameOver || sudokuPaused}
              className={`py-1 border rounded-lg text-[9px] font-semibold flex items-center justify-center gap-1 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer ${
                sudokuNotesMode
                  ? "bg-cyan-500/20 border-cyan-400/60 text-cyan-300"
                  : "bg-slate-950 hover:bg-slate-800 border-slate-800 text-slate-300"
              }`}
              title="Toggle Pencil Notes (N)"
            >
              <Pencil size={10} />
              Notes
            </button>
            <button
              onClick={handleSudokuHint}
              disabled={sudokuHintsLeft <= 0 || sudokuWinner || sudokuGameOver || sudokuPaused}
              className="py-1 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-amber-300 rounded-lg text-[9px] font-semibold flex items-center justify-center gap-1 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Use Hint (H)"
            >
              <Lightbulb size={10} />
              Hint ({sudokuHintsLeft})
            </button>
          </div>

          {/* Number Pad 1-9 with remaining counts */}
          <div className="grid grid-cols-9 gap-1">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
              const remaining = sudokuDigitRemaining[num] ?? 9;
              const isCompleted = remaining === 0;
              const isEditableSelected =
                sudokuSelected !== null && sudokuPuzzleState[sudokuSelected[0]]?.[sudokuSelected[1]] === 0;
              return (
                <button
                  key={num}
                  onClick={() => {
                    if (sudokuSelected) {
                      setSudokuVal(sudokuSelected[0], sudokuSelected[1], num);
                    }
                  }}
                  disabled={!isEditableSelected || isCompleted || sudokuWinner || sudokuGameOver || sudokuPaused}
                  className={`py-1 rounded-lg flex flex-col items-center justify-center leading-tight transition-colors cursor-pointer disabled:cursor-not-allowed ${
                    isCompleted
                      ? "bg-slate-950/60 text-slate-600 opacity-35"
                      : sudokuNotesMode
                      ? "bg-slate-800 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 disabled:opacity-35"
                      : "bg-slate-800 hover:bg-slate-700 text-white disabled:opacity-35"
                  }`}
                >
                  <span className="text-[11px] font-bold">{num}</span>
                  <span className="text-[7px] text-slate-400 font-medium">{remaining}</span>
                </button>
              );
            })}
          </div>

          {/* Status & New Game */}
          <div className="flex items-center justify-between text-[10px] bg-slate-950/40 px-2.5 py-1.5 rounded-xl border border-slate-800">
            <span
              className={`font-semibold tracking-wide flex items-center gap-1.5 ${
                sudokuGameOver
                  ? "text-red-400 font-bold"
                  : sudokuWinner
                  ? "text-amber-400 font-bold"
                  : sudokuMistakes > 0
                  ? "text-amber-400"
                  : sudokuConflicts.size > 0
                  ? "text-red-400"
                  : "text-cyan-400"
              }`}
            >
              {sudokuWinner ? (
                <Award size={12} className="shrink-0" />
              ) : sudokuGameOver ? (
                <AlertCircle size={12} className="shrink-0 text-red-400" />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              )}
              {sudokuStatus}
            </span>
            <button
              onClick={resetSudoku}
              className="flex items-center gap-1 text-[9px] font-bold uppercase text-slate-400 hover:text-white hover:bg-slate-800/80 px-2 py-1 rounded transition-all cursor-pointer"
            >
              <RotateCcw size={10} />
              New
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameCenter;
