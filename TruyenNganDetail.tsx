import { useNavigate, useParams } from "react-router";
import { motion } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { stories } from "../data/storiesData";
import coverImg from "@/imports/image-4.png";

const GARAMOND = "'EB Garamond', Georgia, serif";
const PLAYFAIR = "'Playfair Display', Georgia, serif";

const coverMap: Record<string, string> = {
  "ta-gia-cover": coverImg,
};

export function TruyenNganDetail() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const story = stories.find((s) => s.id === id);

  if (!story) {
    return (
      <div className="flex flex-col items-center py-10 gap-4">
        <p style={{ fontFamily: GARAMOND }} className="text-foreground/50 italic">
          truyện không tồn tại hoặc đã bị gỡ...
        </p>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 rounded-full border border-border text-xs text-foreground/50"
          style={{ fontFamily: GARAMOND }}
        >
          ← quay về
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full max-w-xl py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Story card / floating block */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="w-full rounded-2xl border border-border bg-card/80 backdrop-blur-sm overflow-hidden shadow-md"
      >
        {/* Cover + meta */}
        <div className="flex gap-4 p-4 md:p-5 border-b border-border">
          <div className="flex-shrink-0 w-24 md:w-32 rounded-xl overflow-hidden aspect-[3/4] bg-muted">
            <ImageWithFallback
              src={coverMap[story.cover] ?? ""}
              alt={story.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-2 min-w-0">
            <h2
              className="text-sm md:text-lg font-bold text-foreground leading-snug"
              style={{ fontFamily: PLAYFAIR }}
            >
              {story.title}
            </h2>
            <div className="w-10 h-px bg-[var(--color-pastel-dark)]/40" />
            <p
              className="italic text-xs md:text-sm text-foreground/55 leading-relaxed"
              style={{ fontFamily: GARAMOND }}
            >
              {story.tags}
            </p>
          </div>
        </div>

        {/* Story content */}
        <div className="p-5 md:p-6 flex flex-col gap-3 md:gap-4">
          {story.paragraphs.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.018, duration: 0.3 }}
              className="text-sm md:text-base text-foreground/85 leading-[1.85]"
              style={{ fontFamily: GARAMOND }}
            >
              {para}
            </motion.p>
          ))}
        </div>
      </motion.div>

      {/* Actions */}
      <div className="flex gap-3 mt-6">
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2 rounded-full text-xs md:text-sm transition-all text-foreground/40 hover:text-foreground/70 border border-border"
          style={{ fontFamily: GARAMOND }}
        >
          ← quay về danh sách
        </button>
      </div>
    </div>
  );
}
