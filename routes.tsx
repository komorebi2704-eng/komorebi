import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Explore } from "./pages/Explore";
import { Tarot } from "./pages/Tarot";
import { KinhDich } from "./pages/KinhDich";
import { Characters } from "./pages/Characters";
import { GioiThieu } from "./pages/GioiThieu";
import { LenhNhaLam } from "./pages/LenhNhaLam";
import { DieuKhienAI } from "./pages/DieuKhienAI";
import { PromptPhuLuc } from "./pages/PromptPhuLuc";
import { WebNghich } from "./pages/WebNghich";
import { TruyenNgan } from "./pages/TruyenNgan";
import { TruyenNganDetail } from "./pages/TruyenNganDetail";
import { Donate } from "./pages/Donate";
import { Plots } from "./pages/Plots";
import { Games } from "./pages/Games";
import { BlockBlast } from "./pages/BlockBlast";
import { StudyGame } from "./pages/StudyGame";
import { DestinyNumber } from "./pages/DestinyNumber";
import { MoonologyOracle } from "./pages/MoonologyOracle";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "explore", Component: Explore },
      { path: "tarot", Component: Tarot },
      { path: "kinh-dich", Component: KinhDich },
      { path: "characters", Component: Characters },
      { path: "gioi-thieu", Component: GioiThieu },
      { path: "lenh-nha-lam", Component: LenhNhaLam },
      { path: "lenh-nha-lam/dieu-khien", Component: DieuKhienAI },
      { path: "lenh-nha-lam/phu-luc", Component: PromptPhuLuc },
      { path: "lenh-nha-lam/web-nghich", Component: WebNghich },
      { path: "truyen-ngan", Component: TruyenNgan },
      { path: "truyen-ngan/:id", Component: TruyenNganDetail },
      { path: "donate", Component: Donate },
      { path: "plots", Component: Plots },
      { path: "games", Component: Games },
      { path: "games/block-blast", Component: BlockBlast },
      { path: "games/study", Component: StudyGame },
      { path: "destiny", Component: DestinyNumber },
      { path: "moonology", Component: MoonologyOracle },
    ],
  },
]);
