import { useEffect, useState } from "react";

export const LoadingScreen = ({ onComplete }) => {
  const [text, setText] = useState("");
  const [step, setStep] = useState(0);

  const fullText = "Netraj Patil";

  const steps = [
    "Initializing systems...",
    "Loading models...",
    "Setting up environment...",
    "Starting interface...",
  ];

  useEffect(() => {
    let index = 0;

    const typing = setInterval(() => {
      setText(fullText.substring(0, index));
      index++;

      if (index > fullText.length) {
        clearInterval(typing);

        // Start status messages
        let stepIndex = 0;
        const stepInterval = setInterval(() => {
          setStep(stepIndex);
          stepIndex++;

          if (stepIndex >= steps.length) {
            clearInterval(stepInterval);

            setTimeout(() => {
              onComplete();
            }, 800);
          }
        }, 500);
      }
    }, 80);

    return () => clearInterval(typing);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-[#060606] flex flex-col items-center justify-center px-6">
      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Name */}
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
          {text}
          <span className="text-blue-400 animate-pulse ml-1">|</span>
        </h1>

        {/* Progress Bar */}
        <div className="w-[240px] h-[2px] bg-white/10 rounded overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 animate-progress shadow-[0_0_20px_rgba(59,130,246,0.5)]" />
        </div>
      </div>

      {/* Subtle Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Animations */}
      <style>{`
        @keyframes progress {
          0% { width: 0% }
          100% { width: 100% }
        }

        .animate-progress {
          animation: progress 2.5s ease forwards;
        }
      `}</style>
    </div>
  );
};
// import { useEffect, useState } from "react";

// export const LoadingScreen = ({ onComplete }) => {
//   const [text, setText] = useState();
//   const fullText = "Netraj Patil";

//   useEffect(() => {
//     let index = 0;
//     const interval = setInterval(() => {
//       setText(fullText.substring(0, index));
//       index++;

//       if (index > fullText.length) {
//         clearInterval(interval);

//         setTimeout(() => {
//           onComplete();
//         }, 1000);
//       }
//     }, 100);

//     return () => clearInterval(interval);
//   }, [onComplete]);
//   return (
//     <div className="fixed inset-0 z-50 bg-black text-gray-100 flex flex-col items-center justify-center">
//       <div className="mb-4 text-4xl font-mono font-bold">
//         {text} <span className="animate-blink ml-1"> | </span>
//       </div>
//       <div className="w-[200px] h-[2px] bg-gray-800 rounded relative overflow-hidden">
//         <div className="w-[40%] h-full bg-blue-500 shadow-[0_0_15px_#3b82f6] animate-loading-bar">
//           {" "}
//         </div>
//       </div>
//     </div>
//   );
// };
