import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

const GARAMOND = "'EB Garamond', Georgia, serif";
const PLAYFAIR = "'Playfair Display', Georgia, serif";

const prompts = [
  {
    title: "Prompt kiểm tra điện thoại",
    url: "https://docs.google.com/document/d/1pvEC_R1EpWPCPAlnEpJvY6O-wbWzriIKMAU8xeN4QE4/edit?usp=sharing",
  },
  {
    title: "Prompt giấc mơ",
    url: "https://docs.google.com/document/d/1xJjn8g4WNJYVbUEsd-8xdwJqYMADOxqIXZrjo5cyc9g/edit?usp=drivesdk",
  },
  {
    title: "Prompt xem web đen",
    url: "https://docs.google.com/document/d/13GeBwskOIcCB7WrpZsUszfbRtKj2FC6z97CaRcL-B2M/edit?usp=drivesdk",
  },
  {
    title: "Prompt nghe voice mail",
    url: "https://docs.google.com/document/d/1KUj-M01tC7UFbzZf6RJNKfmTmfUd8Vfc_rmsl-pdBOk/edit?usp=drivesdk",
  },
  {
    title: "Prompt kiểm tra bảng chỉ số tâm lý, đánh giá tình cảm và cục diện hiện tại",
    url: "https://docs.google.com/document/d/1o1Iut2hwYIp2t8nzsVC_sXw-jMKSY1oWSKYcl2GYtEA/edit?usp=drivesdk",
  },
  {
    title: "Prompt check account TikTok",
    url: "https://docs.google.com/document/d/1QaAOwerDstVyHNUDvCrSulSjDdYBTsj5N8C8U5uTyrE/edit?usp=drivesdk",
  },
  {
    title: "Prompt diễn đàn trường",
    url: "https://docs.google.com/document/d/1fQmObB6fwWk29LIP4aECz4jkC-rVlHfKxMRnEs6aS54/edit?usp=drivesdk",
  },
  {
    title: "Prompt xem dating app & tìm 419",
    url: "https://docs.google.com/document/d/1LAQbWc4zrSyUWRovvJqq9xNWegXqZ1oRaNZsaW_fX88/edit?usp=drivesdk",
  },
  {
    title: "Prompt hotsearch Weibo và xem bài viết trong đó",
    url: "https://docs.google.com/document/d/15QuJUYGC-7vk3MElBi9E_O_PbjcGu5oQpd-ymcv52bo/edit?usp=drivesdk",
  },
  {
    title: "Lệnh phỏng vấn kín",
    url: "https://docs.google.com/document/d/1tunS9ylJxCi3XyZyvR0pT09-efxHQRpFBEaAcEI8YwU/edit?usp=drivesdk",
  },
  {
    title: "Prompt thư tay lớp học",
    url: "https://docs.google.com/document/d/1D-wCBJJKhmOpL2Yt_3UlSt5Z8BlvpLf3cSrlAWwmpaY/edit?usp=drivesdk",
  },
  {
    title: "Prompt check acc LoL",
    url: "https://docs.google.com/document/d/1-Z3AKzlnRWAOzlx5b4vt_3CdICQfYdKLZoQcKJCE02Y/edit?usp=drivesdk",
  },
  {
    title: "Prompt kiểm tra balo và tủ đồ",
    url: "https://docs.google.com/document/d/1YHTAX8x7TSeMdwLSR4TpL3M1elukNNnp4YdSJOhd2NM/edit?usp=drivesdk",
  },
  {
    title: "Prompt phòng phát thanh trường học",
    url: "https://docs.google.com/document/d/1DZK42i4tg46RpHtW9dBbaue7xSRkpUcE8hBDXI8oYQg/edit?usp=drivesdk",
  },
];

export function PromptPhuLuc() {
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
        Prompt phụ lục
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="italic text-center text-xs md:text-sm mb-7 text-foreground/50"
        style={{ fontFamily: GARAMOND }}
      >
        nhấn vào khối để mở prompt
      </motion.p>

      <div className="flex flex-col gap-2.5 md:gap-3 w-full">
        {prompts.map((p, i) => (
          <motion.a
            key={p.url}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.18 + i * 0.045 }}
            className="group flex items-center gap-3 px-4 py-3.5 md:px-5 md:py-4 rounded-xl border border-border bg-card/80 backdrop-blur-sm hover:border-[var(--color-pastel-dark)] transition-all cursor-pointer no-underline"
            whileHover={{ x: 3 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Number */}
            <span
              className="flex-shrink-0 text-xs font-bold w-5 text-center text-foreground/30"
              style={{ fontFamily: PLAYFAIR }}
            >
              {i + 1}
            </span>

            {/* Divider */}
            <div className="w-px h-5 bg-border flex-shrink-0" />

            {/* Title */}
            <span
              className="flex-1 text-sm md:text-base text-foreground group-hover:text-[var(--color-pastel-darkest)] transition-colors leading-snug"
              style={{ fontFamily: GARAMOND }}
            >
              {p.title}
            </span>

            <ExternalLink
              size={13}
              className="flex-shrink-0 text-foreground/25 group-hover:text-[var(--color-pastel-dark)] transition-colors"
            />
          </motion.a>
        ))}
      </div>

      {/* Footer note — outside blocks */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="mt-6 text-center text-xs tracking-widest text-foreground/35 uppercase"
        style={{ fontFamily: GARAMOND, letterSpacing: "0.2em" }}
      >
        Sẽ còn cập nhật thêm...
      </motion.p>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
        onClick={() => navigate(-1)}
        className="mt-5 px-6 py-2 rounded-full text-xs md:text-sm transition-all text-foreground/40 hover:text-foreground/70 border border-border"
        style={{ fontFamily: GARAMOND }}
        whileHover={{ scale: 1.03 }}
      >
        ← quay về
      </motion.button>
    </div>
  );
}
