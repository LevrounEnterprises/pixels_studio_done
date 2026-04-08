"use client";

export default function Contact() {
  return (
    <section className="py-24 px-6 bg-surface-container-high relative overflow-hidden" id="contact">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 z-0" />
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 relative z-10">
        <div>
          <h2 className="text-4xl font-black tracking-tighter mb-6 text-on-surface">Let's Craft Your Vision</h2>
          <p className="text-lg text-on-surface-variant mb-10 leading-relaxed">
            Ready to elevate your product's visual presence? Contact our Coimbatore studio today for a custom quote or a consultation.
          </p>
          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <span className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined">location_on</span>
              </span>
              <span className="font-medium text-on-surface">Avinashi Road, Peelamedu, Coimbatore, TN</span>
            </div>
            <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.location.href='mailto:hello@pixelcraftstudios.com'}>
              <span className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined">mail</span>
              </span>
              <span className="font-medium text-on-surface group-hover:text-primary transition-colors">hello@pixelcraftstudios.com</span>
            </div>
            <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.location.href='tel:+919876543210'}>
              <span className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined">call</span>
              </span>
              <span className="font-medium text-on-surface group-hover:text-primary transition-colors">+91 98765 43210</span>
            </div>
          </div>
        </div>
        
        <form 
          className="bg-white p-8 md:p-12 rounded-2xl shadow-xl space-y-6 border border-outline-variant/20"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold mb-2 text-on-surface">Name</label>
              <input className="w-full bg-surface-container-low text-on-surface border-none rounded-lg focus:ring-2 focus:ring-primary focus:bg-white py-3 px-4 transition-all" placeholder="John Doe" type="text" required />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2 text-on-surface">Email</label>
              <input className="w-full bg-surface-container-low text-on-surface border-none rounded-lg focus:ring-2 focus:ring-primary focus:bg-white py-3 px-4 transition-all" placeholder="john@company.com" type="email" required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold mb-2 text-on-surface">Project Brief</label>
            <textarea className="w-full bg-surface-container-low text-on-surface border-none rounded-lg focus:ring-2 focus:ring-primary focus:bg-white py-3 px-4 transition-all resize-none" placeholder="Tell us about your project, goals, and timeline..." rows={4} required></textarea>
          </div>
          <button className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:bg-primary/90 transition-all active:scale-[0.98]" type="submit">
            Send Inquiry
          </button>
        </form>
      </div>
    </section>
  );
}
