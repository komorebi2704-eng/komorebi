import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { X, ExternalLink } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

import img1 from "@/imports/image-1.png";
import img2 from "@/imports/image-2.png";
import img3 from "@/imports/image-3.png";
import video1 from "@/imports/Screen_Recording_20260323_150548_Chrome.mp4";
import video4 from "@/imports/Screen_Recording_20260316_015752_Chrome.mp4";

const GARAMOND = "'EB Garamond', Georgia, serif";
const PLAYFAIR = "'Playfair Display', Georgia, serif";

type ModalKey = "ticket" | "sotay" | "doiphuong" | "socao" | null;

function MediaLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-xs font-bold uppercase tracking-widest mb-2 text-center text-foreground/50"
      style={{ fontFamily: GARAMOND, letterSpacing: "0.2em" }}
    >
      {children}
    </p>
  );
}

function Portal({
  children,
  url,
  onClose,
}: {
  children: React.ReactNode;
  url: string;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center pt-[72px] pb-4 px-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 8 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="relative w-full max-w-lg rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
        style={{ maxHeight: "88vh", overflowY: "auto" }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-background/80 text-foreground/60 hover:text-foreground transition-colors"
        >
          <X size={18} />
        </button>

        <div className="p-5 md:p-6 flex flex-col gap-4">
          {children}

          {/* Link */}
          <div className="pt-2 border-t border-border flex flex-col items-center gap-2">
            <p
              className="text-xs text-foreground/40 italic text-center"
              style={{ fontFamily: GARAMOND }}
            >
              cổng dịch chuyển
            </p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all"
              style={{
                fontFamily: GARAMOND,
                background: "linear-gradient(135deg, #C8920A, #E8B86D)",
                color: "#1C0A00",
              }}
            >
              <ExternalLink size={14} />
              mở web
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const webs = [
  {
    key: "ticket" as ModalKey,
    emoji: "🎟️",
    title: "Web tạo ticket",
    short: "tạo receipt/hóa đơn cute cho couple",
  },
  {
    key: "sotay" as ModalKey,
    emoji: "🤝",
    title: "Web so tay",
    short: "so sánh size bàn tay của hai người",
  },
  {
    key: "doiphuong" as ModalKey,
    emoji: "👀",
    title: "Web xem đối phương ở góc nhìn của người còn lại",
    short: "mô phỏng góc nhìn theo chiều cao thực tế",
  },
  {
    key: "socao" as ModalKey,
    emoji: "📏",
    title: "Web so chiều cao",
    short: "so sánh chiều cao trực quan",
  },
];

export function WebNghich() {
  const navigate = useNavigate();
  const [open, setOpen] = useState<ModalKey>(null);

  return (
    <div className="flex flex-col items-center w-full max-w-xl py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <motion.h2
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-lg md:text-2xl font-bold text-center mb-1"
        style={{ fontFamily: PLAYFAIR, color: "var(--color-pastel-darkest)" }}
      >
        Một vài web nghịch chơi chơi
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="italic text-center text-xs md:text-sm mb-7 text-foreground/50"
        style={{ fontFamily: GARAMOND }}
      >
        nhấn vào khối để xem trước & mở web
      </motion.p>

      <div className="flex flex-col gap-3 w-full">
        {webs.map((w, i) => (
          <motion.button
            key={w.key}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.38, delay: 0.18 + i * 0.07 }}
            onClick={() => setOpen(w.key)}
            className="group flex items-center gap-4 px-4 py-4 md:px-5 rounded-2xl border border-border bg-card/80 hover:border-[var(--color-pastel-dark)] transition-all cursor-pointer text-left"
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-2xl flex-shrink-0">{w.emoji}</span>
            <div className="flex-1 min-w-0">
              <p
                className="text-sm md:text-base font-bold text-foreground group-hover:text-[var(--color-pastel-darkest)] transition-colors leading-snug"
                style={{ fontFamily: PLAYFAIR }}
              >
                {w.title}
              </p>
              <p
                className="text-xs md:text-sm text-foreground/50 mt-0.5 leading-relaxed italic"
                style={{ fontFamily: GARAMOND }}
              >
                {w.short}
              </p>
            </div>
            <ExternalLink size={14} className="flex-shrink-0 text-foreground/25 group-hover:text-[var(--color-pastel-dark)] transition-colors" />
          </motion.button>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        onClick={() => navigate(-1)}
        className="mt-8 px-6 py-2 rounded-full text-xs md:text-sm transition-all text-foreground/40 hover:text-foreground/70 border border-border"
        style={{ fontFamily: GARAMOND }}
        whileHover={{ scale: 1.03 }}
      >
        ← quay về
      </motion.button>

      {/* ─── Modals ─── */}
      <AnimatePresence>
        {/* Web tạo ticket — image + video side by side */}
        {open === "ticket" && (
          <Portal url="https://doldimseom.github.io/doldimseumsheet/DimseomReceipt.html" onClose={() => setOpen(null)}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <MediaLabel>sản phẩm</MediaLabel>
                <ImageWithFallback
                  src={img1}
                  alt="receipt sample"
                  className="w-full rounded-xl object-contain max-h-72"
                />
              </div>
              <div>
                <MediaLabel>hướng dẫn cơ bản</MediaLabel>
                <video
                  src={video1}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full rounded-xl max-h-72 bg-black"
                />
              </div>
            </div>
          </Portal>
        )}

        {/* Web so tay — image + text */}
        {open === "sotay" && (
          <Portal url="https://qwertyaz111.github.io/hand-size-comparison/" onClose={() => setOpen(null)}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div>
                <MediaLabel>sản phẩm</MediaLabel>
                <ImageWithFallback
                  src={img2}
                  alt="hand size comparison"
                  className="w-full rounded-xl object-contain max-h-72"
                />
              </div>
              <div className="flex flex-col justify-center gap-3 py-2">
                <p
                  className="text-sm md:text-base leading-relaxed text-foreground/80"
                  style={{ fontFamily: GARAMOND }}
                >
                  nhập tên rồi nhập chiều cao, nó sẽ tự nhảy size tay nhé.
                </p>
              </div>
            </div>
          </Portal>
        )}

        {/* Web xem đối phương — video + text */}
        {open === "doiphuong" && (
          <Portal url="https://qwertyaz111.github.io/eye-level-simulator/" onClose={() => setOpen(null)}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div>
                <MediaLabel>sản phẩm</MediaLabel>
                <video
                  src={video4}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full rounded-xl max-h-72 bg-black"
                />
              </div>
              <div className="flex flex-col justify-center gap-3 py-2">
                <p
                  className="text-sm md:text-base leading-relaxed text-foreground/80"
                  style={{ fontFamily: GARAMOND }}
                >
                  nhập tên và chiều cao, chỉnh khoảng cách đứng của cả hai là được (ngoài ra còn có so chân nữa).
                </p>
              </div>
            </div>
          </Portal>
        )}

        {/* Web so chiều cao — image + text */}
        {open === "socao" && (
          <Portal url="https://hikaku-sitatter.com/" onClose={() => setOpen(null)}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div>
                <MediaLabel>sản phẩm</MediaLabel>
                <ImageWithFallback
                  src={img3}
                  alt="height comparison"
                  className="w-full rounded-xl object-contain max-h-72"
                />
              </div>
              <div className="flex flex-col justify-center gap-3 py-2">
                <p
                  className="text-sm md:text-base leading-relaxed text-foreground/80"
                  style={{ fontFamily: GARAMOND }}
                >
                  chọn giới tính, nhập tên, nhập chiều cao.
                </p>
              </div>
            </div>
          </Portal>
        )}
      </AnimatePresence>
    </div>
  );
}
