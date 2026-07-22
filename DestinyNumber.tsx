import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";

const G = "'EB Garamond', Georgia, serif";
const P = "'Playfair Display', Georgia, serif";

// Vietnamese diacritic → base letter
const NORM: Record<string, string> = {
  à:"a",á:"a",ả:"a",ã:"a",ạ:"a",ă:"a",ắ:"a",ặ:"a",ằ:"a",ẳ:"a",ẵ:"a",
  â:"a",ấ:"a",ầ:"a",ẩ:"a",ẫ:"a",ậ:"a",đ:"d",
  è:"e",é:"e",ẻ:"e",ẽ:"e",ẹ:"e",ê:"e",ế:"e",ề:"e",ể:"e",ễ:"e",ệ:"e",
  ì:"i",í:"i",ỉ:"i",ĩ:"i",ị:"i",
  ò:"o",ó:"o",ỏ:"o",õ:"o",ọ:"o",ô:"o",ố:"o",ồ:"o",ổ:"o",ỗ:"o",ộ:"o",
  ơ:"o",ớ:"o",ờ:"o",ở:"o",ỡ:"o",ợ:"o",
  ù:"u",ú:"u",ủ:"u",ũ:"u",ụ:"u",ư:"u",ứ:"u",ừ:"u",ử:"u",ữ:"u",ự:"u",
  ỳ:"y",ý:"y",ỷ:"y",ỹ:"y",ỵ:"y",
};
const MAP: Record<string,number> = {
  a:1,b:2,c:3,d:4,e:5,f:6,g:7,h:8,i:9,
  j:1,k:2,l:3,m:4,n:5,o:6,p:7,q:8,r:9,
  s:1,t:2,u:3,v:4,w:5,x:6,y:7,z:8,
};

function normalize(name: string): string {
  return name.toLowerCase().split("").map(c => NORM[c] ?? c).join("");
}

function reduce(n: number): number {
  if (n === 11 || n === 22 || n === 33) return n;
  while (n > 9) n = String(n).split("").reduce((a, d) => a + +d, 0);
  return n;
}

function calcNumber(name: string): number {
  const base = normalize(name).replace(/[^a-z]/g, "");
  const sum = base.split("").reduce((a, c) => a + (MAP[c] ?? 0), 0);
  return reduce(sum);
}

interface NumberInfo {
  title: string;
  symbol: string;
  keyword: string;
  description: string;
  strengths: string;
  challenges: string;
  advice: string;
}

