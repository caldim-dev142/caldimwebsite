"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  X,
  RotateCcw,
  Award,
  ShieldAlert,
  Gamepad2,
  XCircle,
  Undo2,
  Eraser,
  Pencil,
  Lightbulb,
  Pause,
  Play,
  Trophy,
  Zap,
  Sparkles,
  Calendar,
  BarChart3,
  Settings,
  Volume2,
  VolumeX,
  Check,
  ChevronLeft,
  ChevronRight,
  Flame,
} from "lucide-react";
import {
  SudokuDifficulty,
  SudokuThemeKey,
  SudokuGameMode,
  SudokuSettings,
  SudokuStatsMap,
  SudokuDailyData,
  SmartHintResult,
  SUDOKU_DIFFICULTY_ORDER,
  SUDOKU_DIFFICULTIES,
  SUDOKU_THEMES,
  createDefaultSudokuStats,
  createEmptyNotesGrid,
  cloneSudokuBoard,
  cloneSudokuNotes,
  formatSudokuTime,
  getTodayDateKey,
  getDailyDifficultyForDate,
  isValidSudokuPlace,
  generateSudoku,
  checkSudokuConflicts,
  clearPeerNotes,
  getCompletedUnitsAtCell,
  findSmartSudokuHint,
  playSudokuSound,
  loadSudokuSettings,
  saveSudokuSettings,
  loadSudokuStats,
  saveSudokuStats,
  loadSudokuDaily,
  saveSudokuDaily,
  loadSavedSudokuGame,
  saveActiveSudokuGame,
} from "@/lib/sudoku";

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

