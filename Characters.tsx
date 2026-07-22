import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Lock, X, ExternalLink, Search, BookOpen, ChevronDown, Copy, Check } from "lucide-react";
import { charactersData, Character } from "../data/charactersData";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

import avatar1 from "@/imports/image-7.png";
import avatar2 from "@/imports/image-8.png";
import avatar3 from "@/imports/image-9.png";
import avatar4 from "@/imports/644997e42c34e453296314b0cfc8b2ae.jpg";
import avatar5 from "@/imports/t_i_xu_ng__1_.jpg";
import avatar6 from "@/imports/1023302346579250510.jpg";
import avatar7 from "@/imports/t_i_xu_ng.jpg";

function driveUrl(id: string) { return `https://drive.google.com/thumbnail?id=${id}&sz=w400`; }

const AVATARS: Record<string, string> = {
  c1: avatar1, c2: avatar2, c3: avatar3, c4: avatar4,
  c5: avatar5, c6: avatar6, c7: avatar7,
  c8:  driveUrl("1IIw_-iclpKix4bD2eVw-15jMfboMCIEk"),
  c9:  driveUrl("1kb9yfwFGbgYA7QiKnHrBZL8px8wK65Ep"),
  c10: driveUrl("1wONELeCmxmHZqfEEFdrXgMvTdx4QH1Ha"),
  c11: driveUrl("14tj_7YMUqLysUgdpX_gBOk9afKnBQg8L"),
  c12: driveUrl("1zXxpFt5giCd7dODPgA_b4Pz36oS7fJnY"),
  c13: driveUrl("1_D773A2tasBwIObkcJJR5jr-V4HJYIiU"),
  c14: driveUrl("10eUGQ97st2-DtnD2FbhKt1Wj_5GaVAsO"),
  c15: driveUrl("11ot4SiwDL01TO7rsEVgLwPhQnCTMhAW8"),
  c16: driveUrl("18zfJ9Xs1faa4rQPZwEF0PIwp61irnfFS"),
  c17: driveUrl("1HsyiF9ZIQlaBSTBu5lb8TjlfGPIZBvrU"),
  c18: driveUrl("1i9PcLowqFB-TBR_aWtEeim22Db8Ddw9O"),
  c19: driveUrl("15YZz12HI0cqaILpmvyQ-clMrIM_EGrPf"),
  c20: driveUrl("1QBxBFCQYb69LlkSWIP9uCGn4MncmulU3"),
  c21: driveUrl("10n0_Jeb04lUFwS2p1lOpSzBCbKP_MbsX"),
  c22: driveUrl("1FFbdkw6cqx_0ihs85q2PF99h-e6fQdH0"),
  c23: driveUrl("1yhCMFn5Rf2JhEjxrqGa4aJKk7SnrjSUj"),
  c24: driveUrl("1MW4lzDkIKSydYf71HpRicHbtIft8rDV1"),
  c25: driveUrl("1faHuUvJM0nL8aQXE9kz1m8KJIfpuSRh8"),
  c26: driveUrl("1rc38V6pjtHtsadmlVze5o90NAj9s1lne"),
};

const ALL_TAGS = [
  "F3 Thái tử đảng","Nhà họ Lê","Oyabun series","Song hùng kỳ hiệp",
  "Học đường","Hài hước","Cổ trang","Dân quốc","Việt Nam","Hiện đại",
  "Sci-fi","ABO","Tiêp hiệp","Âu cổ","Ansgt","Slowburn","Healing",
  "Incest","Ngụy Incest","Trinh thám","Kinh dị","Vượt ải","SoL",
  "Hệ thống","Quyền mưu","Dark romance","Cấm kỵ","R18/R21",
  "Enemies to lovers","Rivals to lovers","Mafia","Tâm linh",
  "Boylove","Boygirl","Bisexual",
  "Cung đấu","Xuyên không","Trùng sinh","Nhật cổ","Non-human",
  "Huyền huyễn","Fantasy","Friends to lovers","Chiếm hữu","Sư đồ luyến",
];

const LS_DAILY_D = "komo_daily_date";
const LS_DAILY_C = "komo_daily_char";

