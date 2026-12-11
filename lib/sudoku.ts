export type SudokuDifficulty =
  | "easy"
  | "medium"
  | "hard"
  | "expert"
  | "master"
  | "extreme";

export type SudokuThemeKey = "light" | "sepia" | "dark";

export type SudokuGameMode = "classic" | "killer" | "daily";

export interface KillerCage {
  id: number;
  sum: number;
  cells: [number, number][];
  topLeft: [number, number];
}

export interface SudokuDifficultyConfig {
  label: string;
  shortLabel: string;
  cellsToRemove: number;
  basePoints: number;
  solveRate: string;
}

export const SUDOKU_DIFFICULTY_ORDER: SudokuDifficulty[] = [
  "easy",
  "medium",
  "hard",
  "expert",
  "master",
  "extreme",
];

export const SUDOKU_DIFFICULTIES: Record<SudokuDifficulty, SudokuDifficultyConfig> = {
  easy: { label: "Easy", shortLabel: "Easy", cellsToRemove: 36, basePoints: 10, solveRate: "78.40%" },
  medium: { label: "Medium", shortLabel: "Med", cellsToRemove: 46, basePoints: 20, solveRate: "54.25%" },
  hard: { label: "Hard", shortLabel: "Hard", cellsToRemove: 54, basePoints: 30, solveRate: "28.60%" },
  expert: { label: "Expert", shortLabel: "Exp", cellsToRemove: 58, basePoints: 40, solveRate: "16.45%" },
  master: { label: "Master", shortLabel: "Master", cellsToRemove: 61, basePoints: 50, solveRate: "9.80%" },
  extreme: { label: "Extreme", shortLabel: "Ext", cellsToRemove: 63, basePoints: 60, solveRate: "4.35%" },
};

export interface SudokuThemeConfig {
  name: string;
  surfaceBg: string;
  borderOuter: string;
  borderInner: string;
  cellBg: string;
  cellHoverBg: string;
  selectedBg: string;
  peerBg: string;
  sameNumBg: string;
  errorBg: string;
  hintFlashBg: string;
  hintSourceBg: string;
  completeFlashBg: string;
  givenText: string;
  userText: string;
  errorText: string;
  noteText: string;
  noteHighlightText: string;
  mutedText: string;
  scoreText: string;
  controlBg: string;
  controlHoverBg: string;
  accentBg: string;
  accentHoverBg: string;
  ctaBg: string;
  ctaHoverBg: string;
  accentText: string;
  pillActiveBg: string;
  divider: string;
}

export const SUDOKU_THEMES: Record<SudokuThemeKey, SudokuThemeConfig> = {
  light: {
    name: "Light",
    surfaceBg: "#ffffff",
    borderOuter: "#344861",
    borderInner: "#bec6d4",
    cellBg: "#ffffff",
    cellHoverBg: "#f2f6fb",
    selectedBg: "#bbdefb",
    peerBg: "#e2ebf3",
    sameNumBg: "#c3d7ea",
    errorBg: "#f7cfd6",
    hintFlashBg: "#bbdefb",
    hintSourceBg: "#2bb656",
    completeFlashBg: "#dbeafe",
    givenText: "#344861",
    userText: "#325aaf",
    errorText: "#e55c6c",
    noteText: "#6e7c8c",
    noteHighlightText: "#325aaf",
    mutedText: "#6e7c8c",
    scoreText: "#2e4963",
    controlBg: "#eaeef4",
    controlHoverBg: "#dce3ed",
    accentBg: "#325aaf",
    accentHoverBg: "#27488e",
    ctaBg: "#5a7bc0",
    ctaHoverBg: "#7091d5",
    accentText: "#325aaf",
    pillActiveBg: "#e2ebf3",
    divider: "#e2ebf3",
  },
  sepia: {
    name: "Sepia",
    surfaceBg: "#f7f1e3",
    borderOuter: "#5b4636",
    borderInner: "#d6c8b4",
    cellBg: "#f7f1e3",
    cellHoverBg: "#efe6d4",
    selectedBg: "#d5c3a5",
    peerBg: "#ece2cf",
    sameNumBg: "#dfcfb4",
    errorBg: "#f4c7c3",
    hintFlashBg: "#dce8cc",
    hintSourceBg: "#2bb656",
    completeFlashBg: "#e3d6be",
    givenText: "#433422",
    userText: "#1d66b2",
    errorText: "#c93b4b",
    noteText: "#7a6754",
    noteHighlightText: "#1d66b2",
    mutedText: "#7a6754",
    scoreText: "#433422",
    controlBg: "#eae0cc",
    controlHoverBg: "#dfd1b7",
    accentBg: "#1d66b2",
    accentHoverBg: "#16508d",
    ctaBg: "#3b76b8",
    ctaHoverBg: "#4c88cc",
    accentText: "#1d66b2",
    pillActiveBg: "#e3d6be",
    divider: "#e0d4be",
  },
  dark: {
    name: "Dark",
    surfaceBg: "#1a202c",
    borderOuter: "#64748b",
    borderInner: "#2d3748",
    cellBg: "#1e2533",
    cellHoverBg: "#252e3f",
    selectedBg: "#2b4c7e",
    peerBg: "#242c3b",
    sameNumBg: "#31496b",
    errorBg: "#52212b",
    hintFlashBg: "#25406b",
    hintSourceBg: "#22a54b",
    completeFlashBg: "#233c5f",
    givenText: "#e2e8f0",
    userText: "#60a5fa",
    errorText: "#f87171",
    noteText: "#94a3b8",
    noteHighlightText: "#93c5fd",
    mutedText: "#94a3b8",
    scoreText: "#e2e8f0",
    controlBg: "#283142",
    controlHoverBg: "#333f54",
    accentBg: "#3b82f6",
    accentHoverBg: "#2563eb",
    ctaBg: "#4f75c2",
    ctaHoverBg: "#6286d1",
    accentText: "#60a5fa",
    pillActiveBg: "#25344d",
    divider: "#2d3748",
  },
};

