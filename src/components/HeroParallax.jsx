import { useEffect, useState } from "react";

function HeroParallax({ image }) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY * 0.2);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      <img
        src={image}
        alt="Lolobo hero"
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          transform: `scale(${1 + offset / 1000})`
        }}
      />
    </div>
  );
}

export default HeroParallax;
