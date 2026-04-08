const portfolioItems = [
  {
    id: 1,
    colSpan: "md:col-span-8",
    category: "Product",
    title: "Luxury Watch Collection",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlfBT6qqGYZlXMwFY-4zhQXUqRpHO5VvsmKnjUk46ThpBmREvQzNxA2ifQcGi1P0Vc-gQ_i5kcR6cjuaL-J3tZ78kEIIxou13f891tndvXY4YplMQT2x5nb-bUJFRlWJ3VVjKgL-oTgizFKCqVBdbvaK3xdwdTe_I0SarV7HYEeDnAGlnDdbQ8xVLpv8rtdrPpVfnFUAapS-zb8LSNd-R-wRlp8aAWYeXQ0iycoQhub_vH8uDJfAoQZ77rY9Tp8sW-suDBcawfTEKF"
  },
  {
    id: 2,
    colSpan: "md:col-span-4",
    category: "Commercial",
    title: "Corporate Architecture",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0Ohqw-1g-NOL6G-fstxpBp3RelEDFpeZZtGep2WYfDzcTvczSsG2wp5m61DjnD8H3G7UXuIvIRf8uJS1X4Rwy28MHlodDrhjnl68TcpXzxxgwchykwHmKbt86HRIqSfE0avEXsBZt5TE5Hftd6QZDEdJzJ_Mnaai2-R8ryfzxLj_V633uEl_B_EIrZtD_7MQL1parYvOkvBsX_3dABFmDl1hlqHWWw7bbQT8khUIEBMpoOGU2agy7cPC9KxkseqqUxmMiGHxdSQRJ"
  },
  {
    id: 3,
    colSpan: "md:col-span-4",
    category: "Events",
    title: "Industry Summit 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjN3rIP15UyQzMQNNtIfb5HNqAWMzb2dfk8V9v1ETVQs0tkoE22lRsuC6CMNU9e3AIeWrlz1haaK0O1l2WtGVE0qAVEzVeIs1mFUGxmcT2lZ6VDytx5qwRZ8A8DfMDrPr6oyvx-0bJtListk-Rq4pk_wVQZkeDnL3XGK4FRfbb29wicATF0aGJnubGS-iJ0dMwREMV20cuveyjc2AS4X8OmjiQfhq4ftYetL-yXBssBLJEIFQaglX4whlgeTRofXAyFZovFJCokIoJ"
  },
  {
    id: 4,
    colSpan: "md:col-span-8",
    category: "Product",
    title: "Gourmet Experience",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCoLn7-RBQ-BQUWYRpzJ9i7DI6VlSMZDqIhwh_cZKuFwilXrOTRPNqBUFm5QjjHDIKJXPTTZ5bd-0eXXCWPrp9Vt8uEUYXFOvwTSv82U97ZL9tW4vT1-0sCgW5nfhn_Ex8Brk33Xye15YUCq2sXgMXbAJCe4PKbOPfkaewt7-J180JDwed11m_VJOdS4odJrV_ewFSWao5DmjBcvdrZD7PPygc_AEV9Vvtf3WcxKwhlc94AItVuynMKhXl_artT3uQBiELp4utY35o"
  }
];

export default function Portfolio() {
  return (
    <section className="py-24 px-6 relative" id="portfolio">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-black tracking-tighter mb-4 text-on-surface">Our Gallery</h2>
            <p className="text-on-surface-variant text-lg">Defining excellence across various industries.</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <button className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-bold text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">All Works</button>
            <button className="px-6 py-2.5 rounded-full bg-surface-container-high text-on-surface font-bold text-sm hover:bg-primary-fixed hover:text-on-primary-container transition-all">Product</button>
            <button className="px-6 py-2.5 rounded-full bg-surface-container-high text-on-surface font-bold text-sm hover:bg-primary-fixed hover:text-on-primary-container transition-all">Commercial</button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full md:h-[900px]">
          {portfolioItems.map((item) => (
            <div
              key={item.id}
              className={`${item.colSpan} group relative overflow-hidden rounded-2xl cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 h-64 md:h-auto`}
            >
              <img
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                alt={item.title}
                src={item.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 text-white">
                <span className="inline-block px-3 py-1 bg-primary/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest text-primary-fixed mb-3 w-fit">
                  {item.category}
                </span>
                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
