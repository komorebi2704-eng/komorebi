import { useNavigate } from "react-router";
import { motion } from "motion/react";

function SmallBox({
  emoji,
  label,
  delay,
  onClick,
}: {
  emoji: string;
  label: string;
  delay: number;
  onClick?: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      onClick={onClick}
      className="group relative flex flex-col items-center justify-center gap-1.5 rounded-xl border overflow-hidden cursor-pointer py-4 px-2 md:py-5 md:px-3 transition-all bg-card border-border hover:opacity-90"
      style={{ minHeight: 80 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-[var(--color-pastel-medium)]/10" />
      <span className="text-xl md:text-2xl relative z-10">
        {emoji}
      </span>
      <span
        className="text-xs md:text-sm font-bold text-center relative z-10 leading-tight text-foreground/80"
        style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
      >
        {label}
      </span>
    </motion.button>
  );
}

export function Explore() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center w-full max-w-2xl py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Marquee ticker */}
      <div className="w-full overflow-hidden mb-4 py-1.5 border-y" style={{ borderColor: "rgba(212,160,20,0.15)" }}>
        <div
          className="whitespace-nowrap"
          style={{ animation: "komo-marquee 22s linear infinite", display: "inline-block", fontFamily: "'EB Garamond', Georgia, serif", color: "rgba(212,160,20,0.6)", fontSize: "0.75rem", letterSpacing: "0.08em" }}
        >
          ✦&nbsp;&nbsp;Chào mừng các tia nắng nhỏ đã rơi xuống vườn của em komo&nbsp;&nbsp;✦&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;✦&nbsp;&nbsp;Đã có link của Hideyoshi Ryuju, mời mọi người ghé chơi&nbsp;&nbsp;✦&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </div>
      </div>

      <motion.h2
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-1 tracking-widest uppercase text-xs md:text-sm"
        style={{
          fontFamily: "'EB Garamond', Georgia, serif",
          color: "var(--color-pastel-dark)",
          letterSpacing: "0.25em",
        }}
      >
        ✦ vũ trụ đang lắng nghe ✦
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-center mb-5 md:mb-8 text-xs md:text-sm"
        style={{ fontFamily: "'EB Garamond', Georgia, serif", color: "var(--color-pastel-text-muted)" }}
      >
        hãy chọn con đường bạn muốn bước vào
      </motion.p>

      {/* Row 1: Tarot + Kinh Dịch */}
      <div className="grid grid-cols-2 gap-3 md:gap-5 w-full mb-3 md:mb-4">
        {[
          { icon: "✦", title: "Lắng nghe vũ trụ", sub: "tarot", desc: "Lá bài Tarot mà vũ trụ dành riêng cho bạn hôm nay", path: "/tarot", delay: 0.3, dx: -30 },
          { icon: "☯", title: "Gieo duyên trời định", sub: "kinh dịch", desc: "Gieo quẻ để khám phá vận mệnh từ trí tuệ ngàn năm tiền nhân", path: "/kinh-dich", delay: 0.35, dx: 30 },
        ].map((card) => (
          <motion.button
            key={card.path}
            initial={{ opacity: 0, x: card.dx }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: card.delay }}
            onClick={() => navigate(card.path)}
            className="group relative flex flex-col items-center justify-center rounded-2xl border-2 overflow-hidden cursor-pointer bg-card border-border transition-all"
            style={{ minHeight: "clamp(130px, 28vw, 240px)" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Hover glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[var(--color-pastel-medium)]/10" />
            {/* Top/bottom accent lines */}
            <div className="absolute top-0 left-0 right-0 h-px bg-[var(--color-pastel-dark)]/30" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-[var(--color-pastel-dark)]/30" />

            <div className="relative z-10 flex flex-col items-center gap-2 md:gap-3 p-3 md:p-7">
              <div className="text-3xl md:text-5xl mb-0.5 md:mb-1 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3
                className="text-xs sm:text-sm md:text-xl font-bold text-center text-foreground"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {card.title}
              </h3>
              <p
                className="text-center leading-relaxed text-foreground/60 hidden md:block"
                style={{ fontFamily: "'EB Garamond', Georgia, serif", fontSize: "0.9rem" }}
              >
                {card.desc}
              </p>
              <span
                className="text-[10px] md:text-xs tracking-[0.25em] uppercase mt-0.5 md:mt-2 text-[var(--color-pastel-dark)]/70"
                style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
              >
                {card.sub}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Row 2: Thần số học + Oracle Moonology */}
      <div className="grid grid-cols-2 gap-3 md:gap-5 w-full mb-3 md:mb-5">
        {[
          { icon: "★", title: "Con số định mệnh", sub: "thần số học", desc: "Khám phá số chủ đạo qua tên của bạn", path: "/destiny", delay: 0.4, dx: -20 },
          { icon: "☽", title: "Oracle Moonology", sub: "bài trăng", desc: "Thông điệp từ ánh sáng Mặt Trăng", path: "/moonology", delay: 0.45, dx: 20 },
        ].map((card) => (
          <motion.button
            key={card.path}
            initial={{ opacity: 0, x: card.dx }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: card.delay }}
            onClick={() => navigate(card.path)}
            className="group relative flex flex-col items-center justify-center rounded-2xl border-2 overflow-hidden cursor-pointer bg-card border-border transition-all"
            style={{ minHeight: "clamp(110px, 22vw, 180px)" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[var(--color-pastel-medium)]/10" />
            <div className="absolute top-0 left-0 right-0 h-px bg-[var(--color-pastel-dark)]/30" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-[var(--color-pastel-dark)]/30" />
            <div className="relative z-10 flex flex-col items-center gap-1.5 md:gap-3 p-3 md:p-6">
              <div className="text-2xl md:text-4xl mb-0.5 group-hover:scale-110 transition-transform duration-300" style={{ color:"var(--color-pastel-darkest)", textShadow:"0 0 12px rgba(212,160,20,0.4)" }}>
                {card.icon}
              </div>
              <h3 className="text-xs sm:text-sm md:text-lg font-bold text-center text-foreground" style={{ fontFamily:"'Playfair Display',Georgia,serif" }}>
                {card.title}
              </h3>
              <p className="text-center text-foreground/60 hidden md:block" style={{ fontFamily:"'EB Garamond',Georgia,serif", fontSize:"0.85rem" }}>
                {card.desc}
              </p>
              <span className="text-[9px] md:text-[10px] tracking-[0.22em] uppercase mt-0.5 text-[var(--color-pastel-dark)]/65" style={{ fontFamily:"'EB Garamond',Georgia,serif" }}>
                {card.sub}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Row 1: Giới thiệu + Characters */}
      <div className="grid grid-cols-2 gap-3 md:gap-4 w-full mb-3 md:mb-4">
        <SmallBox emoji="🌸" label="Lời ngỏ hiên nhà" delay={0.5} onClick={() => navigate("/gioi-thieu")} />
        <SmallBox emoji="🌊" label="Điểm hẹn tơ vương" delay={0.55} onClick={() => navigate("/characters")} />
      </div>

      {/* Row 2: Lệnh nhà làm + Truyện ngắn + Donate */}
      <div className="grid grid-cols-3 gap-3 md:gap-4 w-full mb-3 md:mb-4">
        <SmallBox emoji="🌷" label="Bí kíp dệt mộng" delay={0.6} onClick={() => navigate("/lenh-nha-lam")} />
        <SmallBox emoji="🎐" label="Chuyện kể bên hiên" delay={0.65} onClick={() => navigate("/truyen-ngan")} />
        <SmallBox emoji="🍵" label="Nuôi mộng lớn dần" delay={0.7} onClick={() => navigate("/donate")} />
      </div>

      {/* Row 3: Góc nhỏ la cà (full-width) */}
      <motion.button
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.75 }}
        onClick={() => navigate("/games")}
        className="group relative flex items-center justify-center gap-3 rounded-2xl border-2 overflow-hidden cursor-pointer bg-card border-border transition-all p-4 md:p-5 w-full mb-3 md:mb-4"
        style={{ minHeight: 76 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-[var(--color-pastel-medium)]/10" />
        <div className="absolute top-0 left-0 right-0 h-px bg-[var(--color-pastel-dark)]/30" />
        <span className="text-2xl md:text-3xl group-hover:scale-110 transition-transform duration-300 relative z-10">🎮</span>
        <div className="relative z-10 flex flex-col items-start gap-0.5">
          <h3 className="text-sm md:text-base font-bold text-foreground" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Góc nhỏ la cà
          </h3>
        </div>
      </motion.button>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        onClick={() => navigate(-1)}
        className="mt-7 md:mt-10 px-6 py-2 rounded-full text-xs md:text-sm transition-all text-foreground/40 hover:text-foreground/70 border border-border"
        style={{ fontFamily: "'EB Garamond', Georgia, serif" }}
        whileHover={{ scale: 1.03 }}
      >
        ← quay về
      </motion.button>
    </div>
  );
}