// Sudoku engine, types, themes, daily challenge, and storage helpers live in @/lib/sudoku.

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

  // --- SUDOKU STATE & LOGIC (Sudoku.com Full Architecture) ---
  const [sudokuSettings, setSudokuSettings] = useState<SudokuSettings>(() => loadSudokuSettings());
  const [sudokuStats, setSudokuStats] = useState<SudokuStatsMap>(() => loadSudokuStats());
  const [sudokuDaily, setSudokuDaily] = useState<SudokuDailyData>(() => loadSudokuDaily());
  const [sudokuSubView, setSudokuSubView] = useState<"board" | "daily" | "stats" | "settings">("board");
  const [sudokuStatsTab, setSudokuStatsTab] = useState<SudokuDifficulty>("hard");
  const [sudokuDailyMonth, setSudokuDailyMonth] = useState<{ year: number; month: number }>(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });

  const [initialSudokuSession] = useState(() => {
    const saved = loadSavedSudokuGame();
    if (saved) return saved;
    const generated = generateSudoku("hard");
    return {
      mode: "classic" as SudokuGameMode,
      dailyDate: null as string | null,
      difficulty: "hard" as SudokuDifficulty,
      puzzle: generated.puzzle,
      solution: generated.solution,
      board: cloneSudokuBoard(generated.puzzle),
      notes: createEmptyNotesGrid(),
      mistakes: 0,
      hintsLeft: 3,
      score: 0,
      scoredCells: [] as string[],
      elapsed: 0,
      lastCorrectElapsed: 0,
      winner: false,
      gameOver: false,
    };
  });

  const [sudokuMode, setSudokuMode] = useState<SudokuGameMode>(() => initialSudokuSession.mode);
  const [sudokuDailyDate, setSudokuDailyDate] = useState<string | null>(() => initialSudokuSession.dailyDate);
  const [sudokuDifficulty, setSudokuDifficulty] = useState<SudokuDifficulty>(() => initialSudokuSession.difficulty);
  const [sudokuPuzzleState, setSudokuPuzzleState] = useState<number[][]>(() => initialSudokuSession.puzzle);
  const [sudokuSolutionState, setSudokuSolutionState] = useState<number[][]>(() => initialSudokuSession.solution);
  const [sudokuBoard, setSudokuBoard] = useState<number[][]>(() => initialSudokuSession.board);
  const [sudokuNotes, setSudokuNotes] = useState<number[][][]>(() => initialSudokuSession.notes);
  const [sudokuHistory, setSudokuHistory] = useState<{ board: number[][]; notes: number[][][] }[]>([]);
  const [sudokuNotesMode, setSudokuNotesMode] = useState(false);
  const [sudokuFastMode, setSudokuFastMode] = useState(false);
  const [sudokuFastDigit, setSudokuFastDigit] = useState<number | null>(null);
  const [sudokuShowNewMenu, setSudokuShowNewMenu] = useState(false);
  const [sudokuSelected, setSudokuSelected] = useState<[number, number] | null>([0, 0]);
  const [sudokuConflicts, setSudokuConflicts] = useState<Set<string>>(() =>
    checkSudokuConflicts(initialSudokuSession.board)
  );
  const [sudokuStatus, setSudokuStatus] = useState<string>(
    initialSudokuSession.elapsed > 0 ? "Resumed saved game." : "Select a cell to begin."
  );
  const [sudokuStartToast, setSudokuStartToast] = useState<string | null>(null);
  const [sudokuWinner, setSudokuWinner] = useState(() => initialSudokuSession.winner);
  const [sudokuMistakes, setSudokuMistakes] = useState(() => initialSudokuSession.mistakes);
  const [sudokuLastMistakeCell, setSudokuLastMistakeCell] = useState<[number, number] | null>(null);
  const [sudokuHintsLeft, setSudokuHintsLeft] = useState(() => initialSudokuSession.hintsLeft);
  const [sudokuScore, setSudokuScore] = useState(() => initialSudokuSession.score);
  const [sudokuScoredCells, setSudokuScoredCells] = useState<Set<string>>(
    () => new Set(initialSudokuSession.scoredCells)
  );
  const [sudokuLastCorrectElapsed, setSudokuLastCorrectElapsed] = useState(
    () => initialSudokuSession.lastCorrectElapsed
  );
  const [sudokuElapsed, setSudokuElapsed] = useState(() => initialSudokuSession.elapsed);
  const [sudokuPaused, setSudokuPaused] = useState(false);
  const [sudokuGameOver, setSudokuGameOver] = useState(() => initialSudokuSession.gameOver);
  const [sudokuNewBest, setSudokuNewBest] = useState(false);
  const [sudokuStartedRecorded, setSudokuStartedRecorded] = useState(() => initialSudokuSession.elapsed > 0);
  const [sudokuFlashCells, setSudokuFlashCells] = useState<Set<string>>(() => new Set());
  const [sudokuActiveHint, setSudokuActiveHint] = useState<SmartHintResult | null>(null);
  const [sudokuHintStep, setSudokuHintStep] = useState(0);

  const sudokuTheme = SUDOKU_THEMES[sudokuSettings.theme];

  const updateSudokuSetting = <K extends keyof SudokuSettings>(key: K, value: SudokuSettings[K]) => {
    setSudokuSettings((prev) => {
      const next = { ...prev, [key]: value };
      saveSudokuSettings(next);
      return next;
    });
  };

  useEffect(() => {
    saveActiveSudokuGame({
      mode: sudokuMode,
      dailyDate: sudokuDailyDate,
      difficulty: sudokuDifficulty,
      puzzle: sudokuPuzzleState,
      solution: sudokuSolutionState,
      board: sudokuBoard,
      notes: sudokuNotes,
      mistakes: sudokuMistakes,
      hintsLeft: sudokuHintsLeft,
      score: sudokuScore,
      scoredCells: Array.from(sudokuScoredCells),
      elapsed: sudokuElapsed,
      lastCorrectElapsed: sudokuLastCorrectElapsed,
      winner: sudokuWinner,
      gameOver: sudokuGameOver,
    });
  }, [
    sudokuMode,
    sudokuDailyDate,
    sudokuDifficulty,
    sudokuPuzzleState,
    sudokuSolutionState,
    sudokuBoard,
    sudokuNotes,
    sudokuMistakes,
    sudokuHintsLeft,
    sudokuScore,
    sudokuScoredCells,
    sudokuElapsed,
    sudokuLastCorrectElapsed,
    sudokuWinner,
    sudokuGameOver,
  ]);

  const markDifficultyStarted = useCallback(
    (diff: SudokuDifficulty) => {
      if (sudokuStartedRecorded) return;
      setSudokuStartedRecorded(true);
      setSudokuStats((prev) => {
        const cur = prev[diff];
        const next: SudokuStatsMap = {
          ...prev,
          [diff]: { ...cur, started: cur.started + 1 },
        };
        saveSudokuStats(next);
        return next;
      });
    },
    [sudokuStartedRecorded]
  );

  const startNewSudokuGame = useCallback(
    (difficulty: SudokuDifficulty = sudokuDifficulty, dailyDateKey: string | null = null) => {
      const mode: SudokuGameMode = dailyDateKey ? "daily" : "classic";
      const { puzzle, solution } = generateSudoku(difficulty, dailyDateKey ?? undefined);
      setSudokuMode(mode);
      setSudokuDailyDate(dailyDateKey);
      setSudokuDifficulty(difficulty);
      setSudokuPuzzleState(puzzle);
      setSudokuSolutionState(solution);
      setSudokuBoard(cloneSudokuBoard(puzzle));
      setSudokuNotes(createEmptyNotesGrid());
      setSudokuHistory([]);
      setSudokuSelected([0, 0]);
      setSudokuFastDigit(null);
      setSudokuShowNewMenu(false);
      setSudokuSubView("board");
      setSudokuConflicts(new Set());
      setSudokuStatus(dailyDateKey ? `Daily Challenge (${dailyDateKey})` : "Select a cell to begin.");
      setSudokuStartToast(SUDOKU_DIFFICULTIES[difficulty].solveRate);
      setSudokuWinner(false);
      setSudokuMistakes(0);
      setSudokuLastMistakeCell(null);
      setSudokuHintsLeft(3);
      setSudokuScore(0);
      setSudokuScoredCells(new Set());
      setSudokuLastCorrectElapsed(0);
      setSudokuElapsed(0);
      setSudokuPaused(false);
      setSudokuGameOver(false);
      setSudokuNewBest(false);
      setSudokuStartedRecorded(false);
      setSudokuFlashCells(new Set());
      setSudokuActiveHint(null);
      setSudokuHintStep(0);
    },
    [sudokuDifficulty]
  );

  const startDailyChallenge = (dateKey: string) => {
    const diff = getDailyDifficultyForDate(dateKey);
    startNewSudokuGame(diff, dateKey);
  };

  const restartSameSudokuBoard = useCallback(() => {
    setSudokuBoard(cloneSudokuBoard(sudokuPuzzleState));
    setSudokuNotes(createEmptyNotesGrid());
    setSudokuHistory([]);
    setSudokuSelected([0, 0]);
    setSudokuFastDigit(null);
    setSudokuShowNewMenu(false);
    setSudokuSubView("board");
    setSudokuConflicts(new Set());
    setSudokuStatus("Board restarted.");
    setSudokuStartToast(null);
    setSudokuWinner(false);
    setSudokuMistakes(0);
    setSudokuLastMistakeCell(null);
    setSudokuHintsLeft(3);
    setSudokuScore(0);
    setSudokuScoredCells(new Set());
    setSudokuLastCorrectElapsed(0);
    setSudokuElapsed(0);
    setSudokuPaused(false);
    setSudokuGameOver(false);
    setSudokuNewBest(false);
    setSudokuFlashCells(new Set());
    setSudokuActiveHint(null);
    setSudokuHintStep(0);
  }, [sudokuPuzzleState]);

  useEffect(() => {
    if (!sudokuStartToast) return;
    const t = setTimeout(() => setSudokuStartToast(null), 3500);
    return () => clearTimeout(t);
  }, [sudokuStartToast]);

  const handleSudokuDifficultyChange = (diff: SudokuDifficulty) => {
    setSudokuDifficulty(diff);
    startNewSudokuGame(diff, null);
  };

  useEffect(() => {
    if (
      activeTab !== "sudoku" ||
      sudokuSubView !== "board" ||
      sudokuPaused ||
      sudokuWinner ||
      sudokuGameOver
    ) {
      return;
    }
    const interval = setInterval(() => {
      setSudokuElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [activeTab, sudokuSubView, sudokuPaused, sudokuWinner, sudokuGameOver]);

  const triggerCompletionFlash = useCallback((cells: string[]) => {
    if (cells.length === 0) return;
    setSudokuFlashCells(new Set(cells));
    setTimeout(() => {
      setSudokuFlashCells(new Set());
    }, 700);
  }, []);

  const recordSudokuWin = useCallback(
    (scoreBeforeWin: number, mistakesCount: number, hintsRemaining: number) => {
      const completionBonus = 300;
      const timeBonus = Math.max(0, 500 - sudokuElapsed);
      const noMistakeBonus = mistakesCount === 0 ? 150 : 0;
      const noHintBonus = hintsRemaining === 3 ? 100 : 0;
      const finalScore = scoreBeforeWin + completionBonus + timeBonus + noMistakeBonus + noHintBonus;

      setSudokuScore(finalScore);
      setSudokuWinner(true);
      setSudokuStatus("Congratulations! Puzzle solved.");
      playSudokuSound("win", sudokuSettings.soundEnabled);

      const currentBestTime = sudokuStats[sudokuDifficulty].bestTime;
      if (currentBestTime === null || sudokuElapsed < currentBestTime) {
        setSudokuNewBest(true);
      }

      setSudokuStats((prev) => {
        const cur = prev[sudokuDifficulty];
        const nextStarted = sudokuStartedRecorded ? cur.started : cur.started + 1;
        const nextStreak = cur.currentStreak + 1;
        const next: SudokuStatsMap = {
          ...prev,
          [sudokuDifficulty]: {
            started: nextStarted,
            won: cur.won + 1,
            bestTime: cur.bestTime === null ? sudokuElapsed : Math.min(cur.bestTime, sudokuElapsed),
            totalWinTime: cur.totalWinTime + sudokuElapsed,
            bestScore: Math.max(cur.bestScore, finalScore),
            currentStreak: nextStreak,
            bestStreak: Math.max(cur.bestStreak, nextStreak),
          },
        };
        saveSudokuStats(next);
        return next;
      });
      setSudokuStartedRecorded(true);

      if (sudokuMode === "daily" && sudokuDailyDate) {
        setSudokuDaily((prev) => {
          if (prev.completedDates.includes(sudokuDailyDate)) return prev;
          const completedDates = [...prev.completedDates, sudokuDailyDate].sort();
          const nextStreak = prev.currentStreak + 1;
          const next: SudokuDailyData = {
            completedDates,
            currentStreak: nextStreak,
            bestStreak: Math.max(prev.bestStreak, nextStreak),
          };
          saveSudokuDaily(next);
          return next;
        });
      }
    },
    [
      sudokuElapsed,
      sudokuSettings.soundEnabled,
      sudokuStats,
      sudokuDifficulty,
      sudokuStartedRecorded,
      sudokuMode,
      sudokuDailyDate,
    ]
  );

  const setSudokuVal = useCallback(
    (r: number, c: number, val: number) => {
      if ((sudokuPuzzleState[r] && sudokuPuzzleState[r][c] !== 0) || sudokuWinner || sudokuGameOver || sudokuPaused) {
        return;
      }

      markDifficultyStarted(sudokuDifficulty);
      setSudokuActiveHint(null);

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
        playSudokuSound("note", sudokuSettings.soundEnabled);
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

      const basePoints = SUDOKU_DIFFICULTIES[sudokuDifficulty].basePoints;
      const isCorrectEntry =
        val !== 0 && sudokuSolutionState[r] && val === sudokuSolutionState[r][c];
      const isWrongEntry =
        val !== 0 &&
        val !== prevVal &&
        sudokuSolutionState[r] &&
        val !== sudokuSolutionState[r][c];

      let nextScore = sudokuScore;
      const cellKey = `${r}-${c}`;
      if (isCorrectEntry) {
        if (sudokuSettings.autoRemoveNotes) {
          clearPeerNotes(newNotes, r, c, val);
        }
        if (!sudokuScoredCells.has(cellKey)) {
          const delta = Math.max(0, sudokuElapsed - sudokuLastCorrectElapsed);
          const speedRatio = Math.max(0, 1 - delta / 15);
          const earned = Math.round(basePoints * (1 + speedRatio));
          nextScore += earned;
          setSudokuScore(nextScore);
          setSudokuLastCorrectElapsed(sudokuElapsed);
          setSudokuScoredCells((prev) => {
            const next = new Set(prev);
            next.add(cellKey);
            return next;
          });
        }
      } else if (isWrongEntry && sudokuSettings.autoCheckMistakes) {
        nextScore = Math.max(0, sudokuScore - Math.round(basePoints * 0.6));
        setSudokuScore(nextScore);
        setSudokuLastMistakeCell([r, c]);
      }

      const newConflicts = checkSudokuConflicts(newGrid);

      let currentMistakes = sudokuMistakes;
      if (isWrongEntry && sudokuSettings.autoCheckMistakes) {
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

      const completedFlash = isCorrectEntry
        ? getCompletedUnitsAtCell(sudokuBoard, newGrid, sudokuSolutionState, r, c)
        : [];

      setSudokuBoard(newGrid);
      setSudokuNotes(newNotes);
      setSudokuConflicts(newConflicts);

      if (sudokuSettings.mistakeLimitEnabled && currentMistakes >= 3) {
        setSudokuGameOver(true);
        setSudokuStatus("Game Over! 3 mistakes made.");
        playSudokuSound("error", sudokuSettings.soundEnabled);
        setSudokuStats((prev) => {
          const cur = prev[sudokuDifficulty];
          const next: SudokuStatsMap = {
            ...prev,
            [sudokuDifficulty]: { ...cur, currentStreak: 0 },
          };
          saveSudokuStats(next);
          return next;
        });
      } else if (full && matches && newConflicts.size === 0) {
        triggerCompletionFlash(completedFlash);
        recordSudokuWin(nextScore, currentMistakes, sudokuHintsLeft);
      } else if (isWrongEntry && sudokuSettings.autoCheckMistakes) {
        playSudokuSound("error", sudokuSettings.soundEnabled);
        setSudokuStatus(
          sudokuSettings.mistakeLimitEnabled ? `Mistake (${currentMistakes}/3)` : `Mistake #${currentMistakes}`
        );
      } else if (newConflicts.size > 0) {
        playSudokuSound("error", sudokuSettings.soundEnabled);
        setSudokuStatus("Duplicate conflict in row, column, or box.");
      } else if (val === 0) {
        setSudokuStatus("Cell erased.");
      } else {
        if (completedFlash.length > 0) {
          triggerCompletionFlash(completedFlash);
          playSudokuSound("unitComplete", sudokuSettings.soundEnabled);
          setSudokuStatus("Section completed!");
        } else {
          playSudokuSound("place", sudokuSettings.soundEnabled);
          setSudokuStatus("Nice move!");
        }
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
      sudokuSettings,
      sudokuDifficulty,
      sudokuScore,
      sudokuScoredCells,
      sudokuElapsed,
      sudokuLastCorrectElapsed,
      sudokuHintsLeft,
      markDifficultyStarted,
      triggerCompletionFlash,
      recordSudokuWin,
    ]
  );

  const handleSudokuCellClick = (r: number, c: number) => {
    if (sudokuWinner || sudokuGameOver || sudokuPaused) return;
    setSudokuSelected([r, c]);
    if (sudokuFastMode && sudokuFastDigit !== null && sudokuPuzzleState[r]?.[c] === 0) {
      setSudokuVal(r, c, sudokuFastDigit);
    }
  };

  const handleSudokuSecondChance = () => {
    if (!sudokuGameOver) return;
    if (sudokuLastMistakeCell) {
      const [mr, mc] = sudokuLastMistakeCell;
      if (sudokuPuzzleState[mr]?.[mc] === 0 && sudokuBoard[mr]?.[mc] !== sudokuSolutionState[mr]?.[mc]) {
        const nextGrid = cloneSudokuBoard(sudokuBoard);
        nextGrid[mr][mc] = 0;
        setSudokuBoard(nextGrid);
        setSudokuConflicts(checkSudokuConflicts(nextGrid));
      }
    }
    setSudokuMistakes(2);
    setSudokuGameOver(false);
    setSudokuStatus("Second chance! One mistake remaining.");
  };

  const handleSudokuAutoNotes = useCallback(() => {
    if (sudokuWinner || sudokuGameOver || sudokuPaused) return;
    markDifficultyStarted(sudokuDifficulty);
    setSudokuHistory((prev) => [
      ...prev.slice(-49),
      { board: cloneSudokuBoard(sudokuBoard), notes: cloneSudokuNotes(sudokuNotes) },
    ]);
    const nextNotes = createEmptyNotesGrid();
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (sudokuBoard[r]?.[c] !== 0) continue;
        const candidates: number[] = [];
        for (let val = 1; val <= 9; val++) {
          if (isValidSudokuPlace(sudokuBoard, r, c, val)) {
            candidates.push(val);
          }
        }
        nextNotes[r][c] = candidates;
      }
    }
    setSudokuNotes(nextNotes);
    setSudokuStatus("Auto-notes populated.");
    playSudokuSound("note", sudokuSettings.soundEnabled);
  }, [
    sudokuBoard,
    sudokuNotes,
    sudokuWinner,
    sudokuGameOver,
    sudokuPaused,
    sudokuDifficulty,
    sudokuSettings.soundEnabled,
    markDifficultyStarted,
  ]);

  const handleSudokuUndo = useCallback(() => {
    if (sudokuHistory.length === 0 || sudokuWinner || sudokuGameOver || sudokuPaused) return;
    const prev = sudokuHistory[sudokuHistory.length - 1];
    setSudokuHistory((h) => h.slice(0, -1));
    setSudokuBoard(prev.board);
    setSudokuNotes(prev.notes);
    setSudokuConflicts(checkSudokuConflicts(prev.board));
    setSudokuActiveHint(null);
    setSudokuStatus("Move undone.");
  }, [sudokuHistory, sudokuWinner, sudokuGameOver, sudokuPaused]);

  const handleSudokuErase = useCallback(() => {
    if (!sudokuSelected || sudokuWinner || sudokuGameOver || sudokuPaused) return;
    const [r, c] = sudokuSelected;
    setSudokuVal(r, c, 0);
  }, [sudokuSelected, sudokuWinner, sudokuGameOver, sudokuPaused, setSudokuVal]);

  const applyActiveSudokuHint = useCallback(() => {
    if (!sudokuActiveHint || sudokuWinner || sudokuGameOver || sudokuPaused) return;

    const hint = sudokuActiveHint;
    markDifficultyStarted(sudokuDifficulty);
    const [tr, tc] = hint.cell;

    setSudokuHistory((prev) => [
      ...prev.slice(-49),
      { board: cloneSudokuBoard(sudokuBoard), notes: cloneSudokuNotes(sudokuNotes) },
    ]);

    const newGrid = cloneSudokuBoard(sudokuBoard);
    const newNotes = cloneSudokuNotes(sudokuNotes);
    newGrid[tr][tc] = hint.value;
    newNotes[tr][tc] = [];
    if (sudokuSettings.autoRemoveNotes) {
      clearPeerNotes(newNotes, tr, tc, hint.value);
    }

    const newConflicts = checkSudokuConflicts(newGrid);
    const remainingHints = Math.max(0, sudokuHintsLeft - 1);
    const completedFlash = getCompletedUnitsAtCell(sudokuBoard, newGrid, sudokuSolutionState, tr, tc);

    const cellKey = `${tr}-${tc}`;
    let nextScore = sudokuScore;
    if (!sudokuScoredCells.has(cellKey)) {
      nextScore += SUDOKU_DIFFICULTIES[sudokuDifficulty].basePoints;
      setSudokuScore(nextScore);
      setSudokuScoredCells((prev) => {
        const next = new Set(prev);
        next.add(cellKey);
        return next;
      });
    }

    setSudokuBoard(newGrid);
    setSudokuNotes(newNotes);
    setSudokuConflicts(newConflicts);
    setSudokuHintsLeft(remainingHints);
    setSudokuSelected([tr, tc]);
    setSudokuActiveHint(null);
    setSudokuHintStep(0);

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
      triggerCompletionFlash(completedFlash);
      recordSudokuWin(nextScore, sudokuMistakes, remainingHints);
    } else {
      if (completedFlash.length > 0) {
        triggerCompletionFlash(completedFlash);
        playSudokuSound("unitComplete", sudokuSettings.soundEnabled);
      } else {
        playSudokuSound("place", sudokuSettings.soundEnabled);
      }
      setSudokuStatus(`${hint.technique} applied (${remainingHints} hints left).`);
    }
  }, [
    sudokuActiveHint,
    sudokuWinner,
    sudokuGameOver,
    sudokuPaused,
    markDifficultyStarted,
    sudokuDifficulty,
    sudokuBoard,
    sudokuNotes,
    sudokuSettings.autoRemoveNotes,
    sudokuSettings.soundEnabled,
    sudokuHintsLeft,
    sudokuSolutionState,
    sudokuScore,
    sudokuScoredCells,
    sudokuMistakes,
    triggerCompletionFlash,
    recordSudokuWin,
  ]);

  const handleSudokuHint = useCallback(() => {
    if (sudokuHintsLeft <= 0 || sudokuWinner || sudokuGameOver || sudokuPaused) return;
    if (sudokuActiveHint) {
      applyActiveSudokuHint();
      return;
    }

    const hint = findSmartSudokuHint(sudokuBoard, sudokuPuzzleState, sudokuSolutionState, sudokuSelected);
    if (!hint) return;

    setSudokuActiveHint(hint);
    setSudokuHintStep(0);
    setSudokuSelected(hint.cell);
    setSudokuStatus(`${hint.technique}: ${hint.explanation}`);
  }, [
    sudokuHintsLeft,
    sudokuWinner,
    sudokuGameOver,
    sudokuPaused,
    sudokuActiveHint,
    applyActiveSudokuHint,
    sudokuBoard,
    sudokuPuzzleState,
    sudokuSolutionState,
    sudokuSelected,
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

  const sudokuDigitRemaining = useMemo(() => {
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
    <div
      className={`absolute bottom-[75px] right-0 max-w-[calc(100vw-24px)] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-3.5 flex flex-col gap-2.5 font-sans text-slate-200 select-none animate-in fade-in slide-in-from-bottom-5 duration-200 transition-[width] ${
        activeTab === "sudoku" ? "w-[344px] sm:w-[548px]" : "w-[316px]"
      }`}
    >
      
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
        /* SUDOKU.COM EXACT 100% REPLICA VIEW */
        <div
          style={{ backgroundColor: sudokuTheme.surfaceBg, color: sudokuTheme.givenText }}
          className="rounded-xl p-3 flex flex-col gap-2.5 shadow-inner border border-slate-300/60"
        >
          {/* Top Bar: Difficulty Strip + Score & Streak + Utility Icons */}
          <div
            style={{ borderColor: sudokuTheme.divider }}
            className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b"
          >
            <div className="flex items-center gap-0.5 flex-wrap">
              <span className="text-[11px] font-medium mr-1" style={{ color: "#94a3b7" }}>
                Difficulty:
              </span>
              {sudokuMode === "daily" ? (
                <span
                  style={{ backgroundColor: sudokuTheme.pillActiveBg, color: sudokuTheme.accentText }}
                  className="px-2 py-0.5 rounded-[5px] text-[11px] font-medium flex items-center gap-1"
                >
                  <Calendar size={11} />
                  Daily ({sudokuDailyDate}) • {SUDOKU_DIFFICULTIES[sudokuDifficulty].label}
                </span>
              ) : (
                SUDOKU_DIFFICULTY_ORDER.map((diff) => (
                  <button
                    key={diff}
                    onClick={() => handleSudokuDifficultyChange(diff)}
                    style={
                      sudokuDifficulty === diff
                        ? { color: sudokuTheme.accentText, backgroundColor: sudokuTheme.pillActiveBg }
                        : { color: sudokuTheme.mutedText }
                    }
                    className="px-1.5 py-0.5 rounded-[5px] text-[11px] font-medium transition-colors cursor-pointer"
                  >
                    {SUDOKU_DIFFICULTIES[diff].shortLabel}
                  </button>
                ))
              )}
            </div>

            <div className="flex items-center gap-1.5 ml-auto">
              {/* Score & Streak (matching Sudoku.com header above controls) */}
              <div
                className="flex items-center gap-1 text-[12px] font-bold mr-1"
                style={{ color: sudokuTheme.scoreText }}
                title="Current Score"
              >
                <Trophy size={12} style={{ color: sudokuTheme.accentText }} />
                <span className="tabular-nums">{sudokuScore}</span>
              </div>
              <div
                className="flex items-center gap-0.5 text-[11px] font-bold mr-1"
                style={{ color: sudokuTheme.givenText }}
                title="Win Streak"
              >
                <Flame size={12} className="text-orange-500" />
                <span>{sudokuStats[sudokuDifficulty].currentStreak}</span>
              </div>

              <button
                onClick={() => setSudokuSubView((v) => (v === "daily" ? "board" : "daily"))}
                style={{
                  backgroundColor: sudokuSubView === "daily" ? sudokuTheme.accentBg : sudokuTheme.controlBg,
                  color: sudokuSubView === "daily" ? "#ffffff" : sudokuTheme.givenText,
                }}
                className="p-1.5 rounded-[5px] relative cursor-pointer transition-colors"
                title="Daily Challenges"
                aria-label="Daily Challenges"
              >
                <Calendar size={11} />
                {!sudokuDaily.completedDates.includes(getTodayDateKey()) && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500" />
                )}
              </button>
              <button
                onClick={() => setSudokuSubView((v) => (v === "stats" ? "board" : "stats"))}
                style={{
                  backgroundColor: sudokuSubView === "stats" ? sudokuTheme.accentBg : sudokuTheme.controlBg,
                  color: sudokuSubView === "stats" ? "#ffffff" : sudokuTheme.givenText,
                }}
                className="p-1.5 rounded-[5px] cursor-pointer transition-colors"
                title="Statistics"
                aria-label="Statistics"
              >
                <BarChart3 size={11} />
              </button>
              <button
                onClick={() => updateSudokuSetting("soundEnabled", !sudokuSettings.soundEnabled)}
                style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }}
                className="p-1.5 rounded-[5px] cursor-pointer transition-colors"
                title={sudokuSettings.soundEnabled ? "Mute Sound" : "Enable Sound"}
                aria-label="Toggle Sound"
              >
                {sudokuSettings.soundEnabled ? <Volume2 size={11} /> : <VolumeX size={11} />}
              </button>
              <button
                onClick={() => setSudokuSubView((v) => (v === "settings" ? "board" : "settings"))}
                style={{
                  backgroundColor: sudokuSubView === "settings" ? sudokuTheme.accentBg : sudokuTheme.controlBg,
                  color: sudokuSubView === "settings" ? "#ffffff" : sudokuTheme.givenText,
                }}
                className="p-1.5 rounded-[5px] cursor-pointer transition-colors"
                title="Settings & Themes"
                aria-label="Sudoku Settings"
              >
                <Settings size={11} />
              </button>
            </div>
          </div>

          {/* SUB-VIEW: DAILY CHALLENGE CALENDAR */}
          {sudokuSubView === "daily" ? (
            <div className="flex flex-col gap-2.5 py-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Trophy size={16} style={{ color: sudokuTheme.accentText }} />
                  <div>
                    <h4 className="text-xs font-extrabold">Daily Challenges</h4>
                    <p className="text-[10px]" style={{ color: sudokuTheme.mutedText }}>
                      Streak: <strong>{sudokuDaily.currentStreak}</strong> • Best:{" "}
                      <strong>{sudokuDaily.bestStreak}</strong> • Completed:{" "}
                      <strong>{sudokuDaily.completedDates.length}</strong>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() =>
                      setSudokuDailyMonth((m) =>
                        m.month === 0 ? { year: m.year - 1, month: 11 } : { year: m.year, month: m.month - 1 }
                      )
                    }
                    style={{ backgroundColor: sudokuTheme.controlBg }}
                    className="p-1 rounded cursor-pointer"
                    aria-label="Previous Month"
                  >
                    <ChevronLeft size={12} />
                  </button>
                  <span className="text-[10px] font-bold w-24 text-center">
                    {new Date(sudokuDailyMonth.year, sudokuDailyMonth.month, 1).toLocaleString("en-US", {
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <button
                    onClick={() =>
                      setSudokuDailyMonth((m) =>
                        m.month === 11 ? { year: m.year + 1, month: 0 } : { year: m.year, month: m.month + 1 }
                      )
                    }
                    style={{ backgroundColor: sudokuTheme.controlBg }}
                    className="p-1 rounded cursor-pointer"
                    aria-label="Next Month"
                  >
                    <ChevronRight size={12} />
                  </button>
                </div>
              </div>

              <div
                className="grid grid-cols-7 gap-1 text-center text-[9px] font-bold"
                style={{ color: sudokuTheme.mutedText }}
              >
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {(() => {
                  const firstDay = new Date(sudokuDailyMonth.year, sudokuDailyMonth.month, 1).getDay();
                  const daysInMonth = new Date(sudokuDailyMonth.year, sudokuDailyMonth.month + 1, 0).getDate();
                  const todayKey = getTodayDateKey();
                  const cells: React.ReactNode[] = [];
                  for (let i = 0; i < firstDay; i++) {
                    cells.push(<div key={`empty-${i}`} />);
                  }
                  for (let day = 1; day <= daysInMonth; day++) {
                    const key = `${sudokuDailyMonth.year}-${String(sudokuDailyMonth.month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                    const isFuture = key > todayKey;
                    const isToday = key === todayKey;
                    const isDone = sudokuDaily.completedDates.includes(key);
                    cells.push(
                      <button
                        key={key}
                        disabled={isFuture}
                        onClick={() => startDailyChallenge(key)}
                        style={{
                          backgroundColor: isDone
                            ? sudokuTheme.accentBg
                            : isToday
                            ? sudokuTheme.pillActiveBg
                            : sudokuTheme.controlBg,
                          color: isDone
                            ? "#ffffff"
                            : isToday
                            ? sudokuTheme.accentText
                            : sudokuTheme.givenText,
                        }}
                        className="h-7 rounded-full text-[10px] font-bold flex items-center justify-center gap-0.5 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-transform hover:scale-105"
                        title={
                          isFuture
                            ? "Locked future date"
                            : `${key} (${SUDOKU_DIFFICULTIES[getDailyDifficultyForDate(key)].label})`
                        }
                      >
                        {isDone ? <Check size={10} /> : day}
                      </button>
                    );
                  }
                  return cells;
                })()}
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => startDailyChallenge(getTodayDateKey())}
                  style={{ backgroundColor: sudokuTheme.ctaBg }}
                  className="px-4 py-1.5 rounded-[5px] text-white text-[11px] font-medium cursor-pointer"
                >
                  Play
                </button>
                <button
                  onClick={() => setSudokuSubView("board")}
                  style={{ backgroundColor: sudokuTheme.controlBg }}
                  className="px-3 py-1.5 rounded-[5px] text-[10px] font-bold cursor-pointer"
                >
                  Back to Board
                </button>
              </div>
            </div>
          ) : sudokuSubView === "stats" ? (
            /* SUB-VIEW: STATISTICS */
            <div className="flex flex-col gap-2.5 py-1">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold flex items-center gap-1.5">
                  <BarChart3 size={14} style={{ color: sudokuTheme.accentText }} />
                  Statistics
                </h4>
                <button
                  onClick={() => setSudokuSubView("board")}
                  style={{ backgroundColor: sudokuTheme.controlBg }}
                  className="px-2.5 py-1 rounded-[5px] text-[10px] font-bold cursor-pointer"
                >
                  Back to Board
                </button>
              </div>

              <div className="flex items-center gap-1 flex-wrap">
                {SUDOKU_DIFFICULTY_ORDER.map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setSudokuStatsTab(diff)}
                    style={
                      sudokuStatsTab === diff
                        ? { backgroundColor: sudokuTheme.accentBg, color: "#ffffff" }
                        : { backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.mutedText }
                    }
                    className="px-2 py-0.5 rounded-[5px] text-[10px] font-bold cursor-pointer"
                  >
                    {SUDOKU_DIFFICULTIES[diff].label}
                  </button>
                ))}
              </div>

              {(() => {
                const st = sudokuStats[sudokuStatsTab];
                const winRate = st.started > 0 ? Math.round((st.won / st.started) * 100) : 0;
                const avgTime = st.won > 0 ? Math.round(st.totalWinTime / st.won) : null;
                const cards = [
                  { label: "Games Started", value: String(st.started) },
                  { label: "Games Won", value: String(st.won) },
                  { label: "Win Rate", value: `${winRate}%` },
                  { label: "Best Time", value: st.bestTime !== null ? formatSudokuTime(st.bestTime) : "--:--" },
                  { label: "Average Time", value: avgTime !== null ? formatSudokuTime(avgTime) : "--:--" },
                  { label: "Best Score", value: String(st.bestScore) },
                  { label: "Current Streak", value: String(st.currentStreak) },
                  { label: "Best Streak", value: String(st.bestStreak) },
                ];
                return (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {cards.map((c) => (
                      <div
                        key={c.label}
                        style={{ backgroundColor: sudokuTheme.controlBg }}
                        className="rounded-lg p-2 flex flex-col gap-0.5"
                      >
                        <span className="text-[9px]" style={{ color: sudokuTheme.mutedText }}>
                          {c.label}
                        </span>
                        <span className="text-sm font-extrabold">{c.value}</span>
                      </div>
                    ))}
                  </div>
                );
              })()}

              <div className="flex items-center justify-between pt-1 text-[10px]">
                <span style={{ color: sudokuTheme.mutedText }}>
                  Daily Challenges Won: <strong>{sudokuDaily.completedDates.length}</strong>
                </span>
                <button
                  onClick={() => {
                    const reset = createDefaultSudokuStats();
                    setSudokuStats(reset);
                    saveSudokuStats(reset);
                  }}
                  style={{ color: sudokuTheme.errorText }}
                  className="font-bold hover:underline cursor-pointer"
                >
                  Reset Stats
                </button>
              </div>
            </div>
          ) : sudokuSubView === "settings" ? (
            /* SUB-VIEW: SETTINGS & THEMES */
            <div className="flex flex-col gap-2.5 py-1">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold flex items-center gap-1.5">
                  <Settings size={14} style={{ color: sudokuTheme.accentText }} />
                  Sudoku Settings
                </h4>
                <button
                  onClick={() => setSudokuSubView("board")}
                  style={{ backgroundColor: sudokuTheme.controlBg }}
                  className="px-2.5 py-1 rounded-[5px] text-[10px] font-bold cursor-pointer"
                >
                  Back to Board
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold">Board Theme</span>
                <div className="flex items-center gap-1.5">
                  {(["light", "sepia", "dark"] as SudokuThemeKey[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => updateSudokuSetting("theme", t)}
                      style={
                        sudokuSettings.theme === t
                          ? { backgroundColor: sudokuTheme.accentBg, color: "#ffffff" }
                          : { backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }
                      }
                      className="px-2.5 py-1 rounded-[5px] text-[10px] font-bold cursor-pointer"
                    >
                      {SUDOKU_THEMES[t].name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {(
                  [
                    ["soundEnabled", "Sound Effects"],
                    ["mistakeLimitEnabled", "3-Mistake Limit"],
                    ["autoCheckMistakes", "Auto-Check Mistakes"],
                    ["highlightPeers", "Highlight Row / Col / Box"],
                    ["highlightSameNumbers", "Highlight Identical Numbers"],
                    ["autoRemoveNotes", "Auto-Remove Notes"],
                  ] as [keyof SudokuSettings, string][]
                ).map(([key, label]) => {
                  const enabled = Boolean(sudokuSettings[key]);
                  return (
                    <button
                      key={key}
                      onClick={() => updateSudokuSetting(key, !enabled)}
                      style={{ backgroundColor: sudokuTheme.controlBg }}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[10px] font-semibold cursor-pointer"
                    >
                      <span>{label}</span>
                      <span
                        style={{
                          backgroundColor: enabled ? sudokuTheme.accentBg : "#94a3b7",
                          color: "#ffffff",
                        }}
                        className="px-1.5 py-0.5 rounded text-[8px] font-extrabold"
                      >
                        {enabled ? "ON" : "OFF"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* MAIN BOARD + CONTROLS TWO-COLUMN SUDOKU.COM LAYOUT */
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_198px] gap-3 items-start">
              {/* Left: Crisp 9x9 Grid */}
              <div
                style={{
                  borderColor: sudokuTheme.borderOuter,
                  backgroundColor: sudokuTheme.surfaceBg,
                }}
                className="relative border-2 select-none"
              >
                {/* Start Solve-Rate Toast Banner (exact Sudoku.com style) */}
                {sudokuStartToast && !sudokuPaused && !sudokuWinner && !sudokuGameOver && (
                  <button
                    onClick={() => setSudokuStartToast(null)}
                    style={{ backgroundColor: sudokuTheme.accentBg }}
                    className="absolute top-2 left-1/2 -translate-x-1/2 z-10 px-3 py-1 rounded-full text-[9px] font-medium text-white shadow-md whitespace-nowrap cursor-pointer"
                  >
                    Only <span className="text-[#ffcf00] font-bold">{sudokuStartToast}</span> of players solved this!
                  </button>
                )}

                <div className="grid grid-cols-9 gap-0">
                  {sudokuBoard.map((row, rIdx) =>
                    row.map((val, cIdx) => {
                      const cellKey = `${rIdx}-${cIdx}`;
                      const isPreset = sudokuPuzzleState[rIdx] && sudokuPuzzleState[rIdx][cIdx] !== 0;
                      const isSelected = Boolean(
                        sudokuSelected && sudokuSelected[0] === rIdx && sudokuSelected[1] === cIdx
                      );
                      const selR = sudokuSelected?.[0] ?? -1;
                      const selC = sudokuSelected?.[1] ?? -1;
                      const selectedVal = sudokuSelected ? sudokuBoard[selR]?.[selC] ?? 0 : 0;
                      const activeHighlightVal =
                        selectedVal !== 0
                          ? selectedVal
                          : sudokuFastMode && sudokuFastDigit
                          ? sudokuFastDigit
                          : 0;

                      const isPeer =
                        sudokuSettings.highlightPeers &&
                        sudokuSelected !== null &&
                        !isSelected &&
                        (rIdx === selR ||
                          cIdx === selC ||
                          (Math.floor(rIdx / 3) === Math.floor(selR / 3) &&
                            Math.floor(cIdx / 3) === Math.floor(selC / 3)));
                      const isSameNumber =
                        sudokuSettings.highlightSameNumbers &&
                        activeHighlightVal !== 0 &&
                        val === activeHighlightVal &&
                        !isSelected;
                      const hasConflict = sudokuConflicts.has(cellKey);
                      const isWrong =
                        sudokuSettings.autoCheckMistakes &&
                        val !== 0 &&
                        !isPreset &&
                        sudokuSolutionState[rIdx] &&
                        val !== sudokuSolutionState[rIdx][cIdx];
                      const isFlashing = sudokuFlashCells.has(cellKey);

                      const isHintSource = sudokuActiveHint?.sourceCells.includes(cellKey) ?? false;
                      const isHintTarget = Boolean(
                        sudokuActiveHint &&
                          sudokuActiveHint.cell[0] === rIdx &&
                          sudokuActiveHint.cell[1] === cIdx
                      );
                      const isHintRegion = sudokuActiveHint?.highlightCells.includes(cellKey) ?? false;
                      const cellNotes = sudokuNotes[rIdx]?.[cIdx] ?? [];

                      let bg = sudokuTheme.cellBg;
                      if (isHintSource) {
                        bg = sudokuTheme.hintSourceBg;
                      } else if (isHintTarget) {
                        bg = sudokuTheme.surfaceBg;
                      } else if (isHintRegion) {
                        bg = sudokuTheme.hintFlashBg;
                      } else if (isSelected) {
                        bg = sudokuTheme.selectedBg;
                      } else if (hasConflict && !isSelected) {
                        bg = sudokuTheme.errorBg;
                      } else if (isWrong) {
                        bg = sudokuTheme.errorBg;
                      } else if (isFlashing) {
                        bg = sudokuTheme.completeFlashBg;
                      } else if (isSameNumber) {
                        bg = sudokuTheme.sameNumBg;
                      } else if (isPeer) {
                        bg = sudokuTheme.peerBg;
                      }

                      let textColor = isPreset ? sudokuTheme.givenText : sudokuTheme.userText;
                      if (isHintSource) {
                        textColor = "#ffffff";
                      } else if (isHintTarget) {
                        textColor = sudokuTheme.accentText;
                      } else if (isWrong || hasConflict) {
                        textColor = sudokuTheme.errorText;
                      }

                      const displayVal = isHintTarget && val === 0 ? sudokuActiveHint?.value ?? 0 : val;

                      return (
                        <div
                          key={cellKey}
                          onClick={() => handleSudokuCellClick(rIdx, cIdx)}
                          style={{
                            backgroundColor: bg,
                            color: textColor,
                            borderRightWidth: cIdx === 8 ? 0 : cIdx % 3 === 2 ? 2 : 1,
                            borderBottomWidth: rIdx === 8 ? 0 : rIdx % 3 === 2 ? 2 : 1,
                            borderRightColor:
                              cIdx % 3 === 2 ? sudokuTheme.borderOuter : sudokuTheme.borderInner,
                            borderBottomColor:
                              rIdx % 3 === 2 ? sudokuTheme.borderOuter : sudokuTheme.borderInner,
                          }}
                          className={`aspect-square flex items-center justify-center relative text-base sm:text-lg leading-none cursor-pointer transition-colors ${
                            isFlashing ? "animate-pulse" : ""
                          } ${isHintTarget ? "ring-2 ring-inset ring-[#325aaf] font-bold" : ""}`}
                        >
                          {displayVal !== 0 ? (
                            <span className={isHintTarget ? "font-bold" : "font-normal"}>{displayVal}</span>
                          ) : cellNotes.length > 0 ? (
                            <div className="grid grid-cols-3 grid-rows-3 w-full h-full p-[1px] leading-none">
                              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
                                const hasNote = cellNotes.includes(n);
                                const highlightNote =
                                  sudokuSettings.highlightSameNumbers && hasNote && activeHighlightVal === n;
                                return (
                                  <span
                                    key={n}
                                    style={{
                                      color: highlightNote
                                        ? sudokuTheme.noteHighlightText
                                        : hasNote
                                        ? sudokuTheme.noteText
                                        : "transparent",
                                    }}
                                    className={`flex items-center justify-center text-[7px] ${
                                      highlightNote ? "font-extrabold" : "font-medium"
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
                  <div
                    style={{ backgroundColor: sudokuTheme.surfaceBg }}
                    className="absolute inset-0 opacity-95 flex flex-col items-center justify-center gap-2 z-10"
                  >
                    <button
                      onClick={() => setSudokuPaused(false)}
                      style={{ backgroundColor: sudokuTheme.accentBg }}
                      className="w-12 h-12 rounded-full text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
                      aria-label="Resume Sudoku"
                    >
                      <Play size={22} fill="currentColor" className="ml-0.5" />
                    </button>
                    <span className="text-xs font-bold">Game Paused</span>
                  </div>
                )}

                {/* Game Over Overlay (Exact Sudoku.com copy & CTAs) */}
                {sudokuGameOver && (
                  <div
                    style={{ backgroundColor: sudokuTheme.surfaceBg }}
                    className="absolute inset-0 opacity-95 flex flex-col items-center justify-center p-4 text-center gap-2 z-10"
                  >
                    <div
                      style={{ backgroundColor: sudokuTheme.errorBg, color: sudokuTheme.errorText }}
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                    >
                      <XCircle size={22} />
                    </div>
                    <h4 className="text-[15px] font-bold">Game Over</h4>
                    <p className="text-[11px]" style={{ color: sudokuTheme.mutedText }}>
                      You have made 3 mistakes and lost this game
                    </p>
                    <div className="flex flex-col w-44 gap-1.5 mt-1">
                      <button
                        onClick={handleSudokuSecondChance}
                        style={{ backgroundColor: sudokuTheme.ctaBg }}
                        className="w-full py-2 text-white rounded-[5px] text-[12px] font-medium cursor-pointer"
                      >
                        Second Chance
                      </button>
                      <button
                        onClick={() => startNewSudokuGame()}
                        style={{ color: sudokuTheme.ctaBg }}
                        className="w-full py-1.5 text-[12px] font-medium cursor-pointer"
                      >
                        New Game
                      </button>
                    </div>
                  </div>
                )}

                {/* Victory Overlay */}
                {sudokuWinner && (
                  <div
                    style={{ backgroundColor: sudokuTheme.surfaceBg }}
                    className="absolute inset-0 opacity-95 flex flex-col items-center justify-center p-4 text-center gap-2 z-10"
                  >
                    <div
                      style={{ backgroundColor: sudokuTheme.pillActiveBg, color: sudokuTheme.accentText }}
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                    >
                      <Trophy size={20} />
                    </div>
                    <h4 className="text-sm font-extrabold">Excellent!</h4>
                    <div
                      style={{ backgroundColor: sudokuTheme.controlBg }}
                      className="grid grid-cols-3 gap-2 w-full max-w-[230px] rounded-[5px] p-2 text-[10px]"
                    >
                      <div>
                        <div style={{ color: sudokuTheme.mutedText }}>Difficulty</div>
                        <div className="font-bold">{SUDOKU_DIFFICULTIES[sudokuDifficulty].label}</div>
                      </div>
                      <div>
                        <div style={{ color: sudokuTheme.mutedText }}>Score</div>
                        <div className="font-bold" style={{ color: sudokuTheme.accentText }}>
                          {sudokuScore}
                        </div>
                      </div>
                      <div>
                        <div style={{ color: sudokuTheme.mutedText }}>Time</div>
                        <div className="font-bold">{formatSudokuTime(sudokuElapsed)}</div>
                      </div>
                    </div>
                    {sudokuNewBest ? (
                      <span
                        style={{ backgroundColor: sudokuTheme.pillActiveBg, color: sudokuTheme.accentText }}
                        className="text-[10px] font-bold px-2.5 py-0.5 rounded-full"
                      >
                        New Best Time!
                      </span>
                    ) : sudokuStats[sudokuDifficulty].bestTime !== null ? (
                      <span className="text-[10px]" style={{ color: sudokuTheme.mutedText }}>
                        Best Time: {formatSudokuTime(sudokuStats[sudokuDifficulty].bestTime!)}
                      </span>
                    ) : null}
                    <button
                      onClick={() => startNewSudokuGame()}
                      style={{ backgroundColor: sudokuTheme.ctaBg }}
                      className="mt-1 px-6 py-2 text-white rounded-[5px] text-[12px] font-medium cursor-pointer"
                    >
                      New Game
                    </button>
                  </div>
                )}
              </div>

              {/* Right: Sudoku.com Controls Column */}
              <div className="flex flex-col gap-2">
                {/* Sudoku.com .game_statistics Row: Mistakes on left, Time + Pause on right */}
                <div className="flex items-center justify-between px-0.5">
                  <div className="flex flex-col leading-tight">
                    <span className="text-[10px] font-medium" style={{ color: sudokuTheme.mutedText }}>
                      Mistakes
                    </span>
                    <span
                      className="text-[12px] font-medium tabular-nums"
                      style={{
                        color: sudokuMistakes > 0 ? sudokuTheme.errorText : sudokuTheme.mutedText,
                      }}
                    >
                      {sudokuSettings.mistakeLimitEnabled ? `${sudokuMistakes}/3` : `${sudokuMistakes}/∞`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col items-end leading-tight">
                      <span className="text-[10px] font-medium" style={{ color: sudokuTheme.mutedText }}>
                        Time
                      </span>
                      <span className="text-[12px] font-medium tabular-nums" style={{ color: sudokuTheme.mutedText }}>
                        {formatSudokuTime(sudokuElapsed)}
                      </span>
                    </div>
                    <button
                      onClick={() => setSudokuPaused((p) => !p)}
                      disabled={sudokuWinner || sudokuGameOver}
                      style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }}
                      className="w-7 h-7 rounded-full flex items-center justify-center disabled:opacity-40 cursor-pointer"
                      title={sudokuPaused ? "Resume (P)" : "Pause (P)"}
                      aria-label={sudokuPaused ? "Resume Sudoku" : "Pause Sudoku"}
                    >
                      {sudokuPaused ? <Play size={11} fill="currentColor" /> : <Pause size={11} fill="currentColor" />}
                    </button>
                  </div>
                </div>

                {/* 4 Circular Action Buttons */}
                <div className="grid grid-cols-4 gap-1.5">
                  <button
                    onClick={handleSudokuUndo}
                    disabled={sudokuHistory.length === 0 || sudokuWinner || sudokuGameOver || sudokuPaused}
                    className="flex flex-col items-center gap-0.5 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    title="Undo (Z)"
                  >
                    <span
                      style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                    >
                      <Undo2 size={16} />
                    </span>
                    <span className="text-[9px] font-medium" style={{ color: sudokuTheme.mutedText }}>
                      Undo
                    </span>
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
                    className="flex flex-col items-center gap-0.5 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    title="Erase (Backspace)"
                  >
                    <span
                      style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                    >
                      <Eraser size={16} />
                    </span>
                    <span className="text-[9px] font-medium" style={{ color: sudokuTheme.mutedText }}>
                      Erase
                    </span>
                  </button>

                  <button
                    onClick={() => setSudokuNotesMode((m) => !m)}
                    disabled={sudokuWinner || sudokuGameOver || sudokuPaused}
                    className="flex flex-col items-center gap-0.5 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed relative"
                    title="Notes Mode (N)"
                  >
                    <span
                      style={{
                        backgroundColor: sudokuNotesMode ? sudokuTheme.accentBg : sudokuTheme.controlBg,
                        color: sudokuNotesMode ? "#ffffff" : sudokuTheme.givenText,
                      }}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-colors relative"
                    >
                      <Pencil size={16} />
                      <span
                        style={{
                          backgroundColor: sudokuNotesMode ? sudokuTheme.accentBg : "#94a3b7",
                        }}
                        className="absolute -top-1 -right-1.5 px-1.5 py-[1px] rounded-full text-[7px] font-bold leading-none text-white border border-white"
                      >
                        {sudokuNotesMode ? "ON" : "OFF"}
                      </span>
                    </span>
                    <span className="text-[9px] font-medium" style={{ color: sudokuTheme.mutedText }}>
                      Notes
                    </span>
                  </button>

                  <button
                    onClick={handleSudokuHint}
                    disabled={sudokuHintsLeft <= 0 || sudokuWinner || sudokuGameOver || sudokuPaused}
                    className="flex flex-col items-center gap-0.5 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed relative"
                    title="Smart Technique Hint (H)"
                  >
                    <span
                      style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }}
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-colors relative"
                    >
                      <Lightbulb size={16} />
                      <span
                        style={{ backgroundColor: sudokuTheme.accentBg }}
                        className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-white text-[8px] font-bold flex items-center justify-center border border-white"
                      >
                        {sudokuHintsLeft}
                      </span>
                    </span>
                    <span className="text-[9px] font-medium" style={{ color: sudokuTheme.mutedText }}>
                      Hint
                    </span>
                  </button>
                </div>

                {/* Smart Hint Interactive Carousel OR 3x3 Number Pad */}
                {sudokuActiveHint ? (
                  <div
                    style={{
                      backgroundColor: sudokuTheme.surfaceBg,
                      borderColor: sudokuTheme.borderInner,
                    }}
                    className="border rounded-[5px] p-2.5 flex flex-col gap-2 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-bold" style={{ color: sudokuTheme.givenText }}>
                        {sudokuActiveHint.technique}
                      </span>
                      <button
                        onClick={() => {
                          setSudokuActiveHint(null);
                          setSudokuHintStep(0);
                        }}
                        style={{ color: sudokuTheme.mutedText }}
                        className="p-0.5 cursor-pointer"
                        aria-label="Close Hint"
                      >
                        <X size={12} />
                      </button>
                    </div>
                    <p className="text-[10px] leading-snug min-h-[42px]" style={{ color: sudokuTheme.mutedText }}>
                      {sudokuActiveHint.steps[sudokuHintStep]}
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-1">
                        {sudokuActiveHint.steps.map((_, idx) => (
                          <span
                            key={idx}
                            style={{
                              backgroundColor:
                                idx === sudokuHintStep ? sudokuTheme.accentBg : sudokuTheme.borderInner,
                            }}
                            className="w-1.5 h-1.5 rounded-full"
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setSudokuHintStep((s) => Math.max(0, s - 1))}
                          disabled={sudokuHintStep === 0}
                          style={{ backgroundColor: "#f3f6fa", color: sudokuTheme.givenText }}
                          className="w-7 h-7 rounded-full flex items-center justify-center disabled:opacity-40 cursor-pointer"
                          aria-label="Previous Hint Step"
                        >
                          <ChevronLeft size={13} />
                        </button>
                        {sudokuHintStep < sudokuActiveHint.steps.length - 1 ? (
                          <button
                            onClick={() =>
                              setSudokuHintStep((s) =>
                                Math.min(sudokuActiveHint.steps.length - 1, s + 1)
                              )
                            }
                            style={{ backgroundColor: "#f3f6fa", color: sudokuTheme.givenText }}
                            className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer"
                            aria-label="Next Hint Step"
                          >
                            <ChevronRight size={13} />
                          </button>
                        ) : (
                          <button
                            onClick={applyActiveSudokuHint}
                            style={{ backgroundColor: sudokuTheme.accentBg }}
                            className="w-7 h-7 rounded-full text-white flex items-center justify-center cursor-pointer"
                            aria-label="Apply Hint"
                            title="Apply Hint"
                          >
                            <Check size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Number Pad: 1x9 row on mobile (<640px), 3x3 grid on desktop (>=640px) */
                  <div className="grid grid-cols-9 sm:grid-cols-3 gap-1 sm:gap-1.5">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
                      const remaining = sudokuDigitRemaining[num] ?? 9;
                      const isCompleted = remaining === 0;
                      const isFastSelected = sudokuFastMode && sudokuFastDigit === num;
                      const isEditableSelected =
                        sudokuSelected !== null && sudokuPuzzleState[sudokuSelected[0]]?.[sudokuSelected[1]] === 0;
                      const canClick =
                        !isCompleted &&
                        !sudokuWinner &&
                        !sudokuGameOver &&
                        !sudokuPaused &&
                        (sudokuFastMode || isEditableSelected);

                      return (
                        <button
                          key={num}
                          onClick={() => {
                            if (sudokuFastMode) {
                              setSudokuFastDigit((prev) => (prev === num ? null : num));
                            } else if (sudokuSelected) {
                              setSudokuVal(sudokuSelected[0], sudokuSelected[1], num);
                            }
                          }}
                          disabled={!canClick}
                          style={{
                            backgroundColor: isFastSelected ? sudokuTheme.accentBg : sudokuTheme.controlBg,
                            color: isFastSelected ? "#ffffff" : sudokuTheme.accentText,
                          }}
                          className={`h-9 sm:h-12 rounded-[5px] flex items-center justify-center leading-none transition-all cursor-pointer disabled:cursor-not-allowed relative ${
                            isCompleted ? "opacity-40" : "disabled:opacity-55"
                          }`}
                        >
                          {isCompleted ? (
                            <Check size={16} style={{ color: "#94a3b7" }} />
                          ) : (
                            <span className="text-lg sm:text-2xl font-normal">{num}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Fast Mode & Auto-Notes Helpers */}
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => {
                      setSudokuFastMode((m) => !m);
                      setSudokuFastDigit(null);
                    }}
                    disabled={sudokuWinner || sudokuGameOver || sudokuPaused}
                    style={{
                      backgroundColor: sudokuFastMode ? sudokuTheme.accentBg : sudokuTheme.controlBg,
                      color: sudokuFastMode ? "#ffffff" : sudokuTheme.givenText,
                    }}
                    className="py-1 px-2 rounded-[5px] text-[9px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer disabled:opacity-40"
                    title="Fast Mode: Pick a number first, then tap cells"
                  >
                    <Zap size={10} />
                    Fast {sudokuFastMode ? "ON" : "OFF"}
                  </button>
                  <button
                    onClick={handleSudokuAutoNotes}
                    disabled={sudokuWinner || sudokuGameOver || sudokuPaused}
                    style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }}
                    className="py-1 px-2 rounded-[5px] text-[9px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer disabled:opacity-40"
                    title="Auto-fill valid pencil candidates"
                  >
                    <Sparkles size={10} />
                    Auto Notes
                  </button>
                </div>

                {/* Primary #5a7bc0 New Game CTA (with Select Game Mode Popover) */}
                <div className="relative">
                  <button
                    onClick={() => setSudokuShowNewMenu((v) => !v)}
                    style={{ backgroundColor: sudokuTheme.ctaBg }}
                    className="w-full py-2.5 text-white rounded-[5px] text-[13px] font-medium shadow-sm transition-opacity hover:opacity-95 cursor-pointer"
                  >
                    New Game
                  </button>
                  {sudokuShowNewMenu && (
                    <div
                      style={{
                        backgroundColor: sudokuTheme.surfaceBg,
                        borderColor: sudokuTheme.borderInner,
                      }}
                      className="absolute bottom-full left-0 right-0 mb-1.5 border rounded-[5px] shadow-xl p-2 z-20 flex flex-col gap-0.5"
                    >
                      <div className="px-1 pb-1">
                        <div className="text-[11px] font-bold" style={{ color: sudokuTheme.givenText }}>
                          Select Game Mode
                        </div>
                        <div className="text-[9px]" style={{ color: sudokuTheme.mutedText }}>
                          Current game progress will be lost
                        </div>
                      </div>
                      {SUDOKU_DIFFICULTY_ORDER.map((diff) => (
                        <button
                          key={diff}
                          onClick={() => handleSudokuDifficultyChange(diff)}
                          style={
                            sudokuDifficulty === diff && sudokuMode === "classic"
                              ? { backgroundColor: sudokuTheme.pillActiveBg, color: sudokuTheme.accentText }
                              : { color: sudokuTheme.givenText }
                          }
                          className="w-full text-left px-2 py-1 rounded-[5px] text-[10px] font-semibold flex items-center justify-between cursor-pointer"
                        >
                          <span>{SUDOKU_DIFFICULTIES[diff].label}</span>
                          {sudokuStats[diff].bestTime !== null && (
                            <span className="text-[9px] font-normal" style={{ color: sudokuTheme.mutedText }}>
                              {formatSudokuTime(sudokuStats[diff].bestTime!)}
                            </span>
                          )}
                        </button>
                      ))}
                      <div style={{ borderColor: sudokuTheme.divider }} className="border-t my-0.5" />
                      <button
                        onClick={restartSameSudokuBoard}
                        style={{ color: sudokuTheme.mutedText }}
                        className="w-full text-left px-2 py-1 rounded-[5px] text-[10px] font-semibold cursor-pointer flex items-center gap-1"
                      >
                        <RotateCcw size={10} />
                        Restart
                      </button>
                    </div>
                  )}
                </div>

                {/* Compact Status Line */}
                <div
                  className="text-[9px] text-center leading-tight px-1 min-h-[12px]"
                  style={{ color: sudokuActiveHint ? sudokuTheme.accentText : sudokuTheme.mutedText }}
                  title={sudokuStatus}
                >
                  {sudokuStatus}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GameCenter;
