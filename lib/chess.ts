export type PieceType = "p" | "r" | "n" | "b" | "q" | "k";
export type PieceColor = "w" | "b";
export type PromotionPieceType = "q" | "r" | "b" | "n";
export type ChessDifficulty = 1 | 2 | 3 | 4 | 5;
export type BoardThemeKey = "emerald" | "sapphire" | "walnut";
export type ChessMode = "cpu" | "local";
export type ChessTimeControl = 0 | 180 | 300 | 600;

export interface Piece {
  type: PieceType;
  color: PieceColor;
  hasMoved?: boolean;
}

export type ChessBoard = (Piece | null)[][];

export interface ChessMove {
  from: [number, number];
  to: [number, number];
  promotion?: PromotionPieceType;
  isEnPassant?: boolean;
  isCastle?: "k" | "q";
}

export interface ChessMoveRecord {
  san: string;
  color: PieceColor;
  from: [number, number];
  to: [number, number];
  captured?: PieceType;
}

export interface ChessGameState {
  board: ChessBoard;
  turn: PieceColor;
  enPassantTarget: [number, number] | null;
  halfMoveClock: number;
  positionCounts: Record<string, number>;
  historyMoves: ChessMoveRecord[];
  lastMove: { from: [number, number]; to: [number, number] } | null;
  winner: PieceColor | "draw" | null;
  winReason: string | null;
  status: string;
}

export interface ChessSavedSession {
  state: ChessGameState;
  mode: ChessMode;
  playerColor: PieceColor;
  difficulty: ChessDifficulty;
  timeControl: ChessTimeControl;
  whiteTime: number;
  blackTime: number;
  boardTheme: BoardThemeKey;
  soundEnabled: boolean;
  flipped: boolean;
}

export interface ChessStats {
  wins: number;
  losses: number;
  draws: number;
}

export const DIFFICULTY_LABELS: Record<ChessDifficulty, string> = {
  1: "Novice",
  2: "Easy",
  3: "Medium",
  4: "Hard",
  5: "Master",
};

export const CHESS_TIME_CONTROLS: { value: ChessTimeControl; label: string }[] = [
  { value: 0, label: "Untimed" },
  { value: 180, label: "3m" },
  { value: 300, label: "5m" },
  { value: 600, label: "10m" },
];

export interface BoardThemeConfig {
  name: string;
  light: string;
  dark: string;
  highlight: string;
  checkColor: string;
}

export const BOARD_THEMES: Record<BoardThemeKey, BoardThemeConfig> = {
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

const PIECE_VALUES: Record<PieceType, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

const PAWN_TABLE = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [50, 50, 50, 50, 50, 50, 50, 50],
  [10, 10, 20, 30, 30, 20, 10, 10],
  [5, 5, 10, 25, 25, 10, 5, 5],
  [0, 0, 0, 20, 20, 0, 0, 0],
  [5, -5, -10, 0, 0, -10, -5, 5],
  [5, 10, 10, -20, -20, 10, 10, 5],
  [0, 0, 0, 0, 0, 0, 0, 0],
];

const KNIGHT_TABLE = [
  [-50, -40, -30, -30, -30, -30, -40, -50],
  [-40, -20, 0, 0, 0, 0, -20, -40],
  [-30, 0, 10, 15, 15, 10, 0, -30],
  [-30, 5, 15, 20, 20, 15, 5, -30],
  [-30, 0, 15, 20, 20, 15, 0, -30],
  [-30, 5, 10, 15, 15, 10, 5, -30],
  [-40, -20, 0, 5, 5, 0, -20, -40],
  [-50, -40, -30, -30, -30, -30, -40, -50],
];

const BISHOP_TABLE = [
  [-20, -10, -10, -10, -10, -10, -10, -20],
  [-10, 0, 0, 0, 0, 0, 0, -10],
  [-10, 0, 5, 10, 10, 5, 0, -10],
  [-10, 5, 5, 10, 10, 5, 5, -10],
  [-10, 0, 10, 10, 10, 10, 0, -10],
  [-10, 10, 10, 10, 10, 10, 10, -10],
  [-10, 5, 0, 0, 0, 0, 5, -10],
  [-20, -10, -10, -10, -10, -10, -10, -20],
];

const ROOK_TABLE = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [5, 10, 10, 10, 10, 10, 10, 5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [0, 0, 0, 5, 5, 0, 0, 0],
];

