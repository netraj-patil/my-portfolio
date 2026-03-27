import { useEffect, useRef } from "react";

const COLS = 7;
const ROWS = 7;

const MISSING = new Set([0, 1, 2, 7, 8]);

const WORDS = [
  { word: "LLMs", color: "#3b82f6" },
  { word: "Agents", color: "#60a5fa" },
  { word: "RAG", color: "#818cf8" },
  { word: "Embeds", color: "#a78bfa" },
  { word: "Vector", color: "#22d3ee" },
  { word: "Search", color: "#2dd4bf" },
  { word: "Prompt", color: "#34d399" },
  { word: "Memory", color: "#86efac" },
  { word: "Tools", color: "#fbbf24" },
  { word: "Flows", color: "#fb923c" },
  { word: "LangGraph", color: "#f472b6" },
  { word: "Inference", color: "#e879f9" },
  { word: "Pipeline", color: "#22d3ee" },
  { word: "Evaluate", color: "#60a5fa" },
  { word: "Retrieval", color: "#34d399" },
  { word: "Context", color: "#fbbf24" },
  { word: "Token", color: "#818cf8" },
  { word: "Model", color: "#3b82f6" },
  { word: "Deploy", color: "#a78bfa" },
  { word: "Scale", color: "#2dd4bf" },
  { word: "Latency", color: "#f472b6" },
  { word: "System", color: "#fb923c" },
  { word: "Design", color: "#60a5fa" },
  { word: "API", color: "#22d3ee" },
  { word: "Data", color: "#86efac" },
  { word: "Cloud", color: "#fbbf24" },
];

const valid = Array.from({ length: COLS * ROWS }, (_, i) => i).filter(
  (i) => !MISSING.has(i),
);

export const GridReveal = () => {
  const cellRefs = useRef([]);
  const takenRef = useRef(new Set());
  const loopRef = useRef(null);

  useEffect(() => {
    const cells = cellRefs.current;

    function free(i) {
      return !MISSING.has(i) && !takenRef.current.has(i);
    }

    function trySpawn() {
      const entry = WORDS[Math.floor(Math.random() * WORDS.length)];
      const { word, color } = entry;
      // const { word } = entry;
      // const color = "rgba(255, 255, 255, 0.3)";

      const avail = valid.filter(free);
      if (avail.length < word.length) return;

      const start = avail[Math.floor(Math.random() * avail.length)];
      const sr = Math.floor(start / COLS);
      const sc = start % COLS;

      const dirs = [];

      const right = [];
      for (let k = 0; k < word.length; k++) {
        const col = sc + k;
        const idx = sr * COLS + col;
        if (col >= COLS || !free(idx)) break;
        right.push(idx);
      }
      if (right.length === word.length) dirs.push(right);

      const down = [];
      for (let k = 0; k < word.length; k++) {
        const row = sr + k;
        const idx = row * COLS + sc;
        if (row >= ROWS || !free(idx)) break;
        down.push(idx);
      }
      if (down.length === word.length) dirs.push(down);

      if (!dirs.length) return;

      const chosen = dirs[Math.floor(Math.random() * dirs.length)];
      chosen.forEach((i) => takenRef.current.add(i));

      let ci = 0;
      const reveal = setInterval(() => {
        if (ci >= word.length) {
          clearInterval(reveal);
          return;
        }
        const cell = cells[chosen[ci]];
        if (!cell) {
          ci++;
          return;
        }
        const span = cell.querySelector("span");

        // add aqua field to the color
        const subtleColor = `${entry.color}85`;
        if (span) {
          span.textContent = word[ci];
          span.style.color = subtleColor;
        }
        cell.style.background = color + "0A";
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            if (span) {
              span.style.opacity = "1";
              span.style.transform = "scale(1)";
            }
          }),
        );
        ci++;
      }, 100);

      const hold = 3000 + Math.random() * 3000;
      setTimeout(
        () => {
          let fi = 0;
          const fade = setInterval(() => {
            if (fi >= chosen.length) {
              clearInterval(fade);
              return;
            }
            const cell = cells[chosen[fi]];
            if (!cell) {
              fi++;
              return;
            }
            const span = cell.querySelector("span");
            if (span) {
              span.style.opacity = "0";
              span.style.transform = "scale(0.5)";
            }
            const capturedIndex = chosen[fi]; // ← capture before fi increments
            setTimeout(() => {
              if (span) {
                span.textContent = "";
                span.style.color = "";
              }
              cell.style.background = "";
              takenRef.current.delete(capturedIndex); // ← use captured value
            }, 180);
            fi++;
          }, 70);
        },
        hold + word.length * 100,
      );
    }

    function loop() {
      const taken = takenRef.current.size;
      if (taken / valid.length < 0.5) trySpawn();
      loopRef.current = setTimeout(loop, 800 + Math.random() * 1000);
    }
    // In the loop function, remove the condition entirely or raise the threshold
    // function loop() {
    //   trySpawn(); // always attempt — trySpawn already bails if there's no room
    //   loopRef.current = setTimeout(loop, 280 + Math.random() * 240);
    // }

    for (let i = 0; i < 5; i++) setTimeout(trySpawn, i * 150);
    loopRef.current = setTimeout(loop, 900);

    return () => {
      clearTimeout(loopRef.current);
    };
  }, []);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${COLS}, 1fr)`,
        gridTemplateRows: `repeat(${ROWS}, 1fr)`,
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "4px",
        overflow: "hidden",
      }}
    >
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const isEmpty = MISSING.has(i);
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        const isLastCol = col === COLS - 1;
        const isLastRow = row === ROWS - 1;

        return (
          <div
            key={i}
            ref={(el) => {
              if (!isEmpty) cellRefs.current[i] = el;
            }}
            style={{
              aspectRatio: "1/1",
              background: isEmpty ? "transparent" : "#0f0f13",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'SF Mono','Fira Code','Courier New',monospace",
              fontSize: "clamp(14px, 3.2vw, 22px)",
              fontWeight: 700,
              lineHeight: 1,
              borderRight:
                isEmpty || isLastCol
                  ? "none"
                  : "1px solid rgba(255,255,255,0.04)",
              borderBottom:
                isEmpty || isLastRow
                  ? "none"
                  : "1px solid rgba(255,255,255,0.04)",
              transition: "background 0.3s ease",
              position: "relative",
            }}
          >
            {!isEmpty && (
              <span
                style={{
                  opacity: 0,
                  transform: "scale(0.5)",
                  transition: "opacity 0.15s ease, transform 0.15s ease",
                  userSelect: "none",
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
