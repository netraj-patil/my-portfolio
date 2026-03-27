import { useState, useRef } from "react";
import { RevealOnScroll } from "../RevealOnScroll";

const blogs = [
  {
    category: "System Design / Backend",
    title: "The Developer’s Guide to Communication Protocols",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop",
    href: "https://medium.com/@netrajpatil12mati/the-developers-guide-to-communication-protocols-23dbf4de72a2",
  },
  {
    category: "AI / Data Engineering",
    title: "How to Create a Dataset Loading Script using Hugging Face",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop",
    href: "https://medium.com/@netrajpatil12mati/how-to-create-a-dataset-loading-script-using-hugging-face-datasets-52c6834e89a0",
  },
  {
    category: "Data / Fundamentals",
    title: "Data Objects and Attribute Types Explained",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=250&fit=crop",
    href: "https://medium.com/@netrajpatil12mati/data-objects-and-attribute-types-704d7d9ea8a8",
  },
  {
    category: "AI / Computer Vision",
    title: "Extract Text from Images in Python with docTR",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=400&h=250&fit=crop",
    href: "https://medium.com/@netrajpatil12mati/extract-text-from-images-in-python-with-doctr-455970878507",
  },
];

export const Blogs = () => {
  const [current, setCurrent] = useState(0);
  const trackRef = useRef(null);

  const cardWidth = 300; // px — matches the card width + gap
  const gap = 24;
  const visible = 3; // how many cards roughly visible at once

  const maxIndex = blogs.length - 1;

  const prev = () => setCurrent((c) => Math.max(c - 1, 0));
  const next = () => setCurrent((c) => Math.min(c + 1, maxIndex));

  return (
    <section id="blogs" className="py-24 px-6 overflow-hidden">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto">
          {/* Header row */}
          <div className="flex items-start justify-between mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Latest
              <br />
              <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Blogs
              </span>
            </h2>

            {/* Prev / Next buttons */}
            <div className="flex gap-3 mt-2">
              <button
                onClick={prev}
                disabled={current === 0}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 hover:border-blue-500/40 disabled:opacity-25 disabled:cursor-not-allowed transition-all"
                aria-label="Previous"
              >
                ←
              </button>
              <button
                onClick={next}
                disabled={current === maxIndex}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 hover:border-blue-500/40 disabled:opacity-25 disabled:cursor-not-allowed transition-all"
                aria-label="Next"
              >
                →
              </button>
            </div>
          </div>

          <p className="text-gray-400 max-w-xl mb-8">
            I write about AI systems, backend architecture, and concepts I’m
            learning while building real-world projects.
          </p>

          {/* Cards track — clipped */}
          <div className="overflow-hidden">
            <div
              ref={trackRef}
              className="flex gap-6 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(calc(-${current} * (${cardWidth}px + ${gap}px)))`,
              }}
            >
              {blogs.map((blog, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-[280px] sm:w-[300px] bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_4px_24px_rgba(59,130,246,0.1)] transition-all duration-300 group"
                >
                  {/* Image */}
                  <div className="h-44 overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <p className="text-blue-400 text-xs uppercase tracking-widest mb-2">
                      {blog.category}
                    </p>
                    <h3 className="text-white text-sm font-semibold leading-snug mb-4 line-clamp-2">
                      {blog.title}
                    </h3>
                    <a
                      href={blog.href}
                      className="inline-flex items-center gap-1 text-blue-400 text-xs font-medium hover:text-blue-300 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Read Blog →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {blogs.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to blog ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-6 h-2 bg-blue-500"
                    : "w-2 h-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
