import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { stories } from "../data/storiesData";
import coverImg from "@/imports/image-4.png";

const GARAMOND = "'EB Garamond', Georgia, serif";
const PLAYFAIR = "'Playfair Display', Georgia, serif";

const coverMap: Record<string, string> = {
  "ta-gia-cover": coverImg,
};

export function TruyenNgan() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center w-full max-w-2xl py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <motion.h2
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-xl md:text-2xl font-bold text-center mb-1"
        style={{ fontFamily: PLAYFAIR, color: "var(--color-pastel-darkest)" }}
      >
        Truyện ngắn
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="italic text-center text-xs md:text-sm mb-7 text-foreground/50"
        style={{ fontFamily: GARAMOND }}
      >
        những mẩu truyện nhỏ của komo
      </motion.p>

      {/* 3-column grid */}
      <div className="grid grid-cols-3 gap-3 md:gap-4 w-full">
        {stories.map((story, i) => (
          <motion.button
            key={story.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.07 }}
            onClick={() => navigate(`/truyen-ngan/${story.id}`)}
            className="group flex flex-col rounded-2xl border border-border bg-card/80 overflow-hidden cursor-pointer text-left hover:border-[var(--color-pastel-dark)] transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            {/* Cover image */}
            <div className="w-full aspect-square overflow-hidden bg-muted">
              <ImageWithFallback
                src={coverMap[story.cover] ?? ""}
                alt={story.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Card body */}
            <div className="p-2.5 md:p-3.5 flex flex-col gap-2">
              <h3
                className="text-[11px] md:text-sm font-bold text-foreground leading-snug line-clamp-3"
                style={{ fontFamily: PLAYFAIR }}
              >
                {story.title}
              </h3>

              {/* Divider */}
              <div className="w-full h-px bg-border" />

              <p
                className="italic text-[10px] md:text-xs text-foreground/55 leading-relaxed line-clamp-3"
                style={{ fontFamily: GARAMOND }}
              >
                {story.tags}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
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
