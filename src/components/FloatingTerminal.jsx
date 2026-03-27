export const FloatingTerminal = () => {
  return (
    <div className="flex flex-col items-center gap-0 py-4 select-none">
      <div
        style={{
          width: "100%",
          maxWidth: "480px",
          background: "#0d1117",
          borderRadius: "14px",
          border: "1px solid rgba(56,189,128,0.18)",
          boxShadow:
            "0 0 0 1px rgba(0,0,0,0.4), 0 32px 64px rgba(0,0,0,0.5), 0 0 80px rgba(56,189,128,0.06)",
          overflow: "hidden",
          fontFamily: "'SF Mono', 'Fira Code', 'Cascadia Code', monospace",
          animation: "float 6s ease-in-out infinite",
          position: "relative",
        }}
      >
        {/* Scanline */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            height: "2px",
            background: "rgba(56,189,128,0.04)",
            pointerEvents: "none",
            animation: "scanline 5s linear infinite",
            zIndex: 10,
          }}
        />

        {/* Title bar */}
        <div
          style={{
            background: "#161b22",
            borderBottom: "1px solid rgba(56,189,128,0.10)",
            padding: "12px 16px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div style={{ display: "flex", gap: "7px" }}>
            <div
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                background: "#ff5f57",
                boxShadow: "0 0 6px rgba(255,95,87,0.4)",
              }}
            />
            <div
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                background: "#febc2e",
                boxShadow: "0 0 6px rgba(254,188,46,0.4)",
              }}
            />
            <div
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                background: "#28c840",
                boxShadow: "0 0 6px rgba(40,200,64,0.4)",
              }}
            />
          </div>
          <div
            style={{
              flex: 1,
              textAlign: "center",
              fontSize: "11px",
              color: "rgba(255,255,255,0.25)",
              letterSpacing: "0.08em",
              marginRight: "48px",
            }}
          >
            neural_shell — python3
          </div>
        </div>

        {/* Body */}
        <div
          style={{
            padding: "20px 22px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 0,
            height: "200px", // Reduced fixed height
            overflowY: "auto", // Enables scrolling
            overflowX: "hidden",
            scrollbarWidth: "thin", // For Firefox
          }}
          className="terminal-body"
        >
          {/* <Line delay="0s">
            <C>#&nbsp;initializing inference engine</C>
          </Line>
          <Line delay="0.15s">
            <G>❯</G> <W>import </W>
            <B>neural</B>
            <W> as </W>
            <Y>nn</Y>
          </Line>
          <Line delay="0.3s">
            <G>❯</G> <W>model = nn.</W>
            <B>Transformer</B>
            <W>(</W>
            <P>layers</P>
            <W>=</W>
            <O>96</O>
            <W>, </W>
            <P>heads</P>
            <W>=</W>
            <O>64</O>
            <W>)</W>
          </Line>
          <Line delay="0.5s">
            <M> ✦ loaded </M>
            <Gr>175B params</Gr>
            <M> in </M>
            <Y>0.38s</Y>
          </Line>

          <Divider delay="0.6s" />

          <Line delay="0.65s">
            <G>❯</G> <W>model.</W>
            <B>tokenize</B>
            <W>(</W>
            <P>"hello world"</P>
            <W>)</W>
          </Line>
          <Line delay="0.78s">
            <M> tokens →</M>
          </Line>

          <div
            style={{
              display: "flex",
              gap: "5px",
              flexWrap: "wrap",
              padding: "4px 0",
            }}
          >
            {["hello", "_world", "[EOS]"].map((tok, i) => (
              <span
                key={tok}
                style={{
                  fontSize: "11px",
                  padding: "2px 8px",
                  borderRadius: "4px",
                  background: "rgba(56,189,128,0.08)",
                  border: "1px solid rgba(56,189,128,0.2)",
                  color: "#38bd80",
                  animation: `tokenIn 0.3s ease both`,
                  animationDelay: `${0.9 + i * 0.15}s`,
                  opacity: 0,
                }}
              >
                {tok}
              </span>
            ))}
          </div>

          <Divider delay="1.85s" />

          <Line delay="1.9s">
            <G>❯</G> <W>model.</W>
            <B>attention</B>
            <W>(layer=</W>
            <O>0</O>
            <W>)</W>
          </Line>

          {[
            { label: "hello", val: 0.72, w: "72%", delay: "2.2s" },
            { label: "_world", val: 0.91, w: "91%", delay: "2.3s" },
            { label: "[EOS]", val: 0.38, w: "38%", delay: "2.4s" },
          ].map(({ label, val, w, delay }) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "11px",
                color: "rgba(255,255,255,0.35)",
                margin: "2px 0",
                animation: "fadeUp 0.3s ease both",
                animationDelay: delay,
                opacity: 0,
              }}
            >
              <span
                style={{ width: "56px", textAlign: "right", flexShrink: 0 }}
              >
                {label}
              </span>
              <div
                style={{
                  flex: 1,
                  height: "4px",
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: "2px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    borderRadius: "2px",
                    background: "#38bd80",
                    width: w,
                    animation: `barFill 0.6s ease both`,
                    animationDelay: delay,
                  }}
                />
              </div>
              <span
                style={{ fontSize: "11px", color: "#38bd80", width: "28px" }}
              >
                {val}
              </span>
            </div>
          ))}

          <Divider delay="2.5s" />

          <Line delay="2.55s">
            <G>❯</G> <W>model.</W>
            <B>generate</B>
            <W>(max_tokens=</W>
            <O>512</O>
            <W>)</W>
          </Line>
          <Line delay="2.7s">
            <Gr> ✓ inference complete — </Gr>
            <Y>0.7s</Y>
            <Gr> · </Gr>
            <Y>731 t/s</Y>
          </Line>

          <Line delay="2.9s">
            <G>❯</G>
            <span
              style={{
                display: "inline-block",
                width: "7px",
                height: "13px",
                background: "#38bd80",
                verticalAlign: "middle",
                marginLeft: "6px",
                animation: "blink 1.1s step-end infinite",
                boxShadow: "0 0 8px rgba(56,189,128,0.7)",
              }}
            />
          </Line> */}
          <Line delay="0s">
            <C># initializing agentic AI system</C>
          </Line>

          <Line delay="0.15s">
            <G>❯</G> <W>load_modules(</W>
            <P>"llm"</P>, <P>"search"</P>, <P>"calendar"</P>
            <W>)</W>
          </Line>

          <Line delay="0.3s">
            <Gr> ✓ modules loaded</Gr>
          </Line>

          <Divider delay="0.4s" />

          <Line delay="0.45s">
            <G>❯</G> <W>agent.</W>
            <B>plan</B>
            <W>(</W>
            <P>"schedule meeting with team tomorrow"</P>
            <W>)</W>
          </Line>

          <Line delay="0.6s">
            <M> → reasoning over task...</M>
          </Line>

          <Line delay="0.75s">
            <M> → selecting tool:</M> <Y>calendar_api</Y>
          </Line>

          <Divider delay="0.9s" />

          <Line delay="1s">
            <G>❯</G> <W>agent.</W>
            <B>execute</B>
            <W>()</W>
          </Line>

          <Line delay="1.15s">
            <M> → calling calendar API...</M>
          </Line>

          <Line delay="1.3s">
            <Gr> ✓ event scheduled successfully</Gr>
          </Line>

          <Divider delay="1.45s" />

          <Line delay="1.55s">
            <G>❯</G> <W>agent.</W>
            <B>memory</B>
            <W>.update(</W>
            <P>"meeting scheduled"</P>
            <W>)</W>
          </Line>

          <Line delay="1.7s">
            <Gr> ✓ state updated</Gr>
          </Line>

          <Line delay="1.9s">
            <G>❯</G>
            <span
              style={{
                display: "inline-block",
                width: "7px",
                height: "13px",
                background: "#38bd80",
                verticalAlign: "middle",
                marginLeft: "6px",
                animation: "blink 1.1s step-end infinite",
                boxShadow: "0 0 8px rgba(56,189,128,0.7)",
              }}
            />
          </Line>
        </div>
      </div>

      {/* Reflection */}
      <div
        style={{
          width: "100%",
          maxWidth: "480px",
          height: "32px",
          background:
            "linear-gradient(to bottom, rgba(56,189,128,0.04), transparent)",
          borderRadius: "0 0 14px 14px",
          marginTop: "-2px",
          opacity: 0.5,
          animation: "float 6s ease-in-out infinite",
        }}
      />

      <style>{`
        /* Custom Scrollbar for Chrome/Safari/Edge */
        .terminal-body::-webkit-scrollbar {
          width: 4px;
        }
        .terminal-body::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.2);
        }
        .terminal-body::-webkit-scrollbar-thumb {
          background: rgba(56, 189, 128, 0.3);
          border-radius: 10px;
        }
        .terminal-body::-webkit-scrollbar-thumb:hover {
          background: rgba(56, 189, 128, 0.5);
        }

        @keyframes blink { 0%,100%{opacity:1} 49%{opacity:1} 50%{opacity:0} }
        @keyframes scanline { 0%{transform:translateY(-100%)} 100%{transform:translateY(400px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
        @keyframes tokenIn { from{opacity:0;transform:scale(0.85)} to{opacity:1;transform:scale(1)} }
        @keyframes barFill { from{width:0} to{width:var(--w,50%)} }
        @keyframes float { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-8px)} }
      `}</style>
    </div>
  );
};