const SITUATIONS = [
  { mood:"😂",text:"Cướp hết chăn cuộn mình như nem, nhìn mặt vô tội khi chồng run rẩy lạnh cóng." },
  { mood:"🙃",text:"Gửi 'anh ơi~' rồi biến mất 4 tiếng liên tiếp, không giải thích, không trả lời." },
  { mood:"😈",text:"Hỏi 'hôm nay em có đẹp không' đúng lúc chồng đang họp căng thẳng nhất." },
  { mood:"🤡",text:"Nhờ chồng đặt đồ ăn, đổi ý 7 lần trong 3 phút, cuối cùng bảo thôi ăn cơm nhà đi." },
  { mood:"💀",text:"Kể chuyện buồn khóc nức nở rồi đột ngột cười như điên — chồng hoang mang không kịp phản ứng." },
  { mood:"🥺",text:"Nhắn 'anh ơi em buồn...' rồi ngủ luôn không giải thích gì thêm." },
  { mood:"😤",text:"Giận chồng nhưng không nói lý do. Khi chồng hỏi: 'không có gì.' Khi chồng im: lại giận thêm." },
  { mood:"🌙",text:"Thức 3 giờ sáng đọc fanfic, khóc thút thít, gọi chồng dậy kể plot trong 30 phút." },
  { mood:"😴",text:"Đặt 7 cái báo thức sáng, tắt hết, ngủ thêm 3 tiếng, rồi hỏi chồng sao không kéo dậy." },
  { mood:"🍽️",text:"Ăn hết phần của chồng rồi hỏi: 'anh không ăn à?' với vẻ mặt hoàn toàn vô tội." },
  { mood:"🎭",text:"Vờ tức giận để test xem chồng có chủ động dỗ không. Lỡ chồng không dỗ thì... thật sự giận." },
  { mood:"👗",text:"Bắt chồng ngồi chọn outfit cùng 2 tiếng đồng hồ, cuối cùng mặc bộ lúc đầu." },
  { mood:"📖",text:"Bắt chồng nghe kể về nhân vật yêu thích liên tục 2 tiếng. 'Anh phải hiểu hắn như em mới được.'" },
  { mood:"✂️",text:"Thử cắt tóc tự túc lúc 1 giờ sáng rồi hoảng loạn gọi chồng dậy xử lý hậu quả." },
  { mood:"📱",text:"Gửi 15 meme liên tiếp lúc chồng đang ngủ ngon. Đợi sáng hỏi: 'anh có xem không?'" },
  { mood:"🦊",text:"Vờ ngủ để xem chồng làm gì, bị phát hiện vẫn tiếp tục nhắm mắt vờ như không có chuyện gì." },
  { mood:"🧘",text:"Tuyên bố hôm nay bắt đầu tập yoga. Nằm xuống sàn 4 phút. Bỏ cuộc. Như chưa từng xảy ra." },
  { mood:"🍳",text:"Nấu cơm, đọc truyện quên mất, kéo chồng đi xem phim. Về thấy cơm cháy, đổ tội do bếp." },
  { mood:"🌈",text:"Tranh luận nghiêm túc với chồng về việc màu 'bơ chín' và 'vàng đậm' là hai màu hoàn toàn khác nhau." },
  { mood:"📞",text:"Gọi điện 'khẩn cấp' cho chồng chỉ để hỏi: 'anh đang làm gì?' Rồi ngắt máy." },
  { mood:"🌟",text:"Hỏi 'nếu em là mèo thì anh có yêu em không?' và đòi câu trả lời chi tiết, có dẫn chứng." },
  { mood:"😡",text:"Giận chồng vì trong mơ hắn làm điều gì đó. Sáng dậy lạnh nhạt thật. 'Anh biết lỗi gì rồi đó.'" },
  { mood:"🎵",text:"Bắt chồng nghe một bài nhạc 12 lần liên tiếp để 'cảm nhận cho đúng cảm xúc tác giả muốn truyền tải.'" },
  { mood:"🎯",text:"Tổ chức trò 'đoán em đang nghĩ gì' rồi chê tất cả câu trả lời của chồng đều sai hết." },
  { mood:"💌",text:"Thức đến 4 giờ sáng viết thư tay cho một nhân vật trong tiểu thuyết để an ủi họ." },
  { mood:"🍵",text:"Pha trà mang cho chồng. Dọc đường thấy ngon nếm thử. Đến nơi còn lại... một nửa." },
  { mood:"🌸",text:"Hỏi 'mình hợp nhau không nhỉ?' đúc lúc 2 giờ sáng rồi đòi phân tích tử vi, cung hoàng đạo, MBTI." },
  { mood:"📚",text:"Ra điều kiện: 'anh phải đọc xong volume này thì mới được nói chuyện với em hôm nay.'" },
  { mood:"🤭",text:"Kể một câu chuyện cực kỳ dài và hấp dẫn rồi quên mất phần kết, không thể nhớ ra được." },
  { mood:"🌺",text:"Hỏi 'anh nhớ ngày đầu tiên mình gặp nhau không?' rồi sửa lại từng chi tiết chồng kể." },
  { mood:"🦋",text:"Thả thính bằng những câu thơ tự sáng tác. Cực kỳ thảm họa về vần điệu nhưng lại tự hào vô cùng." },
  { mood:"🎪",text:"Tổ chức 'phiên tòa xét xử' chồng vì tội không nhắn tin báo trước khi về muộn 15 phút." },
  { mood:"🌊",text:"Kể về nhân vật trong truyện như người thật: 'anh ơi hắn đối xử tệ với nàng lắm, em tức lắm!'" },
  { mood:"🐟",text:"Hỏi 'nếu anh và một con bạch tuộc khổng lồ đều rơi xuống biển thì anh cứu ai trước?'" },
  { mood:"💅",text:"Nhờ chồng giúp việc nhà. Đứng giám sát. Chê làm sai cách. Tự làm lại. Không nói cảm ơn." },
  { mood:"🎠",text:"Bắt chồng đọc to một đoạn trong truyện yêu thích để 'cảm nhận không khí' cho đúng." },
  { mood:"💭",text:"Nói 'anh ơi anh đẹp lắm' rồi thêm '...nhưng mà—' rồi đổi chủ đề luôn, không giải thích thêm." },
  { mood:"🌙",text:"Nhờ chồng giải thích một tình huống phức tạp trong truyện rồi không đồng ý với bất kỳ giải thích nào." },
  { mood:"🎬",text:"Xem phim hoạt hình rồi khóc vì một chú chó nhỏ bị thất lạc. Đòi chồng ôm dỗ đúng 20 phút." },
  { mood:"🌿",text:"Đột ngột hỏi chồng nếu phải chọn giữa mất khứu giác hoặc mất vị giác thì chọn cái nào, và tại sao." },
];

