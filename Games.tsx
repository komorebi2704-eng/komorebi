import { useNavigate } from "react-router";
import { motion } from "motion/react";

const G = "'EB Garamond', Georgia, serif";
const P = "'Playfair Display', Georgia, serif";

export function Games() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center w-full max-w-xl py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <motion.h2
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="text-xl md:text-2xl font-bold text-center mb-1"
        style={{ fontFamily: P, color: "var(--color-pastel-darkest)" }}
      >
        Vui chơi giải trí
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
        className="italic text-xs md:text-sm mb-8 text-center text-foreground/50"
        style={{ fontFamily: G }}
      >
        những trò chơi nhỏ trong vườn komo
      </motion.p>

      <div className="grid grid-cols-2 gap-4 w-full">
        {[
          {
            emoji: "🟦",
            title: "Block Blast",
            desc: "kéo các khối vào lưới để đặt — xóa hàng để ghi điểm. tiến trình được lưu lại.",
            path: "/games/block-blast",
            delay: 0.25,
          },
          {
            emoji: "📚",
            title: "Chăm ngoan học giỏi",
            desc: "ôn tập toán lý hóa sử địa qua các câu hỏi trắc nghiệm ngẫu nhiên.",
            path: "/games/study",
            delay: 0.35,
          },
        ].map((g) => (
          <motion.button
            key={g.path}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: g.delay }}
            onClick={() => navigate(g.path)}
            className="group relative flex flex-col items-center gap-3 rounded-2xl border border-border bg-card/80 p-6 cursor-pointer hover:border-[var(--color-pastel-dark)] transition-all overflow-hidden"
            style={{ minHeight: 160 }}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[var(--color-pastel-medium)]/8 pointer-events-none" />
            <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{g.emoji}</span>
            <h3 className="font-bold text-sm md:text-base text-foreground" style={{ fontFamily: P }}>{g.title}</h3>
            <p className="text-[11px] md:text-xs text-center text-foreground/50 leading-relaxed" style={{ fontFamily: G }}>{g.desc}</p>
          </motion.button>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        onClick={() => navigate(-1)}
        className="mt-8 px-6 py-2 rounded-full text-xs md:text-sm text-foreground/40 hover:text-foreground/70 border border-border transition-all"
        style={{ fontFamily: G }}
        whileHover={{ scale: 1.03 }}
      >
        ← quay về
      </motion.button>
    </div>
  );
}
