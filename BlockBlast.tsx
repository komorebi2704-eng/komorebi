import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { RotateCcw } from "lucide-react";

const G = "'EB Garamond', Georgia, serif";
const P = "'Playfair Display', Georgia, serif";
const SZ = 8;
const SAVE_KEY = "komo-blockblast-save";

type Grid = (string | null)[][];
interface Piece { cells: [number, number][]; color: string; }

const COLORS = ["#D4A017","#C85020","#4A90D0","#5BAD6F","#B060C0","#D06090","#40A0A0","#E08040"];
const SHAPES: [number,number][][] = [
  [[0,0]],
  [[0,0],[1,0]],[[0,0],[0,1]],
  [[0,0],[1,0],[2,0]],[[0,0],[0,1],[0,2]],
  [[0,0],[1,0],[0,1],[1,1]],
  [[0,0],[1,0],[1,1]],[[0,0],[0,1],[1,1]],[[0,1],[1,0],[1,1]],
  [[1,0],[0,1],[1,1],[2,1]],[[0,0],[1,0],[2,0],[2,1]],[[0,0],[1,0],[2,0],[0,1]],
];

const rp = (): Piece => ({
  cells: [...SHAPES[Math.floor(Math.random() * SHAPES.length)]],
  color: COLORS[Math.floor(Math.random() * COLORS.length)],
});
const mkGrid = (): Grid => Array(SZ).fill(null).map(() => Array(SZ).fill(null));
const mk3 = (): (Piece | null)[] => [rp(), rp(), rp()];

function canPlace(grid: Grid, piece: Piece, row: number, col: number): boolean {
  for (const [dx, dy] of piece.cells) {
    const r = row + dy, c = col + dx;
    if (r < 0 || r >= SZ || c < 0 || c >= SZ || grid[r][c]) return false;
  }
  return true;
}

function doClear(grid: Grid): [Grid, number] {
  const fr = Array.from({length:SZ},(_,r)=>grid[r].every(Boolean)?r:-1).filter(r=>r>=0);
  const fc = Array.from({length:SZ},(_,c)=>grid.every(row=>row[c])?c:-1).filter(c=>c>=0);
  if (!fr.length && !fc.length) return [grid, 0];
  const ng = grid.map((row,r)=>row.map((cell,c)=>(fr.includes(r)||fc.includes(c))?null:cell));
  return [ng, fr.length + fc.length];
}

function anyFit(grid: Grid, pieces: (Piece|null)[]): boolean {
  return pieces.some(p=>p&&Array.from({length:SZ},(_,r)=>Array.from({length:SZ},(_,c)=>canPlace(grid,p,r,c))).flat().some(Boolean));
}

function PieceDisplay({ piece, cellSz = 22 }: { piece: Piece; cellSz?: number }) {
  const maxX = Math.max(...piece.cells.map(([x])=>x));
  const maxY = Math.max(...piece.cells.map(([,y])=>y));
  const set = new Set(piece.cells.map(([x,y])=>`${x},${y}`));
  return (
    <div style={{display:"inline-grid",gridTemplateColumns:`repeat(${maxX+1},${cellSz}px)`,gap:2}}>
      {Array.from({length:maxY+1},(_,y)=>Array.from({length:maxX+1},(_,x)=>(
        <div key={`${x},${y}`} style={{
          width:cellSz,height:cellSz,borderRadius:3,
          background:set.has(`${x},${y}`)?piece.color:"transparent",
          boxShadow:set.has(`${x},${y}`)?`0 0 5px ${piece.color}60`:"none",
        }}/>
      )))}
    </div>
  );
}

// Load saved state from localStorage
function loadSave() {
  try {
    const s = localStorage.getItem(SAVE_KEY);
    if (!s) return null;
    return JSON.parse(s) as { grid: Grid; pieces: (Piece|null)[]; score: number; cleared: number; };
  } catch { return null; }
}

