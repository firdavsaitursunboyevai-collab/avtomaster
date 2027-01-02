
import { Link } from "react-router-dom";

function Services() {
  return (
    <main className="bg-[#090909] text-white min-h-screen px-4 sm:px-6 md:px-20 py-16 sm:py-20 md:py-24">

      <p className="text-yellow-400 tracking-[4px]">XIZMATLARIMIZ</p>

      <h1 className="text-4xl sm:text-5xl font-black mt-5 mb-10 sm:mb-14">
        BIZNING <span className="text-yellow-400">XIZMATLAR</span>
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-[#151515] border border-white/10 p-8 hover:border-yellow-400 transition">
        
          <h2 className="text-xl font-bold mt-8">Dvigatel ta'miri</h2>
          <p className="text-gray-400 mt-4">Dvigatelni tekshirish va ta'mirlash.</p>
          <Link to="/contact" className="inline-block text-yellow-400 mt-7">
            Buyurtma berish →
          </Link>
        </div>

        <div className="bg-[#151515] border border-white/10 p-8 hover:border-yellow-400 transition">
         
          <h2 className="text-xl font-bold mt-8">Moy almashtirish</h2>
          <p className="text-gray-400 mt-4">Moy va filtrlarni almashtirish.</p>
          <Link to="/contact" className="inline-block text-yellow-400 mt-7">
            Buyurtma berish →
          </Link>
        </div>

        <div className="bg-[#151515] border border-white/10 p-8 hover:border-yellow-400 transition">
       
          <h2 className="text-xl font-bold mt-8">Diagnostika</h2>
          <p className="text-gray-400 mt-4">Kompyuter orqali avtomobil tekshiruvi.</p>
          <Link to="/contact" className="inline-block text-yellow-400 mt-7">
            Buyurtma berish →
          </Link>
        </div>

        <div className="bg-[#151515] border border-white/10 p-8 hover:border-yellow-400 transition">
          
          <h2 className="text-xl font-bold mt-8">Shina xizmati</h2>
          <p className="text-gray-400 mt-4">Shinalarni tekshirish va almashtirish.</p>
          <Link to="/contact" className="inline-block text-yellow-400 mt-7">
            Buyurtma berish →
          </Link>
        </div>

      </div>
    </main>
  );
}

export default Services;