export interface SudokuSettings {
  theme: SudokuThemeKey;
  soundEnabled: boolean;
  mistakeLimitEnabled: boolean;
  autoCheckMistakes: boolean;
  highlightPeers: boolean;
  highlightSameNumbers: boolean;
  autoRemoveNotes: boolean;
  showRemainingCount: boolean;
}

export const DEFAULT_SUDOKU_SETTINGS: SudokuSettings = {
  theme: "light",
  soundEnabled: true,
  mistakeLimitEnabled: true,
  autoCheckMistakes: true,
  highlightPeers: true,
  highlightSameNumbers: true,
  autoRemoveNotes: true,
  showRemainingCount: true,
};

export interface DifficultyStat {
  started: number;
  won: number;
  bestTime: number | null;
  totalWinTime: number;
  bestScore: number;
  currentStreak: number;
  bestStreak: number;
}

export type SudokuStatsMap = Record<SudokuDifficulty, DifficultyStat>;

export interface SudokuDailyData {
  completedDates: string[];
  currentStreak: number;
  bestStreak: number;
}

export interface SudokuAwardsData {
  killerWins: number;
  zeroMistakeWins: number;
  fastestWinSeconds: number | null;
  unlockedIds: string[];
}

export interface SudokuAchievementDef {
  id: string;
  title: string;
  description: string;
}

export const SUDOKU_ACHIEVEMENTS: SudokuAchievementDef[] = [
  { id: "first_win", title: "First Victory", description: "Complete your first Sudoku puzzle." },
  { id: "hard_master", title: "Hard Challenger", description: "Solve a Hard or higher puzzle." },
  { id: "clean_sweep", title: "Flawless Logic", description: "Finish a puzzle with 0 mistakes." },
  { id: "speed_solver", title: "Speed Solver", description: "Solve any puzzle in under 3 minutes." },
  { id: "daily_streak_7", title: "Weekly Streak", description: "Reach a 3-day Daily Challenge streak." },
  { id: "killer_solver", title: "Killer Instinct", description: "Solve a Killer Sudoku cage puzzle." },
];

export interface SudokuSavedGame {
  mode: SudokuGameMode;
  dailyDate: string | null;
  difficulty: SudokuDifficulty;
  puzzle: number[][];
  solution: number[][];
  board: number[][];
  cages?: KillerCage[];
  notes: number[][][];
  mistakes: number;
  hintsLeft: number;
  score: number;
  scoredCells: string[];
  elapsed: number;
  lastCorrectElapsed: number;
  winner: boolean;
  gameOver: boolean;
}

export interface SmartHintResult {
  cell: [number, number];
  value: number;
  technique: string;
  explanation: string;
  steps: string[];
  sourceCells: string[];
  highlightCells: string[];
}

const STORAGE_KEYS = {
  SETTINGS: "caldim_sudoku_settings_v2",
  STATS: "caldim_sudoku_stats_v2",
  DAILY: "caldim_sudoku_daily_v2",
  AWARDS: "caldim_sudoku_awards_v2",
  ACTIVE: "caldim_sudoku_active_v2",
  ARCADE_TAB: "caldim_arcade_tab_v1",
};

function createEmptyStat(): DifficultyStat {
  return {
    started: 0,
    won: 0,
    bestTime: null,
    totalWinTime: 0,
    bestScore: 0,
    currentStreak: 0,
    bestStreak: 0,
  };
}

export function createDefaultSudokuStats(): SudokuStatsMap {
  return {
    easy: createEmptyStat(),
    medium: createEmptyStat(),
    hard: createEmptyStat(),
    expert: createEmptyStat(),
    master: createEmptyStat(),
    extreme: createEmptyStat(),
  };
}

export function createEmptyNotesGrid(): number[][][] {
  return Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => []));
}

export function cloneSudokuBoard(grid: number[][]): number[][] {
  return grid.map((row) => [...row]);
}