const QUEEN_TABLE = [
  [-20, -10, -10, -5, -5, -10, -10, -20],
  [-10, 0, 0, 0, 0, 0, 0, -10],
  [-10, 0, 5, 5, 5, 5, 0, -10],
  [-5, 0, 5, 5, 5, 5, 0, -5],
  [0, 0, 5, 5, 5, 5, 0, -5],
  [-10, 5, 5, 5, 5, 5, 0, -10],
  [-10, 0, 5, 0, 0, 0, 0, -10],
  [-20, -10, -10, -5, -5, -10, -10, -20],
];

const KING_TABLE = [
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-20, -30, -30, -40, -40, -30, -30, -20],
  [-10, -20, -20, -20, -20, -20, -20, -10],
  [20, 20, 0, 0, 0, 0, 20, 20],
  [20, 30, 10, 0, 0, 10, 30, 20],
];

const CHESS_STORAGE_KEYS = {
  ACTIVE: "caldim_chess_active_v2",
  STATS: "caldim_chess_stats_v2",
};

export function createInitialChessBoard(): ChessBoard {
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
    Array.from({ length: 8 }, () => ({ type: "p", color, hasMoved: false }));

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
}

export function cloneChessBoard(board: ChessBoard): ChessBoard {
  return board.map((row) => row.map((cell) => (cell ? { ...cell } : null)));
}

export function isChessInside(r: number, c: number): boolean {
  return r >= 0 && r < 8 && c >= 0 && c < 8;
}

export function getBoardPositionKey(
  board: ChessBoard,
  turn: PieceColor,
  enPassantTarget: [number, number] | null
): string {
  const rows = board
    .map((row) =>
      row
        .map((p) => {
          if (!p) return ".";
          const code = p.color === "w" ? p.type.toUpperCase() : p.type;
          return p.type === "k" || p.type === "r" ? `${code}${p.hasMoved ? "1" : "0"}` : code;
        })
        .join("")
    )
    .join("/");
  const ep = enPassantTarget ? `${enPassantTarget[0]},${enPassantTarget[1]}` : "-";
  return `${rows}|${turn}|${ep}`;
}

export function createInitialChessState(statusText = "Your turn. Play as White."): ChessGameState {
  const board = createInitialChessBoard();
  const initialKey = getBoardPositionKey(board, "w", null);
  return {
    board,
    turn: "w",
    enPassantTarget: null,
    halfMoveClock: 0,
    positionCounts: { [initialKey]: 1 },
    historyMoves: [],
    lastMove: null,
    winner: null,
    winReason: null,
    status: statusText,
  };
}

export function cloneChessGameState(state: ChessGameState): ChessGameState {
  return {
    board: cloneChessBoard(state.board),
    turn: state.turn,
    enPassantTarget: state.enPassantTarget ? [...state.enPassantTarget] as [number, number] : null,
    halfMoveClock: state.halfMoveClock,
    positionCounts: { ...state.positionCounts },
    historyMoves: state.historyMoves.map((m) => ({
      ...m,
      from: [...m.from] as [number, number],
      to: [...m.to] as [number, number],
    })),
    lastMove: state.lastMove
      ? {
          from: [...state.lastMove.from] as [number, number],
          to: [...state.lastMove.to] as [number, number],
        }
      : null,
    winner: state.winner,
    winReason: state.winReason,
    status: state.status,
  };
}

