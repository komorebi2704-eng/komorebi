import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { tarotDeck, TarotCard } from "../data/tarotDeck";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

type Phase = "idle" | "shuffling" | "revealed";

const CARD_BACK_STYLE: React.CSSProperties = {
  background: "linear-gradient(135deg, #1C1004 0%, #2E1C08 40%, #1C1004 100%)",
  border: "2px solid rgba(212,160,20,0.5)",
  borderRadius: "12px",
};

function CardBack({ style }: { style?: React.CSSProperties }) {
  return (
    <div
      className="w-full h-full flex items-center justify-center relative overflow-hidden"
      style={{ ...CARD_BACK_STYLE, ...style }}
    >
      {/* Decorative pattern */}
      <div className="absolute inset-2 rounded-lg opacity-30" style={{ border: "1px solid rgba(212,160,20,0.4)" }} />
      <div className="absolute inset-4 rounded-lg opacity-20" style={{ border: "1px solid rgba(212,160,20,0.4)" }} />
      <span className="text-3xl" style={{ filter: "drop-shadow(0 0 8px rgba(212,160,20,0.7))" }}>✦</span>
    </div>
  );
}

export function Tarot() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>("idle");
  const [drawnCard, setDrawnCard] = useState<TarotCard | null>(null);
  const [showCardInfo, setShowCardInfo] = useState(false);

  // Shuffle positions for 3 cards during shuffle phase
  const shuffleVariants = [
    { x: [-40, 60, -20, 40, 0], y: [-10, 20, -15, 5, 0], rotate: [-12, 15, -8, 10, 0] },
    { x: [30, -50, 40, -10, 0], y: [15, -20, 10, -8, 0], rotate: [10, -18, 12, -5, 0] },
    { x: [-20, 40, -60, 20, 0], y: [-8, 15, -20, 10, 0], rotate: [8, -12, 16, -8, 0] },
  ];

  const handleAccept = () => {
    const card = tarotDeck[Math.floor(Math.random() * tarotDeck.length)];
    setDrawnCard(card);
    setPhase("shuffling");
    setTimeout(() => {
      setPhase("revealed");
      setTimeout(() => setShowCardInfo(true), 800);
    }, 3200);
  };

  const handleReset = () => {
    setPhase("idle");
    setDrawnCard(null);
    setShowCardInfo(false);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mt-4 animate-in fade-in duration-500">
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
          className="text-center mb-2 text-xl md:text-2xl"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            color: "#E8C878",
            textShadow: "0 0 20px rgba(212,160,20,0.4)",
          }}
        >
          Lá bài đại diện cho bạn ngày hôm nay
        </motion.h2>
        <div className="mb-8 h-px w-32 mx-auto" style={{ background: "linear-gradient(90deg, transparent, rgba(212,160,20,0.5), transparent)" }} />

        {/* Three cards */}
        <div className="flex items-end justify-center gap-4 md:gap-6 mb-8 perspective-[1200px]">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="relative flex-shrink-0"
              style={{ width: 90, height: 155 }}
              animate={
                phase === "shuffling"
                  ? {
                      x: shuffleVariants[i].x,
                      y: shuffleVariants[i].y,
                      rotate: shuffleVariants[i].rotate,
                      zIndex: [0, i + 1, (i + 2) % 3, i, 0],
                    }
                  : { x: 0, y: 0, rotate: 0 }
              }
              transition={
                phase === "shuffling"
                  ? { duration: 3, ease: "easeInOut", times: [0, 0.25, 0.5, 0.75, 1] }
                  : { duration: 0.5, ease: "easeOut" }
              }
            >
              {/* Flip wrapper for middle card */}
              {i === 1 ? (
                <motion.div
                  className="w-full h-full"
                  style={{ perspective: 1200 }}
                >
                  <motion.div
                    className="w-full h-full relative"
                    style={{ transformStyle: "preserve-3d" }}
                    animate={{ rotateY: phase === "revealed" ? 180 : 0 }}
                    transition={{ duration: 0.7, delay: 0.1, ease: "easeInOut" }}
                  >
                    {/* Back face */}
                    <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
                      <CardBack />
                    </div>
                    {/* Front face */}
                    <div
                      className="absolute inset-0 rounded-xl overflow-hidden flex flex-col"
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        border: "2px solid rgba(212,160,20,0.6)",
                        boxShadow: "0 0 20px rgba(212,160,20,0.3)",
                      }}
                    >
                      {drawnCard && (
                        <ImageWithFallback
                          src={drawnCard.image}
                          alt={drawnCard.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              ) : (
                <CardBack />
              )}

              {/* Card name below middle card after reveal */}
              {i === 1 && phase === "revealed" && drawnCard && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-center"
                  style={{
                    fontFamily: "'EB Garamond', Georgia, serif",
                    color: "#D4A017",
                    textShadow: "0 0 8px rgba(212,160,20,0.4)",
                  }}
                >
                  {drawnCard.name}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Shuffling indicator */}
        <AnimatePresence>
          {phase === "shuffling" && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.6, 1] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, repeat: 2, ease: "easeInOut" }}
              className="mb-6 text-sm italic"
              style={{ fontFamily: "'EB Garamond', Georgia, serif", color: "#B8904A" }}
            >
              ✦ vũ trụ đang xáo bài cho bạn... ✦
            </motion.p>
          )}
        </AnimatePresence>

        {/* Accept button */}
        {phase === "idle" && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            onClick={handleAccept}
            className="mt-2 px-8 py-3 rounded-full font-bold transition-all"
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
            Đón nhận thông điệp
          </motion.button>
        )}

        {/* Card info panel */}
        <AnimatePresence>
          {phase === "revealed" && showCardInfo && drawnCard && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full mt-10 rounded-xl p-5 border"
              style={{
                background: "rgba(18,10,2,0.8)",
                border: "1px solid rgba(212,160,20,0.25)",
              }}
            >
              {/* Keywords */}
              <div
                className="text-center mb-4 text-base font-bold"
                style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#D4A017" }}
              >
                ✦ {drawnCard.keyword} ✦
              </div>

              {/* Meaning */}
              <div className="mb-4">
                <span
                  className="font-bold text-base"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#E8C878" }}
                >
                  Ý nghĩa:{" "}
                </span>
                <span
                  style={{ fontFamily: "'EB Garamond', Georgia, serif", color: "#D4C090", lineHeight: 1.7, fontSize: "1rem" }}
                >
                  {drawnCard.meaning}
                </span>
              </div>

              {/* Story */}
              <div
                className="pl-4 border-l-2"
                style={{ borderColor: "rgba(212,160,20,0.4)" }}
              >
                <span
                  className="font-bold text-base block mb-1"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#E8C878" }}
                >
                  Câu chuyện:
                </span>
                <span
                  className="italic"
                  style={{ fontFamily: "'EB Garamond', Georgia, serif", color: "#B8A070", lineHeight: 1.7, fontSize: "1rem" }}
                >
                  {drawnCard.story}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Action buttons */}
      {phase === "revealed" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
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
            Rút bài lại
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