export function cloneSudokuNotes(notes: number[][][]): number[][][] {
  return notes.map((row) => row.map((cell) => [...cell]));
}

export function formatSudokuTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function hashStringToSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createMulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function isValidSudokuPlace(grid: number[][], r: number, c: number, val: number): boolean {
  for (let i = 0; i < 9; i++) {
    if (grid[r][i] === val) return false;
    if (grid[i][c] === val) return false;
    const boxR = Math.floor(r / 3) * 3 + Math.floor(i / 3);
    const boxC = Math.floor(c / 3) * 3 + (i % 3);
    if (grid[boxR][boxC] === val) return false;
  }
  return true;
}

function fillSudokuGrid(grid: number[][], rng: () => number): boolean {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (grid[r][c] === 0) {
        const nums = shuffleWithRng([1, 2, 3, 4, 5, 6, 7, 8, 9], rng);
        for (const val of nums) {
          if (isValidSudokuPlace(grid, r, c, val)) {
            grid[r][c] = val;
            if (fillSudokuGrid(grid, rng)) return true;
            grid[r][c] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

/**
 * Solves a custom 9x9 Sudoku puzzle using MRV backtracking and reports uniqueness.
 */
export function solveCustomSudoku(puzzle: number[][]): {
  status: "unique" | "multiple" | "unsolvable" | "invalid";
  solution: number[][] | null;
} {
  if (checkSudokuConflicts(puzzle).size > 0) {
    return { status: "invalid", solution: null };
  }

  const grid = cloneSudokuBoard(puzzle);
  let firstSolution: number[][] | null = null;
  let solutions = 0;
  let steps = 0;
  const maxSteps = 50000;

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
      if (!firstSolution) {
        firstSolution = cloneSudokuBoard(grid);
      }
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
  if (solutions === 0) return { status: "unsolvable", solution: null };
  if (solutions === 1 && steps <= maxSteps) return { status: "unique", solution: firstSolution };
  return { status: "multiple", solution: firstSolution };
}

/**
 * Checks whether a 9x9 Sudoku puzzle has exactly one valid solution using MRV backtracking.
 */
export function hasUniqueSudokuSolution(puzzle: number[][]): boolean {
  const grid = cloneSudokuBoard(puzzle);
  let solutions = 0;
  let steps = 0;
  const maxSteps = 2500;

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

/**
 * Generates a uniquely solvable Sudoku puzzle for the given difficulty and optional deterministic seed.
 */
export function generateSudoku(
  difficulty: SudokuDifficulty = "hard",
  seedKey?: string
): { puzzle: number[][]; solution: number[][] } {
  const rng = seedKey ? createMulberry32(hashStringToSeed(`${seedKey}:${difficulty}`)) : Math.random;
  const solution = Array.from({ length: 9 }, () => Array(9).fill(0));
  fillSudokuGrid(solution, rng);

  const puzzle = cloneSudokuBoard(solution);
  const positions: [number, number][] = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      positions.push([r, c]);
    }
  }
  const shuffledPositions = shuffleWithRng(positions, rng);

  let removed = 0;
  const targetRemovals = SUDOKU_DIFFICULTIES[difficulty].cellsToRemove;
  for (const [r, c] of shuffledPositions) {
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

export function getDailyDifficultyForDate(dateKey: string): SudokuDifficulty {
  const dayNum = parseInt(dateKey.split("-")[2] ?? "1", 10) || 1;
  const cycle: SudokuDifficulty[] = ["easy", "medium", "hard", "medium", "hard", "expert", "hard"];
  return cycle[dayNum % cycle.length];
}

/**
 * Generates a Killer Sudoku puzzle by partitioning a valid 9x9 solution into contiguous cages
 * with unique digits per cage and target cage sums.
 */
export function generateKillerSudoku(
  difficulty: SudokuDifficulty = "hard"
): { puzzle: number[][]; solution: number[][]; cages: KillerCage[] } {
  const solution = Array.from({ length: 9 }, () => Array(9).fill(0));
  fillSudokuGrid(solution, Math.random);

  const cageIdGrid = Array.from({ length: 9 }, () => Array(9).fill(-1));
  const rawCages: { cells: [number, number][]; digits: Set<number> }[] = [];

  const maxSizeByDiff: Record<SudokuDifficulty, number> = {
    easy: 3,
    medium: 3,
    hard: 4,
    expert: 4,
    master: 5,
    extreme: 5,
  };
  const maxCageSize = maxSizeByDiff[difficulty];
  const dirs: [number, number][] = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];

  const allCells = shuffleWithRng(
    Array.from({ length: 81 }, (_, idx) => [Math.floor(idx / 9), idx % 9] as [number, number]),
    Math.random
  );

  for (const [sr, sc] of allCells) {
    if (cageIdGrid[sr][sc] !== -1) continue;
    const cageIdx = rawCages.length;
    const cells: [number, number][] = [[sr, sc]];
    const digits = new Set<number>([solution[sr][sc]]);
    cageIdGrid[sr][sc] = cageIdx;

    const targetLen = 2 + Math.floor(Math.random() * Math.max(1, maxCageSize - 1));
    while (cells.length < targetLen) {
      const frontier: [number, number][] = [];
      for (const [cr, cc] of cells) {
        for (const [dr, dc] of dirs) {
          const nr = cr + dr;
          const nc = cc + dc;
          if (
            nr >= 0 &&
            nr < 9 &&
            nc >= 0 &&
            nc < 9 &&
            cageIdGrid[nr][nc] === -1 &&
            !digits.has(solution[nr][nc])
          ) {
            frontier.push([nr, nc]);
          }
        }
      }
      if (frontier.length === 0) break;
      const [nr, nc] = frontier[Math.floor(Math.random() * frontier.length)];
      cageIdGrid[nr][nc] = cageIdx;
      cells.push([nr, nc]);
      digits.add(solution[nr][nc]);
    }

    rawCages.push({ cells, digits });
  }

  // Merge any 1-cell orphan cages into an adjacent cage with no digit collision
  for (let idx = 0; idx < rawCages.length; idx++) {
    const cage = rawCages[idx];
    if (cage.cells.length !== 1) continue;
    const [r, c] = cage.cells[0];
    const digit = solution[r][c];
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nr >= 9 || nc < 0 || nc >= 9) continue;
      const neighborId = cageIdGrid[nr][nc];
      if (neighborId !== idx && neighborId !== -1) {
        const neighbor = rawCages[neighborId];
        if (neighbor.cells.length < 5 && !neighbor.digits.has(digit)) {
          neighbor.cells.push([r, c]);
          neighbor.digits.add(digit);
          cageIdGrid[r][c] = neighborId;
          cage.cells = [];
          break;
        }
      }
    }
  }

  const cages: KillerCage[] = [];
  for (const raw of rawCages) {
    if (raw.cells.length === 0) continue;
    const sorted = [...raw.cells].sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
    const sum = sorted.reduce((acc, [r, c]) => acc + solution[r][c], 0);
    cages.push({
      id: cages.length,
      sum,
      cells: sorted,
      topLeft: sorted[0],
    });
  }

  const givensCountByDiff: Record<SudokuDifficulty, number> = {
    easy: 14,
    medium: 6,
    hard: 0,
    expert: 0,
    master: 0,
    extreme: 0,
  };
  const puzzle = Array.from({ length: 9 }, () => Array(9).fill(0));
  const givenCount = givensCountByDiff[difficulty];
  if (givenCount > 0) {
    for (const [r, c] of allCells.slice(0, givenCount)) {
      puzzle[r][c] = solution[r][c];
    }
  }

  return { puzzle, solution, cages };
}

export function buildKillerCageLookup(cages: KillerCage[]): (KillerCage | null)[][] {
  const lookup: (KillerCage | null)[][] = Array.from({ length: 9 }, () => Array(9).fill(null));
  for (const cage of cages) {
    for (const [r, c] of cage.cells) {
      lookup[r][c] = cage;
    }
  }
  return lookup;
}

export function checkSudokuConflicts(grid: number[][], cages?: KillerCage[]): Set<string> {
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
        cols.forEach((c) => conflictCells.add(`${r}-${c}`));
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
        rows.forEach((r) => conflictCells.add(`${r}-${c}`));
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
          coords.forEach(([ar, ac]) => conflictCells.add(`${ar}-${ac}`));
        }
      }
    }
  }

  if (cages && cages.length > 0) {
    for (const cage of cages) {
      const seen = new Map<number, [number, number][]>();
      let sum = 0;
      let filledCount = 0;
      for (const [r, c] of cage.cells) {
        const val = grid[r]?.[c] ?? 0;
        if (val !== 0) {
          filledCount++;
          sum += val;
          if (!seen.has(val)) seen.set(val, []);
          seen.get(val)!.push([r, c]);
        }
      }
      for (const coords of Array.from(seen.values())) {
        if (coords.length > 1) {
          coords.forEach(([ar, ac]) => conflictCells.add(`${ar}-${ac}`));
        }
      }
      if (sum > cage.sum || (filledCount === cage.cells.length && sum !== cage.sum)) {
        cage.cells.forEach(([ar, ac]) => {
          if ((grid[ar]?.[ac] ?? 0) !== 0) conflictCells.add(`${ar}-${ac}`);
        });
      }
    }
  }

  return conflictCells;
}

