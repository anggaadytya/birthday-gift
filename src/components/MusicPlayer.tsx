import { AnimatePresence, motion } from 'motion/react';
import { Music, Pause, Play, Upload, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { birthdayConfig } from '../config/birthdayConfig';

interface MusicPlayerProps {
  shouldStartSignal: number;
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  unMute: () => void;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          height?: string;
          width?: string;
          videoId: string;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: {
              data: number;
              target: YTPlayerInstance;
            }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function extractYouTubeVideoId(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id && id.length >= 11 ? id.slice(0, 11) : null;
    }

    if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'music.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      const vParam = parsed.searchParams.get('v');
      if (vParam && vParam.length >= 11) return vParam.slice(0, 11);

      const parts = parsed.pathname.split('/').filter(Boolean);
      if (
        parts.length >= 2 &&
        (parts[0] === 'shorts' || parts[0] === 'embed' || parts[0] === 'live')
      ) {
        return parts[1].slice(0, 11);
      }
    }
  } catch {
    return null;
  }

  return null;
}

// Melodi kotak musik romantis lembut sebagai fallback otomatis jika lagu belum tersedia
const MELODY_NOTES = [
  523.25, 587.33, 659.25, 783.99, 659.25, 587.33,
  523.25, 659.25, 783.99, 880.0, 783.99, 659.25,
  440.0, 523.25, 659.25, 587.33, 523.25, 493.88,
  523.25, 587.33, 659.25, 523.25,
];

