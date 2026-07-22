import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import qrBIDV from "@/imports/image-5.png";
import qrMomo from "@/imports/image-6.png";

const GARAMOND = "'EB Garamond', Georgia, serif";
const PLAYFAIR = "'Playfair Display', Georgia, serif";

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-2 text-sm md:text-base" style={{ fontFamily: GARAMOND }}>
      <span className="text-foreground/50 flex-shrink-0">{label}:</span>
      <span className="text-foreground/85 font-medium">{value}</span>
    </div>
  );
}

export function Donate() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center w-full max-w-sm py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Top italic title */}
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="italic text-center text-sm md:text-base mb-7 text-foreground/60 px-2"
        style={{ fontFamily: GARAMOND }}
      >
        góp gạo thôi cơm cho em komo ún matcha latte
      </motion.p>

      <div className="flex flex-col gap-4 w-full">
        {/* Block 1 — BIDV */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm overflow-hidden shadow-md"
        >
          <div className="p-4 md:p-5 flex flex-col items-center gap-4">
            <ImageWithFallback
              src={qrBIDV}
              alt="QR BIDV"
              className="w-full max-w-xs rounded-xl object-contain"
            />
            <div className="w-full flex flex-col gap-1.5 pt-1 border-t border-border">
              <InfoRow label="số tài khoản" value="8831604440" />
              <InfoRow label="ngân hàng" value="BIDV" />
              <InfoRow label="tên tài khoản" value="TRAN THI QUE ANH" />
            </div>
          </div>
        </motion.div>

        {/* Block 2 — MoMo */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm overflow-hidden shadow-md"
        >
          <div className="p-4 md:p-5 flex flex-col items-center gap-4">
            <ImageWithFallback
              src={qrMomo}
              alt="QR MoMo"
              className="w-full max-w-xs rounded-xl object-contain"
            />
            <div className="w-full flex flex-col gap-1.5 pt-1 border-t border-border">
              <InfoRow label="ví điện tử" value="MOMO" />
              <InfoRow label="tài khoản" value="0398203791" />
              <InfoRow label="tên tài khoản" value="TRAN THI QUE ANH" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        onClick={() => navigate(-1)}
        className="mt-7 px-6 py-2 rounded-full text-xs md:text-sm transition-all text-foreground/40 hover:text-foreground/70 border border-border"
        style={{ fontFamily: GARAMOND }}
        whileHover={{ scale: 1.03 }}
      >
        ← quay về
      </motion.button>
    </div>
  );
}