export function clearPeerNotes(notes: number[][][], r: number, c: number, val: number): void {
  const boxStartR = Math.floor(r / 3) * 3;
  const boxStartC = Math.floor(c / 3) * 3;
  for (let i = 0; i < 9; i++) {
    notes[r][i] = notes[r][i].filter((n) => n !== val);
    notes[i][c] = notes[i][c].filter((n) => n !== val);
    const br = boxStartR + Math.floor(i / 3);
    const bc = boxStartC + (i % 3);
    notes[br][bc] = notes[br][bc].filter((n) => n !== val);
  }
}

/**
 * Returns cell keys (`r-c`) for any row, column, or 3x3 box newly completed cleanly by placing `(r, c)`.
 */
export function getCompletedUnitsAtCell(
  prevBoard: number[][],
  nextBoard: number[][],
  solution: number[][],
  r: number,
  c: number
): string[] {
  const completed: Set<string> = new Set();
  const isUnitSolved = (coords: [number, number][], board: number[][]): boolean =>
    coords.every(([ur, uc]) => board[ur]?.[uc] !== 0 && board[ur]?.[uc] === solution[ur]?.[uc]);

  const rowCoords: [number, number][] = Array.from({ length: 9 }, (_, i) => [r, i]);
  if (!isUnitSolved(rowCoords, prevBoard) && isUnitSolved(rowCoords, nextBoard)) {
    rowCoords.forEach(([ur, uc]) => completed.add(`${ur}-${uc}`));
  }

  const colCoords: [number, number][] = Array.from({ length: 9 }, (_, i) => [i, c]);
  if (!isUnitSolved(colCoords, prevBoard) && isUnitSolved(colCoords, nextBoard)) {
    colCoords.forEach(([ur, uc]) => completed.add(`${ur}-${uc}`));
  }

  const br = Math.floor(r / 3) * 3;
  const bc = Math.floor(c / 3) * 3;
  const boxCoords: [number, number][] = [];
  for (let dr = 0; dr < 3; dr++) {
    for (let dc = 0; dc < 3; dc++) {
      boxCoords.push([br + dr, bc + dc]);
    }
  }
  if (!isUnitSolved(boxCoords, prevBoard) && isUnitSolved(boxCoords, nextBoard)) {
    boxCoords.forEach(([ur, uc]) => completed.add(`${ur}-${uc}`));
  }

  return Array.from(completed);
}

