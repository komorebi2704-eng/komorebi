import { Outlet, Link } from "react-router";
import { Menu, Home, Music, Music2, X, Sun, Moon, Play, Pause } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MusicContext, TRACKS, PLAYLISTS } from "../contexts/MusicContext";
import { useMusicContext } from "../contexts/MusicContext";

// ── Social icons ────────────────────────────────────────────────
function FacebookIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}
function DiscordIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.034.056a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}
function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.91a8.16 8.16 0 0 0 4.77 1.52V7a4.85 4.85 0 0 1-1-.31z" />
    </svg>
  );
}

// ── Particle configs (fixed to avoid hydration issues) ──────────
const PTCLS = [
  { x:4,  s:2, d:9,  dl:0   }, { x:11, s:3, d:11, dl:2.5 },
  { x:19, s:2, d:8,  dl:1   }, { x:27, s:4, d:13, dl:4   },
  { x:35, s:2, d:10, dl:0.5 }, { x:44, s:3, d:7,  dl:3   },
  { x:52, s:2, d:12, dl:1.5 }, { x:60, s:4, d:9,  dl:5   },
  { x:68, s:2, d:11, dl:2   }, { x:76, s:3, d:8,  dl:0   },
  { x:84, s:2, d:10, dl:3.5 }, { x:91, s:3, d:13, dl:1   },
  { x:96, s:2, d:8,  dl:4.5 }, { x:8,  s:3, d:14, dl:6   },
  { x:23, s:2, d:9,  dl:2   }, { x:48, s:4, d:12, dl:5.5 },
  { x:73, s:2, d:10, dl:1.5 }, { x:88, s:3, d:11, dl:3   },
];

// Fixed constellation node positions [x%, y%]
const CONST_STARS = [
  [8,18],[13,28],[11,42],[17,52],[20,38],   // group A (Orion-like)
  [68,72],[78,72],[73,64],[73,80],           // group B (cross)
  [84,18],[90,12],[93,24],                   // group C (triangle)
  [35,65],[42,22],[58,78],[22,88],[80,48],   // scattered
  // Taurus constellation (upper-center area)
  [52,17],[46,13],[49,11],[56,13],[59,17],   // Hyades V + Aldebaran
  [42,8],[38,4],                             // upper horn
  [63,10],[67,5],                            // lower horn tip
  [37,9],[39,6],[41,10],                     // Pleiades cluster
];
const CONST_LINES = [
  [0,1],[1,2],[2,3],[3,4],[4,1],             // group A
  [5,6],[7,8],                               // group B cross
  [9,10],[10,11],[11,9],                     // group C triangle
  // Taurus lines
  [16,17],[17,18],[16,18],[16,19],[19,20],   // Hyades V shape
  [17,21],[21,22],                           // upper horn
  [19,23],[23,24],                           // lower horn
  [25,26],[26,27],[25,27],                   // Pleiades triangle
];
const TWINKLE_DELAYS = [0,1.2,2.4,0.6,1.8,3,0.3,2.1,1.5,0.9,2.7,0.4,1.6,2.3,0.8,1.1,2.9,0.2,3.5,1.7];

// ── Mystical background: constellation + floating particles ──────
function FloatingParticles() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Constellation SVG */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ opacity: 0.18 }}
      >
        {/* Connection lines */}
        {CONST_LINES.map(([a, b], i) => (
          <line
            key={i}
            x1={CONST_STARS[a][0]} y1={CONST_STARS[a][1]}
            x2={CONST_STARS[b][0]} y2={CONST_STARS[b][1]}
            stroke="rgba(212,160,20,0.6)"
            strokeWidth="0.15"
          />
        ))}
        {/* Star nodes */}
        {CONST_STARS.map(([x, y], i) => (
          <circle
            key={i}
            cx={x} cy={y} r="0.4"
            fill="rgba(212,160,20,0.85)"
            style={{ animation: `komo-twinkle ${3 + (i % 4)}s ${TWINKLE_DELAYS[i] ?? 0}s infinite ease-in-out` }}
          />
        ))}
      </svg>

      {/* Subtle large mandala ring */}
      <div
        className="absolute"
        style={{
          width: "min(70vw, 70vh)",
          height: "min(70vw, 70vh)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          border: "1px solid rgba(212,160,20,0.06)",
          boxShadow: "0 0 0 20px rgba(212,160,20,0.025), 0 0 0 40px rgba(212,160,20,0.015)",
          animation: "komo-spin-slow 80s linear infinite",
        }}
      />
      <div
        className="absolute"
        style={{
          width: "min(45vw, 45vh)",
          height: "min(45vw, 45vh)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          border: "1px solid rgba(212,160,20,0.05)",
          animation: "komo-spin 60s linear infinite",
        }}
      />

      {/* Rising particles */}
      {PTCLS.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            bottom: "-10px",
            width: p.s + 1,
            height: p.s + 1,
            borderRadius: i % 5 === 0 ? "2px" : "50%",
            background: i % 4 === 0
              ? "rgba(232,200,100,0.6)"
              : "rgba(212,160,20,0.5)",
            boxShadow: `0 0 ${p.s * 2}px rgba(212,160,20,0.5), 0 0 ${p.s * 4}px rgba(212,160,20,0.2)`,
            animation: `komo-float ${p.d}s ${p.dl}s infinite ease-in-out`,
          }}
        />
      ))}
    </div>
  );
}


