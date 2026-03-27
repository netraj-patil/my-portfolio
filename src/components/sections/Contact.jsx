import { useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import emailjs from "emailjs-com";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/netraj-patil",
    icon: (
      <svg
        className="w-6 h-6 text-white-900"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          fill-rule="evenodd"
          d="M12.006 2a9.847 9.847 0 0 0-6.484 2.44 10.32 10.32 0 0 0-3.393 6.17 10.48 10.48 0 0 0 1.317 6.955 10.045 10.045 0 0 0 5.4 4.418c.504.095.683-.223.683-.494 0-.245-.01-1.052-.014-1.908-2.78.62-3.366-1.21-3.366-1.21a2.711 2.711 0 0 0-1.11-1.5c-.907-.637.07-.621.07-.621.317.044.62.163.885.346.266.183.487.426.647.71.135.253.318.476.538.655a2.079 2.079 0 0 0 2.37.196c.045-.52.27-1.006.635-1.37-2.219-.259-4.554-1.138-4.554-5.07a4.022 4.022 0 0 1 1.031-2.75 3.77 3.77 0 0 1 .096-2.713s.839-.275 2.749 1.05a9.26 9.26 0 0 1 5.004 0c1.906-1.325 2.74-1.05 2.74-1.05.37.858.406 1.828.101 2.713a4.017 4.017 0 0 1 1.029 2.75c0 3.939-2.339 4.805-4.564 5.058a2.471 2.471 0 0 1 .679 1.897c0 1.372-.012 2.477-.012 2.814 0 .272.18.592.687.492a10.05 10.05 0 0 0 5.388-4.421 10.473 10.473 0 0 0 1.313-6.948 10.32 10.32 0 0 0-3.39-6.165A9.847 9.847 0 0 0 12.007 2Z"
          clip-rule="evenodd"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/netrajpatil2005/",
    icon: (
      <svg
        className="w-6 h-6 text-white-900"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          fill-rule="evenodd"
          d="M12.51 8.796v1.697a3.738 3.738 0 0 1 3.288-1.684c3.455 0 4.202 2.16 4.202 4.97V19.5h-3.2v-5.072c0-1.21-.244-2.766-2.128-2.766-1.827 0-2.139 1.317-2.139 2.676V19.5h-3.19V8.796h3.168ZM7.2 6.106a1.61 1.61 0 0 1-.988 1.483 1.595 1.595 0 0 1-1.743-.348A1.607 1.607 0 0 1 5.6 4.5a1.601 1.601 0 0 1 1.6 1.606Z"
          clip-rule="evenodd"
        />
        <path d="M7.2 8.809H4V19.5h3.2V8.809Z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/NetrajPatil",
    icon: (
      <svg
        className="w-5 h-5 text-white-900"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M13.795 10.533 20.68 2h-3.073l-5.255 6.517L7.69 2H1l7.806 10.91L1.47 22h3.074l5.705-7.07L15.31 22H22l-8.205-11.467Zm-2.38 2.95L9.97 11.464 4.36 3.627h2.31l4.528 6.317 1.443 2.02 6.018 8.409h-2.31l-4.934-6.89Z" />
      </svg>
    ),
  },
];

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        e.target,
        import.meta.env.VITE_PUBLIC_KEY,
      )
      .then(() => {
        alert("Message Sent!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch(() => alert("Oops! Something went wrong. Please try again."));
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center py-20 px-6"
    >
      <RevealOnScroll>
        <div className="w-full max-w-4xl mx-auto">
          {/* Section heading */}
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Get In Touch
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* ── Identity + contact details (left on desktop, top on mobile) ── */}
            <div className="flex flex-col gap-8 order-1 md:order-none">
              {/* Identity */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  Netraj Patil
                </h3>
                <p className="text-blue-400 text-sm mb-4">
                  AI Engineer · LLMs & Data Systems · Pune, India
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  I'm interested in building AI systems, LLM applications, and
                  data-driven products. If you're working on something
                  interesting, exploring ideas, or looking for someone to
                  contribute to AI/backend systems — feel free to reach out.
                </p>
                <p className="text-gray-500 text-xs mt-3">
                  Particularly interested in AI systems, agentic workflows, and
                  scalable backend architectures.
                </p>
              </div>

              {/* Contact details */}
              <div className="flex flex-col gap-3">
                {/* Email */}
                <a
                  href="mailto:netrajpatil12mati@gmail.com"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 group-hover:border-blue-500/40 group-hover:bg-blue-500/10 transition-all">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="w-4 h-4"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m2 7 10 7 10-7" />
                    </svg>
                  </div>
                  <span className="text-gray-300 text-sm group-hover:text-blue-400 transition-colors">
                    netrajpatil12mati@gmail.com
                  </span>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-blue-400">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="w-4 h-4"
                    >
                      <path d="M12 2C8.686 2 6 4.686 6 8c0 5.25 6 14 6 14s6-8.75 6-14c0-3.314-2.686-6-6-6z" />
                      <circle cx="12" cy="8" r="2" />
                    </svg>
                  </div>
                  <span className="text-gray-300 text-sm">Pune, India</span>
                </div>
              </div>

              {/* Divider — visible only on desktop (mobile has its own below) */}
              <div className="hidden md:block border-t border-white/10" />

              {/* Socials — visible only on desktop (mobile has its own below) */}
              <div className="hidden md:block">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">
                  Find me on
                </p>
                <div className="flex gap-3 flex-wrap">
                  {socials.map(({ label, href, icon }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/10 transition-all duration-200"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Form card (right on desktop, second on mobile) ── */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 order-2 md:order-none">
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5 placeholder:text-gray-500"
                    placeholder="Your name"
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>

                <div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5 placeholder:text-gray-500"
                    placeholder="Your email"
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>

                <div>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5 placeholder:text-gray-500 resize-none"
                    placeholder="Tell me about your idea or opportunity..."
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-500 text-white py-3 px-6 rounded-lg text-sm font-semibold transition-all relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:bg-blue-400 active:translate-y-0"
                >
                  Let’s Connect →
                </button>
              </form>
            </div>

            {/* ── Divider + Socials — mobile only, rendered after form ── */}
            <div className="flex flex-col gap-6 order-3 md:hidden col-span-1">
              <div className="border-t border-white/10" />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">
                  Find me on
                </p>
                <div className="flex gap-3 flex-wrap">
                  {socials.map(({ label, href, icon }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/10 transition-all duration-200"
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