function getPseudoMoves(
  r: number,
  c: number,
  board: ChessBoard,
  enPassantTarget: [number, number] | null
): ChessMove[] {
  const piece = board[r][c];
  if (!piece) return [];

  const moves: ChessMove[] = [];
  const color = piece.color;
  const oppColor: PieceColor = color === "w" ? "b" : "w";

  switch (piece.type) {
    case "p": {
      const dir = color === "w" ? -1 : 1;
      const startRow = color === "w" ? 6 : 1;
      const promoRow = color === "w" ? 0 : 7;

      const pushPawnMove = (tr: number, tc: number, isEp = false) => {
        if (tr === promoRow) {
          (["q", "r", "b", "n"] as PromotionPieceType[]).forEach((promo) => {
            moves.push({ from: [r, c], to: [tr, tc], promotion: promo });
          });
        } else {
          moves.push({ from: [r, c], to: [tr, tc], isEnPassant: isEp || undefined });
        }
      };

      if (isChessInside(r + dir, c) && !board[r + dir][c]) {
        pushPawnMove(r + dir, c);
        if (r === startRow && !board[r + 2 * dir][c]) {
          moves.push({ from: [r, c], to: [r + 2 * dir, c] });
        }
      }

      for (const dc of [-1, 1]) {
        const nr = r + dir;
        const nc = c + dc;
        if (!isChessInside(nr, nc)) continue;
        const target = board[nr][nc];
        if (target && target.color === oppColor) {
          pushPawnMove(nr, nc);
        } else if (enPassantTarget && enPassantTarget[0] === nr && enPassantTarget[1] === nc) {
          const epPawn = board[r][nc];
          if (epPawn && epPawn.color === oppColor && epPawn.type === "p") {
            pushPawnMove(nr, nc, true);
          }
        }
      }
      break;
    }
    case "r": {
      for (const [dr, dc] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        let nr = r + dr;
        let nc = c + dc;
        while (isChessInside(nr, nc)) {
          const dest = board[nr][nc];
          if (!dest) {
            moves.push({ from: [r, c], to: [nr, nc] });
          } else {
            if (dest.color === oppColor) moves.push({ from: [r, c], to: [nr, nc] });
            break;
          }
          nr += dr;
          nc += dc;
        }
      }
      break;
    }
    case "b": {
      for (const [dr, dc] of [
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1],
      ]) {
        let nr = r + dr;
        let nc = c + dc;
        while (isChessInside(nr, nc)) {
          const dest = board[nr][nc];
          if (!dest) {
            moves.push({ from: [r, c], to: [nr, nc] });
          } else {
            if (dest.color === oppColor) moves.push({ from: [r, c], to: [nr, nc] });
            break;
          }
          nr += dr;
          nc += dc;
        }
      }
      break;
    }
    case "q": {
      for (const [dr, dc] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1],
      ]) {
        let nr = r + dr;
        let nc = c + dc;
        while (isChessInside(nr, nc)) {
          const dest = board[nr][nc];
          if (!dest) {
            moves.push({ from: [r, c], to: [nr, nc] });
          } else {
            if (dest.color === oppColor) moves.push({ from: [r, c], to: [nr, nc] });
            break;
          }
          nr += dr;
          nc += dc;
        }
      }
      break;
    }
    case "n": {
      for (const [dr, dc] of [
        [-2, -1],
        [-2, 1],
        [-1, -2],
        [-1, 2],
        [1, -2],
        [1, 2],
        [2, -1],
        [2, 1],
      ]) {
        const nr = r + dr;
        const nc = c + dc;
        if (isChessInside(nr, nc)) {
          const dest = board[nr][nc];
          if (!dest || dest.color === oppColor) {
            moves.push({ from: [r, c], to: [nr, nc] });
          }
        }
      }
      break;
    }
    case "k": {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (isChessInside(nr, nc)) {
            const dest = board[nr][nc];
            if (!dest || dest.color === oppColor) {
              moves.push({ from: [r, c], to: [nr, nc] });
            }
          }
        }
      }
      break;
    }
  }

  return moves;
}

export function isSquareAttacked(
  targetR: number,
  targetC: number,
  attackerColor: PieceColor,
  board: ChessBoard
): boolean {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p || p.color !== attackerColor) continue;
      if (p.type === "p") {
        const dir = attackerColor === "w" ? -1 : 1;
        if (r + dir === targetR && (c - 1 === targetC || c + 1 === targetC)) {
          return true;
        }
        continue;
      }
      if (p.type === "k") {
        if (Math.abs(r - targetR) <= 1 && Math.abs(c - targetC) <= 1) return true;
        continue;
      }
      const moves = getPseudoMoves(r, c, board, null);
      if (moves.some((m) => m.to[0] === targetR && m.to[1] === targetC)) {
        return true;
      }
    }
  }
  return false;
}

export function isKingInCheck(kingColor: PieceColor, board: ChessBoard): boolean {
  let kingR = -1;
  let kingC = -1;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.type === "k" && p.color === kingColor) {
        kingR = r;
        kingC = c;
        break;
      }
    }
    if (kingR !== -1) break;
  }
  if (kingR === -1) return false;
  return isSquareAttacked(kingR, kingC, kingColor === "w" ? "b" : "w", board);
}

