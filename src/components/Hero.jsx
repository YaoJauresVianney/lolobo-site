import Parallax from "./Parallax";

function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <Parallax speed={0.2}>
          <div className="w-full h-full bg-cover bg-center transition-transform duration-[10s] hover:scale-110" data-alt="Panoramic view of a traditional African village at sunset" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC564e6ciPr8lFy9jfJTnj9GTVMQPjKB2a6zZSAWjmQpyr_YK9NVz0HMrZaoFbg8W6i2pEE9kviodyjBdf3GTc6LsXjd071LkLippdPEF1DteRMUCVFlMmYtGGMOj-Czx4bQax66iNhxLdg-8-tNlhwEQMQvmLIPBu-sE9OhsI_Wpuv4lwqNH6Vazn2jWHOHJPnj0KdfnbMZijilq9KQ70vrZr1-1-piRXTl2b9buFY64cokuOLKWOmpbAU0QUCpyRBEWk4FElfxe9Z')"}}>
          </div>
        </Parallax>
      </div>
      <div className="relative z-20 text-center px-4 max-w-5xl">
        <p className="text-ocre font-serif italic text-lg md:text-2xl mb-4 opacity-90">Bienvenue au cœur du pays Baoulé</p>
        <h1 className="text-5xl md:text-8xl font-serif text-white leading-tight mb-8">
          L'âme de la terre <br /><span className="italic">ancestrale</span>
        </h1>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <button className="bg-white text-background-dark px-10 py-4 rounded-full font-bold text-lg hover:bg-sand transition-colors">Explorer Lolobo</button>
          <button className="border border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg backdrop-blur-md hover:bg-white/10 transition-colors">Notre Récit</button>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-60">
        <span className="text-xs text-white uppercase tracking-[0.3em]">Défiler pour explorer</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
}

export default Hero;
