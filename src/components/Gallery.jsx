function Gallery() {
  return (
    <section className="py-24 bg-background-light dark:bg-background-dark/50 overflow-hidden">
      <div className="flex items-center justify-between px-6 md:px-24 mb-12">
        <h2 className="text-3xl font-serif">Instants Capturés</h2>
        <div className="flex gap-4">
          <button className="size-12 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button className="size-12 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
      <div className="flex gap-6 overflow-x-auto no-scrollbar px-6 md:px-24 pb-12">
        <div className="min-w-[300px] md:min-w-[500px] h-[350px] rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
          <div className="w-full h-full bg-cover bg-center" data-alt="Golden hour landscape of the savannah" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAEHs2_UkE-PeN8pPlKvj0vLmITLUvkIZ-FWYYG1DkYb-7aLmbUpV8VDg72lt_pL_fVlLJ3lPoHXyU4sGZJcY81de6xZl2QePPSHyrsgsFC_Gk2xWmRPDAIZvxzAc_vXcwCvPTR5rIB592s8wh4ziRygbzznJQzelj7RhAJq29ufpt0O8eAidvpsjaX8WDU3dBb-Kiz8yrmnSL48Lu_opB_a4OHA9_q-y0cSxX-VDQRAE8_NM2xbM4U-weclP0T5Hchk7ueeiHVH8KH')"}}></div>
        </div>
        <div className="min-w-[300px] md:min-w-[500px] h-[350px] rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
          <div className="w-full h-full bg-cover bg-center" data-alt="Traditional architecture of a village house" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAYZfo0MGwNEa7hDPFcJlbCHCU3TxIsiA2PB0DQU0WPqV86gT40exyMPx8WpTt6UUuVHdolWWLm3EbH5oeJa1VcCJrHX4w0oMQBPI9BU6TeIhee3xMQKnjrxLmuw4R1gXWeBDholwP0YFj1eEZRQJe3AtYAw83fhEiigu55V7mnDE2Okoh5SNxn4sVqeB1cvR_azqN3_XpUyfRUg-WU7lMqZUz9q6y_7fVYVOhmTbZBkDOnNZMGHNOM_s5WmMQbMAskGmI5_nFqZGCT')"}}></div>
        </div>
        <div className="min-w-[300px] md:min-w-[500px] h-[350px] rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
          <div className="w-full h-full bg-cover bg-center" data-alt="Beautiful African sunset with acacia trees" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCJBOBu9HckkdN80r7KhRfq5jhrYOWnjzEpSXVxWzNaCVwZLNwRitUykjl_M19odqpLB_MTMNU9aeZkvjRLmbDpWfmV1ppICf9uUWtk4tfw83SoBzqJhiHbckyJJtqZ_BhuOGaqNCtHXLythJE4XK6ygCV18ZeqL6HaoSy9XNEy_Kc73fADwG6UpPOoJdtdziqE1rDmztVdZX9-EtAw6FD3B66rpp_3uZ03BQ30aOtPzalqj_er60q7qv3NOohugz42d8LkwQNQ2EQR')"}}></div>
        </div>
        <div className="min-w-[300px] md:min-w-[500px] h-[350px] rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
          <div className="w-full h-full bg-cover bg-center" data-alt="Local artisans working on traditional crafts" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCgVYt6l3cj-CLwhJv5iBd4CRwdJbZFdsC02R9UGdXv9f56W75GCondswehtGpbuhIsG4SVdl9N57Jzriy_hf0xiZq6MKIVqO7FENhn_UqXMT6XDHG94KiTqkD-J4kTarPZ_UM7EyShtjNTVsDi4vXJ7Degk7c_FdejDww_FmDTUhWhjIgG37rGRNLuye5wC56_Mc0AkK_DO8q-k7lrtCDWBSLrCUyljkrvszPtfd5179-8gFkusXqxeHF6XaII4RA1yV28D2XvHT_Z')"}}></div>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