function applyMoveOnBoard(board: ChessBoard, move: ChessMove): ChessBoard {
  const next = cloneChessBoard(board);
  const [fr, fc] = move.from;
  const [tr, tc] = move.to;
  const piece = next[fr][fc];
  if (!piece) return next;

  if (move.isEnPassant) {
    next[fr][tc] = null;
  }

  if (move.isCastle === "k") {
    const rook = next[fr][7];
    next[fr][5] = rook ? { ...rook, hasMoved: true } : null;
    next[fr][7] = null;
  } else if (move.isCastle === "q") {
    const rook = next[fr][0];
    next[fr][3] = rook ? { ...rook, hasMoved: true } : null;
    next[fr][0] = null;
  }

  next[tr][tc] = move.promotion
    ? { type: move.promotion, color: piece.color, hasMoved: true }
    : { ...piece, hasMoved: true };
  next[fr][fc] = null;
  return next;
}

export function getLegalChessMovesForSquare(
  r: number,
  c: number,
  board: ChessBoard,
  enPassantTarget: [number, number] | null
): ChessMove[] {
  const piece = board[r][c];
  if (!piece) return [];

  const pseudo = getPseudoMoves(r, c, board, enPassantTarget);
  const legal = pseudo.filter((move) => {
    const after = applyMoveOnBoard(board, move);
    return !isKingInCheck(piece.color, after);
  });

  if (piece.type === "k" && !piece.hasMoved && !isKingInCheck(piece.color, board)) {
    const oppColor: PieceColor = piece.color === "w" ? "b" : "w";
    const rank = r;

    const kingRook = board[rank][7];
    if (
      kingRook &&
      kingRook.type === "r" &&
      kingRook.color === piece.color &&
      !kingRook.hasMoved &&
      !board[rank][5] &&
      !board[rank][6] &&
      !isSquareAttacked(rank, 5, oppColor, board) &&
      !isSquareAttacked(rank, 6, oppColor, board)
    ) {
      legal.push({ from: [rank, c], to: [rank, 6], isCastle: "k" });
    }

    const queenRook = board[rank][0];
    if (
      queenRook &&
      queenRook.type === "r" &&
      queenRook.color === piece.color &&
      !queenRook.hasMoved &&
      !board[rank][1] &&
      !board[rank][2] &&
      !board[rank][3] &&
      !isSquareAttacked(rank, 2, oppColor, board) &&
      !isSquareAttacked(rank, 3, oppColor, board)
    ) {
      legal.push({ from: [rank, c], to: [rank, 2], isCastle: "q" });
    }
  }

  return legal;
}

export function getAllLegalMoves(
  color: PieceColor,
  board: ChessBoard,
  enPassantTarget: [number, number] | null
): ChessMove[] {
  const all: ChessMove[] = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.color === color) {
        all.push(...getLegalChessMovesForSquare(r, c, board, enPassantTarget));
      }
    }
  }
  return all;
}

export function isInsufficientMaterial(board: ChessBoard): boolean {
  const minors: { color: PieceColor; type: PieceType; squareColor: number }[] = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p || p.type === "k") continue;
      if (p.type === "p" || p.type === "r" || p.type === "q") return false;
      minors.push({ color: p.color, type: p.type, squareColor: (r + c) % 2 });
    }
  }
  if (minors.length <= 1) return true;
  if (
    minors.length === 2 &&
    minors[0].type === "b" &&
    minors[1].type === "b" &&
    minors[0].color !== minors[1].color &&
    minors[0].squareColor === minors[1].squareColor
  ) {
    return true;
  }
  return false;
}

function squareName(r: number, c: number): string {
  return `${String.fromCharCode(97 + c)}${8 - r}`;
}

