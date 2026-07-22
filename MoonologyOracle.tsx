import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";

const G = "'EB Garamond', Georgia, serif";
const P = "'Playfair Display', Georgia, serif";

interface MoonCard {
  id: number;
  name: string;
  phase: string;
  emoji: string;
  keyword: string;
  message: string;
  guidance: string;
}

// Original moon oracle card content
const MOON_CARDS: MoonCard[] = [
  { id:1, name:"Trăng Mới Khởi Sinh", phase:"Sóc Nguyệt", emoji:"🌑", keyword:"Khởi đầu · Ý định · Hạt giống", message:"Đây là khoảnh khắc mọi thứ bắt đầu từ trong bóng tối. Hạt giống ước mơ của bạn đang được gieo xuống đất tâm hồn. Đừng vội vã nhìn kết quả — hãy gieo với trọn tâm ý.", guidance:"Hãy viết ra điều bạn muốn tạo ra trong chu kỳ này. Sự rõ ràng trong ý định chính là ánh sáng đầu tiên bạn thắp lên." },
  { id:2, name:"Trăng Mầm Non", phase:"Lưỡi Liềm Đầu", emoji:"🌒", keyword:"Hành động · Can đảm · Bắt đầu", message:"Mầm non bắt đầu vươn khỏi mặt đất. Vũ trụ mời bạn bước những bước đi đầu tiên dù chưa có bản đồ. Hành động nhỏ là chìa khóa cho sự thay đổi lớn.", guidance:"Đừng đợi đến khi hoàn toàn sẵn sàng. Bước đi nhỏ đầu tiên sẽ tiết lộ bước tiếp theo." },
  { id:3, name:"Trăng Quyết Đoán", phase:"Thượng Huyền", emoji:"🌓", keyword:"Lựa chọn · Vượt qua · Quyết định", message:"Bạn đứng trước một ngã rẽ. Đây không phải lúc do dự — trăng đang soi sáng rằng bạn đã có câu trả lời trong lòng từ lâu. Hãy tin vào sự khôn ngoan bên trong.", guidance:"Điều nào bạn luôn biết nhưng chưa dám thừa nhận? Đó chính là quyết định bạn cần đưa ra." },
  { id:4, name:"Trăng Vun Đắp", phase:"Lồi Đầu", emoji:"🌔", keyword:"Kiên trì · Nỗ lực · Tinh chỉnh", message:"Cây đang lớn, nhưng cần được chăm sóc. Khoảnh khắc này đòi hỏi sự kiên nhẫn và nỗ lực có chủ đích. Đừng bỏ cuộc khi gần đến đích nhất.", guidance:"Hãy xem lại những gì bạn đã làm và tinh chỉnh — không phải bắt đầu lại." },
  { id:5, name:"Trăng Viên Mãn", phase:"Vọng Nguyệt", emoji:"🌕", keyword:"Hoàn thành · Ánh sáng · Bộc lộ", message:"Ánh trăng tròn soi sáng mọi góc khuất. Đây là thời điểm của sự viên mãn, bộc lộ và tri ân. Những gì bạn đã gieo đang nở rộ — hãy nhìn nhận và cảm ơn.", guidance:"Hãy ăn mừng thành tựu của mình, dù lớn hay nhỏ. Lòng biết ơn mời gọi thêm nhiều điều tốt lành." },
  { id:6, name:"Trăng Soi Chiếu", phase:"Vọng Nguyệt Cảm Xúc", emoji:"🌕", keyword:"Cảm xúc · Chữa lành · Sự thật", message:"Trăng tròn đang phơi bày những gì đã ẩn sâu trong cảm xúc của bạn. Đây không phải lúc để che giấu — hãy để sự thật trong lòng bạn được nhìn nhận với lòng yêu thương.", guidance:"Viết ra những cảm xúc bạn đang cố tránh né. Ánh sáng chữa lành đến từ sự thừa nhận thành thật." },
  { id:7, name:"Trăng Buông Bỏ", phase:"Lồi Cuối", emoji:"🌖", keyword:"Giải phóng · Tha thứ · Nhẹ lòng", message:"Đã đến lúc đặt xuống những gánh nặng không còn phục vụ bạn nữa. Trăng đang dần vơi đi — và bạn cũng được phép buông bỏ những gì cần được thả ra.", guidance:"Hãy viết tên những điều bạn sẵn sàng buông — rồi đốt tờ giấy đó hoặc xé nó. Hành động mang lại sự giải phóng." },
  { id:8, name:"Trăng Tĩnh Lặng", phase:"Hạ Huyền", emoji:"🌗", keyword:"Nghỉ ngơi · Phản tư · Nội tâm", message:"Bây giờ là thời gian để quay vào bên trong. Bạn đã làm đủ rồi — hãy nghỉ ngơi và lắng nghe tiếng thì thầm từ nội tâm sâu thẳm của mình.", guidance:"Tạm ngừng và hỏi mình: Điều gì đang dạy bạn trong thời gian này? Trí tuệ thực sự đến từ sự tĩnh lặng." },
  { id:9, name:"Trăng Kết Thúc", phase:"Lưỡi Liềm Cuối", emoji:"🌘", keyword:"Hoàn tất · Chuyển hóa · Chuẩn bị", message:"Chu kỳ sắp khép lại. Đây là thời điểm để nhìn lại, tổng kết và chuẩn bị không gian cho điều mới mẻ sắp đến. Sự kết thúc luôn là lời hứa về khởi đầu.", guidance:"Hãy tự hỏi: Điều gì cần được hoàn tất trước khi bạn bước vào chương mới?" },
  { id:10, name:"Trăng Tối Tiềm Ẩn", phase:"Balsamic Moon", emoji:"🌑", keyword:"Tiềm thức · Nghỉ dưỡng · Thiêng liêng", message:"Bạn đang ở trong khoảng tối thiêng liêng giữa hai chu kỳ. Đây là không gian của những điều chưa được nói, chưa được sinh ra. Hãy tin rằng bóng tối này mang trong mình hạt giống của ánh sáng.", guidance:"Đừng ép buộc bản thân phải biết câu trả lời ngay bây giờ. Hãy nghỉ ngơi và tin vào quá trình." },
  { id:11, name:"Trăng Aries — Hành Động", phase:"Trăng Trong Bạch Dương", emoji:"🐏", keyword:"Dũng cảm · Đột phá · Năng lượng mới", message:"Năng lượng tiên phong của Bạch Dương đang kích hoạt trong bạn. Đây là thời điểm của sự dũng cảm — bước ra ngoài vùng an toàn và bắt đầu điều bạn đã trì hoãn.", guidance:"Hành động ngay hôm nay, dù chỉ một bước nhỏ. Năng lượng này không chờ đợi." },
  { id:12, name:"Trăng Taurus — Sung Túc", phase:"Trăng Trong Kim Ngưu", emoji:"🌸", keyword:"Phong phú · Cảm giác · Ổn định", message:"Vũ trụ mời bạn thưởng thức vẻ đẹp và sự sung túc đang hiện diện trong cuộc sống. Không phải mọi thứ đều cần phải hoàn hảo — điều hiện hữu đã đủ đẹp.", guidance:"Hãy đi dạo trong thiên nhiên, thưởng thức món ngon, hay làm gì đó đẹp cho bản thân. Cảm ơn những gì bạn đang có." },
  { id:13, name:"Trăng Gemini — Giao Tiếp", phase:"Trăng Trong Song Tử", emoji:"🦋", keyword:"Kết nối · Tò mò · Học hỏi", message:"Trí tuệ và sự kết nối đang được kích hoạt. Đây là thời điểm hoàn hảo để học điều mới, nói lên điều bạn nghĩ, hay kết nối với những tâm hồn đồng điệu.", guidance:"Hãy liên lạc với người bạn đang nghĩ đến. Một cuộc trò chuyện có thể thay đổi mọi thứ." },
  { id:14, name:"Trăng Cancer — Mái Ấm", phase:"Trăng Trong Cự Giải", emoji:"🏠", keyword:"Gia đình · Chăm sóc · Nội tâm", message:"Trăng đang trở về mái nhà. Đây là lời nhắc nhở rằng bạn cần sự an toàn và ấm áp — từ gia đình, từ bạn bè, hay từ chính ngôi nhà nội tâm của mình.", guidance:"Hãy dành thời gian cho những người thân yêu hoặc tạo không gian ấm cúng cho bản thân." },
  { id:15, name:"Trăng Leo — Tỏa Sáng", phase:"Trăng Trong Sư Tử", emoji:"🦁", keyword:"Tự tin · Sáng tạo · Tỏa sáng", message:"Ánh sáng bên trong bạn muốn được tỏa ra. Đây không phải lúc để khiêm nhường quá mức — vũ trụ đang kêu gọi bạn thể hiện bản thân một cách trọn vẹn.", guidance:"Hãy làm điều gì đó chỉ vì nó mang lại niềm vui. Vui chơi cũng là thiêng liêng." },
  { id:16, name:"Trăng Virgo — Tinh Tế", phase:"Trăng Trong Xử Nữ", emoji:"🌿", keyword:"Sức khỏe · Chi tiết · Phụng sự", message:"Chú ý đến những điều nhỏ nhặt — chúng đang cộng dồn thành điều lớn lao. Đây cũng là thời điểm chăm sóc cơ thể và tâm trí bằng những thói quen lành mạnh.", guidance:"Hãy đặt ra một thói quen nhỏ tốt và bắt đầu ngay hôm nay." },
  { id:17, name:"Trăng Libra — Hài Hòa", phase:"Trăng Trong Thiên Bình", emoji:"⚖️", keyword:"Cân bằng · Quan hệ · Hòa giải", message:"Vũ trụ đang kêu gọi sự cân bằng. Hãy nhìn lại các mối quan hệ và tự hỏi: Điều gì cần được tha thứ? Điều gì cần được nói ra với tình yêu thương?", guidance:"Hãy chọn hòa giải — với người khác hoặc với chính mình." },
  { id:18, name:"Trăng Scorpio — Biến Hóa", phase:"Trăng Trong Hổ Cáp", emoji:"🦂", keyword:"Chuyển hóa · Chiều sâu · Tái sinh", message:"Những gì đang chết đi đang nhường chỗ cho điều mới mẻ mạnh mẽ hơn. Đừng sợ sự chuyển hóa — đây là năng lượng tái sinh của Hổ Cáp đang làm việc vì bạn.", guidance:"Hãy dũng cảm nhìn vào điều bạn đang cố tránh né. Sức mạnh nằm ở phía bên kia của nỗi sợ." },
  { id:19, name:"Trăng Sagittarius — Phiêu Du", phase:"Trăng Trong Nhân Mã", emoji:"🏹", keyword:"Tự do · Triết học · Mở rộng", message:"Tầm nhìn của bạn đang được mời mở rộng ra ngoài những gì quen thuộc. Hãy tin vào sự dẫn dắt của vũ trụ và sẵn sàng học hỏi từ những điều bất ngờ.", guidance:"Hãy đọc một cuốn sách mới, ghé thăm một nơi chưa từng đến, hay lắng nghe một quan điểm khác biệt." },
  { id:20, name:"Trăng Capricorn — Thành Tựu", phase:"Trăng Trong Ma Kết", emoji:"🏔", keyword:"Kỷ luật · Kiên nhẫn · Thực tế", message:"Thành công không đến ngay lập tức, nhưng nó sẽ đến với những ai kiên định. Vũ trụ đang nhắc bạn rằng mỗi bước đi nhỏ hôm nay là nền tảng của thành tựu ngày mai.", guidance:"Hãy tập trung vào một mục tiêu dài hạn và thực hiện một hành động cụ thể cho nó hôm nay." },
  { id:21, name:"Trăng Aquarius — Đổi Mới", phase:"Trăng Trong Bảo Bình", emoji:"⚡", keyword:"Đổi mới · Cộng đồng · Khác biệt", message:"Điều mang tính cách mạng đang được kêu gọi trong bạn. Đây không phải lúc làm theo đám đông — hãy tin vào những ý tưởng độc đáo mà vũ trụ đang thì thầm vào tai bạn.", guidance:"Hãy chia sẻ một ý tưởng bạn đã sợ bị chê cười. Thế giới cần tiếng nói khác biệt của bạn." },
  { id:22, name:"Trăng Pisces — Trực Giác", phase:"Trăng Trong Song Ngư", emoji:"🐟", keyword:"Giấc mơ · Trực giác · Linh cảm", message:"Màn rèm giữa thế giới hữu hình và vô hình đang mỏng đi. Những giấc mơ, những linh cảm và những khoảnh khắc đồng điệu kỳ diệu đang mang thông điệp quan trọng cho bạn.", guidance:"Hãy ghi lại những giấc mơ hoặc linh cảm bạn đang có. Trực giác là la bàn linh thiêng nhất bạn sở hữu." },
];

