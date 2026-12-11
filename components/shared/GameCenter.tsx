"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import {
  X,
  RotateCcw,
  Award,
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
  ChevronsLeft,
  ChevronsRight,
  Copy,
  Flame,
  BookOpen,
  Printer,
  HelpCircle,
  Cpu,
  Flag,
  ArrowUpDown,
} from "lucide-react";
import {
  SudokuDifficulty,
  SudokuThemeKey,
  SudokuGameMode,
  KillerCage,
  SudokuSettings,
  SudokuStatsMap,
  SudokuDailyData,
  SudokuAwardsData,
  SmartHintResult,
  SUDOKU_DIFFICULTY_ORDER,
  SUDOKU_DIFFICULTIES,
  SUDOKU_THEMES,
  SUDOKU_ACHIEVEMENTS,
  createDefaultSudokuStats,
  createEmptyNotesGrid,
  cloneSudokuBoard,
  cloneSudokuNotes,
  formatSudokuTime,
  getTodayDateKey,
  getDailyDifficultyForDate,
  isValidSudokuPlace,
  generateSudoku,
  generateKillerSudoku,
  buildKillerCageLookup,
  getKillerCageCombinations,
  checkSudokuConflicts,
  clearPeerNotes,
  getCompletedUnitsAtCell,
  findSmartSudokuHint,
  solveCustomSudoku,
  playSudokuSound,
  loadSudokuSettings,
  saveSudokuSettings,
  loadSudokuStats,
  saveSudokuStats,
  loadSudokuDaily,
  saveSudokuDaily,
  loadSudokuAwards,
  saveSudokuAwards,
  loadSavedSudokuGame,
  saveActiveSudokuGame,
  loadActiveArcadeTab,
  saveActiveArcadeTab,
  printSudokuSheet,
} from "@/lib/sudoku";
import {
  PieceColor,
  PromotionPieceType,
  ChessDifficulty,
  BoardThemeKey,
  ChessMode,
  ChessTimeControl,
  ChessMove,
  ChessGameState,
  ChessStats,
  DIFFICULTY_LABELS,
  CHESS_TIME_CONTROLS,
  BOARD_THEMES,
  createInitialChessState,
  cloneChessGameState,
  getLegalChessMovesForSquare,
  isKingInCheck,
  applyChessMove,
  getCapturedAndAdvantage,
  findBestChessMove,
  evaluateChessBoard,
  detectChessOpening,
  replayChessMoves,
  buildChessPGN,
  playChessSound,
  loadSavedChessSession,
  saveActiveChessSession,
  loadChessStats,
  saveChessStats,
} from "@/lib/chess";

// Sudoku engine, types, themes, daily challenge, and storage helpers live in @/lib/sudoku.

interface GameCenterProps {
  onClose: () => void;
}