/**
 * Finds a logical hint using Sudoku techniques (Naked Single -> Hidden Single -> fallback reveal).
 */
export function findSmartSudokuHint(
  board: number[][],
  puzzle: number[][],
  solution: number[][],
  preferredCell: [number, number] | null
): SmartHintResult | null {
  const candidatesGrid: number[][][] = Array.from({ length: 9 }, (_, r) =>
    Array.from({ length: 9 }, (_, c) => {
      if (board[r]?.[c] !== 0) return [];
      const list: number[] = [];
      for (let v = 1; v <= 9; v++) {
        if (isValidSudokuPlace(board, r, c, v)) list.push(v);
      }
      return list;
    })
  );

  const findBlockingSources = (r: number, c: number, val: number): string[] => {
    const sources: string[] = [];
    const br = Math.floor(r / 3) * 3;
    const bc = Math.floor(c / 3) * 3;
    for (let i = 0; i < 9; i++) {
      if (board[r][i] === val) sources.push(`${r}-${i}`);
      if (board[i][c] === val) sources.push(`${i}-${c}`);
      const boxR = br + Math.floor(i / 3);
      const boxC = bc + (i % 3);
      if (board[boxR][boxC] === val) sources.push(`${boxR}-${boxC}`);
    }
    return Array.from(new Set(sources));
  };

  // 1. Naked Single (Last Remaining Candidate)
  if (preferredCell) {
    const [pr, pc] = preferredCell;
    if (puzzle[pr]?.[pc] === 0 && board[pr]?.[pc] === 0 && candidatesGrid[pr][pc].length === 1) {
      const val = candidatesGrid[pr][pc][0];
      return {
        cell: [pr, pc],
        value: val,
        technique: "Last Remaining Cell",
        explanation: `Only ${val} can be placed in R${pr + 1}C${pc + 1}.`,
        steps: [
          `Look at cell R${pr + 1}C${pc + 1} and its highlighted row, column, and 3×3 block.`,
          `Every digit 1–9 except ${val} already appears in its peers.`,
          `Therefore, ${val} is the only possible digit for R${pr + 1}C${pc + 1}.`,
        ],
        sourceCells: getPeerCellKeys(pr, pc).filter((k) => {
          const [kr, kc] = k.split("-").map(Number);
          return board[kr]?.[kc] !== 0;
        }),
        highlightCells: getPeerCellKeys(pr, pc),
      };
    }
  }

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0 && candidatesGrid[r][c].length === 1) {
        const val = candidatesGrid[r][c][0];
        return {
          cell: [r, c],
          value: val,
          technique: "Last Remaining Cell",
          explanation: `Only ${val} fits in R${r + 1}C${c + 1}.`,
          steps: [
            `Inspect cell R${r + 1}C${c + 1} and its highlighted row, column, and 3×3 block.`,
            `All other digits from 1 to 9 are already present in the highlighted peer cells.`,
            `That leaves ${val} as the only valid number here.`,
          ],
          sourceCells: getPeerCellKeys(r, c).filter((k) => {
            const [kr, kc] = k.split("-").map(Number);
            return board[kr]?.[kc] !== 0;
          }),
          highlightCells: getPeerCellKeys(r, c),
        };
      }
    }
  }

  // 2. Hidden Single in Row
  for (let r = 0; r < 9; r++) {
    for (let val = 1; val <= 9; val++) {
      const matches: number[] = [];
      for (let c = 0; c < 9; c++) {
        if (candidatesGrid[r][c].includes(val)) matches.push(c);
      }
      if (matches.length === 1) {
        const c = matches[0];
        const rowKeys = Array.from({ length: 9 }, (_, i) => `${r}-${i}`);
        return {
          cell: [r, c],
          value: val,
          technique: "Hidden Single (Row)",
          explanation: `${val} can only go in R${r + 1}C${c + 1} in Row ${r + 1}.`,
          steps: [
            `Focus on Row ${r + 1} and look for where ${val} can be placed.`,
            `The green ${val}s in intersecting columns and boxes eliminate every other empty cell in Row ${r + 1}.`,
            `So ${val} must go in R${r + 1}C${c + 1}.`,
          ],
          sourceCells: findBlockingSources(r, c, val).length > 0 ? findBlockingSources(r, c, val) : [],
          highlightCells: rowKeys,
        };
      }
    }
  }

  // 3. Hidden Single in Column
  for (let c = 0; c < 9; c++) {
    for (let val = 1; val <= 9; val++) {
      const matches: number[] = [];
      for (let r = 0; r < 9; r++) {
        if (candidatesGrid[r][c].includes(val)) matches.push(r);
      }
      if (matches.length === 1) {
        const r = matches[0];
        const colKeys = Array.from({ length: 9 }, (_, i) => `${i}-${c}`);
        return {
          cell: [r, c],
          value: val,
          technique: "Hidden Single (Column)",
          explanation: `${val} can only go in R${r + 1}C${c + 1} in Column ${c + 1}.`,
          steps: [
            `Focus on Column ${c + 1} and check where ${val} fits.`,
            `Existing ${val}s in intersecting rows and boxes block all other open cells in Column ${c + 1}.`,
            `Therefore, R${r + 1}C${c + 1} is the only valid spot for ${val}.`,
          ],
          sourceCells: findBlockingSources(r, c, val),
          highlightCells: colKeys,
        };
      }
    }
  }

  // 4. Hidden Single in 3x3 Box
  for (let br = 0; br < 3; br++) {
    for (let bc = 0; bc < 3; bc++) {
      const boxKeys: string[] = [];
      for (let dr = 0; dr < 3; dr++) {
        for (let dc = 0; dc < 3; dc++) {
          boxKeys.push(`${br * 3 + dr}-${bc * 3 + dc}`);
        }
      }
      for (let val = 1; val <= 9; val++) {
        const matches: [number, number][] = [];
        for (let dr = 0; dr < 3; dr++) {
          for (let dc = 0; dc < 3; dc++) {
            const r = br * 3 + dr;
            const c = bc * 3 + dc;
            if (candidatesGrid[r][c].includes(val)) matches.push([r, c]);
          }
        }
        if (matches.length === 1) {
          const [r, c] = matches[0];
          const blockers: string[] = [];
          for (let dr = 0; dr < 3; dr++) {
            for (let dc = 0; dc < 3; dc++) {
              const rr = br * 3 + dr;
              const cc = bc * 3 + dc;
              if (board[rr][cc] === 0 && (rr !== r || cc !== c)) {
                blockers.push(...findBlockingSources(rr, cc, val));
              }
            }
          }
          return {
            cell: [r, c],
            value: val,
            technique: "Hidden Single (Box)",
            explanation: `${val} has only one valid spot in this 3×3 block.`,
            steps: [
              `Look at the highlighted 3×3 block and find where ${val} can fit.`,
              `The green ${val}s eliminate every other open cell inside this block.`,
              `Only R${r + 1}C${c + 1} remains available for ${val}.`,
            ],
            sourceCells: Array.from(new Set(blockers)),
            highlightCells: boxKeys,
          };
        }
      }
    }
  }

  // 5. Fallback: Reveal preferred cell or most constrained empty/wrong cell
  let target: [number, number] | null = null;
  if (preferredCell) {
    const [sr, sc] = preferredCell;
    if (puzzle[sr]?.[sc] === 0 && board[sr]?.[sc] !== solution[sr]?.[sc]) {
      target = [sr, sc];
    }
  }
  if (!target) {
    let fewest = 10;
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (puzzle[r]?.[c] !== 0) continue;
        if (board[r]?.[c] === solution[r]?.[c]) continue;
        const count = candidatesGrid[r][c].length || 9;
        if (count < fewest) {
          fewest = count;
          target = [r, c];
        }
      }
    }
  }
  if (!target) return null;
  const [tr, tc] = target;
  const answer = solution[tr]?.[tc];
  if (!answer) return null;
  return {
    cell: [tr, tc],
    value: answer,
    technique: "Logical Deduction",
    explanation: `${answer} belongs in R${tr + 1}C${tc + 1}.`,
    steps: [
      `Focus on cell R${tr + 1}C${tc + 1} within its highlighted peers.`,
      `By eliminating impossible digits across intersecting lines and blocks, only ${answer} leads to a valid unique solution.`,
      `Apply ${answer} to R${tr + 1}C${tc + 1}.`,
    ],
    sourceCells: [],
    highlightCells: getPeerCellKeys(tr, tc),
  };
}

