import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

const GARAMOND = "'EB Garamond', Georgia, serif";
const PLAYFAIR = "'Playfair Display', Georgia, serif";

const commands = [
  {
    title: "Lệnh chuyển sinh",
    url: "https://ellipsus.com/read/3tdnwB4N5HOSncR95FX4zX/lnh-chuyn-sinh",
    desc: "sử dụng để tóm tắt đoạn chat khi đã nhiều tokens, lag, đơ sang playground mới. sẽ có chỉnh sửa thêm.",
  },
  {
    title: "Lệnh tóm tắt 100 phản hồi",
    url: "https://ellipsus.com/read/i5yu4Xr0y6N0pWqOhJ6IH/lnh-tm-tt-100",
    desc: "sử dụng để tóm tắt 100 phản hồi ngắn nhất, sau đó xóa thủ công.",
  },
  {
    title: "Jailbreak",
    url: "https://ellipsus.com/read/66YOXqNpOeWXIFxOxO5cOg/jailbreak",
    desc: "dùng để vượt kiểm duyệt, chat 18+.",
  },
  {
    title: "Các lệnh lẻ để tối ưu hóa trải nghiệm khi chơi",
    url: "https://ellipsus.com/read/5MVEB0Fh4jitySjJjJZuyr/lnh-tay",
    desc: "bao gồm các lệnh thúc đẩy cốt truyện, khắc phục văn phong lỗi diễn đạt, vượt rào khi bị gõ content block,... sẽ cập nhật thêm.",
  },
];

export function DieuKhienAI() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center w-full max-w-xl py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <motion.h2
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-lg md:text-2xl font-bold text-center mb-1"
        style={{ fontFamily: PLAYFAIR, color: "var(--color-pastel-darkest)" }}
      >
        Các lệnh điều khiển / nắn AI
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="italic text-center text-xs md:text-sm mb-7 text-foreground/50"
        style={{ fontFamily: GARAMOND }}
      >
        nhấn vào khối để mở lệnh
      </motion.p>

      <div className="flex flex-col gap-3 md:gap-4 w-full">
        {commands.map((cmd, i) => (
          <motion.a
            key={cmd.url}
            href={cmd.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
            className="group flex items-start gap-4 p-4 md:p-5 rounded-2xl border border-border bg-card/80 backdrop-blur-sm hover:border-[var(--color-pastel-dark)] transition-all cursor-pointer no-underline"
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Number badge */}
            <div
              className="flex-shrink-0 w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs md:text-sm font-bold mt-0.5"
              style={{
                background: "var(--color-pastel-medium)",
                color: "var(--color-pastel-text)",
                fontFamily: PLAYFAIR,
              }}
            >
              {i + 1}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <h3
                  className="text-sm md:text-base font-bold text-foreground group-hover:text-[var(--color-pastel-darkest)] transition-colors leading-snug"
                  style={{ fontFamily: PLAYFAIR }}
                >
                  {cmd.title}
                </h3>
                <ExternalLink
                  size={13}
                  className="flex-shrink-0 text-foreground/30 group-hover:text-[var(--color-pastel-dark)] transition-colors"
                />
              </div>
              <p
                className="italic text-xs md:text-sm text-foreground/55 leading-relaxed"
                style={{ fontFamily: GARAMOND }}
              >
                {cmd.desc}
              </p>
            </div>
          </motion.a>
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
    </div>
  );
}
