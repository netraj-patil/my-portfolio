import { RevealOnScroll } from "../RevealOnScroll";
import { FloatingTerminal } from "../FloatingTerminal";

const skills = [
  {
    category: "AI / Machine Learning",
    items: [
      "LLMs",
      "LangChain",
      "LangGraph",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "OpenCV",
    ],
  },
  {
    category: "Data & Backend Systems",
    items: [
      "Python",
      "FastAPI",
      "Flask",
      "REST APIs",
      "Data Pipelines",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    category: "System Design & Tools",
    items: [
      "System Design",
      "Docker",
      "Linux",
      "Git",
      "API Design",
      "Modular Architecture",
    ],
  },
];

const experience = [
  {
    year: "2024",
    role: "Data Science Intern",
    company: "Jio Platforms Limited",
    desc: "Developed OCR-based document processing systems using deep learning models (docTR, Keras OCR, Tesseract). Built data pipelines and Flask APIs for real-time processing. Worked with LayoutLMv3 and custom datasets to improve document understanding and similarity-based validation.",
  },
];

export const About = () => {
  return (
    <section id="about" className="min-h-screen py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* ── About Me ── */}
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row gap-10 mb-20">
            {/* Text block */}
            <div className="flex-1 max-w-xl">
              <h2 className="text-4xl font-bold text-white mb-6">About Me</h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  I'm a Computer Engineering student focused on building AI
                  systems and solving real-world problems using data and machine
                  learning. My work revolves around LLMs, agentic AI, and
                  backend systems — where I enjoy turning ideas into scalable,
                  working products.
                </p>

                <p>
                  Beyond just building models, I’m deeply interested in system
                  architecture and design — understanding how systems scale,
                  communicate, and perform in real-world environments. I like
                  thinking about trade-offs, designing modular systems, and
                  building with long-term extensibility in mind.
                </p>

                <p>
                  I’ve worked on projects like LLM evaluation frameworks, AI
                  assistants, and data pipelines, and I continuously explore new
                  ideas through reading and writing. I’m particularly interested
                  in decision-making, systems thinking, and how technology can
                  create meaningful impact.
                </p>
              </div>
            </div>

            {/* Avatar / decorative block */}
            <div className="hidden md:block flex-shrink-0 flex items-center justify-center">
              <FloatingTerminal />
            </div>
          </div>
        </RevealOnScroll>

        {/* ── Skills & Technologies ── */}
        <RevealOnScroll>
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-white mb-8">
              Skills &amp; Technologies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {skills.map(({ category, items }) => (
                <div
                  key={category}
                  className="bg-white/5 border border-white/10 rounded-xl p-5 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_4px_20px_rgba(59,130,246,0.08)] transition-all duration-300"
                >
                  <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-widest opacity-60">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((tech) => (
                      <span
                        key={tech}
                        className="bg-blue-500/10 text-blue-400 text-xs py-1 px-3 rounded-full border border-blue-500/20 hover:bg-blue-500/20 transition"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        {/* ── Experience ── */}
        <RevealOnScroll>
          <div>
            <h2 className="text-3xl font-bold text-white mb-8">Experience</h2>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[42px] top-0 bottom-0 w-px bg-white/10" />

              <div className="space-y-6">
                {experience.map(({ year, role, company, desc }, i) => (
                  <div key={i} className="flex gap-6 items-start">
                    {/* Year bubble */}
                    <div className="flex-shrink-0 w-[84px] flex justify-center">
                      <div className="bg-blue-600 text-white text-xs font-bold px-3 py-2 rounded-full z-10 shadow-[0_0_12px_rgba(59,130,246,0.4)]">
                        {year}
                      </div>
                    </div>

                    {/* Card */}
                    <div className="flex-1 bg-white/5 border border-white/10 rounded-xl p-5 hover:border-blue-500/30 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(59,130,246,0.08)] transition-all duration-300">
                      <h3 className="text-white font-semibold text-base">
                        {role}
                      </h3>
                      <p className="text-blue-400 text-sm mb-2">at {company}</p>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