function getPeerCellKeys(r: number, c: number): string[] {
  const keys = new Set<string>();
  const br = Math.floor(r / 3) * 3;
  const bc = Math.floor(c / 3) * 3;
  for (let i = 0; i < 9; i++) {
    keys.add(`${r}-${i}`);
    keys.add(`${i}-${c}`);
    keys.add(`${br + Math.floor(i / 3)}-${bc + (i % 3)}`);
  }
  return Array.from(keys);
}

// --- Web Audio API Sound Effects (Zero external dependencies) ---
let sharedAudioCtx: AudioContext | null = null;

export function playSudokuSound(
  kind: "place" | "note" | "error" | "unitComplete" | "win",
  enabled: boolean
): void {
  if (!enabled || typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === "suspended") {
      sharedAudioCtx.resume().catch(() => {});
    }
    const ctx = sharedAudioCtx;
    const now = ctx.currentTime;

    const tone = (freq: number, dur: number, delay = 0, type: OscillatorType = "sine", vol = 0.06) => {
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

    if (kind === "place") {
      tone(520, 0.07, 0, "sine", 0.05);
    } else if (kind === "note") {
      tone(740, 0.04, 0, "triangle", 0.03);
    } else if (kind === "error") {
      tone(190, 0.14, 0, "sawtooth", 0.045);
    } else if (kind === "unitComplete") {
      tone(523.25, 0.12, 0, "sine", 0.06);
      tone(659.25, 0.18, 0.08, "sine", 0.06);
    } else if (kind === "win") {
      tone(523.25, 0.16, 0, "sine", 0.07);
      tone(659.25, 0.16, 0.1, "sine", 0.07);
      tone(783.99, 0.22, 0.2, "sine", 0.07);
      tone(1046.5, 0.35, 0.32, "sine", 0.07);
    }
  } catch {
    // Ignore Web Audio errors in restricted environments
  }
}