// ─── tiny inline span helpers ────────────────────────────────────────────────
const Line = ({ delay, children }) => (
  <div
    style={{
      fontSize: "12.5px",
      lineHeight: 1.9,
      whiteSpace: "pre",
      animation: "fadeUp 0.3s ease both",
      animationDelay: delay,
      opacity: 0,
    }}
  >
    {children}
  </div>
);
const Divider = ({ delay }) => (
  <div
    style={{
      height: "1px",
      background: "rgba(56,189,128,0.08)",
      margin: "6px 0",
      animation: "fadeUp 0.3s ease both",
      animationDelay: delay,
      opacity: 0,
    }}
  />
);
const G = ({ children }) => (
  <span style={{ color: "#38bd80" }}>{children}</span>
);
const W = ({ children }) => (
  <span style={{ color: "#e2e8f0" }}>{children}</span>
);
const C = ({ children }) => (
  <span style={{ color: "rgba(255,255,255,0.22)" }}>{children}</span>
);
const M = ({ children }) => (
  <span style={{ color: "rgba(255,255,255,0.55)" }}>{children}</span>
);
const B = ({ children }) => (
  <span style={{ color: "#7dd3fc" }}>{children}</span>
);
const Y = ({ children }) => (
  <span style={{ color: "#fbbf24" }}>{children}</span>
);
const P = ({ children }) => (
  <span style={{ color: "#c084fc" }}>{children}</span>
);
const O = ({ children }) => (
  <span style={{ color: "#f97316" }}>{children}</span>
);
const Gr = ({ children }) => (
  <span style={{ color: "#4ade80" }}>{children}</span>
);