function shuffle<T>(arr: T[]): T[] { return [...arr].sort(() => Math.random() - 0.5); }

type Phase = "idle" | "flipping" | "revealed";

export function MoonologyOracle() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>("idle");
  const [card, setCard] = useState<MoonCard | null>(null);
  const [deck] = useState(() => shuffle(MOON_CARDS));
  const [idx, setIdx] = useState(0);

  const draw = () => {
    if (phase === "flipping") return;
    setPhase("flipping");
    setCard(null);
    setTimeout(() => {
      setCard(deck[idx % deck.length]);
      setIdx(i => i + 1);
      setPhase("revealed");
    }, 3000);
  };

  const reset = () => {
    setPhase("idle");
    setCard(null);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-lg py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <motion.h2
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="text-xl md:text-2xl font-bold text-center mb-1"
        style={{ fontFamily: P, color: "var(--color-pastel-darkest)" }}
      >
        🌙 Oracle Moonology
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
        className="italic text-xs md:text-sm mb-8 text-center text-foreground/50"
        style={{ fontFamily: G }}
      >
        để ánh trăng gửi đến bạn một thông điệp hôm nay
      </motion.p>

      {/* Card area */}
      <div className="relative flex items-center justify-center mb-8" style={{ width: 200, height: 280 }}>
        <AnimatePresence mode="wait">
          {phase === "idle" && (
            <motion.div key="back"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center border-2 cursor-pointer"
              style={{
                background: "linear-gradient(160deg, #0D0A1E 0%, #1A1230 50%, #0D0A1E 100%)",
                borderColor: "rgba(180,120,255,0.4)",
                boxShadow: "0 0 30px rgba(150,80,255,0.15), inset 0 0 30px rgba(100,60,200,0.1)",
              }}
              onClick={draw}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              {/* Star pattern */}
              {Array.from({length: 12}).map((_, i) => (
                <div key={i} style={{
                  position:"absolute",
                  width: i%3===0?3:i%3===1?2:1,
                  height: i%3===0?3:i%3===1?2:1,
                  borderRadius:"50%",
                  background:"rgba(200,160,255,0.7)",
                  left:`${15+i*6}%`, top:`${10+i*7}%`,
                  boxShadow:"0 0 4px rgba(200,160,255,0.4)",
                  animation:`komo-twinkle ${2+i*0.3}s ${i*0.2}s infinite ease-in-out`,
                }}/>
              ))}
              <span className="text-5xl mb-3">🌙</span>
              <p className="text-xs tracking-widest uppercase" style={{ fontFamily: G, color: "rgba(200,160,255,0.6)" }}>
                nhấn để rút bài
              </p>
            </motion.div>
          )}

          {phase === "flipping" && (
            <motion.div key="flip"
              initial={{ rotateY: 0 }} animate={{ rotateY: [0, 90, 0] }}
              transition={{ duration: 0.8, repeat: 3, ease: "easeInOut" }}
              className="absolute inset-0 rounded-2xl flex items-center justify-center border-2"
              style={{
                background: "linear-gradient(160deg, #0D0A1E, #1A1230, #0D0A1E)",
                borderColor: "rgba(180,120,255,0.6)",
                boxShadow: "0 0 40px rgba(150,80,255,0.3)",
              }}
            >
              <motion.span
                animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.1, 0.9] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-5xl"
              >✨</motion.span>
            </motion.div>
          )}

          {phase === "revealed" && card && (
            <motion.div key="revealed"
              initial={{ rotateY: 90, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center border-2 p-4 overflow-hidden"
              style={{
                background: "linear-gradient(160deg, #12082A 0%, #1E0F3A 50%, #12082A 100%)",
                borderColor: "rgba(220,160,255,0.5)",
                boxShadow: "0 0 40px rgba(180,80,255,0.25)",
              }}
            >
              <div className="text-5xl mb-3">{card.emoji}</div>
              <p className="text-xs tracking-widest uppercase mb-1 text-center" style={{ fontFamily: G, color:"rgba(200,160,255,0.6)" }}>
                {card.phase}
              </p>
              <p className="text-sm font-bold text-center leading-tight" style={{ fontFamily: P, color:"rgba(240,220,255,0.95)" }}>
                {card.name}
              </p>
              <div className="mt-3 h-px w-12" style={{ background:"rgba(200,160,255,0.3)" }} />
              <p className="mt-2 text-[9px] text-center" style={{ fontFamily: G, color:"rgba(180,140,255,0.7)", lineHeight:1.5 }}>
                {card.keyword}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card info */}
      <AnimatePresence>
        {phase === "revealed" && card && (
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="w-full rounded-2xl border overflow-hidden shadow-md mb-4"
            style={{ borderColor:"rgba(200,160,255,0.3)", background:"var(--card)" }}
          >
            <div className="px-5 py-3 border-b" style={{ borderColor:"rgba(200,160,255,0.2)", background:"rgba(100,50,200,0.08)" }}>
              <p className="font-bold text-sm" style={{ fontFamily: P, color:"var(--color-pastel-darkest)" }}>{card.name}</p>
              <p className="text-[10px] text-foreground/50" style={{ fontFamily: G }}>{card.keyword}</p>
            </div>
            <div className="p-5 flex flex-col gap-3">
              <p className="text-sm leading-relaxed text-foreground/80" style={{ fontFamily: G }}>
                {card.message}
              </p>
              <div className="rounded-xl p-3 border" style={{ borderColor:"var(--color-pastel-medium)", background:"var(--accent)" }}>
                <p className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ fontFamily: G, color:"var(--color-pastel-dark)" }}>
                  ☽ lời dẫn
                </p>
                <p className="text-xs italic text-foreground/70 leading-relaxed" style={{ fontFamily: G }}>
                  {card.guidance}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Controls */}
      <div className="flex gap-3 w-full max-w-xs">
        {phase === "revealed" && (
          <button onClick={reset}
            className="flex-1 py-2.5 rounded-full text-xs font-bold border border-border bg-background/50 text-foreground/60 hover:text-foreground transition-all"
            style={{ fontFamily: G }}>
            Rút bài mới
          </button>
        )}
        {phase === "idle" && (
          <button onClick={draw}
            className="flex-1 py-3 rounded-full font-bold text-sm transition-all"
            style={{ fontFamily: G, background:"linear-gradient(135deg,#7B3FD4,#B060E0)", color:"#fff", boxShadow:"0 0 20px rgba(150,60,220,0.3)" }}>
            ✦ Hỏi ánh trăng
          </button>
        )}
      </div>

      <button onClick={() => navigate(-1)}
        className="mt-6 px-6 py-2 rounded-full text-xs text-foreground/40 hover:text-foreground/70 border border-border transition-all"
        style={{ fontFamily: G }}>
        ← quay về
      </button>
    </div>
  );
}