// --- LocalStorage Helpers ---
function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteJson<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota/privacy mode errors
  }
}

export function loadSudokuSettings(): SudokuSettings {
  return {
    ...DEFAULT_SUDOKU_SETTINGS,
    ...safeReadJson<Partial<SudokuSettings>>(STORAGE_KEYS.SETTINGS, {}),
  };
}

export function saveSudokuSettings(settings: SudokuSettings): void {
  safeWriteJson(STORAGE_KEYS.SETTINGS, settings);
}

export function loadSudokuStats(): SudokuStatsMap {
  const defaults = createDefaultSudokuStats();
  const stored = safeReadJson<Partial<SudokuStatsMap>>(STORAGE_KEYS.STATS, {});
  const merged = { ...defaults };
  for (const diff of SUDOKU_DIFFICULTY_ORDER) {
    if (stored[diff]) {
      merged[diff] = { ...defaults[diff], ...stored[diff] };
    }
  }
  return merged;
}

export function saveSudokuStats(stats: SudokuStatsMap): void {
  safeWriteJson(STORAGE_KEYS.STATS, stats);
}

export function loadSudokuDaily(): SudokuDailyData {
  return {
    completedDates: [],
    currentStreak: 0,
    bestStreak: 0,
    ...safeReadJson<Partial<SudokuDailyData>>(STORAGE_KEYS.DAILY, {}),
  };
}

export function saveSudokuDaily(daily: SudokuDailyData): void {
  safeWriteJson(STORAGE_KEYS.DAILY, daily);
}

export function loadSudokuAwards(): SudokuAwardsData {
  return {
    killerWins: 0,
    zeroMistakeWins: 0,
    fastestWinSeconds: null,
    unlockedIds: [],
    ...safeReadJson<Partial<SudokuAwardsData>>(STORAGE_KEYS.AWARDS, {}),
  };
}

export function saveSudokuAwards(awards: SudokuAwardsData): void {
  safeWriteJson(STORAGE_KEYS.AWARDS, awards);
}

export function loadSavedSudokuGame(): SudokuSavedGame | null {
  const saved = safeReadJson<SudokuSavedGame | null>(STORAGE_KEYS.ACTIVE, null);
  if (
    !saved ||
    !Array.isArray(saved.puzzle) ||
    saved.puzzle.length !== 9 ||
    !Array.isArray(saved.solution) ||
    saved.solution.length !== 9 ||
    !Array.isArray(saved.board) ||
    saved.board.length !== 9
  ) {
    return null;
  }
  return saved;
}

export function saveActiveSudokuGame(game: SudokuSavedGame): void {
  safeWriteJson(STORAGE_KEYS.ACTIVE, game);
}

