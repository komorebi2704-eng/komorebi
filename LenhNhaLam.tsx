import { useNavigate } from "react-router";
import { motion } from "motion/react";

const GARAMOND = "'EB Garamond', Georgia, serif";
const PLAYFAIR = "'Playfair Display', Georgia, serif";

const topBoxes = [
  {
    emoji: "⚙️",
    title: "Các lệnh điều khiển / nắn AI",
    desc: "lệnh tóm tắt, chuyển sinh, jailbreak và tối ưu hoá trải nghiệm",
    path: "/lenh-nha-lam/dieu-khien",
    delay: 0.3,
  },
  {
    emoji: "📋",
    title: "Prompt phụ lục",
    desc: "các prompt mini hỗ trợ tình huống đặc biệt trong roleplay",
    path: "/lenh-nha-lam/phu-luc",
    delay: 0.4,
  },
];

export function LenhNhaLam() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center w-full max-w-xl py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <motion.h2
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-xl md:text-2xl font-bold text-center mb-2"
        style={{ fontFamily: PLAYFAIR, color: "var(--color-pastel-darkest)" }}
      >
        Lệnh nhà làm
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="italic text-center text-sm mb-8 text-foreground/50"
        style={{ fontFamily: GARAMOND }}
      >
        kho lệnh và prompt của em komo
      </motion.p>

      {/* Top row: 2 equal boxes */}
      <div className="grid grid-cols-2 gap-4 md:gap-5 w-full mb-4 md:mb-5">
        {topBoxes.map((box) => (
          <motion.button
            key={box.path}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: box.delay }}
            onClick={() => navigate(box.path)}
            className="group relative flex flex-col items-center justify-center rounded-2xl border-2 overflow-hidden cursor-pointer bg-card border-border transition-all p-5 md:p-7 gap-3"
            style={{ minHeight: "clamp(150px, 35vw, 240px)" }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-[var(--color-pastel-medium)]/10" />
            <div className="absolute top-0 left-0 right-0 h-px bg-[var(--color-pastel-dark)]/30" />
            <span className="text-3xl md:text-4xl relative z-10 group-hover:scale-110 transition-transform duration-300">
              {box.emoji}
            </span>
            <h3
              className="text-xs sm:text-sm md:text-base font-bold text-center text-foreground relative z-10 leading-snug"
              style={{ fontFamily: PLAYFAIR }}
            >
              {box.title}
            </h3>
            <p
              className="text-[11px] md:text-sm text-center text-foreground/55 relative z-10 leading-relaxed hidden sm:block"
              style={{ fontFamily: GARAMOND }}
            >
              {box.desc}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Bottom row: full-width third box */}
      <motion.button
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        onClick={() => navigate("/lenh-nha-lam/web-nghich")}
        className="group relative flex flex-col items-center justify-center rounded-2xl border-2 overflow-hidden cursor-pointer bg-card border-border transition-all p-5 md:p-6 gap-2 w-full"
        style={{ minHeight: 90 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-[var(--color-pastel-medium)]/10" />
        <div className="absolute top-0 left-0 right-0 h-px bg-[var(--color-pastel-dark)]/30" />
        <div className="flex items-center gap-3 relative z-10">
          <span className="text-2xl md:text-3xl group-hover:scale-110 transition-transform duration-300">🎮</span>
          <h3
            className="text-sm md:text-base font-bold text-foreground leading-snug"
            style={{ fontFamily: PLAYFAIR }}
          >
            Một vài web nghịch chơi chơi
          </h3>
        </div>
        <p
          className="text-xs md:text-sm text-foreground/55 relative z-10 leading-relaxed text-center"
          style={{ fontFamily: GARAMOND }}
        >
          so tay, so chiều cao, tạo ticket, xem góc nhìn đối phương
        </p>
      </motion.button>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65 }}
        onClick={() => navigate(-1)}
        className="mt-8 px-6 py-2 rounded-full text-xs md:text-sm transition-all text-foreground/40 hover:text-foreground/70 border border-border"
        style={{ fontFamily: GARAMOND }}
        whileHover={{ scale: 1.03 }}
      >
        ← quay về
      </motion.button>
    </div>
  );
}
