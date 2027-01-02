
function About() {
  return (
    <main className="bg-[#090909] text-white min-h-screen px-4 sm:px-6 md:px-20 py-16 sm:py-20 md:py-24">

      <p className="text-yellow-400 tracking-[4px]">BIZ HAQIMIZDA</p>

      <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mt-6">
        AUTO <span className="text-yellow-400">MASTER.</span>
      </h1>

      <div className="grid md:grid-cols-2 gap-12 mt-16 items-center">

        <img
          src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=85"
          alt="Avtoservis"
          className="w-full h-[280px] sm:h-[360px] md:h-[400px] object-cover"
        />

        <div>
          <h2 className="text-3xl font-bold">
            Sifat — bizning asosiy maqsadimiz.
          </h2>

          <p className="text-gray-400 leading-8 mt-7">
            AUTO MASTER avtomobillarga professional xizmat
            ko'rsatish markazi. Biz mijozlarimizga sifatli,
            ishonchli va zamonaviy xizmatlarni taklif qilamiz.
          </p>
        </div>

      </div>
    </main>
  );
}

export default About;