export function loadActiveArcadeTab(): "chess" | "sudoku" {
  const tab = safeReadJson<string>(STORAGE_KEYS.ARCADE_TAB, "chess");
  return tab === "sudoku" ? "sudoku" : "chess";
}

export function saveActiveArcadeTab(tab: "chess" | "sudoku"): void {
  safeWriteJson(STORAGE_KEYS.ARCADE_TAB, tab);
}

/**
 * Returns all unique combinations of `count` distinct digits (1..9) that sum to `sum`.
 */
export function getKillerCageCombinations(sum: number, count: number): string[] {
  if (count <= 0 || count > 9 || sum <= 0) return [];
  const results: string[] = [];
  const chosen: number[] = [];

  const backtrack = (start: number, remainingCount: number, remainingSum: number) => {
    if (remainingCount === 0) {
      if (remainingSum === 0) results.push(chosen.join("+"));
      return;
    }
    for (let d = start; d <= 9; d++) {
      if (d > remainingSum) break;
      chosen.push(d);
      backtrack(d + 1, remainingCount - 1, remainingSum - d);
      chosen.pop();
    }
  };

  backtrack(1, count, sum);
  return results;
}

/**
 * Opens a clean print-ready Sudoku sheet in a popup window for printing or saving as PDF.
 */
export function printSudokuSheet(
  board: number[][],
  difficulty: SudokuDifficulty,
  mode: SudokuGameMode,
  cages?: KillerCage[]
): void {
  if (typeof window === "undefined") return;
  const win = window.open("", "_blank", "width=720,height=840");
  if (!win) return;

  const cageLookup = cages && cages.length > 0 ? buildKillerCageLookup(cages) : null;
  const titleLabel =
    mode === "killer"
      ? `Killer Sudoku — ${SUDOKU_DIFFICULTIES[difficulty].label}`
      : mode === "daily"
      ? `Daily Sudoku — ${SUDOKU_DIFFICULTIES[difficulty].label}`
      : `Sudoku — ${SUDOKU_DIFFICULTIES[difficulty].label}`;

  let rowsHtml = "";
  for (let r = 0; r < 9; r++) {
    let cellsHtml = "";
    for (let c = 0; c < 9; c++) {
      const val = board[r]?.[c] ?? 0;
      const cage = cageLookup?.[r]?.[c] ?? null;
      const isTopLeft = cage && cage.topLeft[0] === r && cage.topLeft[1] === c;
      const borderR = c === 8 ? "2px solid #344861" : c % 3 === 2 ? "2px solid #344861" : "1px solid #bec6d4";
      const borderB = r === 8 ? "2px solid #344861" : r % 3 === 2 ? "2px solid #344861" : "1px solid #bec6d4";
      const cageTop = cage && (r === 0 || cageLookup?.[r - 1]?.[c]?.id !== cage.id);
      const cageBottom = cage && (r === 8 || cageLookup?.[r + 1]?.[c]?.id !== cage.id);
      const cageLeft = cage && (c === 0 || cageLookup?.[r]?.[c - 1]?.id !== cage.id);
      const cageRight = cage && (c === 8 || cageLookup?.[r]?.[c + 1]?.id !== cage.id);

      const cageOverlay = cage
        ? `<div style="position:absolute;inset:2px;pointer-events:none;border-top:${cageTop ? "1px dashed #6e7c8c" : "none"};border-bottom:${cageBottom ? "1px dashed #6e7c8c" : "none"};border-left:${cageLeft ? "1px dashed #6e7c8c" : "none"};border-right:${cageRight ? "1px dashed #6e7c8c" : "none"};"></div>`
        : "";
      const sumBadge = isTopLeft
        ? `<span style="position:absolute;top:2px;left:4px;font-size:9px;font-weight:700;color:#344861;line-height:1;">${cage.sum}</span>`
        : "";

      cellsHtml += `<td style="position:relative;width:54px;height:54px;text-align:center;vertical-align:middle;font-size:22px;font-weight:600;color:#344861;border-right:${borderR};border-bottom:${borderB};padding:0;">${cageOverlay}${sumBadge}${val !== 0 ? val : ""}</td>`;
    }
    rowsHtml += `<tr>${cellsHtml}</tr>`;
  }

  win.document.write(`<!doctype html>
<html>
<head>
  <title>${titleLabel}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #344861; display: flex; flex-direction: column; align-items: center; padding: 32px; }
    h1 { font-size: 20px; margin: 0 0 6px; }
    p { font-size: 12px; color: #6e7c8c; margin: 0 0 20px; }
    table { border-collapse: collapse; border-top: 2px solid #344861; border-left: 2px solid #344861; }
  </style>
</head>
<body>
  <h1>CALDIM Sudoku — ${titleLabel}</h1>
  <p>Generated ${getTodayDateKey()} • Fill 1–9 in every row, column, and 3×3 box${mode === "killer" ? " matching cage sums" : ""}.</p>
  <table>${rowsHtml}</table>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`);
  win.document.close();
}
