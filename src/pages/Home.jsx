
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="bg-[#090909] text-white">

      <section className="relative min-h-[560px] md:min-h-[650px] flex items-center px-4 sm:px-6 md:px-20 py-16 md:py-0">

        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2000&q=90"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          alt="Premium avtomobil"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

        <div className="relative z-10 max-w-3xl">

          <p className="text-yellow-400 text-xs sm:text-sm tracking-[3px] sm:tracking-[5px] mb-5 sm:mb-7 font-bold">
            PREMIUM AUTO SERVICE
          </p>

          <h1 className="text-[2.5rem] leading-[1.05] sm:text-5xl md:text-7xl font-black">
            AVTOMOBILINGIZ
            <span className="block text-yellow-400">
              BIZ BILAN
            </span>
            ISHONCHLI.
          </h1>

          <p className="text-gray-300 mt-6 sm:mt-7 text-base sm:text-lg max-w-xl">
            Avtomobilingiz uchun professional diagnostika,
            ta'mirlash va sifatli xizmatlar.
          </p>

          <div className="flex gap-3 sm:gap-4 mt-8 sm:mt-10 flex-col sm:flex-row">

            <Link to="/contact"
              className="bg-yellow-400 text-black px-6 sm:px-8 py-4 text-center font-bold hover:bg-yellow-300 transition">
              Xizmatga yozilish →
            </Link>

            <Link to="/services"
              className="border border-white/40 px-6 sm:px-8 py-4 text-center hover:border-yellow-400 hover:text-yellow-400 transition">
              Xizmatlarimiz
            </Link>

          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-20">

        <p className="text-yellow-400 text-center tracking-[4px]">
          AUTO MASTER
        </p>

        <h2 className="text-3xl sm:text-4xl font-black text-center mt-4 mb-10 sm:mb-14">
          NEGA AYNAN <span className="text-yellow-400">BIZ?</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-7">

          <div className="bg-[#151515] border border-white/10 p-9 hover:border-yellow-400 transition">
            <h3 className="text-4xl font-black text-yellow-400">01</h3>
            <h4 className="text-xl font-bold mt-6">Professional ustalar</h4>
            <p className="text-gray-400 mt-4">Avtomobilingizga malakali xizmat.</p>
          </div>

          <div className="bg-[#151515] border border-white/10 p-9 hover:border-yellow-400 transition">
            <h3 className="text-4xl font-black text-yellow-400">02</h3>
            <h4 className="text-xl font-bold mt-6">Zamonaviy texnologiya</h4>
            <p className="text-gray-400 mt-4">Yangi diagnostika uskunalari.</p>
          </div>

          <div className="bg-[#151515] border border-white/10 p-9 hover:border-yellow-400 transition">
            <h3 className="text-4xl font-black text-yellow-400">03</h3>
            <h4 className="text-xl font-bold mt-6">Ishonchli xizmat</h4>
            <p className="text-gray-400 mt-4">Sifat va mijozlar mamnuniyati.</p>
          </div>

        </div>
      </section>

    </main>
  );
}

export default Home;