// ── Music box widget (bottom-right) — z-[30], below all modals ──
function MusicDiscWidget() {
  const { tracks, currentTrackIndex, isPlaying, confirmPlay, togglePlay } = useMusicContext();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const currentTrack = tracks[currentTrackIndex];

  return (
    <div ref={ref} className="fixed bottom-5 right-4 z-[30] flex flex-col items-end gap-1.5">

      {/* Track list panel (expands upward) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="rounded-xl border bg-card/95 backdrop-blur-md shadow-xl overflow-hidden"
            style={{ width: 220, border: "1px solid rgba(212,160,20,0.28)" }}
          >
            <div className="flex flex-col" style={{ maxHeight: 220, overflowY: "auto" }}>
              {tracks.map((track, i) => {
                const active = currentTrackIndex === i && isPlaying;
                return (
                  <button key={track.id}
                    onClick={() => { confirmPlay(i); setOpen(false); }}
                    className="flex items-center gap-2 px-3 py-2 text-left transition-colors border-b last:border-0"
                    style={{ borderColor:"rgba(212,160,20,0.07)", background: active ? "rgba(212,160,20,0.1)" : "transparent" }}>
                    <span className="flex-shrink-0 text-xs" style={{ color: active ? "rgba(212,160,20,0.9)" : "rgba(212,160,20,0.3)", width:14, textAlign:"center" }}>
                      {(track as any).symbol ?? "✦"}
                    </span>
                    <span className="text-[10px] truncate flex-1"
                      style={{ fontFamily:"'EB Garamond',Georgia,serif", color: active ? "rgba(240,215,150,1)" : "rgba(200,165,90,0.7)", fontWeight: active ? 700 : 400 }}>
                      {track.label}
                    </span>
                    {active && <span className="text-[7px] animate-pulse flex-shrink-0" style={{ color:"rgba(212,160,20,0.8)" }}>▶</span>}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact rectangular music box */}
      <div
        className="flex items-center gap-2 rounded-xl border backdrop-blur-sm shadow-md"
        style={{
          background: "var(--card)",
          borderColor: isPlaying ? "rgba(212,160,20,0.4)" : "var(--border)",
          boxShadow: isPlaying ? "0 0 12px rgba(212,160,20,0.15)" : "0 2px 8px rgba(0,0,0,0.2)",
          padding: "6px 10px",
          minWidth: 160, maxWidth: 220,
        }}
      >
        {/* Music note icon — click toggles play/pause */}
        <button onClick={togglePlay}
          className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-lg transition-colors"
          style={{ background: isPlaying ? "rgba(212,160,20,0.15)" : "transparent" }}>
          {isPlaying
            ? <Pause size={11} style={{ color:"var(--color-pastel-dark)" }} />
            : <Play size={11} style={{ color:"var(--color-pastel-dark)", opacity:0.6 }} />
          }
        </button>

        {/* Track name */}
        <p className="flex-1 min-w-0 text-[10px] truncate"
          style={{ fontFamily:"'EB Garamond',Georgia,serif", color: isPlaying ? "var(--foreground)" : "var(--foreground)", opacity: isPlaying ? 0.8 : 0.45 }}>
          {isPlaying ? (currentTrack?.label ?? "—") : "chưa phát"}
        </p>

        {/* Expand button */}
        <button onClick={() => setOpen(!open)}
          className="flex-shrink-0 text-[10px] transition-transform"
          style={{ color:"rgba(212,160,20,0.5)", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>
          ▴
        </button>
      </div>
    </div>
  );
}

// ── Main Layout ─────────────────────────────────────────────────
export function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("komorebi-theme") !== "light";
    }
    return true;
  });

  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const currentIndexRef = useRef(0);
  useEffect(() => { currentIndexRef.current = currentTrackIndex; }, [currentTrackIndex]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("komorebi-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("komorebi-theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onEnded = () => {
      const nextIdx = (currentIndexRef.current + 1) % TRACKS.length;
      audio.src = TRACKS[nextIdx].src;
      audio.currentTime = 0;
      audio.play().then(() => {
        setCurrentTrackIndex(nextIdx);
        setIsPlaying(true);
      }).catch(() => {});
    };
    audio.addEventListener("ended", onEnded);
    return () => audio.removeEventListener("ended", onEnded);
  }, []);

  const confirmPlay = (trackIndex: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    setCurrentTrackIndex(trackIndex);
    audio.src = TRACKS[trackIndex].src;
    audio.currentTime = 0;
    audio.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      if (!audio.src || audio.src === window.location.href) {
        audio.src = TRACKS[currentTrackIndex].src;
      }
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <MusicContext.Provider value={{ tracks: TRACKS, playlists: PLAYLISTS, currentTrackIndex, isPlaying, confirmPlay, togglePlay }}>
      {/* Global keyframes */}
      <style>{`
        @keyframes komo-float {
          0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
          8%   { opacity: 0.7; }
          50%  { transform: translateY(-48vh) translateX(14px) scale(1.2); opacity: 0.55; }
          92%  { opacity: 0.35; }
          100% { transform: translateY(-105vh) translateX(-8px) scale(0.7); opacity: 0; }
        }
        @keyframes komo-twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50%      { opacity: 0.9; transform: scale(1.5); }
        }
        @keyframes komo-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes komo-spin-slow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(-360deg); }
        }
        @keyframes komo-orbit {
          from { transform: rotate(0deg) translateX(42px) rotate(0deg); }
          to   { transform: rotate(360deg) translateX(42px) rotate(-360deg); }
        }
        @keyframes komo-pulse-ring {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50%      { opacity: 0.7; transform: scale(1.08); }
        }
        @keyframes komo-marquee {
          0%      { transform: translateX(110%); }
          91%     { transform: translateX(-110%); }
          91.001% { transform: translateX(110%); }
          100%    { transform: translateX(110%); }
        }
        .komo-card-frame {
          position: relative;
        }
        .komo-card-frame::before {
          content: '✦';
          position: absolute;
          top: 6px; left: 8px;
          font-size: 8px;
          color: rgba(212,160,20,0.25);
          pointer-events: none;
        }
        .komo-card-frame::after {
          content: '✦';
          position: absolute;
          bottom: 6px; right: 8px;
          font-size: 8px;
          color: rgba(212,160,20,0.25);
          pointer-events: none;
        }
      `}</style>

      <audio ref={audioRef} loop preload="none" />

      <div className="min-h-screen bg-background text-foreground font-sans relative overflow-x-hidden selection:bg-[var(--color-pastel-medium)]">
        {/* Background gradient */}
        <div className="fixed inset-0 pointer-events-none opacity-40 bg-gradient-to-br from-background via-[var(--color-pastel-light)] to-[var(--color-pastel-medium)] z-0" />

        {/* Floating particles */}
        <FloatingParticles />

        {/* NAVBAR */}
        <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-4 py-3 z-50 backdrop-blur-sm bg-background/60 border-b border-[var(--color-pastel-medium)]/40 shadow-sm">
          <Link to="/" className="p-2 text-[var(--color-pastel-darkest)] hover:text-[var(--color-pastel-dark)] transition-colors transform hover:scale-110">
            <Home size={26} />
          </Link>

          <div className="flex items-center gap-2">
            {isPlaying && (
              <div className="flex items-center gap-1" style={{ color: "rgba(212,160,20,0.7)" }}>
                <Music2 size={14} className="animate-pulse" />
              </div>
            )}

            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 text-[var(--color-pastel-darkest)] hover:text-[var(--color-pastel-dark)] transition-all transform hover:scale-110 rounded-full hover:bg-[var(--color-pastel-medium)]/30"
            >
              {isDark ? <Sun size={22} /> : <Moon size={22} />}
            </button>

            <div className="relative">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-[var(--color-pastel-darkest)] hover:text-[var(--color-pastel-dark)] transition-colors transform hover:scale-110"
              >
                <Menu size={26} />
              </button>

              <AnimatePresence>
                {isMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-12 right-0 bg-card/95 backdrop-blur-md border border-[var(--color-pastel-medium)] rounded-xl shadow-lg flex flex-col w-52 overflow-hidden"
                  >
                    <button
                      onClick={() => { setIsContactModalOpen(true); setIsMenuOpen(false); }}
                      className="px-4 py-3 text-left hover:bg-[var(--color-pastel-light)]/60 transition-colors text-foreground border-b border-[var(--color-pastel-medium)]/30 font-['EB_Garamond',serif]"
                    >
                      Liên hệ
                    </button>
                    <a
                      href="https://marshmallow-qa.com/v1g5q0x46kwn8cq?t=hVXGLV&utm_medium=url_text&utm_source=promotion"
                      target="_blank" rel="noopener noreferrer"
                      className="px-4 py-3 text-left hover:bg-[var(--color-pastel-light)]/60 transition-colors text-foreground border-b border-[var(--color-pastel-medium)]/30 block font-['EB_Garamond',serif]"
                    >
                      Hòm thư Feedback
                    </a>
                    <button
                      className="px-4 py-3 text-left hover:bg-[var(--color-pastel-light)]/60 transition-colors text-foreground flex items-center gap-2 font-['EB_Garamond',serif]"
                      onClick={() => { togglePlay(); setIsMenuOpen(false); }}
                    >
                      <Music size={15} />
                      {isPlaying ? "Dừng nhạc nền" : "Phát nhạc nền"}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </nav>

        {/* MAIN CONTENT */}
        <main className="relative z-10 w-full min-h-screen pt-20 pb-20 px-4 flex flex-col items-center justify-center md:justify-start">
          <Outlet />
        </main>


        {/* Music box widget removed per user request */}

        {/* CONTACT MODAL */}
        <AnimatePresence>
          {isContactModalOpen && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[1000] px-4 pt-[72px] pb-4"
              onClick={(e) => { if (e.target === e.currentTarget) setIsContactModalOpen(false); }}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-card border-2 border-[var(--color-pastel-dark)] rounded-2xl w-full max-w-md p-6 relative shadow-2xl"
              >
                <button onClick={() => setIsContactModalOpen(false)} className="absolute top-4 right-4 text-foreground/50 hover:text-foreground transition-colors">
                  <X size={24} />
                </button>
                <h2 className="text-2xl font-serif text-[var(--color-pastel-darkest)] mb-6 text-center">Thông Tin Liên Hệ</h2>
                <div className="flex flex-col gap-3">
                  <a href="https://www.facebook.com/komorebiharuko" target="_blank" rel="noreferrer"
                    className="flex items-center gap-3 p-3 bg-background/60 rounded-xl hover:bg-[var(--color-pastel-light)]/60 transition-all hover:translate-x-1 border border-[var(--color-pastel-medium)]">
                    <span className="text-[#1877F2] flex-shrink-0"><FacebookIcon size={22} /></span>
                    <span className="text-foreground">Những tia nắng của Komorebi</span>
                  </a>
                  <a href="https://www.facebook.com/komorebidthw" target="_blank" rel="noreferrer"
                    className="flex items-center gap-3 p-3 bg-background/60 rounded-xl hover:bg-[var(--color-pastel-light)]/60 transition-all hover:translate-x-1 border border-[var(--color-pastel-medium)]">
                    <span className="text-[#1877F2] flex-shrink-0"><FacebookIcon size={22} /></span>
                    <span className="text-foreground">Komorebi Miyuki</span>
                  </a>
                  <div className="flex items-center gap-3 p-3 bg-background/60 rounded-xl border border-[var(--color-pastel-medium)] cursor-default">
                    <span className="text-[#5865F2] flex-shrink-0"><DiscordIcon size={22} /></span>
                    <span className="text-foreground">ID: ahnie_komorebi (katsuragi kaho)</span>
                  </div>
                  <a href="https://discord.gg/acSevEDSjx" target="_blank" rel="noreferrer"
                    className="flex items-center gap-3 p-3 bg-background/60 rounded-xl hover:bg-[var(--color-pastel-light)]/60 transition-all hover:translate-x-1 border border-[var(--color-pastel-medium)]">
                    <span className="text-[#5865F2] flex-shrink-0"><DiscordIcon size={22} /></span>
                    <span className="text-foreground">server của em komo</span>
                  </a>
                  <a href="https://www.tiktok.com/@komorebi_doki?is_from_webapp=1&sender_device=pc" target="_blank" rel="noreferrer"
                    className="flex items-center gap-3 p-3 bg-background/60 rounded-xl hover:bg-[var(--color-pastel-light)]/60 transition-all hover:translate-x-1 border border-[var(--color-pastel-medium)]">
                    <span className="text-foreground flex-shrink-0"><TikTokIcon size={22} /></span>
                    <span className="text-foreground">komorebi</span>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MusicContext.Provider>
  );
}
