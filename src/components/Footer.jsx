function Footer() {
  return (
    <footer className="bg-background-dark text-slate-400 py-16 px-6 md:px-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2 space-y-6">
          <div className="flex items-center gap-3 text-white">
            <div className="size-6">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
            </div>
            <h2 className="text-xl font-bold uppercase tracking-widest">Lolobo</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed">Le site officiel du village de Lolobo. Un projet communautaire pour la préservation de notre culture et le développement de notre terre.</p>
          <div className="flex gap-4">
            <a className="size-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors" href="#"><span className="material-symbols-outlined text-sm">social_leaderboard</span></a>
            <a className="size-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors" href="#"><span className="material-symbols-outlined text-sm">photo_camera</span></a>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="text-white font-bold text-sm uppercase tracking-widest">Navigation</h4>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:text-primary transition-colors" href="#">Notre Histoire</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Géographie &amp; Accès</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Culture &amp; Rituels</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Projets de Village</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="text-white font-bold text-sm uppercase tracking-widest">Légal</h4>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:text-primary transition-colors" href="#">Mentions Légales</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Politique de Confidentialité</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Droits d'Auteur</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>© 2024 Lolobo – Tous droits réservés.</p>
        <p className="italic">"La force du baobab est dans ses racines."</p>
      </div>
    </footer>
  );
}

export default Footer;