export function MusicPlayer({ shouldStartSignal }: MusicPlayerProps) {
  const youtubeVideoId = useMemo(
    () => extractYouTubeVideoId(birthdayConfig.music.youtubeUrl),
    []
  );

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [customAudioUrl, setCustomAudioUrl] = useState<string | null>(null);
  const [customTitle, setCustomTitle] = useState<string | null>(null);
  const [useFallbackSynth, setUseFallbackSynth] = useState(false);
  const [ytReady, setYtReady] = useState(false);
  const [ytFailed, setYtFailed] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const noteIdxRef = useRef(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const ytMountRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const wantPlayOnReadyRef = useRef(false);

  const useYouTubeMode = Boolean(youtubeVideoId && !ytFailed && !customAudioUrl);

  const stopSynth = () => {
    if (synthTimerRef.current !== null) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
  };

  const playNote = (freq: number) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.9);
  };

  const startSynth = () => {
    stopSynth();
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    playNote(MELODY_NOTES[noteIdxRef.current % MELODY_NOTES.length]);
    noteIdxRef.current += 1;

    synthTimerRef.current = window.setInterval(() => {
      playNote(MELODY_NOTES[noteIdxRef.current % MELODY_NOTES.length]);
      noteIdxRef.current += 1;
    }, 680);
  };

  // Initialize persistent YouTube IFrame Player once if youtubeUrl is provided
  useEffect(() => {
    if (!youtubeVideoId) return;

    let cancelled = false;

    const initPlayer = () => {
      if (cancelled || !ytMountRef.current || !window.YT?.Player) return;

      ytPlayerRef.current = new window.YT.Player(ytMountRef.current, {
        height: '120',
        width: '120',
        videoId: youtubeVideoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            setYtReady(true);
            event.target.setVolume(65);
            if (wantPlayOnReadyRef.current) {
              wantPlayOnReadyRef.current = false;
              event.target.unMute();
              event.target.playVideo();
              setIsPlaying(true);
            }
          },
          onStateChange: (event) => {
            if (cancelled) return;
            const YTState = window.YT?.PlayerState;
            if (!YTState) return;
            if (event.data === YTState.ENDED) {
              event.target.seekTo(0, true);
              event.target.playVideo();
            } else if (event.data === YTState.PLAYING) {
              setIsPlaying(true);
            } else if (event.data === YTState.PAUSED) {
              setIsPlaying(false);
            }
          },
          onError: () => {
            if (cancelled) return;
            setYtFailed(true);
            if (wantPlayOnReadyRef.current) {
              wantPlayOnReadyRef.current = false;
              startSynth();
              setIsPlaying(true);
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(tag);
      }
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initPlayer();
      };
    }

    return () => {
      cancelled = true;
      ytPlayerRef.current?.destroy();
      ytPlayerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [youtubeVideoId]);

  const startPlayback = async () => {
    if (useYouTubeMode) {
      if (ytReady && ytPlayerRef.current) {
        ytPlayerRef.current.unMute();
        ytPlayerRef.current.setVolume(65);
        ytPlayerRef.current.playVideo();
        setIsPlaying(true);
      } else {
        wantPlayOnReadyRef.current = true;
      }
      return;
    }

    const audio = audioRef.current;
    if (audio && !useFallbackSynth) {
      try {
        audio.volume = 0.55;
        await audio.play();
        setIsPlaying(true);
        return;
      } catch {
        setUseFallbackSynth(true);
      }
    }
    startSynth();
    setIsPlaying(true);
  };

  const pausePlayback = () => {
    wantPlayOnReadyRef.current = false;
    if (useYouTubeMode && ytPlayerRef.current && ytReady) {
      ytPlayerRef.current.pauseVideo();
    }
    audioRef.current?.pause();
    stopSynth();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      void startPlayback();
    }
  };

  // Start only after user interaction ("Let's Start! 💗")
  useEffect(() => {
    if (shouldStartSignal > 0 && !isPlaying) {
      void startPlayback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldStartSignal]);

  useEffect(() => {
    return () => {
      stopSynth();
      audioCtxRef.current?.close().catch(() => undefined);
      if (customAudioUrl) {
        URL.revokeObjectURL(customAudioUrl);
      }
    };
  }, [customAudioUrl]);

  const handleUploadMp3 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customAudioUrl) URL.revokeObjectURL(customAudioUrl);
    const nextUrl = URL.createObjectURL(file);

    // Pause YouTube if active before switching to uploaded MP3
    if (ytPlayerRef.current && ytReady) {
      ytPlayerRef.current.pauseVideo();
    }

    setCustomAudioUrl(nextUrl);
    setCustomTitle(file.name.replace(/\.[^/.]+$/, ''));
    setUseFallbackSynth(false);
    stopSynth();

    window.setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.src = nextUrl;
        audioRef.current.volume = 0.55;
        void audioRef.current.play().then(() => setIsPlaying(true));
      }
    }, 60);
  };

  return (
    <>
      {/* Hidden persistent YouTube IFrame host (tetap aktif meski popup ditutup atau pindah halaman) */}
      {youtubeVideoId && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -top-96 -left-96 h-[120px] w-[120px] opacity-0"
        >
          <div ref={ytMountRef} />
        </div>
      )}

      {/* Persistent audio element untuk MP3 lokal / upload */}
      <audio
        ref={audioRef}
        src={customAudioUrl || birthdayConfig.music.localMp3Path}
        loop
        preload="none"
        onError={() => setUseFallbackSynth(true)}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/mp3,audio/mpeg,audio/*"
        onChange={handleUploadMp3}
        className="hidden"
        aria-label="Pilih file MP3 lagu romantis"
      />

      {/* Chatbot-style Floating Music Popup Card */}
      <AnimatePresence>
        {isPopupOpen && (
          <motion.div
            key="music-popup"
            initial={{ opacity: 0, scale: 0.88, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            style={{ transformOrigin: 'bottom right' }}
            role="dialog"
            aria-label="Pemutar musik latar"
            className="fixed right-4 bottom-20 z-50 w-[calc(100vw-2rem)] max-w-[300px] overflow-hidden rounded-3xl border border-[#FBCFE8] bg-white/95 shadow-[0_20px_50px_-12px_rgba(236,72,153,0.35)] backdrop-blur-md sm:right-6 sm:bottom-22"
          >
            {/* Popup Top Bar */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#FFF0F5] to-[#F3E8FF] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#EC4899] shadow-2xs">
                  <Music className="h-3.5 w-3.5" />
                </span>
                <span className="font-handwritten text-xl font-bold text-[#831843]">
                  Birthday Music ♡
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsPopupOpen(false)}
                aria-label="Tutup popup musik"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#9D174D] transition-colors hover:bg-white/80"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Popup Body */}
            <div className="p-4">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#FCE7F3] bg-[#FFF9FB] p-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#4A2535]">
                    {customTitle || birthdayConfig.music.title}
                  </p>
                  <p className="truncate text-xs text-[#9D6B82]">
                    {birthdayConfig.music.artist}
                    {useYouTubeMode ? ' · YouTube' : ''}
                  </p>
                </div>

                {/* Equalizer animation */}
                <div
                  className="flex h-5 w-6 shrink-0 items-end justify-center gap-[3px]"
                  aria-hidden="true"
                >
                  {isPlaying ? (
                    <>
                      <span className="animate-music-bar-1 h-4 w-[3px] rounded-full bg-[#EC4899]" />
                      <span className="animate-music-bar-2 h-5 w-[3px] rounded-full bg-[#F472B6]" />
                      <span className="animate-music-bar-3 h-3.5 w-[3px] rounded-full bg-[#A855F7]" />
                    </>
                  ) : (
                    <>
                      <span className="h-1.5 w-[3px] rounded-full bg-[#F9A8D4]" />
                      <span className="h-2.5 w-[3px] rounded-full bg-[#F9A8D4]" />
                      <span className="h-1.5 w-[3px] rounded-full bg-[#F9A8D4]" />
                    </>
                  )}
                </div>
              </div>

              {ytFailed && youtubeVideoId && !customAudioUrl && (
                <p className="mt-2 text-[11px] leading-snug text-[#9D6B82]">
                  Video YouTube ini membatasi embed, memutar melodi pengganti.
                </p>
              )}

              {/* Controls */}
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#EC4899] to-[#F472B6] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-[#BE185D]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-4 w-4 fill-current" />
                      <span>Pause Lagu</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-current" />
                      <span>Putar Lagu</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Ganti file MP3"
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#F9A8D4] bg-white px-3 py-2.5 text-xs font-semibold text-[#9D174D] transition-colors hover:bg-[#FFF0F5] focus-visible:outline-2 focus-visible:outline-[#EC4899]"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>MP3</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chatbot-like Launcher Bubble */}
      <motion.button
        type="button"
        onClick={() => setIsPopupOpen((prev) => !prev)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isPopupOpen ? 'Tutup pemutar musik' : 'Buka pemutar musik'}
        className="fixed right-4 bottom-4 z-50 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#EC4899] via-[#F472B6] to-[#C084FC] text-white shadow-[0_10px_30px_-5px_rgba(236,72,153,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE185D] sm:right-6 sm:bottom-6"
      >
        {isPopupOpen ? (
          <X className="h-5 w-5" />
        ) : isPlaying ? (
          <span className="flex h-5 items-end gap-[3px]" aria-hidden="true">
            <span className="animate-music-bar-1 h-4 w-[3px] rounded-full bg-white" />
            <span className="animate-music-bar-2 h-5 w-[3px] rounded-full bg-white" />
            <span className="animate-music-bar-3 h-3.5 w-[3px] rounded-full bg-white" />
          </span>
        ) : (
          <Music className="h-5 w-5" />
        )}
      </motion.button>
    </>
  );
}
