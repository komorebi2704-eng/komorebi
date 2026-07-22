import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";

const G = "'EB Garamond', Georgia, serif";
const P = "'Playfair Display', Georgia, serif";

const PRIZES = ["🧸","🐰","🦊","🐱","🐶","🦄","🐸","🐼","🐨","🐻","🐇","🦝","🐮","🦋","🌸"];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

type Phase = "idle" | "moving" | "dropping" | "grabbing" | "rising" | "result";

export function ClawMachine() {
  const navigate = useNavigate();
  const [clawX, setClawX] = useState(50); // 0-100 %
  const [phase, setPhase] = useState<Phase>("idle");
  const [won, setWon] = useState<string | null>(null);
  const [inventory, setInventory] = useState<string[]>([]);
  const [prizes] = useState(() => shuffle(PRIZES).slice(0, 12));
  const [message, setMessage] = useState("");
  const [dropY, setDropY] = useState(0);
  const dropRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const moveLeft = () => {
    if (phase !== "idle") return;
    setClawX(x => Math.max(8, x - 14));
  };
  const moveRight = () => {
    if (phase !== "idle") return;
    setClawX(x => Math.min(92, x + 14));
  };

  const drop = () => {
    if (phase !== "idle") return;
    setPhase("dropping");
    setDropY(0);
    setWon(null);
    setMessage("");

    // Animate drop
    let y = 0;
    const downInterval = setInterval(() => {
      y += 8;
      setDropY(y);
      if (y >= 72) {
        clearInterval(downInterval);
        setPhase("grabbing");

        // Win/lose decision (35% chance)
        const didWin = Math.random() < 0.35;
        const prize = prizes[Math.floor(Math.random() * prizes.length)];

        setTimeout(() => {
          setPhase("rising");
          if (didWin) {
            setWon(prize);
            setMessage(`ôi, bắt được ${prize}!`);
          } else {
            setMessage("hụt rồi... thử lại thôi~");
          }

          // Rise back up
          let ry = y;
          const upInterval = setInterval(() => {
            ry -= 8;
            setDropY(Math.max(0, ry));
            if (ry <= 0) {
              clearInterval(upInterval);
              setPhase("result");
              if (didWin) {
                setInventory(inv => [...inv, prize]);
              }
            }
          }, 40);
        }, 500);
      }
    }, 40);
  };

  const reset = () => {
    setPhase("idle");
    setDropY(0);
    setWon(null);
    setMessage("");
  };

  const clawOpen = phase === "idle" || phase === "moving";

  return (
    <div className="flex flex-col items-center w-full max-w-sm py-2 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between w-full mb-4">
        <button onClick={() => navigate(-1)}
          className="text-xs text-foreground/40 hover:text-foreground/70 border border-border rounded-full px-3 py-1 transition-all"
          style={{ fontFamily: G }}>
          ← quay về
        </button>
        <h2 className="text-lg font-bold" style={{ fontFamily: P, color: "var(--color-pastel-darkest)" }}>
          Máy gắp thú 🦾
        </h2>
        <div className="w-16" />
      </div>

      {/* Machine */}
      <div
        className="relative w-full rounded-2xl border-2 overflow-hidden mb-4"
        style={{
          height: 280,
          background: "linear-gradient(160deg, #0A1A2E 0%, #0D2240 100%)",
          borderColor: "rgba(100,180,255,0.5)",
          boxShadow: "0 0 30px rgba(50,120,255,0.15), inset 0 0 40px rgba(0,0,80,0.3)",
        }}
      >
        {/* Glass reflection */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%)" }} />

        {/* Top rail */}
        <div className="absolute top-0 left-0 right-0 h-8 flex items-center"
          style={{ background: "rgba(80,140,220,0.3)", borderBottom: "2px solid rgba(100,180,255,0.4)" }}>
          <p className="text-[10px] tracking-widest text-center w-full"
            style={{ fontFamily: G, color: "rgba(150,200,255,0.7)", letterSpacing: "0.2em" }}>
            ✦ CLAW MACHINE ✦
          </p>
        </div>

        {/* Claw wire */}
        <div
          className="absolute"
          style={{
            left: `calc(${clawX}% - 1px)`,
            top: 32,
            width: 2,
            height: 20 + dropY,
            background: "linear-gradient(to bottom, rgba(200,200,220,0.6), rgba(160,160,180,0.4))",
            transition: phase === "idle" || phase === "result" ? "left 0.25s ease-out" : "none",
          }}
        />

        {/* Claw head */}
        <motion.div
          style={{
            position: "absolute",
            left: `calc(${clawX}% - 14px)`,
            top: 32 + 20 + dropY - 4,
            width: 28,
            transition: phase === "idle" || phase === "result" ? "left 0.25s ease-out" : "none",
          }}
          animate={phase === "grabbing" ? { scaleX: [1, 0.8, 1], scaleY: [1, 1.1, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          {/* Claw arms */}
          <div className="relative flex justify-between" style={{ height: 18 }}>
            {/* Left arm */}
            <div style={{
              width: 3, height: 18, background: "rgba(200,210,240,0.85)", borderRadius: 2,
              transformOrigin: "top center",
              transform: clawOpen ? "rotate(-25deg)" : "rotate(-5deg)",
              transition: "transform 0.2s",
              marginLeft: 4,
            }} />
            {/* Center */}
            <div style={{ width: 3, height: 14, background: "rgba(200,210,240,0.85)", borderRadius: 2, alignSelf: "flex-start", marginTop: 4 }} />
            {/* Right arm */}
            <div style={{
              width: 3, height: 18, background: "rgba(200,210,240,0.85)", borderRadius: 2,
              transformOrigin: "top center",
              transform: clawOpen ? "rotate(25deg)" : "rotate(5deg)",
              transition: "transform 0.2s",
              marginRight: 4,
            }} />
          </div>
        </motion.div>

        {/* Prize area */}
        <div
          className="absolute flex flex-wrap gap-2 p-4"
          style={{ left: 0, right: 0, bottom: 0, top: 120 }}
        >
          {prizes.map((p, i) => (
            <span key={i} className="text-xl md:text-2xl select-none"
              style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,100,0.5))" }}>
              {p}
            </span>
          ))}
        </div>

        {/* Win flash */}
        <AnimatePresence>
          {phase === "result" && won && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(2px)" }}
            >
              <div className="text-center">
                <div className="text-6xl mb-2">{won}</div>
                <p className="text-sm font-bold" style={{ fontFamily: P, color: "#FFD700" }}>{message}</p>
              </div>
            </motion.div>
          )}
          {phase === "result" && !won && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute bottom-4 left-0 right-0 text-center"
            >
              <p className="text-xs italic" style={{ fontFamily: G, color: "rgba(150,180,255,0.7)" }}>{message}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 mb-5">
        <button
          onClick={moveLeft}
          disabled={phase !== "idle"}
          className="w-12 h-12 rounded-full text-xl font-bold transition-all border border-border bg-card/80 hover:border-[var(--color-pastel-dark)] disabled:opacity-40"
          style={{ fontFamily: G }}
        >
          ◀
        </button>

        {phase === "idle" || phase === "result" ? (
          <motion.button
            onClick={phase === "result" ? reset : drop}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-full font-bold text-sm"
            style={{
              fontFamily: G,
              background: "linear-gradient(135deg, #4080C0, #6090D8)",
              color: "#fff",
              boxShadow: "0 0 16px rgba(80,130,220,0.4)",
            }}
          >
            {phase === "result" ? "thử lại" : "thả móc 🎯"}
          </motion.button>
        ) : (
          <div className="px-6 py-3 rounded-full text-sm text-foreground/40 border border-border" style={{ fontFamily: G }}>
            {phase === "dropping" ? "đang thả..." : phase === "grabbing" ? "đang gắp..." : "đang lên..."}
          </div>
        )}

        <button
          onClick={moveRight}
          disabled={phase !== "idle"}
          className="w-12 h-12 rounded-full text-xl font-bold transition-all border border-border bg-card/80 hover:border-[var(--color-pastel-dark)] disabled:opacity-40"
          style={{ fontFamily: G }}
        >
          ▶
        </button>
      </div>

      {/* Inventory */}
      {inventory.length > 0 && (
        <div className="w-full rounded-2xl border border-border bg-card/60 p-4">
          <p className="text-xs text-foreground/50 mb-2 text-center" style={{ fontFamily: G }}>
            🎁 kho báu của bạn ({inventory.length})
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {inventory.map((p, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }}
                className="text-2xl"
              >
                {p}
              </motion.span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
