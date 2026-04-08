export default function Hero() {
  return (
    <section className="relative min-h-[921px] flex items-center justify-center overflow-hidden px-6">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-background/90 z-10 transition-colors duration-300"></div>
        <img
          className="w-full h-full object-cover"
          alt="professional commercial photography studio setup"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPYth2gEio9VXQEs7ixldzeFdLQzYwFC2wm_dzbF_3PdvZF5L-MiIDeVKB-mc5_08UL8zejUhQ0NGTSCOegsH47GPkoGhlI6Lj5yViokRFsO8OXXXSHJCxSqnXALB9OL59EagKDk1EJKqqoHjsSOuIkwysfeHOf8tiNcKLK8nZaTpZYGI8CHFt1fpjlyyCeCgH3l_vHHPy_qhre--NzL8wJye4x5jkMRAx6FRaFt1dNQ2M_ZOMPvqLEqe9rWR16lPR--tKwYa2NlKu"
        />
      </div>
      <div className="relative z-20 max-w-5xl text-center">
        <span
          className="inline-block px-4 py-1.5 mb-6 bg-primary-fixed text-on-primary-fixed rounded-full text-sm font-bold tracking-widest uppercase"
        >
          Premium Photography
        </span>
        <h1
          className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[1.1]"
        >
          Capturing the <span className="text-primary">Essence</span> of Business
        </h1>
        <p
          className="text-xl md:text-2xl text-on-surface-variant max-w-2xl mx-auto mb-10 font-medium"
        >
          Commercial and product photography in Coimbatore, crafted to elevate your brand's visual narrative.
        </p>
        <div
          className="flex flex-col md:flex-row items-center justify-center gap-4"
        >
          <a
            className="w-full md:w-auto bg-primary text-on-primary px-10 py-4 rounded-xl font-bold text-lg hover:opacity-90 hover:scale-105 transition-all active:scale-95 shadow-lg shadow-primary/30"
            href="#portfolio"
          >
            View Portfolio
          </a>
          <a
            className="w-full md:w-auto bg-surface-container-highest text-on-surface px-10 py-4 rounded-xl font-bold text-lg border border-outline-variant hover:bg-surface-container-high hover:scale-105 transition-all"
            href="#contact"
          >
            Start a Project
          </a>
        </div>
      </div>
    </section>
  );
}