const INFO: Record<number, NumberInfo> = {
  1: {
    title: "Số 1 — Người Tiên Phong",
    symbol: "☀",
    keyword: "Độc lập · Lãnh đạo · Sáng tạo",
    description: "Bạn sinh ra để dẫn đường. Số 1 mang trong mình năng lượng của sự khởi đầu, ý chí kiên cường và tinh thần độc lập mạnh mẽ. Bạn không ngại đứng một mình trên con đường mình tin tưởng.",
    strengths: "Quyết đoán, sáng tạo, dũng cảm, tự lập, có tầm nhìn xa.",
    challenges: "Dễ bướng bỉnh, khó nhận sự giúp đỡ, đôi khi quá cá nhân.",
    advice: "Hãy học cách hợp tác. Sức mạnh thực sự của người lãnh đạo nằm ở khả năng truyền cảm hứng, không chỉ ở việc đi một mình.",
  },
  2: {
    title: "Số 2 — Người Hòa Giải",
    symbol: "☽",
    keyword: "Hợp tác · Nhạy cảm · Cân bằng",
    description: "Bạn là cầu nối giữa những đối lập. Số 2 mang năng lượng của sự nhạy bén cảm xúc, khả năng lắng nghe sâu sắc và tinh thần ngoại giao. Bạn thấu hiểu người khác một cách tự nhiên.",
    strengths: "Kiên nhẫn, đồng cảm, khéo léo ngoại giao, trung thành, chu đáo.",
    challenges: "Hay do dự, dễ bị ảnh hưởng bởi người khác, sợ xung đột.",
    advice: "Tin vào trực giác của mình. Sự nhạy cảm là sức mạnh, không phải điểm yếu — hãy dùng nó có chủ đích.",
  },
  3: {
    title: "Số 3 — Người Sáng Tạo",
    symbol: "✦",
    keyword: "Biểu đạt · Vui tươi · Sáng tạo",
    description: "Bạn là ánh sáng của không gian xung quanh. Số 3 tràn đầy năng lượng sáng tạo, khả năng biểu đạt phong phú và tình yêu dành cho nghệ thuật. Bạn có tài truyền niềm vui đến mọi người.",
    strengths: "Lạc quan, hài hước, tài nghệ, giao tiếp tốt, thu hút.",
    challenges: "Thiếu tập trung, dễ phân tán, đôi khi tránh né trách nhiệm.",
    advice: "Chọn một đam mê và đi đến cùng. Năng lượng dàn trải sẽ không để lại dấu ấn — hãy tập trung vào điều bạn thực sự muốn tạo ra.",
  },
  4: {
    title: "Số 4 — Người Xây Dựng",
    symbol: "♦",
    keyword: "Ổn định · Kỷ luật · Kiên định",
    description: "Bạn là nền móng vững chắc mà mọi thứ được xây dựng lên. Số 4 mang năng lượng của sự cần cù, kỷ luật và niềm tin vào quá trình. Bạn không ngại làm việc chăm chỉ để đạt được kết quả lâu dài.",
    strengths: "Đáng tin cậy, thực tế, có tổ chức, kiên trì, trung thực.",
    challenges: "Cứng nhắc, kháng cự thay đổi, đôi khi thiếu linh hoạt.",
    advice: "Đôi khi hãy để cuộc sống dẫn dắt. Không phải mọi thứ đều cần kế hoạch — đôi khi điều kỳ diệu nằm ở những ngã rẽ bất ngờ.",
  },
  5: {
    title: "Số 5 — Người Phiêu Lưu",
    symbol: "★",
    keyword: "Tự do · Thay đổi · Khám phá",
    description: "Bạn sinh ra để trải nghiệm. Số 5 mang trong mình khao khát tự do mãnh liệt, tình yêu với sự mới mẻ và khả năng thích nghi phi thường. Bạn học hỏi qua từng cuộc phiêu lưu trong đời.",
    strengths: "Linh hoạt, dũng cảm, thú vị, đa tài, thích nghi nhanh.",
    challenges: "Không kiên định, sợ ràng buộc, dễ nhàm chán.",
    advice: "Tự do thực sự không có nghĩa là không có cam kết. Hãy tìm những điều xứng đáng để bạn trung thành — đó là nơi bạn sẽ nở rộ.",
  },
  6: {
    title: "Số 6 — Người Chữa Lành",
    symbol: "♡",
    keyword: "Yêu thương · Chăm sóc · Trách nhiệm",
    description: "Bạn là người giữ gìn những gì quý giá. Số 6 tràn đầy tình yêu thương, cảm giác trách nhiệm và khao khát tạo ra sự hòa hợp. Bạn là điểm tựa vững chắc của những người bạn yêu.",
    strengths: "Ấm áp, đáng tin, hào phóng, có trách nhiệm, tận tâm.",
    challenges: "Dễ hi sinh quá mức, kiểm soát, lo âu về người khác.",
    advice: "Hãy nhớ rằng bạn cũng cần được chăm sóc. Đổ đầy bình của mình trước khi rót cho người khác.",
  },
  7: {
    title: "Số 7 — Người Trầm Tư",
    symbol: "☽✦",
    keyword: "Trí tuệ · Tâm linh · Chiều sâu",
    description: "Bạn là người đi tìm sự thật ẩn giấu. Số 7 mang năng lượng của trí tuệ sâu sắc, trực giác mạnh mẽ và khao khát hiểu biết về những điều vượt ra ngoài bề mặt. Bạn cảm nhận được những gì người khác bỏ qua.",
    strengths: "Phân tích, trực giác, triết học, độc lập, thấu đáo.",
    challenges: "Khép kín, hay hoài nghi, cô độc quá mức.",
    advice: "Hãy cho người khác cơ hội hiểu bạn. Không phải ai cũng muốn đi vào bề mặt — tìm những linh hồn đồng điệu sẽ trân trọng chiều sâu của bạn.",
  },
  8: {
    title: "Số 8 — Người Quyền Lực",
    symbol: "∞",
    keyword: "Thịnh vượng · Quyền lực · Thành tựu",
    description: "Bạn có khả năng biến ước mơ thành hiện thực vật chất. Số 8 mang năng lượng của tham vọng, khả năng lãnh đạo và sự kết nối với nguồn năng lượng dồi dào của vũ trụ.",
    strengths: "Tham vọng, thực tế, kiên quyết, đáng tin, kinh doanh tốt.",
    challenges: "Đôi khi quá coi trọng vật chất, cứng nhắc về quyền lực.",
    advice: "Hãy nhớ rằng sự giàu có thực sự không chỉ đo bằng tiền bạc. Xây dựng di sản ý nghĩa bằng cách dùng quyền lực của bạn để nâng đỡ người khác.",
  },
  9: {
    title: "Số 9 — Người Bác Ái",
    symbol: "✿",
    keyword: "Từ bi · Hoàn thành · Phổ quát",
    description: "Bạn mang trái tim của cả thế giới. Số 9 là con số của sự hoàn chỉnh, lòng trắc ẩn và tình yêu bao la. Bạn hiểu rằng mọi thứ đều kết nối với nhau và cảm thấy trách nhiệm với nhân loại.",
    strengths: "Đồng cảm, sáng tạo, khôn ngoan, bao dung, có lý tưởng.",
    challenges: "Mang quá nhiều gánh nặng của người khác, cảm giác mất mát.",
    advice: "Hãy học cách buông bỏ. Không phải mọi thứ bạn có thể giúp đều thuộc về bạn. Tin tưởng rằng vũ trụ tự có cách xử lý.",
  },
  11: {
    title: "Số 11 — Sứ Giả Tâm Linh (Số Chủ)",
    symbol: "⚡",
    keyword: "Trực giác siêu phàm · Cảm hứng · Ánh sáng",
    description: "Bạn là cầu nối giữa thế giới hữu hình và vô hình. Số chủ 11 mang trong mình trực giác cực kỳ nhạy bén, khả năng truyền cảm hứng mạnh mẽ và sứ mệnh thắp sáng những người xung quanh.",
    strengths: "Trực giác, nhạy cảm, truyền cảm hứng, tâm linh cao, sáng tạo.",
    challenges: "Dễ bị tổn thương, căng thẳng nội tâm, áp lực từ sứ mệnh.",
    advice: "Hãy tin vào những gì bạn cảm nhận dù không thể giải thích. Sứ mệnh của bạn là truyền đi ánh sáng — hãy bắt đầu từ bên trong.",
  },
  22: {
    title: "Số 22 — Bậc Thầy Xây Dựng (Số Chủ)",
    symbol: "◈",
    keyword: "Tầm nhìn vĩ đại · Thực tế · Kiến tạo",
    description: "Bạn có khả năng biến những giấc mơ lớn nhất thành hiện thực. Số chủ 22 kết hợp tầm nhìn của người lý tưởng với bàn tay thực tế của người thợ — bạn có thể tạo ra những thứ tồn tại lâu dài.",
    strengths: "Tầm nhìn lớn, thực tế, có tổ chức, uy tín, quyết tâm.",
    challenges: "Áp lực nặng nề từ kỳ vọng, đôi khi bất an.",
    advice: "Sứ mệnh của bạn không phải để hoàn hảo ngay từ đầu. Hãy bắt đầu xây dựng — từng viên gạch một.",
  },
  33: {
    title: "Số 33 — Bậc Thầy Chữa Lành (Số Chủ)",
    symbol: "✿✦",
    keyword: "Yêu thương vô điều kiện · Chữa lành · Giảng dạy",
    description: "Bạn là hiện thân của tình yêu thương không giới hạn. Số chủ 33 rất hiếm — mang trong mình sứ mệnh chữa lành, giảng dạy và nâng đỡ bằng tình yêu thuần khiết nhất.",
    strengths: "Từ bi, chữa lành, truyền cảm hứng, bao dung, tâm linh cao.",
    challenges: "Dễ kiệt sức khi cho đi quá nhiều.",
    advice: "Hãy nhớ yêu thương bản thân mình trước. Bạn không thể rót từ cái bình rỗng — tự chăm sóc mình là một phần của sứ mệnh.",
  },
};

