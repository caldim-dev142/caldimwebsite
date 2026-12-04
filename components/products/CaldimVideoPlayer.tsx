"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  PictureInPicture2,
  Settings,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

const REMOTE_CDN_BASE = "https://caldimproducts.com";
const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;
const CONTROLS_IDLE_MS = 2800;

export interface CaldimVideoPlayerProps {
  productId: string;
  productName: string;
  category?: string;
  videoUrl?: string;
  posterSrc: string;
  posterAlt: string;
  isDark?: boolean;
  priorityPoster?: boolean;
  autoPlayWhenVisible?: boolean;
  aspectClassName?: string;
  className?: string;
}

function formatPlaybackTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const hrs = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function resolveVideoSources(productId: string, rawVideoUrl?: string): string[] {
  if (!rawVideoUrl || !rawVideoUrl.trim()) return [];

  const cleanVideoUrl = rawVideoUrl.startsWith("/var/www/Expo-Page/public")
    ? rawVideoUrl.replace("/var/www/Expo-Page/public", "")
    : rawVideoUrl;

  const remoteVideoUrl = cleanVideoUrl.startsWith("http")
    ? cleanVideoUrl
    : `${REMOTE_CDN_BASE}${encodeURI(
        cleanVideoUrl.startsWith("/") ? cleanVideoUrl : `/${cleanVideoUrl}`
      )}`;

  const localVideoUrl = cleanVideoUrl.startsWith("http")
    ? ""
    : encodeURI(cleanVideoUrl.startsWith("/") ? cleanVideoUrl : `/${cleanVideoUrl}`);

  const sources: string[] = [];
  if (remoteVideoUrl) sources.push(remoteVideoUrl);
  sources.push(`/api/videos/${productId}`);
  if (localVideoUrl && !sources.includes(localVideoUrl)) {
    sources.push(localVideoUrl);
  }
  return sources;
}

