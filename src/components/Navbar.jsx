
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="relative z-50 bg-[#090909] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 min-h-20 md:h-24 flex flex-wrap items-center justify-between gap-4 py-4">

        <Link to="/" className="text-xl sm:text-2xl font-black">
          AUTO<span className="text-yellow-400">MASTER.</span>
        </Link>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6 md:gap-10 font-medium">
          <Link to="/" className="text-gray-300 hover:text-yellow-400">
            Bosh sahifa
          </Link>

          <Link to="/services" className="text-gray-300 hover:text-yellow-400">
            Xizmatlar
          </Link>

          <Link to="/about" className="text-gray-300 hover:text-yellow-400">
            Biz haqimizda
          </Link>

          <Link to="/contact" className="text-gray-300 hover:text-yellow-400">
            Aloqa
          </Link>
        </div>

        <Link
          to="/contact"
          className="bg-yellow-400 text-black px-5 py-3 sm:px-6 sm:py-4 font-bold hover:bg-yellow-300 transition"
        >
          NAVBAT OLISH ↗
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
