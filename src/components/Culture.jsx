import Reveal from "./Reveal";

function Culture() {
  return (
    <section className="py-24 px-6 md:px-24" id="culture">
      <Reveal>
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-6xl font-serif">Vibrante Culture</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">De la danse Goli aux récoltes d'ignames, la vie à Lolobo est un festival permanent de couleurs et de rythmes.</p>
        </div>
      </Reveal>
      <Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[250px] md:auto-rows-[300px]">
          <div className="col-span-2 row-span-2 relative overflow-hidden rounded-2xl group">
            <div className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700" data-alt="Traditional dance performance during a village festival" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBV_4Zwo8zNI4_ccnMmCskMPmeEeZrV7R5yaGw59bDxZMrG1VNjIFEH9-6wHCEoDGdQmO9WG0q6YROHSD6Yf1wiWU_3QO3i46ISsayL-YYgz-R-YwVNSNV9ON0xe4n32kWrXp6jJdx5_EzkeqN-l5ZT8GD-5a60wUG0PEoNiLbthA-UjL5U0dEciBOnDfT_Lws6FVDj7_xVdBsglQK8kbfKMVLt5a6xpru-pWk7uAJigc48UUXR77aYHJviEhE4yujT5aWsrIexyi7c')"}}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
              <h3 className="text-white text-xl font-bold">Danse Goli</h3>
              <p className="text-white/80 text-sm">Le rythme sacré des masques Baoulé</p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl group">
            <div className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700" data-alt="Close up of traditional woven textiles" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCxplJyaCJAHTVpmTuaNKRzauhVoc8z2rXnv66g29iVb759hjhvAXY9qbl_FjUvDm_S38lD286cRElRo5GziYoDj9QUfzwf-4vdWaeAKmv2fE-X64KExjPE64_lZGZbMnrvAkvSc4cXVfQB_48Uxh5dZNhSnZ7lH2xJIwNMGiN8pjTsJjRJ4nCDuosbokoUa5-FrmvsdfxbK_ABTJ7-lRODqHUM9AO_qSz4kZXtIeF6q4aF6EfmFL8B7YIMRaBi2MVvX3DXm-MiTJMo')"}}></div>
          </div>
          <div className="relative overflow-hidden rounded-2xl group">
            <div className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700" data-alt="Freshly harvested yams in a basket" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC5cCgOiBmAehwLaLUmpkFIWVtkY6AuoVo-zaAf-fsl9NYOaLTzal3gmZab-PWy7F7Eh1M6Au2591kry-58vtbBBhxVRvVjEUyUY7ZWFl_VtUWDsknBYezKXHYBiy2xlCN9AbLZW8LorNHiwxiQ3t-4HV-vIyhf_C-vSPya_sXWnPtTd2SdchtPQlo8CCWoud2ziNwYPzo4pV6xhEYYmtcUXdDOTIWGTtgNudhntr61exicyayikxL-GqBZplu4_RDh4TQLL3r0p5PL')"}}></div>
          </div>
          <div className="col-span-2 relative overflow-hidden rounded-2xl group">
            <div className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-700" data-alt="Children playing in the village square" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAvkPtN64O-v5MbG5bSg5FZyiPe6agXN1d3RF-fU8xNfidhJu-vWzZB4c5qp5eOFWXBQ_aY5HXUT5UFa6gTx_6CdIt2MvossQIwlE8DVKhbbbjdTOrUJ4h21kx0uqLQjcHjYoYnEiXS9KaPqkDga-f9gVqI7M853ntuJpCTSXnqgXFdD8OpanoY_dus3UzOiVsAAs8ChMNqZyrVmHZOgFknCWt_7O_aQLrwQ77FrjXdkySCr0-FEXAoX2BbV3QpFFtn9UQCcV2qvDz_')"}}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-xl font-bold">La Vie au Village</h3>
              <p className="text-white/80 text-sm">Sourires et transmission intergénérationnelle</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default Culture;
