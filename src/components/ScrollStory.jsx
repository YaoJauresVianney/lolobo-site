import { useEffect, useRef, useState } from "react";

function ScrollStory({ steps }) {
  const [active, setActive] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const { top } = containerRef.current.getBoundingClientRect();
      const scrolledIntoSection = -top;
      const stepHeight = containerRef.current.offsetHeight / steps.length;
      const index = Math.floor(scrolledIntoSection / stepHeight);
      setActive(Math.min(Math.max(index, 0), steps.length - 1));
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [steps.length]);

  return (
    <div ref={containerRef} className="relative" style={{ height: `${steps.length * 100}vh` }}>
      <div className="sticky top-0 h-screen flex items-center justify-center bg-background-dark overflow-hidden pointer-events-none">
        <div className="max-w-4xl text-center px-6 transition-all duration-700 pointer-events-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`absolute inset-0 flex flex-col items-center justify-center px-6 transition-all duration-700 ${
                active === index
                  ? "opacity-100 translate-y-0"
                  : index < active
                  ? "opacity-0 -translate-y-10"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4">
                {String(index + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
              </span>
              <h2 className="text-4xl md:text-6xl font-serif text-white mb-6">
                {step.title}
              </h2>
              <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all duration-500 ${
                active === index ? "w-8 bg-primary" : "w-2 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ScrollStory;