export function applyChessMove(state: ChessGameState, move: ChessMove): ChessGameState {
  const [fr, fc] = move.from;
  const [tr, tc] = move.to;
  const piece = state.board[fr][fc];
  if (!piece || piece.color !== state.turn || state.winner) return state;

  const targetPiece = state.board[tr][tc];
  const capturedType: PieceType | undefined = move.isEnPassant ? "p" : targetPiece?.type;
  const nextBoard = applyMoveOnBoard(state.board, move);

  let nextEnPassant: [number, number] | null = null;
  if (piece.type === "p" && Math.abs(tr - fr) === 2) {
    nextEnPassant = [(fr + tr) / 2, fc];
  }

  const nextHalfMove = piece.type === "p" || capturedType ? 0 : state.halfMoveClock + 1;
  const nextTurn: PieceColor = state.turn === "w" ? "b" : "w";

  // Build SAN notation
  let san = "";
  if (move.isCastle === "k") {
    san = "O-O";
  } else if (move.isCastle === "q") {
    san = "O-O-O";
  } else {
    const dest = squareName(tr, tc);
    if (piece.type === "p") {
      san = capturedType ? `${String.fromCharCode(97 + fc)}x${dest}` : dest;
      if (move.promotion) san += `=${move.promotion.toUpperCase()}`;
    } else {
      const pieceLetter = piece.type.toUpperCase();
      san = `${pieceLetter}${capturedType ? "x" : ""}${dest}`;
    }
  }

  const inCheck = isKingInCheck(nextTurn, nextBoard);
  const nextMoves = getAllLegalMoves(nextTurn, nextBoard, nextEnPassant);

  if (nextMoves.length === 0 && inCheck) {
    san += "#";
  } else if (inCheck) {
    san += "+";
  }

  const posKey = getBoardPositionKey(nextBoard, nextTurn, nextEnPassant);
  const nextCounts = {
    ...state.positionCounts,
    [posKey]: (state.positionCounts[posKey] ?? 0) + 1,
  };

  let winner: PieceColor | "draw" | null = null;
  let winReason: string | null = null;
  let status = "";

  if (nextMoves.length === 0) {
    if (inCheck) {
      winner = state.turn;
      winReason = "Checkmate";
      status = `Checkmate! ${state.turn === "w" ? "White" : "Black"} wins.`;
    } else {
      winner = "draw";
      winReason = "Stalemate";
      status = "Draw by stalemate.";
    }
  } else if (isInsufficientMaterial(nextBoard)) {
    winner = "draw";
    winReason = "Insufficient Material";
    status = "Draw by insufficient material.";
  } else if (nextHalfMove >= 100) {
    winner = "draw";
    winReason = "50-Move Rule";
    status = "Draw by 50-move rule.";
  } else if (nextCounts[posKey] >= 3) {
    winner = "draw";
    winReason = "Threefold Repetition";
    status = "Draw by threefold repetition.";
  } else if (inCheck) {
    status = `${nextTurn === "w" ? "White" : "Black"} is in check!`;
  } else {
    status = `${nextTurn === "w" ? "White" : "Black"} to move (${san})`;
  }

  return {
    board: nextBoard,
    turn: nextTurn,
    enPassantTarget: nextEnPassant,
    halfMoveClock: nextHalfMove,
    positionCounts: nextCounts,
    historyMoves: [
      ...state.historyMoves,
      {
        san,
        color: state.turn,
        from: [fr, fc],
        to: [tr, tc],
        captured: capturedType,
      },
    ],
    lastMove: { from: [fr, fc], to: [tr, tc] },
    winner,
    winReason,
    status,
  };
}

export function getCapturedAndAdvantage(historyMoves: ChessMoveRecord[]): {
  capturedByWhite: PieceType[];
  capturedByBlack: PieceType[];
  whiteAdvantage: number;
} {
  const capturedByWhite: PieceType[] = [];
  const capturedByBlack: PieceType[] = [];
  let whiteMat = 0;
  let blackMat = 0;

  for (const m of historyMoves) {
    if (!m.captured) continue;
    const pts = Math.round(PIECE_VALUES[m.captured] / 100);
    if (m.color === "w") {
      capturedByWhite.push(m.captured);
      whiteMat += pts;
    } else {
      capturedByBlack.push(m.captured);
      blackMat += pts;
    }
  }

  const sortOrder: Record<PieceType, number> = { q: 1, r: 2, b: 3, n: 4, p: 5, k: 6 };
  capturedByWhite.sort((a, b) => sortOrder[a] - sortOrder[b]);
  capturedByBlack.sort((a, b) => sortOrder[a] - sortOrder[b]);

  return {
    capturedByWhite,
    capturedByBlack,
    whiteAdvantage: whiteMat - blackMat,
  };
}

/**
 * Evaluates a Chess board from White's perspective (positive = White advantage, negative = Black advantage).
 */