const G = "'EB Garamond', Georgia, serif";
const P = "'Playfair Display', Georgia, serif";
const M = "'Montserrat', sans-serif";

function today() { return new Date().toISOString().split("T")[0]; }

// ── Generic modal wrapper (z-[300] — above back button z-60 and disc z-80) ─
function Modal({ onClose, children, narrow = false }: { onClose: () => void; children: React.ReactNode; narrow?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className={`fixed inset-0 z-[300] flex items-center justify-center pt-[72px] pb-4 px-4 bg-black/55 backdrop-blur-sm`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ duration: 0.24 }}
        className={`relative w-full rounded-2xl border border-border bg-card shadow-2xl overflow-hidden ${narrow ? "max-w-sm" : "max-w-md"}`}
        style={{ maxHeight: "82vh", overflowY: "auto" }}
      >
        <button onClick={onClose} className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-background/80 text-foreground/50 hover:text-foreground transition-colors">
          <X size={16} />
        </button>
        <div className="p-5">{children}</div>
      </motion.div>
    </motion.div>
  );
}

// ── Story modal ─────────────────────────────────────────────────
function StoryModal({ char, onClose }: { char: Character; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] flex items-center justify-center pt-[72px] pb-4 px-4 bg-black/55 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.93, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.93, opacity: 0 }}
        transition={{ duration: 0.24 }}
        className="relative flex flex-col w-full max-w-sm rounded-2xl border border-border overflow-hidden shadow-2xl bg-card"
        style={{ height: "82vh" }}
      >
        <button onClick={onClose} className="absolute top-3 right-3 z-20 p-1.5 rounded-full bg-black/40 text-white/70 hover:text-white transition-colors">
          <X size={16} />
        </button>
        <div className="flex-shrink-0" style={{ height: "33%" }}>
          <ImageWithFallback src={AVATARS[char.id] ?? ""} alt={char.name} className="w-full h-full object-cover object-top" />
        </div>
        <div className="flex-1 overflow-y-auto p-4 md:p-5">
          <h3 className="font-bold text-sm mb-1" style={{ fontFamily: P, color: "var(--color-pastel-darkest)" }}>{char.name}</h3>
          <div className="w-8 h-px mb-3" style={{ background: "var(--color-pastel-dark)" }} />
          {char.backstory ? (
            <p className="text-sm leading-relaxed whitespace-pre-line text-foreground/80" style={{ fontFamily: G }}>{char.backstory}</p>
          ) : (
            <p className="text-sm italic text-foreground/40" style={{ fontFamily: G }}>chưa có cốt truyện...</p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Copy link modal ─────────────────────────────────────────────
function CopyModal({ char, onClose }: { char: Character; onClose: () => void }) {
  const [copied, setCopied] = useState<string | null>(null);

  const doCopy = (url: string, key: string) => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    }).catch(() => {});
  };

  const hasAny = char.aiLinks.some(a => a.url) || !!char.dokiUrl;

  return (
    <Modal onClose={onClose} narrow>
      <h3 className="text-sm font-bold text-center mb-1" style={{ fontFamily: P, color: "var(--color-pastel-darkest)" }}>
        Copy link — {char.name}
      </h3>
      <p className="text-[10px] italic text-center text-foreground/40 mb-4" style={{ fontFamily: G }}>
        Nhấn vào ô để copy link
      </p>
      <div className="flex flex-col gap-2">
        {char.aiLinks.map((ai, i) => ai.url && (
          <button key={i} onClick={() => doCopy(ai.url!, `ai-${i}`)}
            className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-border bg-background/60 hover:border-[var(--color-pastel-dark)] transition-all text-left">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-foreground/80 truncate" style={{ fontFamily: G }}>
                Google AI Studio — {ai.label}
              </p>
              <p className="text-[10px] text-foreground/35 truncate" style={{ fontFamily: G }}>{ai.url}</p>
            </div>
            {copied === `ai-${i}` ? <Check size={14} style={{ color: "var(--color-pastel-dark)", flexShrink: 0 }} /> : <Copy size={13} className="text-foreground/30 flex-shrink-0" />}
          </button>
        ))}
        {char.dokiUrl && (
          <button onClick={() => doCopy(char.dokiUrl!, "doki")}
            className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-border bg-background/60 hover:border-[var(--color-pastel-dark)] transition-all text-left">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-foreground/80" style={{ fontFamily: G }}>Dokichat</p>
              <p className="text-[10px] text-foreground/35 truncate" style={{ fontFamily: G }}>{char.dokiUrl}</p>
            </div>
            {copied === "doki" ? <Check size={14} style={{ color: "var(--color-pastel-dark)", flexShrink: 0 }} /> : <Copy size={13} className="text-foreground/30 flex-shrink-0" />}
          </button>
        )}
        {!hasAny && (
          <p className="text-xs italic text-center text-foreground/40 py-4" style={{ fontFamily: G }}>
            Chưa có link nào cho nhân vật này.
          </p>
        )}
      </div>
    </Modal>
  );
}

