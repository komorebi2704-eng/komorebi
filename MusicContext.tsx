import { createContext, useContext } from "react";

import track1 from "@/imports/YTSave_YouTube_DAO-LIEU-NHA-TRE-x-NSND-THU-HUYEN-CONG-D_Media_Ha6Sq74Hh-A_009_128k.mp3";
import track2 from "@/imports/n_ng__i.mp3";
import track3 from "@/imports/YTSave_YouTube_Nhuc-Tiem-Thuc-HA-AN-HUY-Tiet-Muc-Solo-T_Media_CoSc0Qqd5L0_009_128k.mp3";
import track4 from "@/imports/YTSave_YouTube_Media_t4Os4nxEBfI_008_128k-1.mp3";
import track5 from "@/imports/YTSave_YouTube_Lana-Del-Rey-Young-and-Beautiful_Media_o_1aF54DO60_009_128k-1.mp3";
import track6 from "@/imports/YTSave_YouTube_SON-THUY-TRUNG-MAY-x-THUY-CHUNG-x-YEN-VO_Media_MjE3Yxrv5NY_009_128k.mp3";
import track7 from "@/imports/YTSave_YouTube_CAM-MV-QUA-CAU-GIO-BAY-OST-DANG-CHIEU-TA_Media_H6XYs7mDMus_009_128k.mp3";
import track8 from "@/imports/YTSave_YouTube_Media_QPCX24ToLHs_009_128k.mp3";
import track9 from "@/imports/YTSave_YouTube_Chi-Bang-Cai-Gat-Dau-Remix-Yan-Nguyen-Cu_Media_kjAy5y9181A_009_128k.mp3";

const gd = (id: string) => `https://drive.google.com/uc?export=download&id=${id}`;

export interface Track {
  id: number;
  label: string;
  src: string;
  symbol: string;
  playlist: string;
}

export interface Playlist {
  id: string;
  label: string;
  symbol: string;
}

export const PLAYLISTS: Playlist[] = [
  { id: "atvncg",        label: "ATVNCG 2024 – 2026",   symbol: "✦" },
  { id: "remix",         label: "List nhạc Remix",       symbol: "♃" },
  { id: "tonghop",       label: "List nhạc Tổng hợp",    symbol: "✧" },
  { id: "international", label: "List nhạc Nước ngoài",  symbol: "☽" },
];

