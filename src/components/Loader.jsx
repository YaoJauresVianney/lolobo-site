import { useEffect, useState } from "react";

function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background-dark text-white text-3xl font-bold tracking-widest transition-opacity duration-700 opacity-100 animate-fade-out">
      LOLOBO
    </div>
  );
}

export default Loader;