export const GameCenter: React.FC<GameCenterProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<"chess" | "sudoku">(() => loadActiveArcadeTab());

  const handleArcadeTabSwitch = (tab: "chess" | "sudoku") => {
    setActiveTab(tab);
    saveActiveArcadeTab(tab);
  };

  // --- CHESS STATE & LOGIC (Full Suite via @/lib/chess) ---
  const [initialChessSession] = useState(() => loadSavedChessSession());
  const [chessState, setChessState] = useState<ChessGameState>(
    () => initialChessSession?.state ?? createInitialChessState()
  );
  const [chessMode, setChessMode] = useState<ChessMode>(() => initialChessSession?.mode ?? "cpu");
  const [chessPlayerColor, setChessPlayerColor] = useState<PieceColor>(
    () => initialChessSession?.playerColor ?? "w"
  );
  const [chessDifficulty, setChessDifficulty] = useState<ChessDifficulty>(
    () => initialChessSession?.difficulty ?? 3
  );
  const [chessTimeControl, setChessTimeControl] = useState<ChessTimeControl>(
    () => initialChessSession?.timeControl ?? 300
  );
  const [chessWhiteTime, setChessWhiteTime] = useState<number>(
    () => initialChessSession?.whiteTime ?? 300
  );
  const [chessBlackTime, setChessBlackTime] = useState<number>(
    () => initialChessSession?.blackTime ?? 300
  );
  const [boardTheme, setBoardTheme] = useState<BoardThemeKey>(
    () => initialChessSession?.boardTheme ?? "emerald"
  );
  const [chessSoundEnabled, setChessSoundEnabled] = useState<boolean>(
    () => initialChessSession?.soundEnabled ?? true
  );
  const [chessFlipped, setChessFlipped] = useState<boolean>(
    () => initialChessSession?.flipped ?? false
  );
  const [chessStats, setChessStats] = useState<ChessStats>(() => loadChessStats());
  const [chessUndoStack, setChessUndoStack] = useState<
    { state: ChessGameState; whiteTime: number; blackTime: number }[]
  >([]);
  const [chessSelected, setChessSelected] = useState<[number, number] | null>(null);
  const [chessLegalMoves, setChessLegalMoves] = useState<ChessMove[]>([]);
  const [chessPendingPromo, setChessPendingPromo] = useState<{
    from: [number, number];
    to: [number, number];
  } | null>(null);
  const [chessHintMove, setChessHintMove] = useState<ChessMove | null>(null);
  const [chessCpuThinking, setChessCpuThinking] = useState(false);
  const [chessPremove, setChessPremove] = useState<{
    from: [number, number];
    to: [number, number];
  } | null>(null);
  const [chessMarkedSquares, setChessMarkedSquares] = useState<Set<string>>(() => new Set());
  const [chessReviewPly, setChessReviewPly] = useState<number | null>(null);
  const [chessShowEval, setChessShowEval] = useState(false);
  const [chessPgnCopied, setChessPgnCopied] = useState(false);
  const [chessDrag, setChessDrag] = useState<{
    from: [number, number];
    piece: { type: "p" | "r" | "n" | "b" | "q" | "k"; color: PieceColor };
    startX: number;
    startY: number;
    curX: number;
    curY: number;
    active: boolean;
    hoverSq: [number, number] | null;
  } | null>(null);
  const chessBoardRef = React.useRef<HTMLDivElement>(null);
  const suppressNextChessClickRef = React.useRef(false);

  useEffect(() => {
    saveActiveChessSession({
      state: chessState,
      mode: chessMode,
      playerColor: chessPlayerColor,
      difficulty: chessDifficulty,
      timeControl: chessTimeControl,
      whiteTime: chessWhiteTime,
      blackTime: chessBlackTime,
      boardTheme,
      soundEnabled: chessSoundEnabled,
      flipped: chessFlipped,
    });
  }, [
    chessState,
    chessMode,
    chessPlayerColor,
    chessDifficulty,
    chessTimeControl,
    chessWhiteTime,
    chessBlackTime,
    boardTheme,
    chessSoundEnabled,
    chessFlipped,
  ]);

  const recordChessOutcome = useCallback(
    (winner: PieceColor | "draw", mode: ChessMode, playerSide: PieceColor) => {
      if (mode !== "cpu") return;
      setChessStats((prev) => {
        const next: ChessStats = {
          wins: prev.wins + (winner === playerSide ? 1 : 0),
          losses: prev.losses + (winner !== "draw" && winner !== playerSide ? 1 : 0),
          draws: prev.draws + (winner === "draw" ? 1 : 0),
        };
        saveChessStats(next);
        return next;
      });
    },
    []
  );

  const commitChessMove = useCallback(
    (move: ChessMove) => {
      const targetBefore = chessState.board[move.to[0]]?.[move.to[1]];
      const wasCapture = Boolean(targetBefore || move.isEnPassant);
      const nextState = applyChessMove(chessState, move);

      setChessUndoStack((prev) => [
        ...prev.slice(-49),
        { state: cloneChessGameState(chessState), whiteTime: chessWhiteTime, blackTime: chessBlackTime },
      ]);
      setChessState(nextState);
      setChessSelected(null);
      setChessLegalMoves([]);
      setChessPendingPromo(null);
      setChessHintMove(null);
      setChessReviewPly(null);
      setChessMarkedSquares(new Set());

      if (nextState.winner) {
        setChessPremove(null);
        playChessSound("gameOver", chessSoundEnabled);
        recordChessOutcome(nextState.winner, chessMode, chessPlayerColor);
      } else if (isKingInCheck(nextState.turn, nextState.board)) {
        playChessSound("check", chessSoundEnabled);
      } else if (move.isCastle) {
        playChessSound("castle", chessSoundEnabled);
      } else if (wasCapture) {
        playChessSound("capture", chessSoundEnabled);
      } else {
        playChessSound("move", chessSoundEnabled);
      }
    },
    [
      chessState,
      chessWhiteTime,
      chessBlackTime,
      chessSoundEnabled,
      chessMode,
      chessPlayerColor,
      recordChessOutcome,
    ]
  );

  // Fire queued premove as soon as CPU completes its turn
  useEffect(() => {
    if (
      activeTab !== "chess" ||
      chessMode !== "cpu" ||
      chessState.winner ||
      chessCpuThinking ||
      chessPendingPromo ||
      !chessPremove ||
      chessState.turn !== chessPlayerColor
    ) {
      return;
    }
    const { from, to } = chessPremove;
    const fireTimer = setTimeout(() => {
      setChessPremove(null);
      const piece = chessState.board[from[0]]?.[from[1]];
      if (!piece || piece.color !== chessPlayerColor) return;
      const legal = getLegalChessMovesForSquare(
        from[0],
        from[1],
        chessState.board,
        chessState.enPassantTarget
      ).filter((m) => m.to[0] === to[0] && m.to[1] === to[1]);
      if (legal.length === 0) return;
      const chosen = legal.find((m) => m.promotion === "q") ?? legal[0];
      commitChessMove(chosen);
    }, 30);
    return () => clearTimeout(fireTimer);
  }, [
    activeTab,
    chessMode,
    chessState,
    chessCpuThinking,
    chessPendingPromo,
    chessPremove,
    chessPlayerColor,
    commitChessMove,
  ]);

  const handleChessSquareClick = (r: number, c: number) => {
    if (suppressNextChessClickRef.current) {
      suppressNextChessClickRef.current = false;
      return;
    }
    setChessMarkedSquares((prev) => (prev.size > 0 ? new Set() : prev));
    if (chessReviewPly !== null) return;
    if (chessState.winner || chessPendingPromo) return;

    const isHumanWaitingForCpu =
      chessMode === "cpu" && (chessState.turn !== chessPlayerColor || chessCpuThinking);

    if (isHumanWaitingForCpu) {
      // Right now CPU is thinking: allow click-based premove queuing
      if (chessSelected) {
        if (chessSelected[0] === r && chessSelected[1] === c) {
          setChessSelected(null);
          return;
        }
        const sqPiece = chessState.board[r]?.[c];
        if (sqPiece && sqPiece.color === chessPlayerColor) {
          setChessSelected([r, c]);
          return;
        }
        setChessPremove({ from: chessSelected, to: [r, c] });
        setChessSelected(null);
        setChessLegalMoves([]);
        playChessSound("premove", chessSoundEnabled);
        return;
      }
      const piece = chessState.board[r][c];
      if (piece && piece.color === chessPlayerColor) {
        setChessSelected([r, c]);
        setChessLegalMoves([]);
      } else {
        setChessPremove(null);
        setChessSelected(null);
      }
      return;
    }

    const matchingMoves = chessLegalMoves.filter((m) => m.to[0] === r && m.to[1] === c);
    if (chessSelected && matchingMoves.length > 0) {
      if (matchingMoves.some((m) => Boolean(m.promotion))) {
        setChessPendingPromo({ from: chessSelected, to: [r, c] });
        return;
      }
      commitChessMove(matchingMoves[0]);
      return;
    }

    const piece = chessState.board[r][c];
    if (piece && piece.color === chessState.turn) {
      setChessSelected([r, c]);
      setChessLegalMoves(
        getLegalChessMovesForSquare(r, c, chessState.board, chessState.enPassantTarget)
      );
    } else {
      setChessSelected(null);
      setChessLegalMoves([]);
    }
  };

  // Unified pointer Drag & Drop for Chess pieces
  const getBoardSquareFromPoint = useCallback(
    (clientX: number, clientY: number): [number, number] | null => {
      const el = chessBoardRef.current;
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      ) {
        return null;
      }
      const vc = Math.min(7, Math.max(0, Math.floor(((clientX - rect.left) / rect.width) * 8)));
      const vr = Math.min(7, Math.max(0, Math.floor(((clientY - rect.top) / rect.height) * 8)));
      const rIdx = chessFlipped ? 7 - vr : vr;
      const cIdx = chessFlipped ? 7 - vc : vc;
      return [rIdx, cIdx];
    },
    [chessFlipped]
  );

  useEffect(() => {
    if (!chessDrag) return;
    const handlePointerMove = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - chessDrag.startX, e.clientY - chessDrag.startY);
      const hoverSq = getBoardSquareFromPoint(e.clientX, e.clientY);
      if (!chessDrag.active && dist > 5) {
        if (chessState.turn === chessDrag.piece.color && !(chessMode === "cpu" && chessState.turn !== chessPlayerColor)) {
          setChessSelected(chessDrag.from);
          setChessLegalMoves(
            getLegalChessMovesForSquare(
              chessDrag.from[0],
              chessDrag.from[1],
              chessState.board,
              chessState.enPassantTarget
            )
          );
        }
      }
      setChessDrag((prev) =>
        prev
          ? {
              ...prev,
              curX: e.clientX,
              curY: e.clientY,
              active: prev.active || dist > 5,
              hoverSq,
            }
          : null
      );
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - chessDrag.startX, e.clientY - chessDrag.startY);
      const isActualDrag = chessDrag.active || dist > 5;
      const dropSq = getBoardSquareFromPoint(e.clientX, e.clientY);
      const from = chessDrag.from;
      setChessDrag(null);

      if (!isActualDrag) return;
      suppressNextChessClickRef.current = true;
      requestAnimationFrame(() => {
        suppressNextChessClickRef.current = false;
      });

      if (!dropSq || (dropSq[0] === from[0] && dropSq[1] === from[1])) {
        return;
      }

      const isHumanWaitingForCpu =
        chessMode === "cpu" && (chessState.turn !== chessPlayerColor || chessCpuThinking);

      if (isHumanWaitingForCpu) {
        if (chessDrag.piece.color === chessPlayerColor) {
          setChessPremove({ from, to: dropSq });
          setChessSelected(null);
          setChessLegalMoves([]);
          playChessSound("premove", chessSoundEnabled);
        }
        return;
      }

      const legalForFrom = getLegalChessMovesForSquare(
        from[0],
        from[1],
        chessState.board,
        chessState.enPassantTarget
      ).filter((m) => m.to[0] === dropSq[0] && m.to[1] === dropSq[1]);

      if (legalForFrom.length > 0) {
        if (legalForFrom.some((m) => Boolean(m.promotion))) {
          setChessPendingPromo({ from, to: dropSq });
          return;
        }
        commitChessMove(legalForFrom[0]);
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [
    chessDrag,
    chessState.board,
    chessState.enPassantTarget,
    chessState.turn,
    chessMode,
    chessPlayerColor,
    chessCpuThinking,
    chessSoundEnabled,
    commitChessMove,
    getBoardSquareFromPoint,
  ]);

  // Arrow-key history stepping when Chess tab is active
  useEffect(() => {
    if (activeTab !== "chess" || chessState.historyMoves.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setChessReviewPly((prev) => {
          const cur = prev === null ? chessState.historyMoves.length : prev;
          return Math.max(0, cur - 1);
        });
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setChessReviewPly((prev) => {
          if (prev === null) return null;
          const next = prev + 1;
          return next >= chessState.historyMoves.length ? null : next;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTab, chessState.historyMoves.length]);

  useEffect(() => {
    if (
      activeTab !== "chess" ||
      chessMode !== "cpu" ||
      chessState.winner ||
      chessState.turn === chessPlayerColor ||
      chessPendingPromo
    ) {
      return;
    }
    const thinkingTimer = setTimeout(() => {
      setChessCpuThinking(true);
      const best = findBestChessMove(chessState, chessDifficulty);
      if (best) {
        commitChessMove(best);
      }
      setChessCpuThinking(false);
    }, 320 + chessDifficulty * 110);
    return () => clearTimeout(thinkingTimer);
  }, [
    activeTab,
    chessMode,
    chessState,
    chessPlayerColor,
    chessPendingPromo,
    chessDifficulty,
    commitChessMove,
  ]);

  useEffect(() => {
    if (
      activeTab !== "chess" ||
      chessTimeControl === 0 ||
      chessState.winner ||
      chessState.historyMoves.length === 0
    ) {
      return;
    }
    const interval = setInterval(() => {
      if (chessState.turn === "w") {
        setChessWhiteTime((prev) => {
          if (prev <= 1) {
            setChessState((s) =>
              s.winner
                ? s
                : { ...s, winner: "b", winReason: "Time Out", status: "White flagged! Black wins on time." }
            );
            playChessSound("gameOver", chessSoundEnabled);
            recordChessOutcome("b", chessMode, chessPlayerColor);
            return 0;
          }
          return prev - 1;
        });
      } else {
        setChessBlackTime((prev) => {
          if (prev <= 1) {
            setChessState((s) =>
              s.winner
                ? s
                : { ...s, winner: "w", winReason: "Time Out", status: "Black flagged! White wins on time." }
            );
            playChessSound("gameOver", chessSoundEnabled);
            recordChessOutcome("w", chessMode, chessPlayerColor);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [
    activeTab,
    chessTimeControl,
    chessState.winner,
    chessState.historyMoves.length,
    chessState.turn,
    chessSoundEnabled,
    chessMode,
    chessPlayerColor,
    recordChessOutcome,
  ]);

  const startNewChessGame = (
    nextMode: ChessMode = chessMode,
    nextPlayerColor: PieceColor = chessPlayerColor,
    nextClock: ChessTimeControl = chessTimeControl
  ) => {
    const statusText =
      nextMode === "local"
        ? "Pass & Play: White to move."
        : nextPlayerColor === "w"
        ? "Your turn. Play as White."
        : "CPU (White) thinking...";
    setChessMode(nextMode);
    setChessPlayerColor(nextPlayerColor);
    setChessTimeControl(nextClock);
    setChessState(createInitialChessState(statusText));
    setChessWhiteTime(nextClock);
    setChessBlackTime(nextClock);
    setChessUndoStack([]);
    setChessSelected(null);
    setChessLegalMoves([]);
    setChessPendingPromo(null);
    setChessHintMove(null);
    setChessCpuThinking(false);
    setChessPremove(null);
    setChessReviewPly(null);
    setChessMarkedSquares(new Set());
    setChessFlipped(nextMode === "cpu" && nextPlayerColor === "b");
  };

  const handleChessUndo = () => {
    if (chessUndoStack.length === 0 || chessCpuThinking || chessPendingPromo) return;
    let popSteps = 1;
    if (
      chessMode === "cpu" &&
      chessState.turn === chessPlayerColor &&
      !chessState.winner &&
      chessUndoStack.length >= 2
    ) {
      popSteps = 2;
    }
    const targetIdx = chessUndoStack.length - popSteps;
    const snap = chessUndoStack[targetIdx];
    if (!snap) return;
    setChessUndoStack((prev) => prev.slice(0, targetIdx));
    setChessState(snap.state);
    setChessWhiteTime(snap.whiteTime);
    setChessBlackTime(snap.blackTime);
    setChessSelected(null);
    setChessLegalMoves([]);
    setChessHintMove(null);
    setChessPremove(null);
    setChessReviewPly(null);
  };

  const handleChessHint = () => {
    if (chessState.winner || chessCpuThinking || chessPendingPromo) return;
    if (chessMode === "cpu" && chessState.turn !== chessPlayerColor) return;
    const best = findBestChessMove(chessState, 5);
    if (best) {
      setChessHintMove(best);
      setChessSelected(best.from);
      setChessLegalMoves(
        getLegalChessMovesForSquare(
          best.from[0],
          best.from[1],
          chessState.board,
          chessState.enPassantTarget
        )
      );
    }
  };

  const handleChessResign = () => {
    if (chessState.winner) return;
    const loser = chessMode === "cpu" ? chessPlayerColor : chessState.turn;
    const winner: PieceColor = loser === "w" ? "b" : "w";
    setChessState((s) => ({
      ...s,
      winner,
      winReason: "Resignation",
      status: `${loser === "w" ? "White" : "Black"} resigned. ${winner === "w" ? "White" : "Black"} wins.`,
    }));
    playChessSound("gameOver", chessSoundEnabled);
    recordChessOutcome(winner, chessMode, chessPlayerColor);
  };

  const chessCapturedInfo = useMemo(
    () => getCapturedAndAdvantage(chessState.historyMoves),
    [chessState.historyMoves]
  );

  const chessOpeningName = useMemo(
    () => detectChessOpening(chessState.historyMoves),
    [chessState.historyMoves]
  );

  const chessReviewedView = useMemo(() => {
    if (chessReviewPly === null) return null;
    return replayChessMoves(chessState.historyMoves, chessReviewPly);
  }, [chessReviewPly, chessState.historyMoves]);

  const chessDisplayBoard = chessReviewedView?.board ?? chessState.board;
  const chessDisplayTurn = chessReviewedView?.turn ?? chessState.turn;
  const chessDisplayLastMove = chessReviewedView ? chessReviewedView.lastMove : chessState.lastMove;
  const chessEvalCp = useMemo(() => {
    if (chessReviewedView) return chessReviewedView.evalCp;
    if (chessState.winner === "w") return 5000;
    if (chessState.winner === "b") return -5000;
    if (chessState.winner === "draw") return 0;
    return evaluateChessBoard(chessState.board);
  }, [chessReviewedView, chessState.winner, chessState.board]);

  const chessWhiteEvalPct = useMemo(() => {
    const pct = 50 + Math.tanh(chessEvalCp / 450) * 45;
    return Math.max(5, Math.min(95, pct));
  }, [chessEvalCp]);

  const handleCopyChessPGN = () => {
    const pgn = buildChessPGN(chessState, chessMode, chessPlayerColor, chessDifficulty);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(pgn).catch(() => {});
    }
    setChessPgnCopied(true);
    setTimeout(() => setChessPgnCopied(false), 1500);
  };

  // --- SUDOKU STATE & LOGIC (Sudoku.com Full Architecture) ---
  const [sudokuSettings, setSudokuSettings] = useState<SudokuSettings>(() => loadSudokuSettings());
  const [sudokuStats, setSudokuStats] = useState<SudokuStatsMap>(() => loadSudokuStats());
  const [sudokuDaily, setSudokuDaily] = useState<SudokuDailyData>(() => loadSudokuDaily());
  const [sudokuAwards, setSudokuAwards] = useState<SudokuAwardsData>(() => loadSudokuAwards());
  const [sudokuSubView, setSudokuSubView] = useState<
    "board" | "daily" | "awards" | "rules" | "solver" | "stats" | "settings"
  >("board");
  const [solverBoard, setSolverBoard] = useState<number[][]>(() =>
    Array.from({ length: 9 }, () => Array(9).fill(0))
  );
  const [solverClues, setSolverClues] = useState<number[][]>(() =>
    Array.from({ length: 9 }, () => Array(9).fill(0))
  );
  const [solverSelected, setSolverSelected] = useState<[number, number] | null>([0, 0]);
  const [solverMessage, setSolverMessage] = useState<string>("Enter puzzle clues, then Validate, Step, or Solve.");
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
      cages: [] as KillerCage[],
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
  const [sudokuCages, setSudokuCages] = useState<KillerCage[]>(() => initialSudokuSession.cages ?? []);
  const [sudokuNotes, setSudokuNotes] = useState<number[][][]>(() => initialSudokuSession.notes);
  const [sudokuHistory, setSudokuHistory] = useState<{ board: number[][]; notes: number[][][] }[]>([]);
  const [sudokuNotesMode, setSudokuNotesMode] = useState(false);
  const [sudokuFastMode, setSudokuFastMode] = useState(false);
  const [sudokuFastDigit, setSudokuFastDigit] = useState<number | null>(null);
  const [sudokuShowNewMenu, setSudokuShowNewMenu] = useState(false);
  const [sudokuSelected, setSudokuSelected] = useState<[number, number] | null>([0, 0]);
  const [sudokuConflicts, setSudokuConflicts] = useState<Set<string>>(() =>
    checkSudokuConflicts(initialSudokuSession.board, initialSudokuSession.cages)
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
  const [sudokuResultCopied, setSudokuResultCopied] = useState(false);

  const sudokuTheme = SUDOKU_THEMES[sudokuSettings.theme];

  const updateSudokuSetting = <K extends keyof SudokuSettings>(key: K, value: SudokuSettings[K]) => {
    setSudokuSettings((prev) => {
      const next = { ...prev, [key]: value };
      saveSudokuSettings(next);
      return next;
    });
  };

  const sudokuCageLookup = useMemo(() => buildKillerCageLookup(sudokuCages), [sudokuCages]);

  const sudokuSelectedCageText = useMemo(() => {
    if (sudokuMode !== "killer" || !sudokuSelected) return null;
    const cage = sudokuCageLookup[sudokuSelected[0]]?.[sudokuSelected[1]];
    if (!cage) return null;
    const combos = getKillerCageCombinations(cage.sum, cage.cells.length);
    if (combos.length === 0) return `Cage ${cage.sum} (${cage.cells.length})`;
    const preview = combos.slice(0, 4).join(", ");
    const suffix = combos.length > 4 ? ` +${combos.length - 4}` : "";
    return `Cage ${cage.sum} (${cage.cells.length}): ${preview}${suffix}`;
  }, [sudokuMode, sudokuSelected, sudokuCageLookup]);

  const handleShareSudokuResult = () => {
    const modePrefix =
      sudokuMode === "killer" ? "Killer • " : sudokuMode === "daily" ? "Daily • " : "";
    const diffLabel = SUDOKU_DIFFICULTIES[sudokuDifficulty].label;
    const text = `CALDIM Sudoku (${modePrefix}${diffLabel}) • Solved in ${formatSudokuTime(sudokuElapsed)} • Score ${sudokuScore} • Mistakes ${sudokuMistakes}/3`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setSudokuResultCopied(true);
    setTimeout(() => setSudokuResultCopied(false), 1600);
  };

  useEffect(() => {
    saveActiveSudokuGame({
      mode: sudokuMode,
      dailyDate: sudokuDailyDate,
      difficulty: sudokuDifficulty,
      puzzle: sudokuPuzzleState,
      solution: sudokuSolutionState,
      board: sudokuBoard,
      cages: sudokuCages,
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
    sudokuCages,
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
    (
      difficulty: SudokuDifficulty = sudokuDifficulty,
      dailyDateKey: string | null = null,
      nextModeOverride?: "classic" | "killer"
    ) => {
      const targetMode: SudokuGameMode = dailyDateKey
        ? "daily"
        : nextModeOverride ?? (sudokuMode === "killer" ? "killer" : "classic");
      const killerResult = targetMode === "killer" ? generateKillerSudoku(difficulty) : null;
      const classicResult = killerResult ? null : generateSudoku(difficulty, dailyDateKey ?? undefined);
      const puzzle = killerResult ? killerResult.puzzle : classicResult!.puzzle;
      const solution = killerResult ? killerResult.solution : classicResult!.solution;
      const cages = killerResult ? killerResult.cages : [];

      setSudokuMode(targetMode);
      setSudokuDailyDate(dailyDateKey);
      setSudokuDifficulty(difficulty);
      setSudokuPuzzleState(puzzle);
      setSudokuSolutionState(solution);
      setSudokuBoard(cloneSudokuBoard(puzzle));
      setSudokuCages(cages);
      setSudokuNotes(createEmptyNotesGrid());
      setSudokuHistory([]);
      setSudokuSelected([0, 0]);
      setSudokuFastDigit(null);
      setSudokuShowNewMenu(false);
      setSudokuSubView("board");
      setSudokuConflicts(new Set());
      setSudokuStatus(
        dailyDateKey
          ? `Daily Challenge (${dailyDateKey})`
          : targetMode === "killer"
          ? "Killer Sudoku — Match cage sums!"
          : "Select a cell to begin."
      );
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
    [sudokuDifficulty, sudokuMode]
  );

  const startDailyChallenge = (dateKey: string) => {
    const diff = getDailyDifficultyForDate(dateKey);
    startNewSudokuGame(diff, dateKey, "classic");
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
    startNewSudokuGame(diff, null, sudokuMode === "killer" ? "killer" : "classic");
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

      let nextDailyStreak = sudokuDaily.currentStreak;
      if (sudokuMode === "daily" && sudokuDailyDate) {
        if (!sudokuDaily.completedDates.includes(sudokuDailyDate)) {
          nextDailyStreak = sudokuDaily.currentStreak + 1;
        }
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

      setSudokuAwards((prev) => {
        const unlocked = new Set(prev.unlockedIds);
        unlocked.add("first_win");
        if (["hard", "expert", "master", "extreme"].includes(sudokuDifficulty)) {
          unlocked.add("hard_master");
        }
        if (mistakesCount === 0) unlocked.add("clean_sweep");
        if (sudokuElapsed < 180) unlocked.add("speed_solver");
        if (nextDailyStreak >= 3) unlocked.add("daily_streak_7");
        if (sudokuMode === "killer") unlocked.add("killer_solver");
        const next: SudokuAwardsData = {
          killerWins: prev.killerWins + (sudokuMode === "killer" ? 1 : 0),
          zeroMistakeWins: prev.zeroMistakeWins + (mistakesCount === 0 ? 1 : 0),
          fastestWinSeconds:
            prev.fastestWinSeconds === null ? sudokuElapsed : Math.min(prev.fastestWinSeconds, sudokuElapsed),
          unlockedIds: Array.from(unlocked),
        };
        saveSudokuAwards(next);
        return next;
      });
    },
    [
      sudokuElapsed,
      sudokuSettings.soundEnabled,
      sudokuStats,
      sudokuDifficulty,
      sudokuStartedRecorded,
      sudokuMode,
      sudokuDailyDate,
      sudokuDaily.completedDates,
      sudokuDaily.currentStreak,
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

      const newConflicts = checkSudokuConflicts(newGrid, sudokuCages);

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
      sudokuCages,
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
        setSudokuConflicts(checkSudokuConflicts(nextGrid, sudokuCages));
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
    setSudokuConflicts(checkSudokuConflicts(prev.board, sudokuCages));
    setSudokuActiveHint(null);
    setSudokuStatus("Move undone.");
  }, [sudokuHistory, sudokuWinner, sudokuGameOver, sudokuPaused, sudokuCages]);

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

    const newConflicts = checkSudokuConflicts(newGrid, sudokuCages);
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
    sudokuCages,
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

      if (sudokuSubView === "solver") {
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          setSolverSelected((prev) => {
            if (!prev) return [0, 0];
            const [r, c] = prev;
            if (e.key === "ArrowUp") return [Math.max(0, r - 1), c];
            if (e.key === "ArrowDown") return [Math.min(8, r + 1), c];
            if (e.key === "ArrowLeft") return [r, Math.max(0, c - 1)];
            return [r, Math.min(8, c + 1)];
          });
          return;
        }
        if (!solverSelected) return;
        const [sr, sc] = solverSelected;
        if (e.key >= "1" && e.key <= "9") {
          const val = parseInt(e.key, 10);
          setSolverBoard((prev) => {
            const next = cloneSudokuBoard(prev);
            next[sr][sc] = val;
            return next;
          });
          setSolverClues((prev) => {
            const next = cloneSudokuBoard(prev);
            next[sr][sc] = val;
            return next;
          });
        } else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") {
          setSolverBoard((prev) => {
            const next = cloneSudokuBoard(prev);
            next[sr][sc] = 0;
            return next;
          });
          setSolverClues((prev) => {
            const next = cloneSudokuBoard(prev);
            next[sr][sc] = 0;
            return next;
          });
        }
        return;
      }

      if (sudokuSubView !== "board") return;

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
    sudokuSubView,
    solverSelected,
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
    const piece = chessDisplayBoard[r]?.[c];
    if (piece && piece.type === "k") {
      return isKingInCheck(piece.color, chessDisplayBoard);
    }
    return false;
  };

  const currentTheme = BOARD_THEMES[boardTheme];

  return (
    <div
      className="absolute bottom-[68px] right-0 w-[296px] sm:w-[416px] max-w-[calc(100vw-24px)] max-h-[calc(100vh-92px)] overflow-y-auto bg-slate-900 border border-slate-700/80 rounded-xl shadow-2xl p-2 flex flex-col gap-1.5 font-sans text-slate-200 select-none animate-in fade-in slide-in-from-bottom-5 duration-200"
    >
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
        <div className="flex items-center gap-1.5">
          <Gamepad2 size={14} className="text-cyan-400 shrink-0" />
          <span className="text-[11px] font-bold tracking-tight text-white">CALDIM Arcade</span>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-0.5 hover:bg-slate-800/80 rounded transition-colors cursor-pointer"
          aria-label="Close Arcade"
        >
          <X size={14} />
        </button>
      </div>

      {/* Game Selector Tabs */}
      <div className="grid grid-cols-2 gap-1 bg-slate-950 p-0.5 rounded-lg border border-slate-800">
        <button
          onClick={() => handleArcadeTabSwitch("chess")}
          className={`py-1 text-[10px] font-bold rounded-md transition-all flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === "chess"
              ? "bg-slate-800 text-white shadow-sm"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <span>♔ Chess</span>
          <span className="text-[9px] px-1 py-0.2 bg-cyan-500/20 text-cyan-300 rounded font-semibold">
            {chessMode === "local" ? "2P" : DIFFICULTY_LABELS[chessDifficulty]}
          </span>
        </button>
        <button
          onClick={() => handleArcadeTabSwitch("sudoku")}
          className={`py-1 text-[10px] font-bold rounded-md transition-all flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === "sudoku"
              ? "bg-slate-800 text-white shadow-sm"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <span>🔢 Sudoku</span>
          <span className="text-[9px] px-1 py-0.2 bg-cyan-500/20 text-cyan-300 rounded font-semibold">
            {sudokuMode === "killer" ? "Killer" : SUDOKU_DIFFICULTIES[sudokuDifficulty].label}
          </span>
        </button>
      </div>

      {/* CHESS VIEW (Full Two-Column Chess.com-style Suite) */}
      {activeTab === "chess" ? (
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_144px] gap-2 items-start">
          {/* Left: Top Opponent Strip + (Eval Bar + 8x8 Board) + Bottom Player Strip + Opening */}
          <div className="flex flex-col gap-1">
            {(() => {
              const topColor: PieceColor = chessFlipped ? "w" : "b";
              const bottomColor: PieceColor = chessFlipped ? "b" : "w";
              const evalBarVisible = chessShowEval || Boolean(chessState.winner);
              const evalPawnText =
                Math.abs(chessEvalCp) >= 4000
                  ? chessEvalCp > 0
                    ? "+M"
                    : "-M"
                  : `${chessEvalCp >= 0 ? "+" : ""}${(chessEvalCp / 100).toFixed(1)}`;

              const renderPlayerBar = (side: PieceColor) => {
                const isActive = !chessState.winner && chessDisplayTurn === side && chessReviewPly === null;
                const captured =
                  side === "w" ? chessCapturedInfo.capturedByWhite : chessCapturedInfo.capturedByBlack;
                const adv =
                  side === "w"
                    ? chessCapturedInfo.whiteAdvantage
                    : -chessCapturedInfo.whiteAdvantage;
                const timeLeft = side === "w" ? chessWhiteTime : chessBlackTime;
                const isLowClock = isActive && chessTimeControl > 0 && timeLeft < 20;
                const label =
                  chessMode === "local"
                    ? side === "w"
                      ? "White"
                      : "Black"
                    : side === chessPlayerColor
                    ? "You"
                    : `CPU (${DIFFICULTY_LABELS[chessDifficulty]})`;

                return (
                  <div className="flex items-center justify-between bg-slate-950/70 px-1.5 py-0.5 rounded-md border border-slate-800 text-[9px]">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full border shrink-0 ${
                          side === "w" ? "bg-white border-slate-300" : "bg-slate-800 border-slate-500"
                        }`}
                      />
                      <span className="font-bold text-slate-200 truncate">{label}</span>
                      <div className="flex items-center -space-x-1 overflow-hidden">
                        {captured.slice(0, 7).map((pt, idx) => (
                          <Image
                            key={`${pt}-${idx}`}
                            src={`/chess/${side === "w" ? "b" : "w"}${pt.toUpperCase()}.svg`}
                            alt={pt}
                            width={14}
                            height={14}
                            unoptimized
                            className="w-3.5 h-3.5 object-contain"
                          />
                        ))}
                      </div>
                      {adv > 0 && (
                        <span className="text-[9px] font-bold text-emerald-400">+{adv}</span>
                      )}
                    </div>
                    {chessTimeControl > 0 && (
                      <span
                        className={`px-1.5 py-0.5 rounded font-mono font-bold text-[10px] tabular-nums transition-colors ${
                          isLowClock
                            ? "bg-red-600 text-white animate-pulse"
                            : isActive
                            ? "bg-cyan-500 text-slate-950"
                            : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        {formatSudokuTime(timeLeft)}
                      </span>
                    )}
                  </div>
                );
              };

              return (
                <>
                  {renderPlayerBar(topColor)}

                  <div className="flex items-stretch gap-1">
                    {evalBarVisible && (
                      <div
                        className="w-2.5 rounded overflow-hidden bg-slate-800 border border-slate-700/80 flex flex-col shrink-0 relative"
                        title={`Position Eval: ${evalPawnText}`}
                      >
                        {chessFlipped ? (
                          <>
                            <div
                              style={{ height: `${chessWhiteEvalPct}%` }}
                              className="w-full bg-slate-100 transition-all duration-300"
                            />
                            <div className="flex-1 w-full bg-slate-900" />
                          </>
                        ) : (
                          <>
                            <div
                              style={{ height: `${100 - chessWhiteEvalPct}%` }}
                              className="w-full bg-slate-900 transition-all duration-300"
                            />
                            <div className="flex-1 w-full bg-slate-100" />
                          </>
                        )}
                      </div>
                    )}

                    <div className="relative flex-1 border border-slate-700/80 rounded-lg overflow-hidden bg-slate-950 p-1 shadow-inner">
                      <div
                        ref={chessBoardRef}
                        className="grid grid-cols-8 gap-0 rounded overflow-hidden touch-none"
                      >
                        {Array.from({ length: 8 }, (_, vr) =>
                          Array.from({ length: 8 }, (_, vc) => {
                            const rIdx = chessFlipped ? 7 - vr : vr;
                            const cIdx = chessFlipped ? 7 - vc : vc;
                            const sqKey = `${rIdx}-${cIdx}`;
                            const piece = chessDisplayBoard[rIdx]?.[cIdx] ?? null;
                            const isDark = (rIdx + cIdx) % 2 === 1;
                            const isReviewing = chessReviewPly !== null;
                            const isSelected =
                              !isReviewing &&
                              chessSelected !== null &&
                              chessSelected[0] === rIdx &&
                              chessSelected[1] === cIdx;
                            const isValid =
                              !isReviewing &&
                              chessLegalMoves.some((m) => m.to[0] === rIdx && m.to[1] === cIdx);
                            const isCapture =
                              isValid &&
                              (chessState.board[rIdx][cIdx] !== null ||
                                chessLegalMoves.some(
                                  (m) => m.to[0] === rIdx && m.to[1] === cIdx && m.isEnPassant
                                ));
                            const isChecked = isKingChecked(rIdx, cIdx);
                            const isLastMove =
                              chessDisplayLastMove &&
                              ((chessDisplayLastMove.from[0] === rIdx &&
                                chessDisplayLastMove.from[1] === cIdx) ||
                                (chessDisplayLastMove.to[0] === rIdx &&
                                  chessDisplayLastMove.to[1] === cIdx));
                            const isHintSquare =
                              !isReviewing &&
                              chessHintMove &&
                              ((chessHintMove.from[0] === rIdx && chessHintMove.from[1] === cIdx) ||
                                (chessHintMove.to[0] === rIdx && chessHintMove.to[1] === cIdx));
                            const isPremoveSq =
                              !isReviewing &&
                              chessPremove &&
                              ((chessPremove.from[0] === rIdx && chessPremove.from[1] === cIdx) ||
                                (chessPremove.to[0] === rIdx && chessPremove.to[1] === cIdx));
                            const isRightMarked = chessMarkedSquares.has(sqKey);
                            const isDragOrigin =
                              chessDrag?.active &&
                              chessDrag.from[0] === rIdx &&
                              chessDrag.from[1] === cIdx;
                            const isDragHover =
                              chessDrag?.active &&
                              chessDrag.hoverSq?.[0] === rIdx &&
                              chessDrag.hoverSq?.[1] === cIdx;

                            const canGrabPiece =
                              !isReviewing &&
                              !chessState.winner &&
                              !chessPendingPromo &&
                              piece !== null &&
                              (chessMode === "local"
                                ? piece.color === chessState.turn
                                : piece.color === chessPlayerColor);

                            return (
                              <div
                                key={sqKey}
                                onPointerDown={(e) => {
                                  if (e.button !== 0 || !canGrabPiece || !piece) return;
                                  setChessMarkedSquares((prev) => (prev.size > 0 ? new Set() : prev));
                                  setChessDrag({
                                    from: [rIdx, cIdx],
                                    piece: { type: piece.type, color: piece.color },
                                    startX: e.clientX,
                                    startY: e.clientY,
                                    curX: e.clientX,
                                    curY: e.clientY,
                                    active: false,
                                    hoverSq: [rIdx, cIdx],
                                  });
                                }}
                                onContextMenu={(e) => {
                                  e.preventDefault();
                                  if (chessPremove) {
                                    setChessPremove(null);
                                  }
                                  setChessMarkedSquares((prev) => {
                                    const next = new Set(prev);
                                    if (next.has(sqKey)) next.delete(sqKey);
                                    else next.add(sqKey);
                                    return next;
                                  });
                                }}
                                onClick={() => handleChessSquareClick(rIdx, cIdx)}
                                style={{
                                  backgroundColor: isDark ? currentTheme.dark : currentTheme.light,
                                }}
                                className={`aspect-square flex items-center justify-center relative select-none transition-colors ${
                                  canGrabPiece ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
                                } ${isSelected ? "bg-[#f6f669]/80" : ""} ${
                                  isLastMove && !isSelected ? currentTheme.highlight : ""
                                } ${isPremoveSq ? "bg-rose-500/45" : ""} ${
                                  isRightMarked ? "bg-rose-500/55 ring-2 ring-rose-300/70 ring-inset" : ""
                                } ${isHintSquare ? "ring-2 ring-emerald-400 ring-inset" : ""} ${
                                  isDragHover ? "ring-2 ring-white/85 ring-inset" : ""
                                } ${isChecked ? currentTheme.checkColor : ""}`}
                              >
                                {vc === 0 && (
                                  <span
                                    className="absolute top-0.5 left-1 text-[8px] font-bold select-none pointer-events-none opacity-65 leading-none"
                                    style={{ color: isDark ? currentTheme.light : currentTheme.dark }}
                                  >
                                    {8 - rIdx}
                                  </span>
                                )}
                                {vr === 7 && (
                                  <span
                                    className="absolute bottom-0.5 right-1 text-[8px] font-bold select-none pointer-events-none opacity-65 leading-none"
                                    style={{ color: isDark ? currentTheme.light : currentTheme.dark }}
                                  >
                                    {String.fromCharCode(97 + cIdx)}
                                  </span>
                                )}

                                {piece && !isDragOrigin && (
                                  <Image
                                    src={`/chess/${piece.color}${piece.type.toUpperCase()}.svg`}
                                    alt={`${piece.color} ${piece.type}`}
                                    width={36}
                                    height={36}
                                    unoptimized
                                    className={`w-[85%] h-[85%] object-contain select-none pointer-events-none transition-transform duration-150 ${
                                      piece.color === "w"
                                        ? "drop-shadow-[0_2px_3px_rgba(0,0,0,0.65)]"
                                        : "drop-shadow-[0_0_1.5px_#ffffff] drop-shadow-[0_0_3px_rgba(255,255,255,0.85)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]"
                                    }`}
                                    draggable={false}
                                  />
                                )}

                                {isValid && !isCapture && (
                                  <div className="w-[30%] h-[30%] rounded-full bg-black/20 pointer-events-none" />
                                )}
                                {isValid && isCapture && (
                                  <div className="absolute inset-[6%] rounded-full border-[3px] border-black/20 pointer-events-none" />
                                )}
                              </div>
                            );
                          })
                        )}
                      </div>

                      {/* Review Banner */}
                      {chessReviewPly !== null && (
                        <button
                          onClick={() => setChessReviewPly(null)}
                          className="absolute top-1.5 left-1/2 -translate-x-1/2 z-10 px-2 py-0.5 rounded-full bg-slate-900/90 border border-cyan-500/60 text-[8.5px] font-bold text-cyan-300 shadow cursor-pointer hover:bg-slate-800 whitespace-nowrap"
                        >
                          Ply {chessReviewPly}/{chessState.historyMoves.length} • Return to Live
                        </button>
                      )}

                      {/* Pawn Promotion Picker Overlay */}
                      {chessPendingPromo && (
                        <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center gap-2 z-10">
                          <span className="text-xs font-bold text-white">Promote Pawn</span>
                          <div className="flex items-center gap-2">
                            {(["q", "r", "b", "n"] as PromotionPieceType[]).map((pt) => (
                              <button
                                key={pt}
                                onClick={() =>
                                  commitChessMove({
                                    from: chessPendingPromo.from,
                                    to: chessPendingPromo.to,
                                    promotion: pt,
                                  })
                                }
                                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-cyan-500/25 border border-slate-600 hover:border-cyan-400 flex items-center justify-center cursor-pointer transition-all"
                                title={pt.toUpperCase()}
                              >
                                <Image
                                  src={`/chess/${chessState.turn}${pt.toUpperCase()}.svg`}
                                  alt={pt}
                                  width={28}
                                  height={28}
                                  unoptimized
                                  className="w-7 h-7 object-contain"
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Chess Game Over Overlay (suppressed while stepping moves) */}
                      {chessState.winner && chessReviewPly === null && (
                        <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-[1px] flex flex-col items-center justify-center p-3 text-center gap-1.5 z-10">
                          <Trophy size={22} className="text-amber-400" />
                          <h4 className="text-sm font-extrabold text-white">
                            {chessState.winner === "draw"
                              ? "Draw"
                              : chessState.winner === "w"
                              ? "White Wins!"
                              : "Black Wins!"}
                          </h4>
                          <p className="text-[10px] text-slate-300">{chessState.winReason ?? chessState.status}</p>
                          <div className="flex items-center gap-1.5 mt-1">
                            <button
                              onClick={() => startNewChessGame()}
                              className="px-3 py-1 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-md text-[10px] font-bold cursor-pointer"
                            >
                              Play Again
                            </button>
                            <button
                              onClick={handleCopyChessPGN}
                              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 rounded-md text-[10px] font-semibold cursor-pointer flex items-center gap-1"
                            >
                              {chessPgnCopied ? <Check size={10} className="text-emerald-400" /> : <Copy size={10} />}
                              {chessPgnCopied ? "Copied" : "PGN"}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Floating Dragged Piece */}
                  {chessDrag?.active && (
                    <Image
                      src={`/chess/${chessDrag.piece.color}${chessDrag.piece.type.toUpperCase()}.svg`}
                      alt="dragging piece"
                      width={32}
                      height={32}
                      unoptimized
                      style={{ left: chessDrag.curX, top: chessDrag.curY }}
                      className="fixed w-8 h-8 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[120] drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)]"
                      draggable={false}
                    />
                  )}

                  {renderPlayerBar(bottomColor)}

                  {/* Opening Name & Live Eval Strip */}
                  <div className="flex items-center justify-between text-[8.5px] text-slate-400 px-0.5">
                    <span className="truncate font-medium" title={chessOpeningName}>
                      {chessOpeningName}
                    </span>
                    {evalBarVisible && (
                      <span className="font-mono font-bold text-slate-300 shrink-0 ml-1">
                        {evalPawnText}
                      </span>
                    )}
                  </div>
                </>
              );
            })()}
          </div>

          {/* Right: Chess Controls, Move Log & Stats */}
          <div className="flex flex-col gap-1.5">
            {/* Mode & Side */}
            <div className="grid grid-cols-2 gap-1 bg-slate-950 p-0.5 rounded-md border border-slate-800 text-[9px]">
              <button
                onClick={() => startNewChessGame("cpu", chessPlayerColor, chessTimeControl)}
                className={`py-0.5 rounded font-bold cursor-pointer ${
                  chessMode === "cpu" ? "bg-cyan-500 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                vs CPU
              </button>
              <button
                onClick={() => startNewChessGame("local", "w", chessTimeControl)}
                className={`py-0.5 rounded font-bold cursor-pointer ${
                  chessMode === "local" ? "bg-cyan-500 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                2P Local
              </button>
            </div>

            {chessMode === "cpu" && (
              <>
                <div className="flex items-center justify-between text-[9px]">
                  <span className="text-slate-400 font-semibold">Side:</span>
                  <div className="flex items-center gap-1">
                    {(["w", "b"] as PieceColor[]).map((side) => (
                      <button
                        key={side}
                        onClick={() => startNewChessGame("cpu", side, chessTimeControl)}
                        className={`px-1.5 py-0.5 rounded font-bold cursor-pointer ${
                          chessPlayerColor === side
                            ? "bg-slate-700 text-white"
                            : "bg-slate-950 text-slate-400 hover:text-white"
                        }`}
                      >
                        {side === "w" ? "White" : "Black"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[9px]">
                  <span className="text-slate-400 font-semibold">AI:</span>
                  <div className="flex items-center bg-slate-950 p-0.5 rounded-md border border-slate-800">
                    {([1, 2, 3, 4, 5] as ChessDifficulty[]).map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => setChessDifficulty(lvl)}
                        className={`w-[18px] h-[18px] flex items-center justify-center rounded text-[9px] font-bold cursor-pointer ${
                          chessDifficulty === lvl
                            ? "bg-cyan-500 text-slate-950 font-black"
                            : "text-slate-400 hover:text-white"
                        }`}
                        title={DIFFICULTY_LABELS[lvl]}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Time Control Row */}
            <div className="grid grid-cols-4 gap-0.5">
              {CHESS_TIME_CONTROLS.map((tc) => (
                <button
                  key={tc.value}
                  onClick={() => startNewChessGame(chessMode, chessPlayerColor, tc.value)}
                  className={`py-0.5 rounded text-[8.5px] font-bold cursor-pointer text-center ${
                    chessTimeControl === tc.value
                      ? "bg-slate-700 text-cyan-300"
                      : "bg-slate-950 text-slate-400 hover:text-white"
                  }`}
                >
                  {tc.label}
                </button>
              ))}
            </div>

            {/* Board Theme + Sound Row */}
            <div className="flex items-center justify-between text-[9px]">
              <span className="text-slate-400 font-semibold">Board:</span>
              <div className="flex items-center gap-1.5">
                {(["emerald", "sapphire", "walnut"] as BoardThemeKey[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setBoardTheme(t)}
                    title={BOARD_THEMES[t].name}
                    className={`w-3.5 h-3.5 rounded-full border cursor-pointer ${
                      boardTheme === t ? "ring-2 ring-cyan-400 scale-110" : "opacity-75"
                    }`}
                    style={{
                      backgroundColor: BOARD_THEMES[t].dark,
                      borderColor: BOARD_THEMES[t].light,
                    }}
                  />
                ))}
                <button
                  onClick={() => setChessSoundEnabled((s) => !s)}
                  className="p-1 rounded bg-slate-950 text-slate-300 hover:text-white cursor-pointer"
                  title={chessSoundEnabled ? "Mute Chess Sound" : "Enable Chess Sound"}
                  aria-label="Toggle Chess Sound"
                >
                  {chessSoundEnabled ? <Volume2 size={10} /> : <VolumeX size={10} />}
                </button>
              </div>
            </div>

            {/* Action Buttons: Undo, Flip, Hint, Resign */}
            <div className="grid grid-cols-4 gap-1 text-[8px] font-bold">
              <button
                onClick={handleChessUndo}
                disabled={chessUndoStack.length === 0 || chessCpuThinking || Boolean(chessPendingPromo)}
                className="py-1 rounded-md bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 flex flex-col items-center justify-center gap-0.5 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                title="Takeback / Undo"
              >
                <Undo2 size={10} />
                <span>Undo</span>
              </button>
              <button
                onClick={() => setChessFlipped((f) => !f)}
                className="py-1 rounded-md bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 flex flex-col items-center justify-center gap-0.5 cursor-pointer"
                title="Flip Board"
              >
                <ArrowUpDown size={10} />
                <span>Flip</span>
              </button>
              <button
                onClick={handleChessHint}
                disabled={
                  chessReviewPly !== null ||
                  Boolean(chessState.winner) ||
                  chessCpuThinking ||
                  (chessMode === "cpu" && chessState.turn !== chessPlayerColor)
                }
                className="py-1 rounded-md bg-slate-950 hover:bg-slate-800 border border-slate-800 text-amber-300 flex flex-col items-center justify-center gap-0.5 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                title="Suggest Best Move"
              >
                <Lightbulb size={10} />
                <span>Hint</span>
              </button>
              <button
                onClick={handleChessResign}
                disabled={Boolean(chessState.winner)}
                className="py-1 rounded-md bg-slate-950 hover:bg-slate-800 border border-slate-800 text-red-400 flex flex-col items-center justify-center gap-0.5 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                title="Resign"
              >
                <Flag size={10} />
                <span>Resign</span>
              </button>
            </div>

            {/* Compact History Toolbar: < > >| Steppers + Eval Toggle + PGN Copy */}
            <div className="flex items-center justify-between gap-0.5 bg-slate-950/90 border border-slate-800 rounded-md px-1 py-0.5">
              <div className="flex items-center gap-0.5">
                <button
                  onClick={() => setChessReviewPly(0)}
                  disabled={chessState.historyMoves.length === 0 || chessReviewPly === 0}
                  className="p-0.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                  title="Start of Game"
                  aria-label="Start Position"
                >
                  <ChevronsLeft size={11} />
                </button>
                <button
                  onClick={() =>
                    setChessReviewPly((prev) => {
                      const cur = prev === null ? chessState.historyMoves.length : prev;
                      return Math.max(0, cur - 1);
                    })
                  }
                  disabled={chessState.historyMoves.length === 0 || chessReviewPly === 0}
                  className="p-0.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                  title="Previous Move (Left Arrow)"
                  aria-label="Previous Move"
                >
                  <ChevronLeft size={11} />
                </button>
                <button
                  onClick={() =>
                    setChessReviewPly((prev) => {
                      if (prev === null) return null;
                      const next = prev + 1;
                      return next >= chessState.historyMoves.length ? null : next;
                    })
                  }
                  disabled={chessReviewPly === null}
                  className="p-0.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                  title="Next Move (Right Arrow)"
                  aria-label="Next Move"
                >
                  <ChevronRight size={11} />
                </button>
                <button
                  onClick={() => setChessReviewPly(null)}
                  disabled={chessReviewPly === null}
                  className="p-0.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                  title="Jump to Live Position"
                  aria-label="Live Position"
                >
                  <ChevronsRight size={11} />
                </button>
              </div>
              <div className="flex items-center gap-0.5">
                <button
                  onClick={() => setChessShowEval((v) => !v)}
                  className={`px-1 py-0.5 rounded text-[8px] font-bold flex items-center gap-0.5 cursor-pointer ${
                    chessShowEval || Boolean(chessState.winner)
                      ? "bg-cyan-500/20 text-cyan-300"
                      : "text-slate-400 hover:text-white hover:bg-slate-800"
                  }`}
                  title="Toggle Evaluation Bar"
                >
                  <BarChart3 size={9} />
                  Eval
                </button>
                <button
                  onClick={handleCopyChessPGN}
                  className="px-1 py-0.5 rounded text-[8px] font-bold text-slate-400 hover:text-white hover:bg-slate-800 flex items-center gap-0.5 cursor-pointer"
                  title="Copy PGN"
                >
                  {chessPgnCopied ? <Check size={9} className="text-emerald-400" /> : <Copy size={9} />}
                  {chessPgnCopied ? "OK" : "PGN"}
                </button>
              </div>
            </div>

            {/* Clickable Move History Table */}
            <div className="bg-slate-950/70 border border-slate-800 rounded-md p-1.5 h-[62px] overflow-y-auto text-[9px]">
              {chessState.historyMoves.length === 0 ? (
                <div className="text-slate-500 text-center py-3">No moves yet.</div>
              ) : (
                <div className="grid grid-cols-[20px_1fr_1fr] gap-y-0.5 font-mono">
                  {Array.from(
                    { length: Math.ceil(chessState.historyMoves.length / 2) },
                    (_, i) => {
                      const wIdx = i * 2;
                      const bIdx = i * 2 + 1;
                      const wMove = chessState.historyMoves[wIdx];
                      const bMove = chessState.historyMoves[bIdx];
                      const wActive =
                        chessReviewPly === wIdx + 1 ||
                        (chessReviewPly === null && wIdx === chessState.historyMoves.length - 1);
                      const bActive =
                        chessReviewPly === bIdx + 1 ||
                        (chessReviewPly === null && bIdx === chessState.historyMoves.length - 1);
                      return (
                        <React.Fragment key={i}>
                          <span className="text-slate-500">{i + 1}.</span>
                          <button
                            onClick={() =>
                              setChessReviewPly(
                                wIdx + 1 >= chessState.historyMoves.length ? null : wIdx + 1
                              )
                            }
                            className={`text-left px-0.5 rounded truncate cursor-pointer ${
                              wActive
                                ? "bg-cyan-500/25 text-cyan-300 font-bold"
                                : "text-slate-200 font-semibold hover:bg-slate-800/80"
                            }`}
                          >
                            {wMove?.san ?? ""}
                          </button>
                          {bMove ? (
                            <button
                              onClick={() =>
                                setChessReviewPly(
                                  bIdx + 1 >= chessState.historyMoves.length ? null : bIdx + 1
                                )
                              }
                              className={`text-left px-0.5 rounded truncate cursor-pointer ${
                                bActive
                                  ? "bg-cyan-500/25 text-cyan-300 font-bold"
                                  : "text-slate-400 hover:bg-slate-800/80"
                              }`}
                            >
                              {bMove.san}
                            </button>
                          ) : (
                            <span />
                          )}
                        </React.Fragment>
                      );
                    }
                  )}
                </div>
              )}
            </div>

            {/* Status + New Game + CPU W/D/L Stats */}
            <div className="flex items-center justify-between gap-1 text-[8.5px] text-slate-400 px-0.5">
              <span className="shrink-0">
                W:<strong className="text-emerald-400">{chessStats.wins}</strong> D:
                <strong className="text-slate-200">{chessStats.draws}</strong> L:
                <strong className="text-red-400">{chessStats.losses}</strong>
              </span>
              <span className="truncate text-right text-cyan-400 font-semibold">
                {chessPremove
                  ? "Premove queued..."
                  : chessCpuThinking
                  ? "Thinking..."
                  : chessState.status}
              </span>
            </div>
            <button
              onClick={() => startNewChessGame()}
              className="w-full py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-md text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
            >
              <RotateCcw size={10} />
              New Game
            </button>
          </div>
        </div>
      ) : (
        /* SUDOKU.COM EXACT 100% REPLICA VIEW */
        <div
          style={{ backgroundColor: sudokuTheme.surfaceBg, color: sudokuTheme.givenText }}
          className="rounded-lg p-2 flex flex-col gap-1.5 shadow-inner border border-slate-300/60"
        >
          {/* Clean 2-Tier Top Bar: Row 1 (Mode + Score/Streak), Row 2 (Difficulty Pills + Utility Icons) */}
          <div
            style={{ borderColor: sudokuTheme.divider }}
            className="flex flex-col gap-1 pb-1 border-b"
          >
            {/* Row 1: Classic/Killer + Score & Streak */}
            <div className="flex items-center justify-between gap-1">
              <div className="flex items-center gap-1">
                <div
                  style={{ backgroundColor: sudokuTheme.controlBg }}
                  className="flex items-center p-0.5 rounded-[4px]"
                >
                  <button
                    onClick={() => startNewSudokuGame(sudokuDifficulty, null, "classic")}
                    style={
                      sudokuMode !== "killer"
                        ? { backgroundColor: sudokuTheme.surfaceBg, color: sudokuTheme.accentText }
                        : { color: sudokuTheme.mutedText }
                    }
                    className="px-1.5 py-0.5 rounded text-[9px] font-bold cursor-pointer transition-colors"
                  >
                    Classic
                  </button>
                  <button
                    onClick={() => startNewSudokuGame(sudokuDifficulty, null, "killer")}
                    style={
                      sudokuMode === "killer"
                        ? { backgroundColor: sudokuTheme.surfaceBg, color: sudokuTheme.accentText }
                        : { color: sudokuTheme.mutedText }
                    }
                    className="px-1.5 py-0.5 rounded text-[9px] font-bold cursor-pointer transition-colors"
                  >
                    Killer
                  </button>
                </div>
                {sudokuMode === "daily" && (
                  <span
                    style={{ backgroundColor: sudokuTheme.pillActiveBg, color: sudokuTheme.accentText }}
                    className="px-1.5 py-0.5 rounded-[4px] text-[9px] font-bold flex items-center gap-1"
                  >
                    <Calendar size={9} />
                    Daily ({sudokuDailyDate}) • {SUDOKU_DIFFICULTIES[sudokuDifficulty].label}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <div
                  className="flex items-center gap-0.5 text-[10px] font-bold"
                  style={{ color: sudokuTheme.scoreText }}
                  title="Current Score"
                >
                  <Trophy size={10} style={{ color: sudokuTheme.accentText }} />
                  <span className="tabular-nums">{sudokuScore}</span>
                </div>
                <div
                  className="flex items-center gap-0.5 text-[10px] font-bold"
                  style={{ color: sudokuTheme.givenText }}
                  title="Win Streak"
                >
                  <Flame size={10} className="text-orange-500" />
                  <span>{sudokuStats[sudokuDifficulty].currentStreak}</span>
                </div>
              </div>
            </div>

            {/* Row 2: 6 Difficulty Pills + 8 Utility Icons */}
            <div className="flex flex-wrap items-center justify-between gap-1">
              <div className="flex items-center gap-0.5">
                {sudokuMode === "daily" ? (
                  <span className="text-[9px] font-medium" style={{ color: sudokuTheme.mutedText }}>
                    Daily Challenge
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
                      className="px-1 py-0.5 rounded-[4px] text-[9px] font-medium transition-colors cursor-pointer"
                    >
                      {SUDOKU_DIFFICULTIES[diff].shortLabel}
                    </button>
                  ))
                )}
              </div>

              <div className="flex items-center gap-0.5 ml-auto">
                <button
                  onClick={() => setSudokuSubView((v) => (v === "daily" ? "board" : "daily"))}
                  style={{
                    backgroundColor: sudokuSubView === "daily" ? sudokuTheme.accentBg : sudokuTheme.controlBg,
                    color: sudokuSubView === "daily" ? "#ffffff" : sudokuTheme.givenText,
                  }}
                  className="p-1 rounded-[4px] relative cursor-pointer transition-colors"
                  title="Daily Challenges"
                  aria-label="Daily Challenges"
                >
                  <Calendar size={10} />
                  {!sudokuDaily.completedDates.includes(getTodayDateKey()) && (
                    <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  )}
                </button>
                <button
                  onClick={() => setSudokuSubView((v) => (v === "awards" ? "board" : "awards"))}
                  style={{
                    backgroundColor: sudokuSubView === "awards" ? sudokuTheme.accentBg : sudokuTheme.controlBg,
                    color: sudokuSubView === "awards" ? "#ffffff" : sudokuTheme.givenText,
                  }}
                  className="p-1 rounded-[4px] cursor-pointer transition-colors"
                  title="Awards & Trophies"
                  aria-label="Awards"
                >
                  <Award size={10} />
                </button>
                <button
                  onClick={() => setSudokuSubView((v) => (v === "stats" ? "board" : "stats"))}
                  style={{
                    backgroundColor: sudokuSubView === "stats" ? sudokuTheme.accentBg : sudokuTheme.controlBg,
                    color: sudokuSubView === "stats" ? "#ffffff" : sudokuTheme.givenText,
                  }}
                  className="p-1 rounded-[4px] cursor-pointer transition-colors"
                  title="Statistics"
                  aria-label="Statistics"
                >
                  <BarChart3 size={10} />
                </button>
                <button
                  onClick={() => setSudokuSubView((v) => (v === "rules" ? "board" : "rules"))}
                  style={{
                    backgroundColor: sudokuSubView === "rules" ? sudokuTheme.accentBg : sudokuTheme.controlBg,
                    color: sudokuSubView === "rules" ? "#ffffff" : sudokuTheme.givenText,
                  }}
                  className="p-1 rounded-[4px] cursor-pointer transition-colors"
                  title="Rules & Tips"
                  aria-label="Rules"
                >
                  <HelpCircle size={10} />
                </button>
                <button
                  onClick={() => setSudokuSubView((v) => (v === "solver" ? "board" : "solver"))}
                  style={{
                    backgroundColor: sudokuSubView === "solver" ? sudokuTheme.accentBg : sudokuTheme.controlBg,
                    color: sudokuSubView === "solver" ? "#ffffff" : sudokuTheme.givenText,
                  }}
                  className="p-1 rounded-[4px] cursor-pointer transition-colors"
                  title="Sudoku Solver"
                  aria-label="Sudoku Solver"
                >
                  <Cpu size={10} />
                </button>
                <button
                  onClick={() =>
                    printSudokuSheet(sudokuPuzzleState, sudokuDifficulty, sudokuMode, sudokuCages)
                  }
                  style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }}
                  className="p-1 rounded-[4px] cursor-pointer transition-colors"
                  title="Print Puzzle"
                  aria-label="Print Puzzle"
                >
                  <Printer size={10} />
                </button>
                <button
                  onClick={() => updateSudokuSetting("soundEnabled", !sudokuSettings.soundEnabled)}
                  style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }}
                  className="p-1 rounded-[4px] cursor-pointer transition-colors"
                  title={sudokuSettings.soundEnabled ? "Mute Sound" : "Enable Sound"}
                  aria-label="Toggle Sound"
                >
                  {sudokuSettings.soundEnabled ? <Volume2 size={10} /> : <VolumeX size={10} />}
                </button>
                <button
                  onClick={() => setSudokuSubView((v) => (v === "settings" ? "board" : "settings"))}
                  style={{
                    backgroundColor: sudokuSubView === "settings" ? sudokuTheme.accentBg : sudokuTheme.controlBg,
                    color: sudokuSubView === "settings" ? "#ffffff" : sudokuTheme.givenText,
                  }}
                  className="p-1 rounded-[4px] cursor-pointer transition-colors"
                  title="Settings & Themes"
                  aria-label="Sudoku Settings"
                >
                  <Settings size={10} />
                </button>
              </div>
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
          ) : sudokuSubView === "awards" ? (
            /* SUB-VIEW: MONTHLY AWARDS & ACHIEVEMENT TROPHIES */
            <div className="flex flex-col gap-2.5 py-1">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold flex items-center gap-1.5">
                  <Award size={14} style={{ color: sudokuTheme.accentText }} />
                  Awards & Monthly Trophies
                </h4>
                <button
                  onClick={() => setSudokuSubView("board")}
                  style={{ backgroundColor: sudokuTheme.controlBg }}
                  className="px-2.5 py-1 rounded-[5px] text-[10px] font-bold cursor-pointer"
                >
                  Back to Board
                </button>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
                {Array.from({ length: 12 }, (_, mIdx) => {
                  const monthStr = String(mIdx + 1).padStart(2, "0");
                  const year = new Date().getFullYear();
                  const prefix = `${year}-${monthStr}-`;
                  const count = sudokuDaily.completedDates.filter((d) => d.startsWith(prefix)).length;
                  const daysInMonth = new Date(year, mIdx + 1, 0).getDate();
                  const tier = count >= daysInMonth ? "Gold" : count >= 10 ? "Silver" : count >= 1 ? "Bronze" : null;
                  const label = new Date(year, mIdx, 1).toLocaleString("en-US", { month: "short" });
                  return (
                    <div
                      key={mIdx}
                      style={{
                        backgroundColor: tier ? sudokuTheme.pillActiveBg : sudokuTheme.controlBg,
                        opacity: tier ? 1 : 0.55,
                      }}
                      className="rounded-lg p-1.5 flex flex-col items-center text-center gap-0.5"
                    >
                      <Trophy
                        size={14}
                        style={{
                          color:
                            tier === "Gold"
                              ? "#eab308"
                              : tier === "Silver"
                              ? "#64748b"
                              : tier === "Bronze"
                              ? "#d97706"
                              : sudokuTheme.mutedText,
                        }}
                      />
                      <span className="text-[9px] font-bold">{label}</span>
                      <span className="text-[8px]" style={{ color: sudokuTheme.mutedText }}>
                        {count}/{daysInMonth}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {SUDOKU_ACHIEVEMENTS.map((ach) => {
                  const unlocked = sudokuAwards.unlockedIds.includes(ach.id);
                  return (
                    <div
                      key={ach.id}
                      style={{
                        backgroundColor: unlocked ? sudokuTheme.pillActiveBg : sudokuTheme.controlBg,
                        opacity: unlocked ? 1 : 0.6,
                      }}
                      className="rounded-lg p-2 flex items-center gap-2"
                    >
                      <Award
                        size={14}
                        style={{ color: unlocked ? sudokuTheme.accentText : sudokuTheme.mutedText }}
                        className="shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold truncate">{ach.title}</div>
                        <div className="text-[9px] truncate" style={{ color: sudokuTheme.mutedText }}>
                          {ach.description}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : sudokuSubView === "rules" ? (
            /* SUB-VIEW: RULES, CONTROLS & STRATEGY GUIDE */
            <div className="flex flex-col gap-2 py-1">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold flex items-center gap-1.5">
                  <BookOpen size={14} style={{ color: sudokuTheme.accentText }} />
                  Rules & Solving Guide
                </h4>
                <button
                  onClick={() => setSudokuSubView("board")}
                  style={{ backgroundColor: sudokuTheme.controlBg }}
                  className="px-2.5 py-1 rounded-[5px] text-[10px] font-bold cursor-pointer"
                >
                  Back to Board
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[10px]">
                <div style={{ backgroundColor: sudokuTheme.controlBg }} className="p-2.5 rounded-lg space-y-1">
                  <div className="font-bold" style={{ color: sudokuTheme.accentText }}>
                    Classic Sudoku Rules
                  </div>
                  <p style={{ color: sudokuTheme.mutedText }}>
                    Fill every 9×9 cell with digits 1–9 so each row, column, and 3×3 block contains every digit once.
                  </p>
                </div>
                <div style={{ backgroundColor: sudokuTheme.controlBg }} className="p-2.5 rounded-lg space-y-1">
                  <div className="font-bold" style={{ color: sudokuTheme.accentText }}>
                    Killer Sudoku Rules
                  </div>
                  <p style={{ color: sudokuTheme.mutedText }}>
                    Follow all Classic rules, plus digits inside each dashed cage must be unique and add up to the corner sum.
                  </p>
                </div>
                <div style={{ backgroundColor: sudokuTheme.controlBg }} className="p-2.5 rounded-lg space-y-1">
                  <div className="font-bold" style={{ color: sudokuTheme.accentText }}>
                    Keyboard Shortcuts
                  </div>
                  <p style={{ color: sudokuTheme.mutedText }}>
                    Arrows: Move • 1–9: Fill/Note • Backspace: Erase • N: Notes • Z: Undo • H: Smart Hint • P: Pause
                  </p>
                </div>
                <div style={{ backgroundColor: sudokuTheme.controlBg }} className="p-2.5 rounded-lg space-y-1">
                  <div className="font-bold" style={{ color: sudokuTheme.accentText }}>
                    Pro Techniques
                  </div>
                  <p style={{ color: sudokuTheme.mutedText }}>
                    Use Notes (or Auto Notes) + Fast Mode to spot Last Remaining Cells and Hidden Singles quickly.
                  </p>
                </div>
              </div>
            </div>
          ) : sudokuSubView === "solver" ? (
            /* SUB-VIEW: INTERACTIVE SUDOKU SOLVER */
            <div className="flex flex-col gap-2 py-1">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold flex items-center gap-1.5">
                  <Cpu size={14} style={{ color: sudokuTheme.accentText }} />
                  Sudoku Solver
                </h4>
                <button
                  onClick={() => setSudokuSubView("board")}
                  style={{ backgroundColor: sudokuTheme.controlBg }}
                  className="px-2.5 py-1 rounded-[5px] text-[10px] font-bold cursor-pointer"
                >
                  Back to Board
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_144px] gap-2 items-start">
                <div
                  style={{ borderColor: sudokuTheme.borderOuter, backgroundColor: sudokuTheme.surfaceBg }}
                  className="border-2 select-none"
                >
                  <div className="grid grid-cols-9 gap-0">
                    {solverBoard.map((row, rIdx) =>
                      row.map((val, cIdx) => {
                        const isSel = Boolean(
                          solverSelected && solverSelected[0] === rIdx && solverSelected[1] === cIdx
                        );
                        const isClue = solverClues[rIdx]?.[cIdx] !== 0;
                        const conflicts = checkSudokuConflicts(solverBoard);
                        const isErr = conflicts.has(`${rIdx}-${cIdx}`);
                        return (
                          <div
                            key={`${rIdx}-${cIdx}`}
                            onClick={() => setSolverSelected([rIdx, cIdx])}
                            style={{
                              backgroundColor: isSel
                                ? sudokuTheme.selectedBg
                                : isErr
                                ? sudokuTheme.errorBg
                                : sudokuTheme.cellBg,
                              color: isErr
                                ? sudokuTheme.errorText
                                : isClue
                                ? sudokuTheme.givenText
                                : sudokuTheme.userText,
                              borderRightWidth: cIdx === 8 ? 0 : cIdx % 3 === 2 ? 2 : 1,
                              borderBottomWidth: rIdx === 8 ? 0 : rIdx % 3 === 2 ? 2 : 1,
                              borderRightColor:
                                cIdx % 3 === 2 ? sudokuTheme.borderOuter : sudokuTheme.borderInner,
                              borderBottomColor:
                                rIdx % 3 === 2 ? sudokuTheme.borderOuter : sudokuTheme.borderInner,
                            }}
                            className="aspect-square flex items-center justify-center text-[13px] sm:text-sm font-medium cursor-pointer"
                          >
                            {val !== 0 ? val : ""}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="grid grid-cols-9 sm:grid-cols-3 gap-1">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                      <button
                        key={num}
                        onClick={() => {
                          if (!solverSelected) return;
                          const [sr, sc] = solverSelected;
                          setSolverBoard((prev) => {
                            const next = cloneSudokuBoard(prev);
                            next[sr][sc] = num;
                            return next;
                          });
                          setSolverClues((prev) => {
                            const next = cloneSudokuBoard(prev);
                            next[sr][sc] = num;
                            return next;
                          });
                        }}
                        style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.accentText }}
                        className="h-7 sm:h-8 rounded-[4px] text-sm font-medium cursor-pointer"
                      >
                        {num}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-[10px] font-bold">
                    <button
                      onClick={() => {
                        const res = solveCustomSudoku(solverBoard);
                        if (res.status === "invalid") setSolverMessage("Conflict detected on board.");
                        else if (res.status === "unsolvable") setSolverMessage("No valid solution exists.");
                        else if (res.status === "multiple") setSolverMessage("Valid, but has multiple solutions.");
                        else setSolverMessage("Valid puzzle with a unique solution!");
                      }}
                      style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }}
                      className="py-1.5 rounded-[5px] cursor-pointer"
                    >
                      Validate
                    </button>
                    <button
                      onClick={() => {
                        const res = solveCustomSudoku(solverBoard);
                        if (!res.solution) {
                          setSolverMessage(
                            res.status === "invalid" ? "Fix conflicts first." : "Puzzle is unsolvable."
                          );
                          return;
                        }
                        const hint = findSmartSudokuHint(solverBoard, solverClues, res.solution, solverSelected);
                        if (!hint) {
                          setSolverMessage("Board is already solved.");
                          return;
                        }
                        setSolverBoard((prev) => {
                          const next = cloneSudokuBoard(prev);
                          next[hint.cell[0]][hint.cell[1]] = hint.value;
                          return next;
                        });
                        setSolverSelected(hint.cell);
                        setSolverMessage(`${hint.technique}: ${hint.explanation}`);
                      }}
                      style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.accentText }}
                      className="py-1.5 rounded-[5px] cursor-pointer"
                    >
                      Step
                    </button>
                    <button
                      onClick={() => {
                        const res = solveCustomSudoku(solverBoard);
                        if (!res.solution) {
                          setSolverMessage(
                            res.status === "invalid" ? "Conflict on board." : "Unsolvable puzzle."
                          );
                          return;
                        }
                        setSolverBoard(res.solution);
                        setSolverMessage(
                          res.status === "unique" ? "Solved (unique solution)!" : "Solved (one of multiple)."
                        );
                      }}
                      style={{ backgroundColor: sudokuTheme.ctaBg, color: "#ffffff" }}
                      className="py-1.5 rounded-[5px] cursor-pointer"
                    >
                      Solve All
                    </button>
                    <button
                      onClick={() => {
                        const empty = Array.from({ length: 9 }, () => Array(9).fill(0));
                        setSolverBoard(empty);
                        setSolverClues(cloneSudokuBoard(empty));
                        setSolverMessage("Cleared. Enter custom clues.");
                      }}
                      style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.errorText }}
                      className="py-1.5 rounded-[5px] cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      const res = solveCustomSudoku(solverClues);
                      if (!res.solution) {
                        setSolverMessage("Enter a solvable puzzle before loading.");
                        return;
                      }
                      setSudokuMode("classic");
                      setSudokuDailyDate(null);
                      setSudokuCages([]);
                      setSudokuPuzzleState(cloneSudokuBoard(solverClues));
                      setSudokuSolutionState(res.solution);
                      setSudokuBoard(cloneSudokuBoard(solverClues));
                      setSudokuNotes(createEmptyNotesGrid());
                      setSudokuHistory([]);
                      setSudokuSelected([0, 0]);
                      setSudokuConflicts(new Set());
                      setSudokuWinner(false);
                      setSudokuMistakes(0);
                      setSudokuHintsLeft(3);
                      setSudokuScore(0);
                      setSudokuScoredCells(new Set());
                      setSudokuElapsed(0);
                      setSudokuPaused(false);
                      setSudokuGameOver(false);
                      setSudokuSubView("board");
                      setSudokuStatus("Custom puzzle loaded!");
                    }}
                    style={{ backgroundColor: sudokuTheme.accentBg, color: "#ffffff" }}
                    className="w-full py-1.5 rounded-[5px] text-[10px] font-bold cursor-pointer"
                  >
                    Play This Puzzle
                  </button>

                  <p className="text-[9px] text-center leading-tight" style={{ color: sudokuTheme.mutedText }}>
                    {solverMessage}
                  </p>
                </div>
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
                    ["showRemainingCount", "Show Remaining Counts"],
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
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_144px] gap-2 items-start">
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
                      const cage = sudokuMode === "killer" ? sudokuCageLookup[rIdx]?.[cIdx] ?? null : null;
                      const isCageTopLeft = Boolean(
                        cage && cage.topLeft[0] === rIdx && cage.topLeft[1] === cIdx
                      );
                      const cageTop = Boolean(
                        cage && (rIdx === 0 || sudokuCageLookup[rIdx - 1]?.[cIdx]?.id !== cage.id)
                      );
                      const cageBottom = Boolean(
                        cage && (rIdx === 8 || sudokuCageLookup[rIdx + 1]?.[cIdx]?.id !== cage.id)
                      );
                      const cageLeft = Boolean(
                        cage && (cIdx === 0 || sudokuCageLookup[rIdx]?.[cIdx - 1]?.id !== cage.id)
                      );
                      const cageRight = Boolean(
                        cage && (cIdx === 8 || sudokuCageLookup[rIdx]?.[cIdx + 1]?.id !== cage.id)
                      );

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
                          className={`aspect-square flex items-center justify-center relative text-[13px] sm:text-[15px] leading-none cursor-pointer transition-colors ${
                            isFlashing ? "animate-pulse" : ""
                          } ${isHintTarget ? "ring-2 ring-inset ring-[#325aaf] font-bold" : ""}`}
                        >
                          {cage && (
                            <div
                              style={{
                                borderTop: cageTop ? `1px dashed ${sudokuTheme.mutedText}` : "none",
                                borderBottom: cageBottom ? `1px dashed ${sudokuTheme.mutedText}` : "none",
                                borderLeft: cageLeft ? `1px dashed ${sudokuTheme.mutedText}` : "none",
                                borderRight: cageRight ? `1px dashed ${sudokuTheme.mutedText}` : "none",
                              }}
                              className="absolute inset-[2px] pointer-events-none opacity-75"
                            />
                          )}
                          {isCageTopLeft && cage && (
                            <span
                              style={{ color: sudokuTheme.givenText }}
                              className="absolute top-[2px] left-[3px] text-[7px] font-bold leading-none pointer-events-none"
                            >
                              {cage.sum}
                            </span>
                          )}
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
                                    className={`flex items-center justify-center text-[6px] ${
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
                    <div className="flex items-center gap-1.5 mt-1">
                      <button
                        onClick={() => startNewSudokuGame()}
                        style={{ backgroundColor: sudokuTheme.ctaBg }}
                        className="px-4 py-1.5 text-white rounded-[5px] text-[11px] font-medium cursor-pointer"
                      >
                        New Game
                      </button>
                      <button
                        onClick={handleShareSudokuResult}
                        style={{
                          backgroundColor: sudokuTheme.controlBg,
                          color: sudokuTheme.givenText,
                        }}
                        className="px-3 py-1.5 rounded-[5px] text-[11px] font-medium cursor-pointer flex items-center gap-1"
                      >
                        {sudokuResultCopied ? <Check size={11} /> : <Copy size={11} />}
                        {sudokuResultCopied ? "Copied" : "Share"}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Sudoku.com Controls Column */}
              <div className="flex flex-col gap-1.5">
                {/* Sudoku.com .game_statistics Row: Mistakes on left, Time + Pause on right */}
                <div className="flex items-center justify-between px-0.5">
                  <div className="flex flex-col leading-tight">
                    <span className="text-[9px] font-medium" style={{ color: sudokuTheme.mutedText }}>
                      Mistakes
                    </span>
                    <span
                      className="text-[11px] font-medium tabular-nums"
                      style={{
                        color: sudokuMistakes > 0 ? sudokuTheme.errorText : sudokuTheme.mutedText,
                      }}
                    >
                      {sudokuSettings.mistakeLimitEnabled ? `${sudokuMistakes}/3` : `${sudokuMistakes}/∞`}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="flex flex-col items-end leading-tight">
                      <span className="text-[9px] font-medium" style={{ color: sudokuTheme.mutedText }}>
                        Time
                      </span>
                      <span className="text-[11px] font-medium tabular-nums" style={{ color: sudokuTheme.mutedText }}>
                        {formatSudokuTime(sudokuElapsed)}
                      </span>
                    </div>
                    <button
                      onClick={() => setSudokuPaused((p) => !p)}
                      disabled={sudokuWinner || sudokuGameOver}
                      style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }}
                      className="w-6 h-6 rounded-full flex items-center justify-center disabled:opacity-40 cursor-pointer"
                      title={sudokuPaused ? "Resume (P)" : "Pause (P)"}
                      aria-label={sudokuPaused ? "Resume Sudoku" : "Pause Sudoku"}
                    >
                      {sudokuPaused ? <Play size={10} fill="currentColor" /> : <Pause size={10} fill="currentColor" />}
                    </button>
                  </div>
                </div>

                {/* 4 Circular Action Buttons */}
                <div className="grid grid-cols-4 gap-1">
                  <button
                    onClick={handleSudokuUndo}
                    disabled={sudokuHistory.length === 0 || sudokuWinner || sudokuGameOver || sudokuPaused}
                    className="flex flex-col items-center gap-0.5 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    title="Undo (Z)"
                  >
                    <span
                      style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }}
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors"
                    >
                      <Undo2 size={13} />
                    </span>
                    <span className="text-[8px] font-medium" style={{ color: sudokuTheme.mutedText }}>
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
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors"
                    >
                      <Eraser size={13} />
                    </span>
                    <span className="text-[8px] font-medium" style={{ color: sudokuTheme.mutedText }}>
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
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors relative"
                    >
                      <Pencil size={13} />
                      <span
                        style={{
                          backgroundColor: sudokuNotesMode ? sudokuTheme.accentBg : "#94a3b7",
                        }}
                        className="absolute -top-1 -right-1 px-1 py-[1px] rounded-full text-[6px] font-bold leading-none text-white border border-white"
                      >
                        {sudokuNotesMode ? "ON" : "OFF"}
                      </span>
                    </span>
                    <span className="text-[8px] font-medium" style={{ color: sudokuTheme.mutedText }}>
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
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors relative"
                    >
                      <Lightbulb size={13} />
                      <span
                        style={{ backgroundColor: sudokuTheme.accentBg }}
                        className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full text-white text-[7px] font-bold flex items-center justify-center border border-white"
                      >
                        {sudokuHintsLeft}
                      </span>
                    </span>
                    <span className="text-[8px] font-medium" style={{ color: sudokuTheme.mutedText }}>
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
                    className="border rounded-[4px] p-2 flex flex-col gap-1.5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold" style={{ color: sudokuTheme.givenText }}>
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
                        <X size={11} />
                      </button>
                    </div>
                    <p className="text-[9px] leading-snug min-h-[34px]" style={{ color: sudokuTheme.mutedText }}>
                      {sudokuActiveHint.steps[sudokuHintStep]}
                    </p>
                    <div className="flex items-center justify-between pt-0.5">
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
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setSudokuHintStep((s) => Math.max(0, s - 1))}
                          disabled={sudokuHintStep === 0}
                          style={{ backgroundColor: "#f3f6fa", color: sudokuTheme.givenText }}
                          className="w-6 h-6 rounded-full flex items-center justify-center disabled:opacity-40 cursor-pointer"
                          aria-label="Previous Hint Step"
                        >
                          <ChevronLeft size={12} />
                        </button>
                        {sudokuHintStep < sudokuActiveHint.steps.length - 1 ? (
                          <button
                            onClick={() =>
                              setSudokuHintStep((s) =>
                                Math.min(sudokuActiveHint.steps.length - 1, s + 1)
                              )
                            }
                            style={{ backgroundColor: "#f3f6fa", color: sudokuTheme.givenText }}
                            className="w-6 h-6 rounded-full flex items-center justify-center cursor-pointer"
                            aria-label="Next Hint Step"
                          >
                            <ChevronRight size={12} />
                          </button>
                        ) : (
                          <button
                            onClick={applyActiveSudokuHint}
                            style={{ backgroundColor: sudokuTheme.accentBg }}
                            className="w-6 h-6 rounded-full text-white flex items-center justify-center cursor-pointer"
                            aria-label="Apply Hint"
                            title="Apply Hint"
                          >
                            <Check size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Number Pad: 1x9 row on mobile (<640px), 3x3 grid on desktop (>=640px) */
                  <div className="grid grid-cols-9 sm:grid-cols-3 gap-1">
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
                          className={`h-7 sm:h-8 rounded-[4px] flex items-center justify-center leading-none transition-all cursor-pointer disabled:cursor-not-allowed relative ${
                            isCompleted ? "opacity-40" : "disabled:opacity-55"
                          }`}
                        >
                          {isCompleted ? (
                            <Check size={13} style={{ color: "#94a3b7" }} />
                          ) : (
                            <>
                              <span className="text-sm sm:text-base font-normal">{num}</span>
                              {sudokuSettings.showRemainingCount && (
                                <span
                                  style={{
                                    color: isFastSelected ? "rgba(255,255,255,0.85)" : sudokuTheme.mutedText,
                                  }}
                                  className="absolute top-0.5 right-1 text-[7px] font-bold leading-none tabular-nums pointer-events-none"
                                >
                                  {remaining}
                                </span>
                              )}
                            </>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Fast Mode & Auto-Notes Helpers */}
                <div className="grid grid-cols-2 gap-1">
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
                    className="py-0.5 px-1.5 rounded-[4px] text-[8px] font-semibold flex items-center justify-center gap-0.5 transition-colors cursor-pointer disabled:opacity-40"
                    title="Fast Mode: Pick a number first, then tap cells"
                  >
                    <Zap size={9} />
                    Fast {sudokuFastMode ? "ON" : "OFF"}
                  </button>
                  <button
                    onClick={handleSudokuAutoNotes}
                    disabled={sudokuWinner || sudokuGameOver || sudokuPaused}
                    style={{ backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }}
                    className="py-0.5 px-1.5 rounded-[4px] text-[8px] font-semibold flex items-center justify-center gap-0.5 transition-colors cursor-pointer disabled:opacity-40"
                    title="Auto-fill valid pencil candidates"
                  >
                    <Sparkles size={9} />
                    Auto Notes
                  </button>
                </div>

                {/* Primary #5a7bc0 New Game CTA (with Select Game Mode Popover) */}
                <div className="relative">
                  <button
                    onClick={() => setSudokuShowNewMenu((v) => !v)}
                    style={{ backgroundColor: sudokuTheme.ctaBg }}
                    className="w-full py-1.5 text-white rounded-[4px] text-[11px] font-medium shadow-sm transition-opacity hover:opacity-95 cursor-pointer"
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
                      <div className="grid grid-cols-2 gap-1 pb-1">
                        <button
                          onClick={() => startNewSudokuGame(sudokuDifficulty, null, "classic")}
                          style={
                            sudokuMode !== "killer"
                              ? { backgroundColor: sudokuTheme.accentBg, color: "#ffffff" }
                              : { backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }
                          }
                          className="py-1 rounded-[5px] text-[10px] font-bold cursor-pointer"
                        >
                          Classic
                        </button>
                        <button
                          onClick={() => startNewSudokuGame(sudokuDifficulty, null, "killer")}
                          style={
                            sudokuMode === "killer"
                              ? { backgroundColor: sudokuTheme.accentBg, color: "#ffffff" }
                              : { backgroundColor: sudokuTheme.controlBg, color: sudokuTheme.givenText }
                          }
                          className="py-1 rounded-[5px] text-[10px] font-bold cursor-pointer"
                        >
                          Killer
                        </button>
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

                {/* Compact Status Line (shows Killer cage combinations on cage select) */}
                <div
                  className="text-[9px] text-center leading-tight px-1 min-h-[12px] truncate"
                  style={{
                    color:
                      sudokuActiveHint || sudokuSelectedCageText
                        ? sudokuTheme.accentText
                        : sudokuTheme.mutedText,
                  }}
                  title={!sudokuActiveHint && sudokuSelectedCageText ? sudokuSelectedCageText : sudokuStatus}
                >
                  {!sudokuActiveHint && sudokuSelectedCageText ? sudokuSelectedCageText : sudokuStatus}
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
