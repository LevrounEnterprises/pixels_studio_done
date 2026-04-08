const brands = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAWLevYp48GDoCaWbJxBUWcIN1T6hKgcYN1alpi79C8bZCfB7Ys8P_rYI1q_anjFLJyWxv9S4hS-27E2MTtAvvdpShNg318vvtvVzX5BXtU2XhIitjOyyIvGz6JovoMOn4oqbf5qiM2lU8sNIK8l06sPBhK1myJgd-ZjsLstT9-334PscwaCO90RcapNIA-dhdf69Ci1Y09D5hXxSaQvOc5ZOT7iMILGAKbcdpRTZGBOZgs9Sm-skzUTZInDsiOaG5aQNp8Gue7xWwC",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuByBo2Dq7L9dRFVJQa2qisKpvYRAJGhXbjBKCAwY6PAJKoGIFrDt-mzuNKRDf0RINWQvo384Bfr5g__2VxDe7N3WcFuSlwRUChzXLICMpq0vQXj6Rpc51moDKBQfCu07Yu9Iibl6DRf1XhVERA27Soy07zE4pA4YFVOmKVXGXQjtQlgvGsSKJvYyRAfy_-QTeo4tYl6aGpDtQqL3KGiDSwmbJRVVKl04-kvebTGfWEyWrzJaDUHzaY11Iu8iaYDFPYPX8ns61D_Vgwy",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBKtAueUAb2rjwl-wS5WJ14PcECOAgKDWQu0MPA4ZWK7M6bbTHU9Ah6xxNhmDmhgPh4xOzrrWhricWAhkOks9m2ym7q6tDny1JcWdjF1-wOJclvV-Qq7XEYI0ePgdPJBAjYCCQhsH1Vatc97LvbiBrorQVYzb3Zk6kAoOQev5Gg0G_SysxHDyQCRhSblhzM4Gz-nFooinFB-6nH0v9cbhKQ6ZNGSpjcSXpJ2pVwh_oybNR5wZO5L8kQyjU1p9oHD24wDSlPGnUtvsMK",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBu6q6EfCCsIUjhjVFzknNrBI3LgheUY5eoujGHV2dzW16bcna2UXBIQ1BryBmPRdF-yz75uXHK84P4dskdrpxl5QuyqK13jT5ss0_K5MFaq1cJVLE2n1TpC6E9X7GicZaOzLpP4VIsPqWe3h3MWKoPZ4XoNcrz0KFd82DFRLWVUITBMjSCKhtpKWgQ9ReEEiD1lm5cekcWR3U85_fPlIrxeKUkQhZQlshXeYIVoHY31sQtFC6KtwTZqdgomqBZsWDK5wa5VyEwii9S",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCd6XAkqcpm2F043H-DcXln99jcQVWoTkVwFr6ftPMXYejyr9JpeK21VpBSzXNeOELdbWK-S90-f7wDpDuSm87omiv-WD_71mFoTaiumuZgsESWLznshtloD0LL4i74ds3gqTx0-kIPBmZqQ1XZd1AWW9AXGpXtleQgavw-q0aPWYnMPSB4ve8BAPjdDGe7TcKklMybPOmgpqfcJ6ox5iT5gT9Loietp83WBqm-yr7ifUjG_KAxg_Wf2XfELtiO4t5913cV8ri8B6CK"
];

export default function Brands() {
  return (
    <section className="py-20 px-6 bg-surface-bright">
      <div className="max-w-7xl mx-auto text-center">
        <h3 
          className="text-sm font-bold uppercase tracking-[0.3em] text-outline mb-12"
        >
          Trusted by Industry Leaders
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
          {brands.map((src, idx) => (
            <img
              key={idx}
              alt={`Client Logo ${idx + 1}`}
              className="h-8 md:h-10 object-contain grayscale-[100%] contrast-125 opacity-40 hover:opacity-100 hover:grayscale-0 hover:contrast-100 hover:scale-110 transition-all duration-300 cursor-pointer"
              src={src}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
