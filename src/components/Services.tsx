const services = [
  {
    id: "essential",
    title: "Essential Product",
    subtitle: "Perfect for e-commerce and startups.",
    isPopular: false,
    features: [
      { text: "Pure White BG: Optimized for Amazon/Shopify." },
      { text: "Retouching: Basic dust/scratch removal." },
      { text: "Turnaround: 48-72 Hours delivery." },
    ],
    buttonText: "Select Tier",
  },
  {
    id: "brand",
    title: "Brand Commercial",
    subtitle: "Comprehensive visual asset library for marketing.",
    isPopular: true,
    features: [
      { text: "Creative Directing: Scene and prop styling." },
      { text: "Lifestyle Shots: Models and environment." },
      { text: "Full Licensing: Global commercial usage." },
      { text: "High-End Post: Color grading & skin retouch." },
    ],
    buttonText: "Request Proposal",
  },
  {
    id: "corporate",
    title: "Corporate Retainer",
    subtitle: "Ongoing partnership for large enterprises.",
    isPopular: false,
    features: [
      { text: "Monthly Quota: Set number of shoot days." },
      { text: "Priority Status: On-call for urgent events." },
      { text: "Video Assets: B-Roll and social snippets." },
    ],
    buttonText: "Enquire Yearly",
  }
];

export default function Services() {
  return (
    <section className="py-24 px-6 bg-surface-container-low" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black tracking-tighter mb-4 text-on-surface">Service Tiers</h2>
          <p className="text-on-surface-variant max-w-xl mx-auto text-lg">Tailored photography solutions designed to scale with your business requirements.</p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 items-center">
          {services.map((service) => (
            <div
              key={service.id}
              className={`flex flex-col p-10 rounded-2xl transition-all duration-300 ${
                service.isPopular 
                  ? "bg-primary text-on-primary shadow-2xl transform lg:-translate-y-4 ring-4 ring-primary/20 hover:scale-105" 
                  : "bg-surface text-on-surface shadow-md border border-outline-variant/30 hover:shadow-xl hover:-translate-y-1"
              }`}
            >
              <div className="mb-8">
                {service.isPopular && (
                  <div className="bg-white/20 text-xs font-bold px-3 py-1.5 rounded-full w-max mb-4 uppercase tracking-widest text-on-primary">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                <p className={`text-sm ${service.isPopular ? "text-on-primary/80" : "text-on-surface-variant"}`}>
                  {service.subtitle}
                </p>
              </div>
              
              <ul className="space-y-5 mb-10 flex-grow">
                {service.features.map((feature, i) => {
                  const splitIdx = feature.text.indexOf(":");
                  const boldText = splitIdx !== -1 ? feature.text.substring(0, splitIdx + 1) : "";
                  const restText = splitIdx !== -1 ? feature.text.substring(splitIdx + 1) : feature.text;
                  
                  return (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <span className={`material-symbols-outlined text-xl ${service.isPopular ? "text-white drop-shadow-sm" : "text-primary"}`}>
                        {service.isPopular ? "stars" : "check_circle"}
                      </span>
                      <div className="mt-0.5">
                        <span className="font-bold">{boldText}</span>{restText}
                      </div>
                    </li>
                  );
                })}
              </ul>
              
              <button 
                className={`w-full py-4 rounded-xl font-bold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                  service.isPopular 
                    ? "bg-white text-primary shadow-lg hover:shadow-xl" 
                    : "border-2 border-primary text-primary hover:bg-primary hover:text-on-primary"
                }`}
              >
                {service.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
