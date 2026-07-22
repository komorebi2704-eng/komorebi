import { useNavigate } from "react-router";
import { motion } from "motion/react";

const GARAMOND = "'EB Garamond', Georgia, serif";
const PLAYFAIR = "'Playfair Display', Georgia, serif";

function Block({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay }}
      className="w-full rounded-2xl border border-border bg-card/80 backdrop-blur-sm p-5 md:p-6 shadow-md"
    >
      {children}
    </motion.div>
  );
}

const profile = [
  { key: "name", value: "komorebi / komo / komi / chu anh." },
  { key: "role", value: "botchat creator · writer · roleplayer." },
  { key: "mbti", value: "enfj - a." },
  { key: "zodiac", value: "taurus · 27.04, tuổi đã sang đầu 2x." },
  { key: "hobby", value: "đọc sách, trà đạo, chơi cờ, nghệ thuật truyền thống nước nhà." },
  { key: "bias", value: "hashibira inosuke trong kny." },
  {
    key: "notp",
    value:
      "conan///haibara, shinichi///shiho. mình chỉ cực kỳ không có thiện cảm với hai otp trên, không phải ghét nhân vật.",
  },
];

const bio = [
  "mình là komorebi hay còn có một cái tên khác nữa đó là chu anh. tuổi đời mình vẫn còn nhỏ, vậy nên các bạn có thể gọi mình là em (chẳng hạn như em komo hì hì).",
  "mình đến với giới botchat ai từ tháng 9 năm 2025, tạo nhân vật đầu tiên vào 30.09 tại nền tảng dokichat. tiếp tục theo đuổi nó cho đến hiện tại.",
  "mình tạo botchat theo gu của bản thân là chủ yếu, thể loại đa dạng và trải dài, bạn ghé tới hẳn là không lo thiếu botchat để trải nghiệm.",
  "đặc biệt phải nói đến, đó là mình rất thích tạo botchat dạng series.",
  "mình sẽ làm việc chủ yếu vào buổi tối và đêm muộn. khung giờ cố định là 9:00 pm – 02:00 am.",
];

const rules = [
  "mình là dễ tính, thân thiện, các bạn đừng ngại nhắn tin trao đổi hay chia sẻ về trải nghiệm của bản thân với các em bot nhà mình nha.",
  "cổ điển, tôn trọng. mình có giới hạn chịu đựng rất lớn, nhưng không đồng nghĩa với việc mình dễ dãi. mong bạn hãy biết đâu là điểm dừng, vì sự tôn trọng là điều cần thiết.",
  "sân của mình, bước vào đây mong bạn hãy làm theo quy tắc của mình.",
  "nếu có bất kỳ thắc mắc hay vấn đề nào, hãy trực tiếp liên hệ với mình để được giải đáp.",
];

export function GioiThieu() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center w-full max-w-xl py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* Top subtitle */}
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="italic text-center text-sm md:text-base mb-7 md:mb-9 text-foreground/70 px-4"
        style={{ fontFamily: GARAMOND, letterSpacing: "0.03em" }}
      >
        hiên nhà đầy nắng, vườn nhỏ mừng người ghé ngang
      </motion.p>

      <div className="flex flex-col gap-4 md:gap-5 w-full">

        {/* Block 1 — literary epigraph */}
        <Block delay={0.15}>
          <blockquote className="flex flex-col items-center text-center gap-2">
            <div
              className="text-base md:text-lg italic leading-relaxed text-foreground/85"
              style={{ fontFamily: GARAMOND }}
            >
              <p>Chúng thủy giai đông tẩu</p>
              <p>Đà giang độc Bắc lưu</p>
            </div>
            <footer
              className="text-xs md:text-sm text-foreground/50 mt-1"
              style={{ fontFamily: GARAMOND }}
            >
              — Lời đề từ,{" "}
              <cite className="not-italic font-medium text-foreground/65">
                Người lái đò sông Đà
              </cite>
              , Nguyễn Tuân.
            </footer>
          </blockquote>
        </Block>

        {/* Block 2 — profile info */}
        <Block delay={0.25}>
          <div className="flex flex-col gap-2.5 md:gap-3">
            {profile.map(({ key, value }) => (
              <div key={key} className="flex gap-2 text-sm md:text-base leading-relaxed" style={{ fontFamily: GARAMOND }}>
                <span className="flex-shrink-0 mt-0.5" style={{ color: "var(--color-pastel-dark)" }}>✧</span>
                <span className="text-foreground/85">
                  <span
                    className="font-semibold text-foreground/60 text-xs md:text-sm mr-1.5"
                    style={{ fontFamily: PLAYFAIR, letterSpacing: "0.04em" }}
                  >
                    {key}:
                  </span>
                  {value}
                </span>
              </div>
            ))}

            {/* Bio items — same bullet style */}
            <div className="border-t border-border/50 mt-1 pt-3 flex flex-col gap-2.5">
              {bio.map((line, i) => (
                <div key={i} className="flex gap-2 text-sm md:text-base leading-relaxed" style={{ fontFamily: GARAMOND }}>
                  <span className="flex-shrink-0 mt-0.5" style={{ color: "var(--color-pastel-dark)" }}>✧</span>
                  <span className="text-foreground/80">{line}</span>
                </div>
              ))}
            </div>
          </div>
        </Block>

        {/* Block 3 — etiquette */}
        <Block delay={0.35}>
          <div className="flex flex-col gap-3">
            {rules.map((rule, i) => (
              <p
                key={i}
                className="text-sm md:text-base leading-relaxed text-foreground/80"
                style={{ fontFamily: GARAMOND }}
              >
                {rule}
              </p>
            ))}
          </div>
        </Block>

      </div>

      {/* Closing line — outside blocks */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65 }}
        className="mt-6 md:mt-8 text-center italic text-xs md:text-sm text-foreground/50 px-4"
        style={{ fontFamily: GARAMOND }}
      >
        lời cuối, chúc bạn có một ngày vui vẻ, chúc bạn có trải nghiệm tốt với các character nhà mình nhé!
      </motion.p>

      {/* Back button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75 }}
        onClick={() => navigate(-1)}
        className="mt-6 px-6 py-2 rounded-full text-xs md:text-sm transition-all text-foreground/40 hover:text-foreground/70 border border-border"
        style={{ fontFamily: GARAMOND }}
        whileHover={{ scale: 1.03 }}
      >
        ← quay về
      </motion.button>
    </div>
  );
}