// ── Character card ──────────────────────────────────────────────
function CharCard({ char, onStory, onCopy }: {
  char: Character; onStory: () => void; onCopy: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="flex flex-col rounded-2xl border border-border bg-card/80 backdrop-blur-sm overflow-hidden hover:border-[var(--color-pastel-dark)] transition-colors"
    >
      {/* Avatar 1:1 */}
      <div className="w-full aspect-square overflow-hidden bg-muted flex-shrink-0">
        <ImageWithFallback src={AVATARS[char.id] ?? ""} alt={char.name} className="w-full h-full object-cover" />
      </div>

      <div className="flex flex-col gap-1.5 p-2 md:p-3 flex-1">
        {/* Name */}
        <h3 className="text-[11px] md:text-sm font-bold leading-tight" style={{ fontFamily: P, color: "var(--color-pastel-darkest)" }}>
          {char.name}
        </h3>

        {/* Quote */}
        {char.quote && (
          <p className="italic text-[9px] md:text-xs text-foreground/60 leading-relaxed whitespace-pre-line line-clamp-3" style={{ fontFamily: G }}>
            {char.quote}
          </p>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-0.5 md:gap-1">
          {char.tags.map(t => (
            <span key={t} className="text-[7px] md:text-[9px] px-1 py-0.5 rounded border border-border bg-[var(--color-pastel-medium)]/15 text-foreground/60" style={{ fontFamily: G }}>
              {t}
            </span>
          ))}
        </div>

        {/* Note — Montserrat semi-bold, not italic */}
        {char.note && (
          <p className="text-[8px] md:text-[9px] text-foreground/60 leading-snug" style={{ fontFamily: G }}>
            {char.note}
          </p>
        )}

        <div className="w-full h-px bg-border my-0.5" />

        {/* Row 1: All AI links in one row */}
        {char.aiLinks.length > 0 && (
          <div className="flex gap-1 flex-wrap">
            {char.aiLinks.map((ai, i) => (
              ai.url ? (
                <a key={i} href={ai.url} target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-0.5 text-[8px] md:text-[9px] py-1.5 rounded-lg border border-border bg-background/50 text-foreground/70 hover:border-[var(--color-pastel-dark)] hover:text-foreground transition-all no-underline px-1 min-w-0">
                  <ExternalLink size={8} className="flex-shrink-0" />
                  <span className="truncate">{ai.label}</span>
                </a>
              ) : (
                <span key={i}
                  className="flex-1 flex items-center justify-center gap-0.5 text-[8px] md:text-[9px] py-1.5 rounded-lg border border-border bg-background/20 text-foreground/30 cursor-default px-1">
                  <Lock size={8} className="flex-shrink-0" />Tạm khóa
                </span>
              )
            ))}
          </div>
        )}

        {/* Row 2: Doki (if exists) */}
        {char.dokiUrl && (
          <a href={char.dokiUrl} target="_blank" rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-1 text-[8px] md:text-[9px] py-1.5 rounded-lg border border-border bg-background/50 text-foreground/70 hover:border-[var(--color-pastel-dark)] hover:text-foreground transition-all no-underline">
            <ExternalLink size={8} />Dokichat
          </a>
        )}

        {/* Row 3: Story + Copy */}
        <div className="flex gap-1">
          <button onClick={onStory}
            className="flex-1 flex items-center justify-center gap-1 text-[8px] md:text-[9px] py-1.5 rounded-lg border border-border bg-background/50 text-foreground/60 hover:border-[var(--color-pastel-dark)] transition-colors"
            title="Xem cốt truyện">
            <BookOpen size={10} />
            <span className="hidden sm:inline">Cốt truyện</span>
          </button>
          <button onClick={onCopy}
            className="flex-1 flex items-center justify-center gap-1 text-[8px] md:text-[9px] py-1.5 rounded-lg border border-border bg-background/50 text-foreground/60 hover:border-[var(--color-pastel-dark)] transition-colors"
            title="Copy link">
            <Copy size={10} />
            <span className="hidden sm:inline">Copy link</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ── Main ────────────────────────────────────────────────────────
export function Characters() {
  const navigate = useNavigate();
  const [search, setSearch]       = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [tagOpen, setTagOpen]     = useState(false);
  const [showRandom, setShowRandom] = useState(false);
  const [randomResult, setRandomResult] = useState<Character | null>(null);
  const [rolling, setRolling]     = useState(false);
  const [rollDisplay, setRollDisplay] = useState<Character | null>(null);
  const [dailyUsed, setDailyUsed] = useState(false);
  const [storyChar, setStoryChar] = useState<Character | null>(null);
  const [copyChar,  setCopyChar]  = useState<Character | null>(null);
  const [showQuay, setShowQuay]   = useState(false);
  const [quaySituation, setQuaySituation] = useState<typeof SITUATIONS[0] | null>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const rollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const d = localStorage.getItem(LS_DAILY_D);
    const c = localStorage.getItem(LS_DAILY_C);
    if (d === today() && c) {
      setDailyUsed(true);
      const found = charactersData.find(ch => ch.id === c);
      if (found) setRandomResult(found);
    }
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (tagRef.current && !tagRef.current.contains(e.target as Node)) setTagOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const startRandom = () => {
    if (dailyUsed || rolling) return;
    setRolling(true);
    let i = 0;
    rollRef.current = setInterval(() => { setRollDisplay(charactersData[i++ % charactersData.length]); }, 120);
    setTimeout(() => {
      if (rollRef.current) clearInterval(rollRef.current);
      const pick = charactersData[Math.floor(Math.random() * charactersData.length)];
      setRollDisplay(pick); setRandomResult(pick); setRolling(false); setDailyUsed(true);
      localStorage.setItem(LS_DAILY_D, today());
      localStorage.setItem(LS_DAILY_C, pick.id);
    }, 3000);
  };

  const filtered = charactersData.filter(c => {
    const ms = c.name.toLowerCase().includes(search.toLowerCase());
    const mt = !activeTag || c.tags.includes(activeTag);
    return ms && mt;
  });

  return (
    <div className="flex flex-col items-center w-full max-w-5xl py-2 animate-in fade-in duration-500">
      {/* Nav tabs */}
      <div className="flex gap-2 mb-5 self-start">
        {[
          { label: "Characters", path: "/characters", active: true },
          { label: "Plots", path: "/plots", active: false },
          { label: "Gallery", path: "/truyen-ngan", active: false },
        ].map(tab => (
          <button key={tab.path} onClick={() => !tab.active && navigate(tab.path)}
            className="px-4 py-1.5 rounded-full text-xs md:text-sm font-bold border transition-all"
            style={{
              fontFamily: G,
              background: tab.active ? "var(--color-pastel-dark)" : "transparent",
              borderColor: tab.active ? "var(--color-pastel-dark)" : "var(--border)",
              color: tab.active ? "#1C0A00" : "var(--foreground)",
              opacity: tab.active ? 1 : 0.65,
            }}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search + tag dropdown */}
      <div className="flex gap-2 w-full mb-4">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
          <input type="text" placeholder="Tìm nhân vật theo tên..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-border bg-card/80 text-foreground text-sm outline-none focus:border-[var(--color-pastel-dark)] transition-all"
            style={{ fontFamily: G }} />
        </div>
        <div className="relative flex-shrink-0" ref={tagRef}>
          <button onClick={() => setTagOpen(!tagOpen)}
            className="h-full flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border bg-card/80 text-sm whitespace-nowrap hover:border-[var(--color-pastel-dark)] transition-all"
            style={{ fontFamily: G, color: activeTag ? "var(--color-pastel-darkest)" : "var(--foreground)", opacity: activeTag ? 1 : 0.65 }}>
            <span className="max-w-[90px] truncate">{activeTag ?? "Tags"}</span>
            <ChevronDown size={13} className={`transition-transform flex-shrink-0 ${tagOpen ? "rotate-180" : ""}`} />
          </button>
          <AnimatePresence>
            {tagOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full right-0 mt-1 w-48 bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden"
                style={{ maxHeight: 280, overflowY: "auto" }}>
                <button onClick={() => { setActiveTag(null); setTagOpen(false); }}
                  className="w-full text-left px-3 py-2 text-xs hover:bg-[var(--color-pastel-medium)]/20 transition-colors border-b border-border"
                  style={{ fontFamily: G, color: !activeTag ? "var(--color-pastel-darkest)" : "var(--foreground)" }}>
                  Tất cả
                </button>
                {ALL_TAGS.map(tag => (
                  <button key={tag} onClick={() => { setActiveTag(tag); setTagOpen(false); }}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-[var(--color-pastel-medium)]/20 transition-colors"
                    style={{ fontFamily: G, color: activeTag === tag ? "var(--color-pastel-darkest)" : "var(--foreground)", fontWeight: activeTag === tag ? 700 : 400 }}>
                    {tag}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Feature boxes — 2 only */}
      <div className="grid grid-cols-2 gap-3 w-full mb-5">
        {[
          { label: "🎲 hôm nay bắt cóc chồng nào đây?", action: () => setShowRandom(true) },
          {
            label: "🌀 hôm nay quậy chồng thế nào nhỉ?",
            action: () => {
              setQuaySituation(SITUATIONS[Math.floor(Math.random() * SITUATIONS.length)]);
              setShowQuay(true);
            }
          },
        ].map(box => (
          <button key={box.label} onClick={box.action}
            className="group px-3 py-3 rounded-xl border border-border bg-card/80 hover:border-[var(--color-pastel-dark)] transition-all text-center">
            <span className="text-xs md:text-sm text-foreground/70 group-hover:text-foreground transition-colors leading-snug" style={{ fontFamily: G }}>
              {box.label}
            </span>
          </button>
        ))}
      </div>

      {/* Character grid */}
      {filtered.length === 0 ? (
        <p className="text-foreground/40 italic py-10" style={{ fontFamily: G }}>không tìm thấy nhân vật nào...</p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 w-full">
          {filtered.map(char => (
            <CharCard key={char.id} char={char}
              onStory={() => setStoryChar(char)}
              onCopy={() => setCopyChar(char)}
            />
          ))}
        </div>
      )}

      {/* ── Modals (z-[300], above back button z-60 and disc z-80) ── */}
      <AnimatePresence>
        {showRandom && (
          <Modal onClose={() => setShowRandom(false)} narrow>
            <p className="text-xs text-center italic text-foreground/50 mb-4" style={{ fontFamily: G }}>
              tích cực random, chọn chồng ngẫu hứng ✦
            </p>
            {!dailyUsed && !rolling && !randomResult && (
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full border-2 border-border bg-muted flex items-center justify-center text-3xl opacity-40">🎲</div>
                <button onClick={startRandom}
                  className="px-6 py-2.5 rounded-full font-bold text-sm"
                  style={{ fontFamily: G, background: "linear-gradient(135deg,#C8920A,#E8B86D)", color: "#1C0A00" }}>
                  Chọn ngẫu nhiên
                </button>
              </div>
            )}
            {rolling && rollDisplay && (
              <div className="flex flex-col items-center gap-3">
                <motion.div key={rollDisplay.id} animate={{ scale: [0.92, 1.05, 1] }} transition={{ duration: 0.12 }}
                  className="w-20 h-20 rounded-xl overflow-hidden border-2 border-[var(--color-pastel-dark)]">
                  <ImageWithFallback src={AVATARS[rollDisplay.id] ?? ""} alt="" className="w-full h-full object-cover" />
                </motion.div>
                <p className="text-sm font-bold animate-pulse" style={{ fontFamily: P, color: "var(--color-pastel-darkest)" }}>{rollDisplay.name}</p>
                <p className="text-xs text-foreground/40 italic" style={{ fontFamily: G }}>đang xoay số phận...</p>
              </div>
            )}
            {!rolling && randomResult && (
              <div className="flex flex-col items-center gap-3">
                <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                  className="w-24 h-24 rounded-xl overflow-hidden border-2 shadow-lg" style={{ borderColor: "var(--color-pastel-dark)" }}>
                  <ImageWithFallback src={AVATARS[randomResult.id] ?? ""} alt="" className="w-full h-full object-cover" />
                </motion.div>
                <p className="text-base font-bold text-center" style={{ fontFamily: P, color: "var(--color-pastel-darkest)" }}>{randomResult.name}</p>
                <p className="text-xs italic text-center text-foreground/60" style={{ fontFamily: G }}>
                  ố là la, <strong>{randomResult.name}</strong> đã tìm đến bạn,<br />hãy đến bắt cóc ngay nào!
                </p>
                {dailyUsed && <p className="text-[10px] text-foreground/30 italic text-center" style={{ fontFamily: G }}>(hôm nay đã dùng 1 lần rồi nhé ✦)</p>}
              </div>
            )}
          </Modal>
        )}

        {showQuay && quaySituation && (
          <Modal onClose={() => setShowQuay(false)} narrow>
            <p className="text-xs text-center italic text-foreground/50 mb-4" style={{ fontFamily: G }}>🌀 gợi ý quậy chồng hôm nay ✦</p>
            <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-4 py-2">
              <div className="text-5xl" style={{ filter: "drop-shadow(0 0 12px rgba(212,160,20,0.4))" }}>{quaySituation.mood}</div>
              <p className="text-sm md:text-base text-center leading-relaxed text-foreground/85 px-2" style={{ fontFamily: G }}>{quaySituation.text}</p>
              <button onClick={() => setQuaySituation(SITUATIONS[Math.floor(Math.random() * SITUATIONS.length)])}
                className="mt-2 px-5 py-2 rounded-full text-xs font-bold transition-all"
                style={{ fontFamily: G, background: "linear-gradient(135deg,#C8920A,#E8B86D)", color: "#1C0A00" }}>
                random lại ✦
              </button>
            </motion.div>
          </Modal>
        )}

        {storyChar && <StoryModal char={storyChar} onClose={() => setStoryChar(null)} />}
        {copyChar && <CopyModal char={copyChar} onClose={() => setCopyChar(null)} />}
      </AnimatePresence>

      {/* ── Fixed back button — z-[60], BELOW modals (z-300) and disc (z-80) ── */}
      <div className="fixed bottom-6 left-4 z-[60]">
        <motion.button
          onClick={() => navigate(-1)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm border border-border bg-card/90 text-foreground/70 hover:text-foreground hover:border-[var(--color-pastel-dark)] transition-all"
          style={{ fontFamily: G }}
        >
          ← quay về
        </motion.button>
      </div>
    </div>
  );
}
