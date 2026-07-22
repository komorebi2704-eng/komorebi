import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { useMusicContext, PLAYLISTS } from "../contexts/MusicContext";

const G = "'EB Garamond', Georgia, serif";
const P = "'Playfair Display', Georgia, serif";

const AVATAR_URL = "https://drive.google.com/thumbnail?id=18O-1UVZcE81wivG0Txd5sgwhCWLHDQBC&sz=w400";

// ── Ornamental divider ──────────────────────────────────────────
function AstralDivider({ symbol = "✦" }: { symbol?: string }) {
  return (
    <div className="flex items-center gap-2 my-0.5">
      <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(212,160,20,0.35))" }} />
      <span className="text-[9px] flex-shrink-0" style={{ color: "rgba(212,160,20,0.5)" }}>{symbol}</span>
      <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, rgba(212,160,20,0.35), transparent)" }} />
    </div>
  );
}

export function Home() {
  const navigate = useNavigate();
  const { tracks, currentTrackIndex, isPlaying, confirmPlay, togglePlay } = useMusicContext();
  const [musicOpen, setMusicOpen] = useState(false);
  const [expandedPlaylist, setExpandedPlaylist] = useState<string | null>("atvncg");

  const currentTrack = tracks[currentTrackIndex];

  const tracksByPlaylist = PLAYLISTS.map(pl => ({
    ...pl,
    tracks: tracks.filter(t => t.playlist === pl.id),
  }));

  return (
    <div className="flex flex-col items-center w-full max-w-lg py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* Avatar */}
      <div
        className="mb-6 md:mb-8 rounded-full overflow-hidden border-4 border-[var(--color-pastel-dark)] flex-shrink-0"
        style={{
          width: "clamp(112px,28vw,160px)",
          height: "clamp(112px,28vw,160px)",
          boxShadow: "0 0 24px rgba(212,166,30,0.55), 0 0 60px rgba(212,166,30,0.2)",
        }}
      >
        <img src={AVATAR_URL} alt="Komorebi Avatar" className="w-full h-full object-cover"
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
      </div>

      {/* Title */}
      <h1 className="font-bold uppercase text-2xl md:text-4xl text-center mb-5 md:mb-6 tracking-wide px-2"
        style={{ fontFamily: P, color: "var(--color-pastel-darkest)", textShadow: "0 0 18px rgba(212,166,30,0.6), 0 0 36px rgba(232,184,109,0.35)", letterSpacing: "0.06em" }}>
        Những tia nắng của Komorebi
      </h1>

      {/* Welcome */}
      <div className="bg-card/60 backdrop-blur-sm px-5 py-3 md:px-6 md:py-4 rounded-2xl border border-[var(--color-pastel-medium)] shadow-md text-center max-w-sm mb-8 md:mb-10 leading-relaxed text-foreground/85 text-sm md:text-base"
        style={{ fontFamily: G }}>
        Gom chút tàn mộng, dệt thành nhân ảnh. Mừng bạn ghé đến chốn nhỏ của Komo.
      </div>

      {/* CTA */}
      <button onClick={() => navigate("/explore")}
        className="px-7 py-3 md:px-8 md:py-4 text-base md:text-lg font-bold rounded-full transition-all transform hover:scale-105 shadow-md mb-8 md:mb-10 border-2"
        style={{ background: "linear-gradient(135deg, #E8B86D 0%, #D4A017 100%)", color: "#3D2000", borderColor: "#C8920A", fontFamily: G, boxShadow: "0 0 20px rgba(212,160,20,0.3)" }}>
        Bước vào cõi mộng
      </button>

      {/* ── Music trigger — ornate vintage frame ── */}
      <motion.button
        onClick={() => setMusicOpen(true)}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="w-full relative overflow-hidden"
        style={{
          background: "var(--card)",
          border: "1px solid rgba(212,160,20,0.35)",
          borderRadius: "12px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.2), 0 0 40px rgba(212,160,20,0.06), inset 0 0 30px rgba(212,160,20,0.03)",
        }}
      >
        {/* Corner ornaments */}
        <span className="absolute top-2 left-2.5 text-[10px] pointer-events-none leading-none" style={{ color: "rgba(212,160,20,0.45)" }}>✦</span>
        <span className="absolute top-2 right-2.5 text-[10px] pointer-events-none leading-none" style={{ color: "rgba(212,160,20,0.45)" }}>✦</span>
        <span className="absolute bottom-2 left-2.5 text-[10px] pointer-events-none leading-none" style={{ color: "rgba(212,160,20,0.45)" }}>✦</span>
        <span className="absolute bottom-2 right-2.5 text-[10px] pointer-events-none leading-none" style={{ color: "rgba(212,160,20,0.45)" }}>✦</span>
        {/* Top border line */}
        <div className="absolute top-0 left-6 right-6 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(212,160,20,0.4), transparent)" }} />
        <div className="absolute bottom-0 left-6 right-6 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(212,160,20,0.4), transparent)" }} />

        <div className="flex items-center gap-3 px-5 py-4">
          <motion.span animate={{ opacity:[0.5,1,0.5] }} transition={{ duration:2.5, repeat:Infinity }}
            className="text-lg flex-shrink-0" style={{ color:"var(--color-pastel-dark)" }}>♪</motion.span>
          <div className="flex-1 min-w-0 text-left">
            <p className="text-[9px] tracking-[0.28em] uppercase mb-0.5" style={{ fontFamily:G, color:"var(--color-pastel-dark)", opacity:0.65 }}>
              thanh âm của vũ trụ
            </p>
            <p className="text-xs md:text-sm truncate" style={{ fontFamily:G, color:"var(--foreground)", opacity:isPlaying?1:0.5, fontStyle:isPlaying?"normal":"italic" }}>
              {isPlaying ? `${currentTrack?.symbol} ${currentTrack?.label}` : "— chưa phát bài nào —"}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {isPlaying && (
              <div className="flex gap-[2px] items-end">
                {[1,0.6,1,0.4].map((h,j)=>(
                  <motion.div key={j} animate={{scaleY:[h,h*0.3,h]}} transition={{duration:0.45+j*0.1,repeat:Infinity}}
                    style={{width:2,height:10,background:"var(--color-pastel-dark)",transformOrigin:"bottom",borderRadius:1}}/>
                ))}
              </div>
            )}
            <span className="text-[10px]" style={{ color:"var(--color-pastel-dark)", opacity:0.5 }}>▸</span>
          </div>
        </div>
        <p className="text-center py-1.5 text-[8px] tracking-[0.35em]" style={{ fontFamily:G, color:"var(--color-pastel-dark)", opacity:0.22 }}>
          ✦ nhấn để chọn bài ✦
        </p>
      </motion.button>

      {/* ── Music modal — ornate vintage/celestial frame ── */}
      <AnimatePresence>
        {musicOpen && (
          <motion.div
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center pt-[72px] pb-4 px-4 bg-black/60 backdrop-blur-sm"
            onClick={(e) => e.target === e.currentTarget && setMusicOpen(false)}
          >
            <motion.div
              initial={{ scale:0.92, opacity:0, y:16 }}
              animate={{ scale:1, opacity:1, y:0 }}
              exit={{ scale:0.9, opacity:0, y:8 }}
              transition={{ duration:0.28, ease:"easeOut" }}
              className="relative w-full max-w-sm shadow-2xl overflow-hidden"
              style={{
                background: "var(--card)",
                border: "1px solid rgba(212,160,20,0.4)",
                borderRadius: "16px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.7), 0 0 60px rgba(212,160,20,0.1), inset 0 1px 0 rgba(212,160,20,0.2)",
                maxHeight: "82vh",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Close */}
              <button onClick={() => setMusicOpen(false)}
                className="absolute top-3 right-3 z-10 p-1.5 rounded-full transition-colors"
                style={{ background:"var(--background)", color:"var(--foreground)", opacity:0.6 }}>
                <X size={15} />
              </button>

              {/* Corner ornaments on modal */}
              {["top-2 left-3","top-2 right-8","bottom-2 left-3","bottom-2 right-3"].map((pos,i)=>(
                <span key={i} className={`absolute ${pos} text-[9px] pointer-events-none`} style={{ color:"rgba(212,160,20,0.35)" }}>
                  {["✦","✦","✦","✦"][i]}
                </span>
              ))}

              {/* Decorative top border */}
              <div className="absolute top-0 left-8 right-8 h-px" style={{ background:"linear-gradient(90deg, transparent, rgba(212,160,20,0.5), transparent)" }} />

              {/* Header */}
              <div className="flex-shrink-0 px-5 pt-5 pb-3">
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="flex-1 h-px" style={{ background:"linear-gradient(90deg, transparent, rgba(212,160,20,0.4))" }} />
                  <motion.span animate={{opacity:[0.5,1,0.5]}} transition={{duration:2.5,repeat:Infinity}}
                    className="text-[10px] tracking-[0.3em] uppercase flex-shrink-0"
                    style={{ fontFamily:G, color:"rgba(212,160,20,0.75)" }}>
                    ✦ thanh âm của vũ trụ ✦
                  </motion.span>
                  <div className="flex-1 h-px" style={{ background:"linear-gradient(90deg, rgba(212,160,20,0.4), transparent)" }} />
                </div>
                {/* Now playing */}
                <div className="flex items-center gap-2 min-h-[18px]">
                  {isPlaying ? (
                    <>
                      <div className="flex gap-[2px] items-end flex-shrink-0">
                        {[1,0.5,0.8,0.3,1].map((h,j)=>(
                          <motion.div key={j} animate={{scaleY:[h,h*0.3,h]}} transition={{duration:0.45+j*0.1,repeat:Infinity}}
                            style={{width:2,height:9,background:"var(--color-pastel-dark)",transformOrigin:"bottom",borderRadius:1,opacity:0.7}}/>
                        ))}
                      </div>
                      <p className="text-[10px] italic truncate text-foreground/60" style={{fontFamily:G}}>
                        {currentTrack?.symbol}&nbsp;&nbsp;{currentTrack?.label}
                      </p>
                    </>
                  ) : (
                    <p className="text-[10px] italic text-foreground/30" style={{fontFamily:G}}>— chưa có bài nào được khởi động —</p>
                  )}
                </div>
              </div>

              {/* Divider */}
              <div className="mx-5 h-px" style={{ background:"linear-gradient(90deg, transparent, rgba(212,160,20,0.25), transparent)" }} />

              {/* Playlist sections */}
              <div className="flex-1 overflow-y-auto px-3 py-2">
                {tracksByPlaylist.map((pl, pi) => (
                  <div key={pl.id} className="mb-1">
                    {/* Playlist header */}
                    <button
                      onClick={() => setExpandedPlaylist(expandedPlaylist === pl.id ? null : pl.id)}
                      className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg transition-colors hover:bg-[var(--color-pastel-medium)]/10"
                    >
                      <span className="text-xs flex-shrink-0" style={{ color:"rgba(212,160,20,0.7)" }}>{pl.symbol}</span>
                      <span className="text-[10px] font-bold tracking-wide flex-1 text-left" style={{ fontFamily:P, color:"var(--color-pastel-darkest)" }}>
                        {pl.label}
                      </span>
                      <span className="text-[8px] text-foreground/30">{pl.tracks.length} bài</span>
                      <span className="text-[9px] text-foreground/30 ml-1" style={{ transform: expandedPlaylist === pl.id ? "rotate(180deg)" : "rotate(0deg)", display:"inline-block", transition:"transform 0.2s" }}>▾</span>
                    </button>

                    {/* Tracks */}
                    <AnimatePresence>
                      {expandedPlaylist === pl.id && (
                        <motion.div
                          initial={{ height:0, opacity:0 }} animate={{ height:"auto", opacity:1 }} exit={{ height:0, opacity:0 }}
                          transition={{ duration:0.25 }}
                          style={{ overflow:"hidden" }}
                        >
                          {pl.tracks.map((track, i) => {
                            const gi = tracks.indexOf(track);
                            const playing = gi === currentTrackIndex && isPlaying;
                            return (
                              <motion.button
                                key={track.id}
                                onClick={() => { confirmPlay(gi); setMusicOpen(false); }}
                                whileHover={{ x:4 }}
                                whileTap={{ scale:0.97 }}
                                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left mb-0.5 transition-colors"
                                style={{
                                  background: playing ? "rgba(212,160,20,0.12)" : "transparent",
                                  border: `1px solid ${playing ? "rgba(212,160,20,0.28)" : "transparent"}`,
                                }}
                              >
                                <span className="text-[11px] flex-shrink-0 w-4 text-center"
                                  style={{ color: playing ? "rgba(212,160,20,0.9)" : "rgba(212,160,20,0.35)" }}>
                                  {playing ? "▶" : track.symbol}
                                </span>
                                <span className="text-[10px] md:text-xs flex-1 truncate" style={{
                                  fontFamily:G,
                                  color: playing ? "rgba(240,215,150,1)" : "rgba(200,165,90,0.75)",
                                  fontWeight: playing ? 600 : 400,
                                }}>
                                  {track.label}
                                </span>
                                {playing && (
                                  <div className="flex gap-[2px] items-end flex-shrink-0">
                                    {[1,0.5,0.8].map((h,j)=>(
                                      <motion.div key={j} animate={{scaleY:[h,h*0.3,h]}} transition={{duration:0.4+j*0.12,repeat:Infinity}}
                                        style={{width:2,height:7,background:"rgba(212,160,20,0.7)",transformOrigin:"bottom",borderRadius:1}}/>
                                    ))}
                                  </div>
                                )}
                              </motion.button>
                            );
                          })}
                          {pi < tracksByPlaylist.length - 1 && (
                            <AstralDivider symbol={tracksByPlaylist[pi+1].symbol} />
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {expandedPlaylist !== pl.id && pi < tracksByPlaylist.length - 1 && (
                      <div className="mx-2 h-px my-1" style={{ background:"rgba(212,160,20,0.1)" }} />
                    )}
                  </div>
                ))}
              </div>

              {/* Footer controls */}
              <div className="flex-shrink-0 border-t" style={{ borderColor:"rgba(212,160,20,0.18)" }}>
                <div className="px-5 py-3 flex items-center gap-3">
                  <button onClick={togglePlay}
                    className="flex-1 py-2 rounded-xl text-xs font-bold transition-all border"
                    style={{
                      fontFamily:G,
                      background: isPlaying ? "rgba(212,160,20,0.12)" : "var(--color-pastel-darkest)",
                      color: isPlaying ? "var(--color-pastel-darkest)" : "#1C0A00",
                      borderColor: "var(--color-pastel-dark)",
                    }}>
                    {isPlaying ? "⏸ dừng" : "▶ phát"}
                  </button>
                  <span className="text-[8px] tracking-widest" style={{ fontFamily:G, color:"rgba(212,160,20,0.25)" }}>✦ komo ✦</span>
                </div>
                {/* Bottom ornamental border */}
                <div className="absolute bottom-0 left-8 right-8 h-px" style={{ background:"linear-gradient(90deg, transparent, rgba(212,160,20,0.35), transparent)" }} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
