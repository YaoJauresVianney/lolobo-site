function Navbar() {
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
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-6 bg-gradient-to-b from-background-dark/80 to-transparent backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="size-8 text-primary">
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path clipRule="evenodd" d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z" fill="currentColor" fillRule="evenodd"></path>
          </svg>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white uppercase">Lolobo</h1>
      </div>
      <div className="hidden md:flex items-center gap-10">
        <a className="text-sm font-medium text-white/80 hover:text-white transition-colors" href="#histoire" onClick={(e) => handleScroll(e, "histoire")}>Histoire</a>
        <a className="text-sm font-medium text-white/80 hover:text-white transition-colors" href="#geographie" onClick={(e) => handleScroll(e, "geographie")}>Géographie</a>
        <a className="text-sm font-medium text-white/80 hover:text-white transition-colors" href="#culture" onClick={(e) => handleScroll(e, "culture")}>Culture</a>
        <a className="text-sm font-medium text-white/80 hover:text-white transition-colors" href="#projets" onClick={(e) => handleScroll(e, "projets")}>Projets</a>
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
