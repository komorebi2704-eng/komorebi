import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { hexagrams, Hexagram } from "../data/hexagramData";

type Phase = "idle" | "casting" | "revealed";

const FORTUNE_COLORS: Record<string, string> = {
  "cát đại": "#FFD700",
  "cát": "#90EE90",
  "bình": "#87CEEB",
  "hung": "#FF8C69",
};

const FORTUNE_LABELS: Record<string, string> = {
  "cát đại": "✦ Đại Cát — Vô Cùng Thuận Lợi",
  "cát": "✦ Cát — Thuận Lợi",
  "bình": "~ Bình — Trung Bình",
  "hung": "✗ Hung — Cẩn Trọng",
};

function HexagramSymbol({ id }: { id: number }) {
  // Generate 6 lines for the hexagram based on id
  const lines: boolean[] = [];
  let n = id - 1;
  for (let i = 0; i < 6; i++) {
    lines.unshift(!!(n & (1 << i)));
  }
  return (
    <div className="flex flex-col-reverse gap-1.5 items-center">
      {lines.map((isSolid, i) => (
        <div key={i} className="flex gap-1">
          {isSolid ? (
            <div className="h-2.5 rounded-sm" style={{ width: 52, background: "rgba(212,160,20,0.85)" }} />
          ) : (
            <>
              <div className="h-2.5 rounded-sm" style={{ width: 22, background: "rgba(212,160,20,0.85)" }} />
              <div className="h-2.5 rounded-sm" style={{ width: 22, background: "rgba(212,160,20,0.85)" }} />
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export function KinhDich() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<Hexagram | null>(null);

  const handleCast = () => {
    setPhase("casting");
    setTimeout(() => {
      const hex = hexagrams[Math.floor(Math.random() * hexagrams.length)];
      setResult(hex);
      setPhase("revealed");
    }, 2200);
  };

  const handleReset = () => {
    setPhase("idle");
    setResult(null);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-xl mt-4 animate-in fade-in duration-500">
      {/* Floating block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full rounded-2xl border p-6 md:p-8 flex flex-col items-center"
        style={{
          background: "linear-gradient(160deg, #1A0E04 0%, #231508 100%)",
          border: "1px solid rgba(212,160,20,0.3)",
          boxShadow: "0 8px 40px rgba(0,0,0,0.6), 0 0 60px rgba(212,160,20,0.05)",
        }}
      >
        {/* Title */}
        <motion.h2
          className="text-center text-xl md:text-2xl mb-2"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            color: "#E8C878",
            textShadow: "0 0 20px rgba(212,160,20,0.4)",
          }}
        >
          Xoay chuyển càn khôn
        </motion.h2>
        <div className="mb-6 h-px w-32 mx-auto" style={{ background: "linear-gradient(90deg, transparent, rgba(212,160,20,0.5), transparent)" }} />

        {/* Yin Yang symbol */}
        <motion.div
          className="text-5xl mb-5"
          animate={phase === "casting" ? { rotate: [0, 360] } : {}}
          transition={{ duration: 2, ease: "linear", repeat: phase === "casting" ? Infinity : 0 }}
          style={{ filter: "drop-shadow(0 0 14px rgba(212,160,20,0.6))" }}
        >
          ☯
        </motion.div>

        {/* Question text */}
        <p
          className="text-center mb-8 text-base italic"
          style={{ fontFamily: "'EB Garamond', Georgia, serif", color: "#B8904A" }}
        >
          Quẻ của bạn hôm nay là gì?
        </p>

        {/* Idle state: cast button */}
        {phase === "idle" && (
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={handleCast}
            className="px-8 py-3 rounded-full font-bold transition-all"
            style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              fontSize: "1.1rem",
              background: "linear-gradient(135deg, #C8920A, #E8B86D, #C8920A)",
              color: "#1C0A00",
              boxShadow: "0 0 20px rgba(200,146,10,0.35)",
            }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(200,146,10,0.55)" }}
            whileTap={{ scale: 0.97 }}
          >
            Gieo quẻ
          </motion.button>
        )}

        {/* Casting animation */}
        <AnimatePresence>
          {phase === "casting" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="flex gap-3">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-3 h-3 rounded-full"
                    style={{ background: "#D4A017" }}
                    animate={{ y: [-6, 6, -6], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
                  />
                ))}
              </div>
              <p
                className="text-sm italic"
                style={{ fontFamily: "'EB Garamond', Georgia, serif", color: "#B8904A" }}
              >
                đang gieo duyên trời định...
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result */}
        <AnimatePresence>
          {phase === "revealed" && result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full flex flex-col items-center"
            >
              {/* Hexagram lines */}
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mb-4"
              >
                <HexagramSymbol id={result.id} />
              </motion.div>

              {/* Quẻ name + Chinese character */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center mb-1"
              >
                <span
                  className="text-2xl font-bold"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    color: "#E8C878",
                    textShadow: "0 0 16px rgba(212,160,20,0.4)",
                  }}
                >
                  Quẻ {result.name}
                </span>
                <span
                  className="ml-3 text-2xl"
                  style={{ color: "rgba(212,160,20,0.5)" }}
                >
                  {result.chineseName}
                </span>
              </motion.div>

              {/* Fortune badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="mb-5 px-4 py-1.5 rounded-full text-sm font-bold"
                style={{
                  fontFamily: "'EB Garamond', Georgia, serif",
                  color: FORTUNE_COLORS[result.fortune],
                  background: `${FORTUNE_COLORS[result.fortune]}18`,
                  border: `1px solid ${FORTUNE_COLORS[result.fortune]}40`,
                }}
              >
                {FORTUNE_LABELS[result.fortune]}
              </motion.div>

              {/* Meaning */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="w-full rounded-xl p-5 border"
                style={{
                  background: "rgba(18,10,2,0.7)",
                  border: "1px solid rgba(212,160,20,0.2)",
                }}
              >
                <p
                  className="text-center mb-3 font-bold"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#D4A017" }}
                >
                  {result.meaning}
                </p>
                <p
                  className="leading-relaxed text-center"
                  style={{ fontFamily: "'EB Garamond', Georgia, serif", color: "#C4A06A", fontSize: "1rem", lineHeight: 1.75 }}
                >
                  {result.description}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Action buttons */}
      {phase === "revealed" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex gap-4 mt-6 w-full max-w-sm"
        >
          <button
            onClick={handleReset}
            className="flex-1 py-3 rounded-full text-sm font-bold transition-all"
            style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              background: "rgba(212,160,20,0.12)",
              border: "1px solid rgba(212,160,20,0.4)",
              color: "#D4A017",
            }}
          >
            Gieo quẻ lại
          </button>
          <button
            onClick={() => navigate(-1)}
            className="flex-1 py-3 rounded-full text-sm font-bold transition-all"
            style={{
              fontFamily: "'EB Garamond', Georgia, serif",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(212,160,20,0.2)",
              color: "rgba(212,160,20,0.55)",
            }}
          >
            Quay về
          </button>
        </motion.div>
      )}

      {phase === "idle" && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          onClick={() => navigate(-1)}
          className="mt-6 px-6 py-2 rounded-full text-sm transition-all"
          style={{
            fontFamily: "'EB Garamond', Georgia, serif",
            color: "rgba(212,160,20,0.45)",
            border: "1px solid rgba(212,160,20,0.15)",
          }}
        >
          ← quay về
        </motion.button>
      )}
    </div>
  );
}
