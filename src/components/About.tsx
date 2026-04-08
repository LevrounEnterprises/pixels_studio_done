export default function About() {
  return (
    <section className="py-24 px-6 bg-surface overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl relative group">
            <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
            <img
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              alt="modern minimalist photography studio interior"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQyppe5fFNQuFKR3BI7F6wws1wO4oM60lYW-SLRSXrC24JRLtA03l3qcOFS7fjVMz5awvmONBKrfKOYO-NwfHwMxXf5pVLHN_BHfhh1xilWS-lIItRNLdMnP85WAHSkbQPm3TqUmWzc1jZtQWVeWVHx9VzldAA9Of-0McvpC0CcluEURslpnIQ_jIURWvru3xclk1_jZ5GPhi_khnL4cZkJYWtZevKD3wasLGq1AFrGsCPk-leDVrqQJYpdEIAbFV8pVRBg43V1BIb"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-2xl shadow-xl hidden lg:block border border-outline-variant/30">
            <div className="text-primary text-4xl font-black mb-1">12+</div>
            <div className="text-on-surface-variant font-bold text-sm tracking-tighter">
              YEARS OF<br />EXCELLENCE
            </div>
          </div>
        </div>
        
        <div>
          <h2 className="text-4xl font-black tracking-tighter mb-6">
            Our Philosophy
          </h2>
          <p className="text-lg text-on-surface-variant leading-relaxed mb-8">
            Based in the heart of Coimbatore, PixelCraft Studios is more than just a photography house. We are visual strategists dedicated to the art of commercial storytelling. We believe every product has a soul and every brand has a legacy waiting to be captured through the lens.
          </p>
          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <span className="w-14 h-14 rounded-full bg-primary-fixed flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <span className="material-symbols-outlined text-primary group-hover:text-white transition-colors">precision_manufacturing</span>
              </span>
              <div>
                <h4 className="font-bold text-on-surface text-lg">Precision Driven</h4>
                <p className="text-sm text-on-surface-variant">Meticulous attention to lighting and composition.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <span className="w-14 h-14 rounded-full bg-primary-fixed flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <span className="material-symbols-outlined text-primary group-hover:text-white transition-colors">local_shipping</span>
              </span>
              <div>
                <h4 className="font-bold text-on-surface text-lg">Agile Delivery</h4>
                <p className="text-sm text-on-surface-variant">Rapid turnaround without compromising premium quality.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
