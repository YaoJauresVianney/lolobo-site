import { useState, useEffect, useRef } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const visibleSections = useRef(new Map());

  useEffect(() => {
    const handleScrollEvent = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScrollEvent);

    return () => {
      window.removeEventListener("scroll", handleScrollEvent);
    };
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        // Mettre à jour l'état de toutes les sections
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.current.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleSections.current.delete(entry.target.id);
          }
        });

        // Trouver la section avec le plus grand intersectionRatio
        let mostVisibleId = "";
        let maxRatio = 0;

        visibleSections.current.forEach((ratio, id) => {
          if (ratio > maxRatio) {
            maxRatio = ratio;
            mostVisibleId = id;
          }
        });

        if (mostVisibleId) {
          setActiveSection(mostVisibleId);
        }
      },
      { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0] }
    );

    sections.forEach((section) => {
      if (section.id) {
        observer.observe(section);
      }
    });

    return () => {
      sections.forEach((section) => {
        if (section.id) {
          observer.unobserve(section);
        }
      });
      visibleSections.current.clear();
    };
  }, []);

  const handleScroll = (e, targetId) => {
    e.preventDefault();

    const element = document.getElementById(targetId);

    if (element) {
      const offset = 0;
      const elementPosition = element.offsetTop - offset;

      window.scrollTo({
        top: elementPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-6 transition-all duration-300 ${
      scrolled
        ? "bg-background-dark/90 backdrop-blur-md shadow-lg"
        : "bg-transparent"
    }`}>
      <div className="flex items-center gap-3">
        <div className="size-8 text-primary">
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path clipRule="evenodd" d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z" fill="currentColor" fillRule="evenodd"></path>
          </svg>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white uppercase">Lolobo</h1>
      </div>
      <div className="hidden md:flex items-center gap-10">
        <a
          href="#histoire"
          onClick={(e) => handleScroll(e, "histoire")}
          className={`text-sm font-medium transition-colors ${
            activeSection === "histoire"
              ? "text-primary"
              : "text-white/80 hover:text-white"
          }`}
        >
          La sous-préfecture
        </a>
        <a
          href="#geographie"
          onClick={(e) => handleScroll(e, "geographie")}
          className={`text-sm font-medium transition-colors ${
            activeSection === "geographie"
              ? "text-primary"
              : "text-white/80 hover:text-white"
          }`}
        >
          Géographie
        </a>
        <a
          href="#culture"
          onClick={(e) => handleScroll(e, "culture")}
          className={`text-sm font-medium transition-colors ${
            activeSection === "culture"
              ? "text-primary"
              : "text-white/80 hover:text-white"
          }`}
        >
          Culture
        </a>
        <a
          href="#projets"
          onClick={(e) => handleScroll(e, "projets")}
          className={`text-sm font-medium transition-colors ${
            activeSection === "projets"
              ? "text-primary"
              : "text-white/80 hover:text-white"
          }`}
        >
          Projets
        </a>
      </div>
      <div className="flex items-center gap-4">
        <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105">
          Visiter
        </button>
        <span className="material-symbols-outlined text-white cursor-pointer md:hidden">menu</span>
      </div>
    </nav>
  );
}

export default Navbar;
