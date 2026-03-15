import { useEffect, useRef } from "react";

function Parallax({ children, speed = 0.3 }) {
  const ref = useRef();

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY * speed;
      if (ref.current) {
        ref.current.style.transform = `translateY(${offset}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed]);

  return <div ref={ref} className="w-full h-full">{children}</div>;
}

export default Parallax;