export function evaluateChessBoard(board: ChessBoard): number {
  let score = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      const base = PIECE_VALUES[p.type];
      let pos = 0;
      const pr = p.color === "w" ? r : 7 - r;
      switch (p.type) {
        case "p":
          pos = PAWN_TABLE[pr][c];
          break;
        case "n":
          pos = KNIGHT_TABLE[pr][c];
          break;
        case "b":
          pos = BISHOP_TABLE[pr][c];
          break;
        case "r":
          pos = ROOK_TABLE[pr][c];
          break;
        case "q":
          pos = QUEEN_TABLE[pr][c];
          break;
        case "k":
          pos = KING_TABLE[pr][c];
          break;
      }
      const total = base + pos;
      score += p.color === "w" ? total : -total;
    }
  }
  return score;
}

function scoreMoveOrder(board: ChessBoard, move: ChessMove): number {
  let s = 0;
  const attacker = board[move.from[0]][move.from[1]];
  const target = board[move.to[0]][move.to[1]];
  if (target && attacker) {
    s += 10 * PIECE_VALUES[target.type] - PIECE_VALUES[attacker.type];
  } else if (move.isEnPassant) {
    s += 900;
  }
  if (move.promotion) s += PIECE_VALUES[move.promotion];
  if (move.isCastle) s += 120;
  return s;
}

/**
 * Alpha-Beta minimax search returning the best legal move for the active color in `state`.
 */
export function findBestChessMove(state: ChessGameState, difficulty: ChessDifficulty): ChessMove | null {
  const moves = getAllLegalMoves(state.turn, state.board, state.enPassantTarget);
  if (moves.length === 0) return null;

  const isMaximizing = state.turn === "w";

  if (difficulty === 1) {
    if (Math.random() < 0.65) {
      return moves[Math.floor(Math.random() * moves.length)];
    }
    const scored = moves.map((m) => ({
      m,
      s: scoreMoveOrder(state.board, m) + (Math.random() * 80 - 40),
    }));
    scored.sort((a, b) => b.s - a.s);
    return scored[0].m;
  }

  if (difficulty === 2) {
    if (Math.random() < 0.25) {
      return moves[Math.floor(Math.random() * moves.length)];
    }
  }

  const depth = difficulty === 2 ? 1 : difficulty === 3 ? 2 : difficulty === 4 ? 3 : 3;
  let nodes = 0;
  const maxNodes = difficulty === 5 ? 18000 : 8000;

  const orderMoves = (board: ChessBoard, list: ChessMove[]): ChessMove[] =>
    [...list].sort((a, b) => scoreMoveOrder(board, b) - scoreMoveOrder(board, a));

  const alphaBeta = (
    board: ChessBoard,
    turn: PieceColor,
    ep: [number, number] | null,
    d: number,
    alpha: number,
    beta: number,
    maximizing: boolean
  ): number => {
    nodes++;
    if (d <= 0 || nodes >= maxNodes) {
      return evaluateChessBoard(board);
    }

    const legal = orderMoves(board, getAllLegalMoves(turn, board, ep));
    if (legal.length === 0) {
      if (isKingInCheck(turn, board)) {
        return maximizing ? -90000 - d : 90000 + d;
      }
      return 0;
    }

    const nextTurn: PieceColor = turn === "w" ? "b" : "w";

    if (maximizing) {
      let maxEval = -Infinity;
      for (const m of legal) {
        const piece = board[m.from[0]][m.from[1]];
        const nextEp: [number, number] | null =
          piece?.type === "p" && Math.abs(m.to[0] - m.from[0]) === 2
            ? [(m.from[0] + m.to[0]) / 2, m.from[1]]
            : null;
        const nextBoard = applyMoveOnBoard(board, m);
        const val = alphaBeta(nextBoard, nextTurn, nextEp, d - 1, alpha, beta, false);
        if (val > maxEval) maxEval = val;
        if (val > alpha) alpha = val;
        if (beta <= alpha) break;
      }
      return maxEval;
    } else {
      let minEval = Infinity;
      for (const m of legal) {
        const piece = board[m.from[0]][m.from[1]];
        const nextEp: [number, number] | null =
          piece?.type === "p" && Math.abs(m.to[0] - m.from[0]) === 2
            ? [(m.from[0] + m.to[0]) / 2, m.from[1]]
            : null;
        const nextBoard = applyMoveOnBoard(board, m);
        const val = alphaBeta(nextBoard, nextTurn, nextEp, d - 1, alpha, beta, true);
        if (val < minEval) minEval = val;
        if (val < beta) beta = val;
        if (beta <= alpha) break;
      }
      return minEval;
    }
  };

  const ordered = orderMoves(state.board, moves);
  let bestMove = ordered[0];
  let bestScore = isMaximizing ? -Infinity : Infinity;
  let alpha = -Infinity;
  let beta = Infinity;

  for (const m of ordered) {
    const piece = state.board[m.from[0]][m.from[1]];
    const nextEp: [number, number] | null =
      piece?.type === "p" && Math.abs(m.to[0] - m.from[0]) === 2
        ? [(m.from[0] + m.to[0]) / 2, m.from[1]]
        : null;
    const nextBoard = applyMoveOnBoard(state.board, m);
    const nextTurn: PieceColor = isMaximizing ? "b" : "w";
    let val = alphaBeta(nextBoard, nextTurn, nextEp, depth - 1, alpha, beta, !isMaximizing);

    if (difficulty === 2) {
      val += Math.random() * 24 - 12;
    } else if (difficulty === 3) {
      val += Math.random() * 6 - 3;
    }

    if (isMaximizing) {
      if (val > bestScore) {
        bestScore = val;
        bestMove = m;
      }
      if (val > alpha) alpha = val;
    } else {
      if (val < bestScore) {
        bestScore = val;
        bestMove = m;
      }
      if (val < beta) beta = val;
    }
  }

  return bestMove;
}

