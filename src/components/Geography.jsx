import Reveal from "./Reveal";

function Geography() {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden" id="geographie">
      <Reveal>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-12 items-center">
        <div className="lg:col-span-1 space-y-6">
          <h2 className="text-4xl font-serif italic">Le Cœur du Gbêkê</h2>
          <p className="text-white/70 leading-relaxed">Situé au carrefour des routes ancestrales de la région de Gbêkê, Lolobo jouit d'une position stratégique au centre de la Côte d'Ivoire. Un écrin de verdure où la savane rencontre la forêt.</p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-white/10 p-4 rounded-lg">
              <span className="material-symbols-outlined text-ocre">location_on</span>
              <div>
                <p className="font-bold">Localisation</p>
                <p className="text-sm text-white/60">Région du Gbêkê, District de Bouaké</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white/10 p-4 rounded-lg">
              <span className="material-symbols-outlined text-ocre">landscape</span>
              <div>
                <p className="font-bold">Altitude</p>
                <p className="text-sm text-white/60">312m au-dessus du niveau de la mer</p>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2 relative h-[500px] w-full bg-background-dark/30 rounded-3xl border border-white/10 overflow-hidden shadow-inner group">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63296.5!2d-5.3852546447020755!3d7.737793243863613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwNDQnMTYuMSJOIDXCsDIzJzA2LjkiVw!5e0!3m2!1sfr!2sci!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="opacity-80 group-hover:scale-105 transition-transform duration-1000"
            title="Localisation de Lolobo"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent pointer-events-none"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="relative">
              <div className="absolute -inset-4 bg-ocre/30 rounded-full animate-ping"></div>
              <div className="relative size-6 bg-ocre rounded-full border-4 border-white"></div>
            </div>
          </div>
        </div>
        </div>
      </Reveal>
    </section>
  );
}

export default Geography;