export function DestinyNumber() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [result, setResult] = useState<{ num: number; info: NumberInfo } | null>(null);

  const handleCalc = () => {
    if (!name.trim()) return;
    const num = calcNumber(name.trim());
    const info = INFO[num];
    if (info) setResult({ num, info });
  };

  return (
    <div className="flex flex-col items-center w-full max-w-lg py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <motion.h2
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="text-xl md:text-2xl font-bold text-center mb-1"
        style={{ fontFamily: P, color: "var(--color-pastel-darkest)" }}
      >
        🌟 Con số định mệnh
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
        className="italic text-xs md:text-sm mb-6 text-center text-foreground/50"
        style={{ fontFamily: G }}
      >
        nhập đầy đủ họ và tên để khám phá số chủ đạo. lưu ý đây chỉ là cách cơ bản, không mang tính chuyên sâu. 
      </motion.p>

      {/* Input */}
      <div className="w-full flex gap-2 mb-8">
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleCalc()}
          placeholder="Họ và tên đầy đủ của bạn..."
          className="flex-1 px-4 py-3 rounded-xl border border-border bg-card/80 text-foreground text-sm outline-none focus:border-[var(--color-pastel-dark)] transition-all"
          style={{ fontFamily: G }}
        />
        <button
          onClick={handleCalc}
          className="px-5 py-3 rounded-xl font-bold text-sm flex-shrink-0 transition-all"
          style={{ fontFamily: G, background: "linear-gradient(135deg,#C8920A,#E8B86D)", color: "#1C0A00" }}
        >
          ✦ Tính
        </button>
      </div>

      {/* Result */}
      <AnimatePresence>
        {result && (
          <motion.div
            key={result.num}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="w-full"
          >
            {/* Number display */}
            <div className="text-center mb-6">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                className="inline-flex items-center justify-center w-24 h-24 rounded-full border-4 mb-4 text-4xl font-bold"
                style={{
                  borderColor: "var(--color-pastel-dark)",
                  background: "linear-gradient(135deg, var(--card) 0%, var(--accent) 100%)",
                  color: "var(--color-pastel-darkest)",
                  fontFamily: P,
                  boxShadow: "0 0 30px rgba(212,160,20,0.3)",
                }}
              >
                {result.num}
              </motion.div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-foreground/40" style={{ fontFamily: G }}>
                số chủ đạo của {name}
              </p>
            </div>

            {/* Info card */}
            <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm overflow-hidden shadow-md">
              {/* Header */}
              <div className="px-5 py-4 border-b border-border" style={{ background: "var(--accent)" }}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{result.info.symbol}</span>
                  <div>
                    <h3 className="font-bold text-sm md:text-base" style={{ fontFamily: P, color: "var(--color-pastel-darkest)" }}>
                      {result.info.title}
                    </h3>
                    <p className="text-[10px] md:text-xs text-foreground/60" style={{ fontFamily: G }}>
                      {result.info.keyword}
                    </p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-4">
                <p className="text-sm md:text-base leading-relaxed text-foreground/80" style={{ fontFamily: G }}>
                  {result.info.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="rounded-xl p-3 border border-border bg-background/40">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-foreground/40 mb-1.5" style={{ fontFamily: G }}>
                      ✦ Điểm mạnh
                    </p>
                    <p className="text-xs md:text-sm text-foreground/70 leading-relaxed" style={{ fontFamily: G }}>
                      {result.info.strengths}
                    </p>
                  </div>
                  <div className="rounded-xl p-3 border border-border bg-background/40">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-foreground/40 mb-1.5" style={{ fontFamily: G }}>
                      ✧ Thử thách
                    </p>
                    <p className="text-xs md:text-sm text-foreground/70 leading-relaxed" style={{ fontFamily: G }}>
                      {result.info.challenges}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl p-4 border" style={{ borderColor: "var(--color-pastel-medium)", background: "var(--accent)" }}>
                  <p className="text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ fontFamily: G, color: "var(--color-pastel-dark)" }}>
                    ☽ Lời khuyên của vũ trụ
                  </p>
                  <p className="text-xs md:text-sm italic leading-relaxed text-foreground/75" style={{ fontFamily: G }}>
                    {result.info.advice}
                  </p>
                </div>
              </div>
            </div>

            <button onClick={() => { setResult(null); setName(""); }}
              className="mt-4 w-full py-2.5 rounded-xl text-xs text-foreground/40 hover:text-foreground/70 border border-border transition-all"
              style={{ fontFamily: G }}>
              Nhập tên khác
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button onClick={() => navigate(-1)}
        className="mt-6 px-6 py-2 rounded-full text-xs text-foreground/40 hover:text-foreground/70 border border-border transition-all"
        style={{ fontFamily: G }}>
        ← quay về
      </button>
    </div>
  );
}