// --- Web Audio Chess Sound Effects ---
let chessAudioCtx: AudioContext | null = null;

export function playChessSound(
  kind: "move" | "capture" | "check" | "castle" | "gameOver",
  enabled: boolean
): void {
  if (!enabled || typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!chessAudioCtx) {
      chessAudioCtx = new AudioCtx();
    }
    if (chessAudioCtx.state === "suspended") {
      chessAudioCtx.resume().catch(() => {});
    }
    const ctx = chessAudioCtx;
    const now = ctx.currentTime;

    const tone = (freq: number, dur: number, delay = 0, type: OscillatorType = "triangle", vol = 0.05) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(vol, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur);
    };

    if (kind === "move") {
      tone(320, 0.06, 0, "triangle", 0.05);
    } else if (kind === "capture") {
      tone(220, 0.08, 0, "sawtooth", 0.045);
      tone(140, 0.09, 0.03, "triangle", 0.04);
    } else if (kind === "castle") {
      tone(340, 0.06, 0, "triangle", 0.05);
      tone(440, 0.07, 0.06, "triangle", 0.05);
    } else if (kind === "check") {
      tone(660, 0.12, 0, "sine", 0.06);
      tone(520, 0.14, 0.08, "sine", 0.05);
    } else if (kind === "gameOver") {
      tone(440, 0.14, 0, "sine", 0.06);
      tone(554.37, 0.14, 0.1, "sine", 0.06);
      tone(659.25, 0.25, 0.2, "sine", 0.06);
    }
  } catch {
    // Ignore audio errors
  }
}

export function loadSavedChessSession(): ChessSavedSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CHESS_STORAGE_KEYS.ACTIVE);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ChessSavedSession;
    if (!parsed?.state?.board || parsed.state.board.length !== 8) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveActiveChessSession(session: ChessSavedSession): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CHESS_STORAGE_KEYS.ACTIVE, JSON.stringify(session));
  } catch {
    // Ignore storage errors
  }
}

export function loadChessStats(): ChessStats {
  if (typeof window === "undefined") return { wins: 0, losses: 0, draws: 0 };
  try {
    const raw = window.localStorage.getItem(CHESS_STORAGE_KEYS.STATS);
    return raw ? { wins: 0, losses: 0, draws: 0, ...(JSON.parse(raw) as Partial<ChessStats>) } : { wins: 0, losses: 0, draws: 0 };
  } catch {
    return { wins: 0, losses: 0, draws: 0 };
  }
}

export function saveChessStats(stats: ChessStats): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CHESS_STORAGE_KEYS.STATS, JSON.stringify(stats));
  } catch {
    // Ignore storage errors
  }
}
