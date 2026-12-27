
import { Link } from "react-router-dom";

function Services() {
  const services = [
    ["🔧", "Dvigatel ta'miri", "Dvigatelni tekshirish va ta'mirlash."],
    ["⚙️", "Moy almashtirish", "Moy va filtrlarni almashtirish."],
    ["🚘", "Diagnostika", "Kompyuter orqali avtomobil tekshiruvi."],
    ["🛞", "Shina xizmati", "Shinalarni tekshirish va almashtirish."]
  ];

  return (
    <main className="bg-[#090909] text-white min-h-screen px-6 md:px-20 py-24">

      <p className="text-yellow-400 tracking-[4px]">XIZMATLARIMIZ</p>

      <h1 className="text-5xl font-black mt-5 mb-14">
        BIZNING <span className="text-yellow-400">XIZMATLAR</span>
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {services.map((service) => (
          <div key={service[1]}
            className="bg-[#151515] border border-white/10 p-8 hover:border-yellow-400 transition">

            <span className="text-5xl">{service[0]}</span>

            <h2 className="text-xl font-bold mt-8">{service[1]}</h2>

            <p className="text-gray-400 mt-4">{service[2]}</p>

            <Link to="/contact"
              className="inline-block text-yellow-400 mt-7">
              Buyurtma berish →
            </Link>

          </div>
        ))}

      </div>
    </main>
  );
}

export default Services;