export const CaldimVideoPlayer: React.FC<CaldimVideoPlayerProps> = ({
  productId,
  productName,
  category,
  videoUrl,
  posterSrc,
  posterAlt,
  isDark = false,
  priorityPoster = false,
  autoPlayWhenVisible = true,
  aspectClassName = "aspect-video sm:aspect-[16/10]",
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const failedSourcesCountRef = useRef<number>(0);

  const sources = resolveVideoSources(productId, videoUrl);
  const hasVideoSource = sources.length > 0;

  const [isNearby, setIsNearby] = useState<boolean>(priorityPoster);
  const [isVideoReady, setIsVideoReady] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<boolean>(false);

  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [bufferedEnd, setBufferedEnd] = useState<number>(0);

  const [volume, setVolume] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);

  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isPipSupported, setIsPipSupported] = useState<boolean>(false);
  const [isPipActive, setIsPipActive] = useState<boolean>(false);

  const [showControls, setShowControls] = useState<boolean>(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isVolumeOpen, setIsVolumeOpen] = useState<boolean>(false);
  const [isSeeking, setIsSeeking] = useState<boolean>(false);
  const [hoverPercent, setHoverPercent] = useState<number | null>(null);
  const [seekFeedback, setSeekFeedback] = useState<string | null>(null);
  const [sourceKey, setSourceKey] = useState<number>(0);

  const clearIdleTimer = useCallback(() => {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }, []);

  const scheduleHideControls = useCallback(() => {
    clearIdleTimer();
    if (!isPlaying || isSettingsOpen || isSeeking || isVolumeOpen) return;
    idleTimerRef.current = setTimeout(() => {
      setShowControls(false);
    }, CONTROLS_IDLE_MS);
  }, [clearIdleTimer, isPlaying, isSettingsOpen, isSeeking, isVolumeOpen]);

  const revealControls = useCallback(() => {
    setShowControls(true);
    scheduleHideControls();
  }, [scheduleHideControls]);

  const triggerFeedback = useCallback((label: string) => {
    setSeekFeedback(label);
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => {
      setSeekFeedback(null);
    }, 650);
  }, []);

  // Detect Picture-in-Picture support safely on client mount
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const video = videoRef.current as (HTMLVideoElement & {
        requestPictureInPicture?: () => Promise<PictureInPictureWindow>;
      }) | null;
      const supported = Boolean(
        typeof document !== "undefined" &&
          document.pictureInPictureEnabled &&
          video &&
          typeof video.requestPictureInPicture === "function"
      );
      setIsPipSupported(supported);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [hasVideoSource, sourceKey]);

  // Intersection observer for viewport proximity preloading & muted autoplay
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !hasVideoSource) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsNearby(entry.isIntersecting);
      },
      { rootMargin: "300px 0px 300px 0px", threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasVideoSource]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasVideoSource || videoError) return;

    if (autoPlayWhenVisible && isNearby) {
      video.muted = isMuted;
      if (isMuted) video.defaultMuted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          if (err?.name !== "AbortError") {
            console.warn(`Playback deferred for ${productId}:`, err?.message);
          }
        });
      }
    } else if (!isNearby && !video.paused && !isFullscreen && !isPipActive) {
      video.pause();
    }
  }, [
    autoPlayWhenVisible,
    isNearby,
    hasVideoSource,
    videoError,
    isMuted,
    productId,
    isFullscreen,
    isPipActive,
  ]);

  // Keep hide timer synced with playback & menus
  useEffect(() => {
    scheduleHideControls();
    return () => clearIdleTimer();
  }, [scheduleHideControls, clearIdleTimer]);

  // Cleanup feedback timer
  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  // Sync fullscreen events (including Escape key exit)
  useEffect(() => {
    const handleFullscreenChange = () => {
      const fsEl =
        document.fullscreenElement ||
        (document as Document & { webkitFullscreenElement?: Element | null })
          .webkitFullscreenElement;
      const active = fsEl === containerRef.current;
      setIsFullscreen(active);
      setShowControls(true);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
    };
  }, []);

  // Sync Picture-in-Picture events
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onEnterPip = () => setIsPipActive(true);
    const onLeavePip = () => setIsPipActive(false);
    video.addEventListener("enterpictureinpicture", onEnterPip);
    video.addEventListener("leavepictureinpicture", onLeavePip);
    return () => {
      video.removeEventListener("enterpictureinpicture", onEnterPip);
      video.removeEventListener("leavepictureinpicture", onLeavePip);
    };
  }, [sourceKey]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video || videoError) return;
    revealControls();
    if (video.paused || video.ended) {
      video.play().catch(() => {});
      triggerFeedback("Playing");
    } else {
      video.pause();
      triggerFeedback("Paused");
    }
  }, [videoError, revealControls, triggerFeedback]);

  const seekBy = useCallback(
    (deltaSeconds: number) => {
      const video = videoRef.current;
      if (!video || videoError) return;
      revealControls();
      const targetDur = Number.isFinite(video.duration) ? video.duration : duration;
      const nextTime = Math.min(
        Math.max(0, video.currentTime + deltaSeconds),
        targetDur || Infinity
      );
      video.currentTime = nextTime;
      setCurrentTime(nextTime);
      triggerFeedback(deltaSeconds > 0 ? `+${deltaSeconds}s` : `${deltaSeconds}s`);
    },
    [videoError, duration, revealControls, triggerFeedback]
  );

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    revealControls();
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.volume === 0) {
      video.volume = 0.7;
      setVolume(0.7);
    }
    triggerFeedback(nextMuted ? "Muted" : "Unmuted");
  }, [revealControls, triggerFeedback]);

  const handleVolumeChange = useCallback(
    (nextVol: number) => {
      const video = videoRef.current;
      if (!video) return;
      const clamped = Math.min(1, Math.max(0, nextVol));
      video.volume = clamped;
      setVolume(clamped);
      const nextMuted = clamped === 0;
      video.muted = nextMuted;
      setIsMuted(nextMuted);
      revealControls();
    },
    [revealControls]
  );

  const handleSpeedSelect = (speed: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = speed;
    setPlaybackRate(speed);
    setIsSettingsOpen(false);
    revealControls();
    triggerFeedback(`${speed}x`);
  };

  const toggleFullscreen = useCallback(async () => {
    const container = containerRef.current as (HTMLDivElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    }) | null;
    const video = videoRef.current as (HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
    }) | null;
    if (!container) return;

    revealControls();

    try {
      const fsEl =
        document.fullscreenElement ||
        (document as Document & { webkitFullscreenElement?: Element | null })
          .webkitFullscreenElement;

      if (fsEl) {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (
          (document as Document & { webkitExitFullscreen?: () => Promise<void> })
            .webkitExitFullscreen
        ) {
          await (
            document as Document & { webkitExitFullscreen: () => Promise<void> }
          ).webkitExitFullscreen();
        }
      } else if (container.requestFullscreen) {
        await container.requestFullscreen();
      } else if (container.webkitRequestFullscreen) {
        await container.webkitRequestFullscreen();
      } else if (video && typeof video.webkitEnterFullscreen === "function") {
        // Mobile Safari fallback for native fullscreen
        video.webkitEnterFullscreen();
      }
    } catch (err) {
      console.warn("Fullscreen toggle blocked:", err);
    }
  }, [revealControls]);

  const togglePip = useCallback(async () => {
    const video = videoRef.current as (HTMLVideoElement & {
      requestPictureInPicture?: () => Promise<PictureInPictureWindow>;
    }) | null;
    if (!video || !isPipSupported) return;
    revealControls();

    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else if (video.requestPictureInPicture) {
        await video.requestPictureInPicture();
      }
    } catch (err) {
      console.warn("Picture-in-Picture unavailable:", err);
    }
  }, [isPipSupported, revealControls]);

  const updateSeekFromClientX = useCallback(
    (clientX: number) => {
      const bar = progressBarRef.current;
      const video = videoRef.current;
      if (!bar || !video || !duration) return;
      const rect = bar.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const nextTime = ratio * duration;
      video.currentTime = nextTime;
      setCurrentTime(nextTime);
    },
    [duration]
  );

  const handleProgressPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsSeeking(true);
    updateSeekFromClientX(e.clientX);
    revealControls();
  };

  const handleProgressPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    setHoverPercent(ratio * 100);
    if (isSeeking) {
      updateSeekFromClientX(e.clientX);
    }
  };

  const handleProgressPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isSeeking) {
      updateSeekFromClientX(e.clientX);
      setIsSeeking(false);
    }
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    scheduleHideControls();
  };

  // Keyboard shortcuts strictly scoped to player focus / fullscreen & never interfering with page inputs
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable)
    ) {
      return;
    }

    const key = e.key.toLowerCase();
    if (e.code === "Space" || key === " ") {
      // If a control button has explicit focus, let Space operate that button cleanly except on the container
      if (target && target.tagName === "BUTTON") return;
      e.preventDefault();
      togglePlay();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      seekBy(-5);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      seekBy(5);
    } else if (key === "m") {
      e.preventDefault();
      toggleMute();
    } else if (key === "f") {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.key === "Escape" && isSettingsOpen) {
      setIsSettingsOpen(false);
    }
  };

  const handleSourceError = () => {
    failedSourcesCountRef.current += 1;
    if (failedSourcesCountRef.current >= sources.length) {
      setVideoError(true);
      setIsVideoReady(false);
      setIsBuffering(false);
    }
  };

  const handleRetryVideo = (e: React.MouseEvent) => {
    e.stopPropagation();
    failedSourcesCountRef.current = 0;
    setVideoError(false);
    setIsBuffering(true);
    setSourceKey((k) => k + 1);
  };

  const handleVideoSurfaceClick = () => {
    if (isSettingsOpen) {
      setIsSettingsOpen(false);
      return;
    }
    // Mobile touch or first reveal: show controls cleanly, toggle play on desktop/active bar
    if (!showControls) {
      revealControls();
    } else {
      togglePlay();
    }
  };

  const playedPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const bufferedPercent = duration > 0 ? Math.min(100, (bufferedEnd / duration) * 100) : 0;

  return (
    <div
      ref={containerRef}
      tabIndex={hasVideoSource ? 0 : -1}
      role={hasVideoSource ? "region" : undefined}
      aria-label={hasVideoSource ? `${productName} demonstration video player` : undefined}
      onKeyDown={hasVideoSource ? handleKeyDown : undefined}
      onMouseMove={hasVideoSource ? revealControls : undefined}
      onMouseLeave={
        hasVideoSource
          ? () => {
              if (isPlaying && !isSettingsOpen && !isSeeking) {
                setShowControls(false);
              }
            }
          : undefined
      }
      onClick={hasVideoSource && !videoError ? handleVideoSurfaceClick : undefined}
      className={`group/player relative w-full ${
        isFullscreen
          ? "fixed inset-0 z-50 w-screen h-screen rounded-none bg-[#17191C]"
          : `${aspectClassName} rounded-2xl sm:rounded-3xl border ${
              isDark
                ? "bg-[#17191C] border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.8)] hover:border-blue-500/40"
                : "bg-[#17191C] border-[#D9E2EE] shadow-[0_20px_45px_rgba(32,43,53,0.08)] hover:border-[#2563EB]/45"
            }`
      } overflow-hidden transition-[border-color,box-shadow] duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] select-none ${className}`}
    >
      {/* Poster Layer */}
      <Image
        src={posterSrc}
        alt={posterAlt}
        fill
        priority={priorityPoster}
        sizes={isFullscreen ? "100vw" : "(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 960px"}
        className={`${
          isFullscreen ? "object-contain" : "object-cover object-center"
        } transition-opacity duration-500 ${
          hasVideoSource && isVideoReady && !videoError
            ? "opacity-0 pointer-events-none"
            : isDark
            ? "opacity-85"
            : "opacity-95"
        }`}
      />

      {/* HTML5 Video Element (Only when product has videoUrl) */}
      {hasVideoSource && !videoError && (
        <video
          key={sourceKey}
          ref={videoRef}
          muted={isMuted}
          playsInline
          loop
          preload={isNearby ? "auto" : "metadata"}
          onLoadedMetadata={(e) => {
            const vid = e.currentTarget;
            if (Number.isFinite(vid.duration)) setDuration(vid.duration);
          }}
          onCanPlay={() => {
            setIsVideoReady(true);
            setIsBuffering(false);
          }}
          onLoadedData={() => {
            setIsVideoReady(true);
            setIsBuffering(false);
          }}
          onPlaying={() => {
            setIsPlaying(true);
            setIsVideoReady(true);
            setIsBuffering(false);
          }}
          onPause={() => setIsPlaying(false)}
          onWaiting={() => setIsBuffering(true)}
          onStalled={() => setIsBuffering(true)}
          onSeeking={() => setIsBuffering(true)}
          onSeeked={() => setIsBuffering(false)}
          onTimeUpdate={(e) => {
            const vid = e.currentTarget;
            if (!isSeeking) {
              setCurrentTime(vid.currentTime);
            }
            if (Number.isFinite(vid.duration)) {
              setDuration(vid.duration);
            }
            if (vid.buffered.length > 0) {
              setBufferedEnd(vid.buffered.end(vid.buffered.length - 1));
            }
          }}
          className={`absolute inset-0 w-full h-full ${
            isFullscreen ? "object-contain" : "object-cover"
          } transition-opacity duration-500 z-10 ${
            isVideoReady ? "opacity-100" : "opacity-0"
          }`}
        >
          {sources.map((src) => (
            <source
              key={src}
              src={src}
              type="video/mp4"
              onError={handleSourceError}
            />
          ))}
        </video>
      )}

      {/* Subtle Gradient Scrims for Control Readability */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none z-15 transition-opacity duration-300 ${
          hasVideoSource && !videoError
            ? showControls || !isPlaying
              ? "bg-gradient-to-t from-[#17191C]/90 via-[#17191C]/10 to-[#17191C]/45 opacity-100"
              : "opacity-0"
            : isDark
            ? "bg-gradient-to-t from-[#17191C]/85 via-transparent to-[#17191C]/30"
            : "bg-gradient-to-t from-[#17191C]/50 via-transparent to-transparent"
        }`}
      />

      {/* Top Metadata Header Bar (Auto-hides during active playback) */}
      <div
        className={`absolute top-3 left-3 right-3 sm:top-3.5 sm:left-4 sm:right-4 flex items-center justify-between gap-2 z-20 pointer-events-none transition-opacity duration-300 ${
          hasVideoSource && !videoError && !showControls && isPlaying
            ? "opacity-0"
            : "opacity-100"
        }`}
      >
        {category ? (
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#17191C]/80 text-white backdrop-blur-md border border-white/15">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DCEAFF]" aria-hidden="true" />
            <span>{category}</span>
          </div>
        ) : (
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#17191C]/80 text-[#EDF4FF] backdrop-blur-md border border-white/15">
            {productName}
          </div>
        )}

        <div className="font-mono text-[10px] font-semibold px-2.5 py-1 rounded-md bg-[#27313A]/85 text-[#DCEAFF] backdrop-blur-md border border-[#DCEAFF]/25">
          {hasVideoSource && !videoError
            ? isVideoReady
              ? "PRODUCT DEMO · HD"
              : "LOADING DEMO"
            : "APPLICATION INTERFACE"}
        </div>
      </div>

      {/* Centered Buffering Spinner */}
      {hasVideoSource && !videoError && isBuffering && (
        <div
          aria-live="polite"
          aria-label="Buffering video"
          className="absolute inset-0 z-25 flex items-center justify-center pointer-events-none"
        >
          <div className="w-12 h-12 rounded-full bg-[#17191C]/75 border border-white/20 backdrop-blur-md flex items-center justify-center">
            <div className="w-6 h-6 rounded-full border-2 border-[#DCEAFF]/30 border-t-[#EDF4FF] animate-spin" />
          </div>
        </div>
      )}

      {/* Centered Play Overlay when Paused or Quick Seek Feedback Pill */}
      {hasVideoSource && !videoError && !isBuffering && (!isPlaying || seekFeedback) && (
        <div className="absolute inset-0 z-25 flex items-center justify-center pointer-events-none">
          {seekFeedback ? (
            <div className="px-4 py-2 rounded-full bg-[#17191C]/85 border border-white/20 text-white font-mono text-xs font-bold backdrop-blur-md shadow-lg">
              {seekFeedback}
            </div>
          ) : (
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#17191C]/80 border border-white/25 text-white backdrop-blur-md flex items-center justify-center shadow-xl">
              <Play size={24} className="ml-0.5 text-[#EDF4FF]" fill="currentColor" aria-hidden="true" />
            </div>
          )}
        </div>
      )}

      {/* Graceful Error State with Retry */}
      {hasVideoSource && videoError && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-30 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#17191C]/90 border border-white/20 backdrop-blur-md px-3.5 py-2.5 text-white"
        >
          <div className="flex items-center gap-2 text-xs font-sans text-[#EDF4FF]">
            <AlertCircle size={15} className="text-[#DCEAFF] shrink-0" aria-hidden="true" />
            <span>Video stream unavailable — showing {productName} interface preview.</span>
          </div>
          <button
            type="button"
            onClick={handleRetryVideo}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-[11px] font-mono font-bold text-white transition-colors cursor-pointer"
          >
            <RefreshCw size={12} aria-hidden="true" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {/* Non-video Product Interface Footer Bar (preserves clean branding for poster-only items) */}
      {!hasVideoSource && (
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono z-20 pointer-events-none">
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#17191C]/80 text-[#EDF4FF] backdrop-blur-md border border-white/15">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DCEAFF]" aria-hidden="true" />
            <span>{productName.toUpperCase()}</span>
          </div>
          <div className="px-2.5 py-1 rounded-md bg-[#17191C]/80 text-[#DCEAFF] backdrop-blur-md border border-white/15">
            VERIFIED APPLICATION INTERFACE
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          YOUTUBE-STYLE INTERACTIVE CONTROL DECK
         ══════════════════════════════════════════════════════════════════ */}
      {hasVideoSource && !videoError && (
        <div
          onClick={(e) => e.stopPropagation()}
          className={`absolute inset-x-0 bottom-0 z-30 px-3 sm:px-4 pb-2.5 sm:pb-3 pt-6 bg-gradient-to-t from-[#17191C]/95 via-[#17191C]/75 to-transparent transition-opacity duration-300 ${
            showControls || !isPlaying
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          {/* Interactive Progress / Drag-to-Seek Bar */}
          <div
            ref={progressBarRef}
            role="slider"
            tabIndex={0}
            aria-label="Video seek bar"
            aria-valuemin={0}
            aria-valuemax={Math.floor(duration || 0)}
            aria-valuenow={Math.floor(currentTime)}
            aria-valuetext={`${formatPlaybackTime(currentTime)} of ${formatPlaybackTime(duration)}`}
            onPointerDown={handleProgressPointerDown}
            onPointerMove={handleProgressPointerMove}
            onPointerUp={handleProgressPointerUp}
            onPointerLeave={() => setHoverPercent(null)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                e.stopPropagation();
                seekBy(-5);
              } else if (e.key === "ArrowRight") {
                e.preventDefault();
                e.stopPropagation();
                seekBy(5);
              }
            }}
            className="group/bar relative h-4 flex items-center cursor-pointer mb-1.5 touch-none"
          >
            {/* Hover timestamp preview pill */}
            {hoverPercent !== null && duration > 0 && (
              <div
                style={{ left: `${Math.min(94, Math.max(6, hoverPercent))}%` }}
                className="hidden sm:block absolute -top-6 -translate-x-1/2 px-1.5 py-0.5 rounded bg-[#17191C]/95 border border-white/20 text-[10px] font-mono font-bold text-[#EDF4FF] pointer-events-none shadow-sm"
              >
                {formatPlaybackTime((hoverPercent / 100) * duration)}
              </div>
            )}

            {/* Track background */}
            <div className="relative w-full h-1 group-hover/bar:h-1.5 rounded-full bg-white/25 overflow-hidden transition-[height] duration-150">
              {/* Buffered segment */}
              <div
                style={{ width: `${bufferedPercent}%` }}
                className="absolute inset-y-0 left-0 bg-white/35 rounded-full"
              />
              {/* Played progress */}
              <div
                style={{ width: `${playedPercent}%` }}
                className="absolute inset-y-0 left-0 bg-[#2563EB] rounded-full"
              />
            </div>

            {/* Scrubber thumb */}
            <div
              style={{ left: `${playedPercent}%` }}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#EDF4FF] border-2 border-[#2563EB] shadow-md scale-0 group-hover/bar:scale-100 focus:scale-100 transition-transform duration-150 pointer-events-none"
            />
          </div>

          {/* Control Buttons Row */}
          <div className="flex items-center justify-between gap-2 text-white">
            {/* Left Transport + Time + Volume */}
            <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
              {/* Play / Pause */}
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                title={isPlaying ? "Pause (Space)" : "Play (Space)"}
                className="p-1.5 sm:p-2 rounded-lg text-white hover:bg-white/15 hover:text-[#DCEAFF] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DCEAFF]"
              >
                {isPlaying ? (
                  <Pause size={17} fill="currentColor" aria-hidden="true" />
                ) : (
                  <Play size={17} fill="currentColor" aria-hidden="true" />
                )}
              </button>

              {/* Rewind 10s */}
              <button
                type="button"
                onClick={() => seekBy(-10)}
                aria-label="Rewind 10 seconds"
                title="Rewind 10s"
                className="inline-flex items-center gap-0.5 px-1.5 py-1.5 sm:px-2 sm:py-2 rounded-lg text-white hover:bg-white/15 hover:text-[#DCEAFF] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DCEAFF]"
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span className="font-mono text-[9.5px] font-bold">10</span>
              </button>

              {/* Forward 10s */}
              <button
                type="button"
                onClick={() => seekBy(10)}
                aria-label="Forward 10 seconds"
                title="Forward 10s"
                className="inline-flex items-center gap-0.5 px-1.5 py-1.5 sm:px-2 sm:py-2 rounded-lg text-white hover:bg-white/15 hover:text-[#DCEAFF] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DCEAFF]"
              >
                <span className="font-mono text-[9.5px] font-bold">10</span>
                <RotateCw size={15} aria-hidden="true" />
              </button>

              {/* Volume Mute + Hover/Focus Slider */}
              <div
                className="relative flex items-center"
                onMouseEnter={() => setIsVolumeOpen(true)}
                onMouseLeave={() => setIsVolumeOpen(false)}
              >
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  title={isMuted ? "Unmute (M)" : "Mute (M)"}
                  className="p-1.5 sm:p-2 rounded-lg text-white hover:bg-white/15 hover:text-[#DCEAFF] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DCEAFF]"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX size={16} aria-hidden="true" />
                  ) : (
                    <Volume2 size={16} aria-hidden="true" />
                  )}
                </button>

                <div
                  className={`flex items-center overflow-hidden transition-all duration-200 ${
                    isVolumeOpen ? "w-14 sm:w-20 pl-1 pr-1.5 opacity-100" : "w-0 opacity-0"
                  }`}
                >
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                    aria-label="Volume"
                    className="w-full h-1 accent-[#2563EB] cursor-pointer"
                  />
                </div>
              </div>

              {/* Timestamp */}
              <div className="pl-1 font-mono text-[11px] sm:text-xs font-semibold text-[#EDF4FF] tabular-nums whitespace-nowrap">
                <span>{formatPlaybackTime(currentTime)}</span>
                <span className="text-white/50 mx-1">/</span>
                <span className="text-[#DCEAFF]">{formatPlaybackTime(duration)}</span>
              </div>
            </div>

            {/* Right Speed, PiP & Fullscreen Controls */}
            <div className="relative flex items-center gap-1 sm:gap-1.5 shrink-0">
              {/* Settings / Playback Speed Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsSettingsOpen((prev) => !prev)}
                  aria-label="Playback settings"
                  aria-haspopup="menu"
                  aria-expanded={isSettingsOpen}
                  title="Playback speed"
                  className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-white hover:bg-white/15 hover:text-[#DCEAFF] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DCEAFF] ${
                    isSettingsOpen ? "bg-white/20 text-[#DCEAFF]" : ""
                  }`}
                >
                  <Settings size={15} aria-hidden="true" />
                  <span className="font-mono text-[10.5px] font-bold">
                    {playbackRate}x
                  </span>
                </button>

                {isSettingsOpen && (
                  <div
                    role="menu"
                    aria-label="Playback speed options"
                    className="absolute right-0 bottom-10 w-36 rounded-xl bg-[#17191C]/95 border border-white/20 backdrop-blur-md shadow-2xl p-1.5 z-40"
                  >
                    <div className="px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#DCEAFF] border-b border-white/15 mb-1">
                      Playback Speed
                    </div>
                    {PLAYBACK_SPEEDS.map((speed) => {
                      const active = playbackRate === speed;
                      return (
                        <button
                          key={speed}
                          type="button"
                          role="menuitemradio"
                          aria-checked={active}
                          onClick={() => handleSpeedSelect(speed)}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg font-mono text-xs transition-colors cursor-pointer ${
                            active
                              ? "bg-[#2563EB] text-white font-bold"
                              : "text-[#EDF4FF] hover:bg-white/15"
                          }`}
                        >
                          <span>{speed === 1 ? "Normal (1x)" : `${speed}x`}</span>
                          {active && <span className="text-[10px]">✓</span>}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Picture-in-Picture (Rendered only when browser-supported) */}
              {isPipSupported && (
                <button
                  type="button"
                  onClick={togglePip}
                  aria-label={isPipActive ? "Exit Picture in Picture" : "Picture in Picture"}
                  title="Picture-in-Picture"
                  className={`p-1.5 sm:p-2 rounded-lg text-white hover:bg-white/15 hover:text-[#DCEAFF] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DCEAFF] ${
                    isPipActive ? "text-[#DCEAFF] bg-white/15" : ""
                  }`}
                >
                  <PictureInPicture2 size={16} aria-hidden="true" />
                </button>
              )}

              {/* Fullscreen Toggle */}
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                title={isFullscreen ? "Exit fullscreen (F / Esc)" : "Fullscreen (F)"}
                className="p-1.5 sm:p-2 rounded-lg text-white hover:bg-white/15 hover:text-[#DCEAFF] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DCEAFF]"
              >
                {isFullscreen ? (
                  <Minimize size={16} aria-hidden="true" />
                ) : (
                  <Maximize size={16} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaldimVideoPlayer;