export const TRACKS: Track[] = [
  // ── ATVNCG ──────────────────────────────────────────────
  { id:1,  label:"Đào Liễu — Nhà Trẻ x NSND Thu Huyền",   src:track1,                                    symbol:"✦", playlist:"atvncg" },
  { id:2,  label:"Lặng",                                   src:gd("1dHypIUb4L7d9NximDRqoqjNIK6SMMmoM"),   symbol:"✦", playlist:"atvncg" },
  { id:3,  label:"Khiến Nó Ngầu",                          src:gd("1zgqYXDSzX4VEUBKLS5PUHjQZFOh2nu2j"),   symbol:"✦", playlist:"atvncg" },
  { id:4,  label:"Nét — Nhà Tinh Hoa",                     src:gd("1NTFqce5vv-_QO524H-aoOdP5nFie7QnQ"),   symbol:"✦", playlist:"atvncg" },
  { id:5,  label:"Nhức Tiềm Thức — Hà An Huy",             src:track3,                                    symbol:"✦", playlist:"atvncg" },
  { id:6,  label:"Dạt Vào Tim Em",                         src:gd("11LWd07qBc6MMoGbfH1nR8-8Z1yaji5km"),   symbol:"✦", playlist:"atvncg" },
  // ── Remix ───────────────────────────────────────────────
  { id:7,  label:"Sơn thủy trùng mây × Thủy chung × Yến Vô Hiết", src:track6,                           symbol:"♃", playlist:"remix" },
  { id:8,  label:"Thương lấy phận mình",                   src:gd("1dujMSgE_mNlSq57zc-qO9hLxyCQ6x6s-"),  symbol:"♃", playlist:"remix" },
  { id:9,  label:"Chỉ bằng cái gật đầu",                   src:track9,                           symbol:"♃", playlist:"remix" },
  { id:10, label:"Vở kịch của em",                         src:gd("17cHWaofX6UzB5bkwRPurjOcCUyL0FAxV"),  symbol:"♃", playlist:"remix" },
  { id:11, label:"Có mình và ta",                          src:gd("1j2uO9ELMVP4mlgPLqUt9VfE_ozat-sl1"),  symbol:"♃", playlist:"remix" },
  { id:12, label:"Chạnh lòng thương cô 2",                 src:gd("1XikZ1DWtGwZkQYifmWwZQLSvLHOGNxb4"),  symbol:"♃", playlist:"remix" },
  { id:13, label:"Mưa rơi vào phòng",                      src:gd("18Ok1H-zuHdbShcE3RVv57wq-ZEDDx7fa"),  symbol:"♃", playlist:"remix" },
  // ── Tổng hợp ────────────────────────────────────────────
  { id:14, label:"Nàng ơi (turn up ver)",                  src:track2,                                    symbol:"✧", playlist:"tonghop" },
  { id:15, label:"Qua cầu gió bay (ost Cám)",              src:track7,                                    symbol:"✧", playlist:"tonghop" },
  { id:16, label:"Mời trầu",                               src:gd("1WL0iAvRkGvHdMFSYMPsfNf-7eadkTZDj"),  symbol:"✧", playlist:"tonghop" },
  { id:17, label:"Lời hẹn",                                src:gd("19eyp7QPG1BmaX9lKDlkCUBK2H7hRTowb"),  symbol:"✧", playlist:"tonghop" },
  { id:18, label:"Một lần dang dở",                        src:gd("1tLIMPMTCoxPmC3KeHHqo1MyT_E0wCm9Y"),  symbol:"✧", playlist:"tonghop" },
  // ── Nước ngoài ──────────────────────────────────────────
  { id:19, label:"Jar of Love",                            src:track4,                                    symbol:"☽", playlist:"international" },
  { id:20, label:"Young and Beautiful — Lana Del Rey",     src:track5,                                    symbol:"☽", playlist:"international" },
  { id:21, label:"One Summer's Day (Ghibli)",              src:track8,                                    symbol:"☽", playlist:"international" },
  { id:22, label:"Love Story",                             src:gd("1dZYI9CFVwc3YKqwlQd_OuK2wgO9zFaOc"),  symbol:"☽", playlist:"international" },
  { id:23, label:"That Girl × Boyfriend",                  src:gd("106EaMzkOYpryS2GZTUlOmYqCPU0uzU1F"),  symbol:"☽", playlist:"international" },
  { id:24, label:"Cinnamon Girl",                          src:gd("1q6yXFuTcWe86oGUqi3hzOxXAPrca152e"),  symbol:"☽", playlist:"international" },
  { id:25, label:"Tháp rơi tự do",                         src:gd("1Foq8GHFLSW-JFU2n6t10ME3BufAoPf0a"),  symbol:"☽", playlist:"international" },
  { id:26, label:"Dạo Bước Hồng Kông 1999",               src:gd("1oW0kDozN1yqv8Zlvn5a3dhSnKcFla7jI"),  symbol:"☽", playlist:"international" },
  { id:27, label:"Điên cuồng vì yêu",                      src:gd("1e7s5W38i4T_RHdSUZi5-VJiVYe5MEdqH"),  symbol:"☽", playlist:"international" },
];

export interface MusicContextType {
  tracks: Track[];
  playlists: Playlist[];
  currentTrackIndex: number;
  isPlaying: boolean;
  confirmPlay: (trackIndex: number) => void;
  togglePlay: () => void;
}

export const MusicContext = createContext<MusicContextType | null>(null);
export const useMusicContext = () => useContext(MusicContext)!;