export function BlockBlast() {
  const navigate = useNavigate();

  // Initialize from localStorage or fresh
  const saved = loadSave();
  const [grid, setGrid]       = useState<Grid>(saved ? saved.grid : mkGrid);
  const [pieces, setPieces]   = useState<(Piece|null)[]>(saved ? saved.pieces : mk3);
  const [score, setScore]     = useState(saved ? saved.score : 0);
  const [cleared, setCleared] = useState(saved ? saved.cleared : 0);
  const [gameOver, setGameOver] = useState(false);
  const [flash, setFlash]     = useState(false);

  // Drag state
  const [dragging, setDragging] = useState<{ pieceIdx: number; piece: Piece; x: number; y: number } | null>(null);
  const [hoverCell, setHoverCell] = useState<{ row: number; col: number } | null>(null);

  // Persist state to localStorage on change (excluding gameOver)
  useEffect(() => {
    if (!gameOver) {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ grid, pieces, score, cleared }));
    }
  }, [grid, pieces, score, cleared, gameOver]);

  // Global pointer move & up when dragging
  useEffect(() => {
    if (!dragging) return;

    const onMove = (e: PointerEvent) => {
      setDragging(d => d ? { ...d, x: e.clientX, y: e.clientY } : null);
      // Find grid cell under pointer
      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      if (el?.dataset.row != null && el?.dataset.col != null) {
        setHoverCell({ row: +el.dataset.row!, col: +el.dataset.col! });
      } else {
        setHoverCell(null);
      }
    };

    const onUp = () => {
      if (dragging && hoverCell && canPlace(grid, dragging.piece, hoverCell.row, hoverCell.col)) {
        // Place piece
        const ng = grid.map(r => [...r]);
        for (const [dx, dy] of dragging.piece.cells) ng[hoverCell.row + dy][hoverCell.col + dx] = dragging.piece.color;
        const [cleared2, lines] = doClear(ng);
        const np = [...pieces]; np[dragging.pieceIdx] = null;
        if (lines > 0) {
          setFlash(true); setTimeout(() => setFlash(false), 300);
          setScore(s => s + lines * 100 + (lines > 1 ? lines * 50 : 0));
          setCleared(c => c + lines);
        }
        const finalPieces = np.every(p => !p) ? mk3() : np;
        setGrid(cleared2); setPieces(finalPieces);
        if (!anyFit(cleared2, finalPieces)) setGameOver(true);
      }
      setDragging(null); setHoverCell(null);
    };

    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
    };
  }, [dragging, hoverCell, grid, pieces]);

  const reset = useCallback(() => {
    const g = mkGrid(), p = mk3();
    setGrid(g); setPieces(p); setScore(0); setCleared(0); setGameOver(false);
    setDragging(null); setHoverCell(null);
    localStorage.setItem(SAVE_KEY, JSON.stringify({ grid: g, pieces: p, score: 0, cleared: 0 }));
  }, []);

  // Preview cells for hover
  const previewOk = dragging && hoverCell && canPlace(grid, dragging.piece, hoverCell.row, hoverCell.col);
  const previewSet = (previewOk && dragging && hoverCell)
    ? new Set(dragging.piece.cells.map(([dx, dy]) => `${hoverCell.row + dy},${hoverCell.col + dx}`))
    : new Set<string>();

  const cellSz = "clamp(32px, 10vw, 44px)";

  return (
    <div className="flex flex-col items-center w-full max-w-sm py-2 animate-in fade-in duration-500 select-none">
      {/* Header */}
      <div className="flex items-center justify-between w-full mb-4">
        <button onClick={() => navigate(-1)} className="text-xs text-foreground/40 hover:text-foreground/70 border border-border rounded-full px-3 py-1" style={{fontFamily:G}}>
          ← quay về
        </button>
        <h2 className="text-lg font-bold" style={{fontFamily:P,color:"var(--color-pastel-darkest)"}}>Block Blast</h2>
        <button onClick={reset} className="text-foreground/50 hover:text-foreground border border-border rounded-full p-1.5">
          <RotateCcw size={14}/>
        </button>
      </div>

      {/* Score */}
      <div className="flex gap-6 mb-4 text-center">
        <div>
          <p className="text-xs text-foreground/40" style={{fontFamily:G}}>điểm</p>
          <p className="text-xl font-bold" style={{fontFamily:P,color:"var(--color-pastel-darkest)"}}>{score}</p>
        </div>
        <div>
          <p className="text-xs text-foreground/40" style={{fontFamily:G}}>hàng xóa</p>
          <p className="text-xl font-bold" style={{fontFamily:P,color:"var(--color-pastel-dark)"}}>{cleared}</p>
        </div>
      </div>

      {/* Grid */}
      <motion.div
        animate={flash ? {scale:[1,1.04,1]} : {}}
        transition={{duration:0.3}}
        className="rounded-2xl overflow-hidden border border-border mb-5"
        style={{background:"var(--card)",padding:5,display:"inline-block",cursor:dragging?"grabbing":"default"}}
      >
        <div style={{display:"grid",gridTemplateColumns:`repeat(${SZ},${cellSz})`,gap:3}}>
          {Array.from({length:SZ},(_,row)=>Array.from({length:SZ},(_,col)=>{
            const key = `${row},${col}`;
            const filled = grid[row][col];
            const isPrev = previewSet.has(key);
            const isInvalid = dragging && hoverCell && !previewOk &&
              dragging.piece.cells.some(([dx,dy])=>hoverCell.row+dy===row&&hoverCell.col+dx===col);
            return (
              <div key={key} data-row={row} data-col={col}
                style={{
                  width:cellSz,height:cellSz,borderRadius:5,
                  background: filled ? filled : isPrev ? `${dragging?.piece.color}60` : isInvalid ? "rgba(255,60,60,0.2)" : "var(--background)",
                  border:`1px solid ${filled?filled+"40":"var(--border)"}`,
                  boxShadow: filled ? `0 0 6px ${filled}40` : "none",
                  transform: isPrev ? "scale(0.9)" : "scale(1)",
                  transition: "background 0.07s, transform 0.07s",
                  pointerEvents:"all",
                }}
              />
            );
          }))}
        </div>
      </motion.div>

      {/* Pieces — hold & drag to place */}
      {!gameOver && (
        <div className="flex gap-4 justify-center items-end mb-2">
          {pieces.map((piece, i) => (
            <div key={i}
              className="flex items-center justify-center rounded-2xl border-2 transition-colors p-3"
              style={{
                minWidth:76, minHeight:76,
                background: "var(--card)",
                borderColor: dragging?.pieceIdx === i ? "var(--color-pastel-dark)" : "var(--border)",
                opacity: piece ? 1 : 0.2,
                cursor: piece ? "grab" : "default",
                touchAction: "none",
              }}
              onPointerDown={(e) => {
                if (!piece) return;
                e.preventDefault();
                setDragging({ pieceIdx: i, piece, x: e.clientX, y: e.clientY });
              }}
            >
              {piece
                ? <PieceDisplay piece={piece} cellSz={22} />
                : <span className="text-2xl text-foreground/20">✓</span>
              }
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-center text-foreground/35 mt-1" style={{fontFamily:G}}>
        {dragging ? "thả vào lưới để đặt" : "giữ và kéo khối vào lưới"}
      </p>

      {/* Ghost piece follows cursor */}
      {dragging && (
        <div style={{
          position:"fixed", left:dragging.x - 14, top:dragging.y - 14,
          pointerEvents:"none", zIndex:9999, opacity:0.85, transform:"scale(1.15)",
        }}>
          <PieceDisplay piece={dragging.piece} cellSz={24} />
        </div>
      )}

      {/* Game Over */}
      <AnimatePresence>
        {gameOver && (
          <motion.div
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            className="fixed inset-0 z-[300] flex items-center justify-center pt-[72px] pb-4 px-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div initial={{scale:0.9,y:20}} animate={{scale:1,y:0}}
              className="bg-card border border-border rounded-2xl p-8 flex flex-col items-center gap-4 shadow-2xl">
              <p className="text-3xl">🏆</p>
              <h3 className="text-xl font-bold" style={{fontFamily:P,color:"var(--color-pastel-darkest)"}}>Ván kết thúc!</h3>
              <p className="text-foreground/60 text-sm" style={{fontFamily:G}}>
                Điểm: <strong style={{color:"var(--color-pastel-darkest)"}}>{score}</strong>
              </p>
              <div className="flex gap-3">
                <button onClick={reset}
                  className="px-5 py-2.5 rounded-full font-bold text-sm"
                  style={{fontFamily:G,background:"linear-gradient(135deg,#C8920A,#E8B86D)",color:"#1C0A00"}}>
                  Chơi lại
                </button>
                <button onClick={()=>navigate(-1)}
                  className="px-5 py-2.5 rounded-full text-sm border border-border text-foreground/60"
                  style={{fontFamily:G}}>
                  Quay về
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
