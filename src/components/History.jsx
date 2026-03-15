import Reveal from "./Reveal";

function History() {
  return (
    <section className="py-24 px-6 md:px-24 bg-background-light dark:bg-background-dark grid md:grid-cols-2 gap-16 items-center min-h-screen" id="histoire">
      <Reveal>
        <div className="space-y-8 order-2 md:order-1">
        <span className="text-primary font-bold tracking-widest uppercase text-sm">Origines &amp; Racines</span>
        <h2 className="text-4xl md:text-6xl font-serif leading-tight">Une épopée gravée dans le temps</h2>
        <div className="space-y-6 text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-light">
          <p>Depuis des siècles, Lolobo se dresse comme la sentinelle des traditions Baoulé. Chaque arbre, chaque sentier de terre ocre murmure les secrets de ceux qui nous ont précédés.</p>
          <p>L'histoire de notre village est celle d'une résilience joyeuse, d'une harmonie parfaite entre l'homme et la nature tropicale qui l'entoure. C'est ici que l'artisanat rencontre la poésie du quotidien.</p>
        </div>
        <a className="inline-flex items-center gap-2 text-primary font-bold group" href="#">
          Découvrir nos ancêtres 
          <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
        </a>
        </div>
      </Reveal>
      <Reveal>
        <div className="relative h-[600px] order-1 md:order-2">
        <div className="absolute inset-0 rounded-xl overflow-hidden shadow-2xl">
          <div className="w-full h-full bg-cover bg-center" data-alt="Close up portrait of an elder from the village" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC_IIDGOxvu8_hAxMe0svrVzyTwiDyOsLnzY7FcDskF770qpoMO1sheQ6RVmm34YDWpSsGeTadDg07DyQMKIfqs_IvgEJPtC1rbteuq_ZpQ_gpL9f3fTRlskaKZCgl3-AHYsHzkbiH2HIWssx3TCTD1bGQfN1I5kirRFhuyMXLTAq4J07aBfDpc6cdQvNIdJ_ywHPeigdl10xn25omK0XyhKhwTtibCjtTYkzgp36fcMpLWmMAdcKCMgXnpB_uYEZ1OpuMbO663rZXx')"}}>
          </div>
        </div>
        <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-ocre rounded-lg p-6 flex flex-col justify-end hidden md:flex">
          <span className="text-4xl font-serif text-white italic">1892</span>
          <span className="text-white/80 text-sm uppercase tracking-wider">Date de fondation présumée</span>
        </div>
        </div>
      </Reveal>
    </section>
  );
}

export default History;
