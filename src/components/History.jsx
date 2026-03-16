import Reveal from "./Reveal";
import sousPrefetImage from "../img/sous-prefet-actuelle.jpeg";

function History() {
  return (
    <section className="py-24 px-6 md:px-24 bg-background-light dark:bg-background-dark grid md:grid-cols-2 gap-16 items-center min-h-screen" id="histoire">
      <Reveal>
        <div className="space-y-8 order-2 md:order-1">
        <span className="text-primary font-bold tracking-widest uppercase text-sm">La sous-préfecture</span>
        <h2 className="text-4xl md:text-6xl font-serif leading-tight">Une épopée gravée dans le temps</h2>
        <div className="space-y-6 text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-light">
          <p>La Sous-préfecture de Lolobo fait partie du département de Béoumi, dans la
région de Gbêkê qui elle-même relève du district de la vallée de Bandama situé au
centre de la Côte d’ivoire</p>
          <p>Selon le Recensement Général de la Population et de l’Habitat de 2021, la sous- préfecture de Lolobo compte 11820 habitants. Cette population est majoritairement
composée d’autochtones Baoulé du canton Gôli, d’allochtones Sénoufos, Yacouba,
Tagbanas, et de quelques ressortissants de la CEDEAO.</p>
          <p>Le chef-lieu de la sous-préfecture est un regroupement de quatre villages que sont Lolobo, N’zengouanou, Appani-Mangouakro et Alloko-Sakassou. Les principaux services administratifs sont : 
            <ul>
              <li>Le Centre de Santé Urbain (CSU) de Lolobo</li>
              <li>Le dispensaire rural d’Ahounzè</li>
              <li>Le bureau de l’ANADER</li>
              <li>Les onze (11) écoles primaires publiques dont trois (3) au chef-lieu de la Sous- préfecture</li>
              <li>Le collège privé ‘’Excellence Divine’’</li>
            </ul>
          </p>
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
          <div className="w-full h-full bg-cover bg-center" data-alt="Close up portrait of an elder from the village" style={{backgroundImage: `url(${sousPrefetImage})`}}>
          </div>
        </div>
        <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-ocre rounded-lg p-6 flex flex-col justify-end hidden md:flex">
          <span className="text-2xl font-serif text-white italic">Sous Préfet de Lolobo</span>
          <span className="text-white/80 text-sm uppercase tracking-wider">Madame ALOKO N'GUESSSAN née CHO ANGE LESLIE MICHELLE</span>
        </div>
        </div>
      </Reveal>
    </section>
  );
}

export default History;
