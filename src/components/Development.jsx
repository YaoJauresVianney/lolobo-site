import Reveal from "./Reveal";

function Development() {
  return (
    <section className="py-24 px-6 md:px-24" id="projets">
      <Reveal>
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
        <div className="max-w-2xl space-y-4">
          <span className="text-ocre font-bold tracking-widest uppercase text-sm">Avenir &amp; Progrès</span>
          <h2 className="text-4xl md:text-5xl font-serif">Construire demain ensemble</h2>
          <p className="text-slate-500 dark:text-slate-400">Lolobo se modernise tout en préservant son héritage. Découvrez nos projets d'infrastructure pour la communauté.</p>
        </div>
        <button className="bg-primary/10 text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full font-bold transition-all">Soutenir un projet</button>
        </div>
      </Reveal>
      <Reveal>
        <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white dark:bg-background-dark/80 p-8 rounded-3xl border border-primary/5 hover:border-primary/20 transition-all group">
          <div className="size-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
            <span className="material-symbols-outlined">water_drop</span>
          </div>
          <h3 className="text-xl font-bold mb-4">Accès à l'Eau</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">Extension du réseau de pompes hydrauliques villageoises pour garantir l'eau potable à chaque foyer.</p>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-primary w-[75%] h-full"></div>
          </div>
          <p className="mt-2 text-xs font-bold text-primary">75% Complété</p>
        </div>
        <div className="bg-white dark:bg-background-dark/80 p-8 rounded-3xl border border-primary/5 hover:border-primary/20 transition-all group">
          <div className="size-14 bg-ocre/10 rounded-2xl flex items-center justify-center text-ocre mb-6 group-hover:bg-ocre group-hover:text-white transition-colors">
            <span className="material-symbols-outlined">school</span>
          </div>
          <h3 className="text-xl font-bold mb-4">Éducation Primaire</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">Rénovation de l'école du village et création d'une bibliothèque communautaire numérique.</p>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-ocre w-[40%] h-full"></div>
          </div>
          <p className="mt-2 text-xs font-bold text-ocre">40% Complété</p>
        </div>
        <div className="bg-white dark:bg-background-dark/80 p-8 rounded-3xl border border-primary/5 hover:border-primary/20 transition-all group">
          <div className="size-14 bg-sand/20 rounded-2xl flex items-center justify-center text-slate-700 dark:text-sand mb-6 group-hover:bg-slate-700 dark:group-hover:bg-sand group-hover:text-white dark:group-hover:text-background-dark transition-colors">
            <span className="material-symbols-outlined">solar_power</span>
          </div>
          <h3 className="text-xl font-bold mb-4">Énergie Solaire</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">Installation de lampadaires solaires pour sécuriser les espaces publics et prolonger la vie sociale.</p>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-slate-400 w-[20%] h-full"></div>
          </div>
          <p className="mt-2 text-xs font-bold text-slate-500">En étude</p>
        </div>
        </div>
      </Reveal>
      <Reveal>
        <div className="py-24 px-6">
        <div className="max-w-7xl mx-auto relative rounded-[3rem] overflow-hidden bg-primary p-12 md:p-24 text-center">
          <div className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-overlay" data-alt="Distant silhouette of village houses at dawn" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBWlyOPPS1KWSKPD-UXIoFS4mdgoAwOmkHspKgnJtWKuYCb5UkiOSsbVkQTec-_WMI3u9evfA5-DzstYqOmZNfUnY2xbzKHl7yE_RSISgn7ob0XHCJZjeg_glqvz_DuX65kVrefjtxboC3p7mhT6r7JcpJjaNReje9V-aIG323dTHsX9VwEDVaR2seTPPWZS2qIefDeUfZWuQNo0V8A0PcKzTbb9Ofj85KDCCyVo_6oN3Bj97Uf8UC0pces5w6rjQ031f6H8_6og33Q')"}}></div>
          <div className="relative z-10 space-y-8 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-serif text-white italic">L'aventure commence ici</h2>
            <p className="text-white/80 text-lg md:text-xl">Venez vivre l'authenticité Baoulé. Lolobo vous ouvre ses portes pour un séjour inoubliable au cœur des traditions ivoiriennes.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-ocre text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-ocre/90 transition-all transform hover:-translate-y-1 shadow-xl">Préparer mon séjour</button>
              <button className="w-full sm:w-auto bg-white/10 text-white border border-white/20 px-12 py-5 rounded-full font-bold text-lg backdrop-blur-md hover:bg-white/20 transition-all">Nous contacter</button>
            </div>
          </div>
        </div>
        </div>
      </Reveal>
    </section>
  );
}

export default Development;
