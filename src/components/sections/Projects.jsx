import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Glia: High-Performance Semantic Cache for RAG */}
            <div
              className="
  glass p-6 rounded-xl border border-white/10 
  hover:-translate-y-1 hover:border-blue-500/30
  hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)]
  transition-all
"
            >
              <h3 className="text-xl font-bold mb-2">
                Glia — Semantic Cache for RAG
              </h3>
              <p className="text-xs text-gray-500 mb-2">Featured Project</p>
              <p className="text-gray-400 mb-4">
                Developed a production-grade LLM caching library with an
                automated "Watcher" engine. Synchronizes cache with upstream
                SQL, NoSQL, and Vector sources using CDC and Polling to ensure
                zero-stale responses in RAG pipelines.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {[
                  "Python",
                  "Redis Stack",
                  "RedisVL",
                  "RediSearch",
                  "Vector DB",
                  "CDC",
                ].map((tech, key) => (
                  <span
                    key={key}
                    className="
          bg-blue-500/10 text-blue-500 py-1 px-3 
          rounded-full text-sm
          transition
          hover:bg-blue-500/20 hover:-translate-y-0.5
          hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]
        "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="https://github.com/netraj-patil/glia"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project →
                </a>
              </div>
            </div>

            {/* Project 1 */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
              <h3 className="text-xl font-bold mb-2">
                {" "}
                LLM Jury — LLM Evaluation Framework
              </h3>
              <p className="text-xs text-gray-500 mb-2">Featured Project</p>
              <p className="text-gray-400 mb-4">
                Built a Python library to evaluate Large Language Models across
                use cases like RAG and summarization. Designed a modular
                architecture to score, benchmark, and extend evaluation
                pipelines for real-world AI systems.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {[
                  "Python",
                  "LLMs",
                  "LangChain",
                  "Evaluation",
                  "System Design",
                ].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <a
                  href="https://github.com/netraj-patil/LLM-Jury"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project →
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div
              className="
              glass p-6 rounded-xl border border-white/10 
              hover:-translate-y-1 hover:border-blue-500/30
              hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)]
              transition-all
            "
            >
              <h3 className="text-xl font-bold mb-2">
                Agentic AI Assistant (WhatsApp)
              </h3>
              <p className="text-gray-400 mb-4">
                Developed an autonomous AI assistant using LangGraph with
                tool-calling capabilities for tasks like calendar management and
                web search. Designed a modular multi-agent system with real-time
                WhatsApp integration.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Python", "LangGraph", "FastAPI", "LLMs", "Agentic AI"].map(
                  (tech, key) => (
                    <span
                      key={key}
                      className="
                      bg-blue-500/10 text-blue-500 py-1 px-3 
                      rounded-full text-sm
                      transition
                      hover:bg-blue-500/20 hover:-translate-y-0.5
                      hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]
                    "
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="https://github.com/netraj-patil/agentic-ai-whatsapp-bot"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project →
                </a>
              </div>
            </div>

            {/* Project 3 */}
            <div
              className="
              glass p-6 rounded-xl border border-white/10 
              hover:-translate-y-1 hover:border-blue-500/30
              hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)]
              transition-all
            "
            >
              <h3 className="text-xl font-bold mb-2">
                OCR Document Intelligence System
              </h3>
              <p className="text-gray-400 mb-4">
                Built an OCR-based document processing system using deep
                learning models and custom datasets. Implemented pipelines for
                text extraction, layout understanding, and similarity-based
                validation.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {[
                  "Python",
                  "docTR",
                  "Tesseract",
                  "LayoutLMv3",
                  "Data Pipelines",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="
                      bg-blue-500/10 text-blue-500 py-1 px-3 
                      rounded-full text-sm
                      transition
                      hover:bg-blue-500/20 hover:-translate-y-0.5
                      hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {/* <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  View Project →
                </a>
              </div> */}
            </div>

            {/* Project 4 */}
            <div
              className="
              glass p-6 rounded-xl border border-white/10 
              hover:-translate-y-1 hover:border-blue-500/30
              hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)]
              transition-all
            "
            >
              <h3 className="text-xl font-bold mb-2">
                Image Classification using CNN
              </h3>
              <p className="text-gray-400 mb-4">
                Trained a deep learning model to classify images with over 95%
                accuracy. Applied techniques like dropout and early stopping,
                and deployed as an interactive web app.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["TensorFlow", "Keras", "CNN", "Streamlit"].map(
                  (tech, key) => (
                    <span
                      key={key}
                      className="
                      bg-blue-500/10 text-blue-500 py-1 px-3 
                      rounded-full text-sm
                      transition
                      hover:bg-blue-500/20 hover:-translate-y-0.5
                      hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]
                    "
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>
              <div className="flex justify-between items-center ">
                <a
                  href="https://github.com/netraj-patil/cat_vs_dog"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project →
                </a>
              </div>
            </div>

            {/* Project 5 */}
            <div
              className="
              glass p-6 rounded-xl border border-white/10 
              hover:-translate-y-1 hover:border-blue-500/30
              hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)]
              transition-all
            "
            >
              <h3 className="text-xl font-bold mb-2">
                Personal Portfolio Website
              </h3>
              <p className="text-gray-400 mb-4">
                Designed and developed a modern developer portfolio to showcase
                projects, skills, and experience with a focus on clean UI,
                smooth interactions, and performance.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["React", "TailwindCSS", "UI/UX", "Frontend"].map(
                  (tech, key) => (
                    <span
                      key={key}
                      className="
                      bg-blue-500/10 text-blue-500 py-1 px-3 
                      rounded-full text-sm
                      transition
                      hover:bg-blue-500/20 hover:-translate-y-0.5
                      hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]
                    "
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>
              <div className="flex justify-between items-center ">
                <a
                  href="https://github.com/netraj-patil/my-portfolio"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project →
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
