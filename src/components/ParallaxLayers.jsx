import { useEffect, useState } from "react";

function ParallaxLayers({ layers }) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative h-screen overflow-hidden">
      {layers.map((layer, index) => (
        <img
          key={index}
          src={layer.image}
          alt={`Parallax layer ${index + 1}`}
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            transform: `translateY(${scrollY * layer.speed}px)`
          }}
        />
      ))}
    </div>
  );
}

export default ParallaxLayers;
