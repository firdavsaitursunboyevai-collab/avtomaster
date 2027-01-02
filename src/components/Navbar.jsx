
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "./logo.png";
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-yellow-400"
      : "text-gray-300 hover:text-yellow-400";

  return (
    <nav className="relative z-50 bg-[#090909] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 min-h-20 md:h-24 py-3 md:py-0 flex items-center justify-between">

        <Link to="/" onClick={closeMenu} className="text-xl sm:text-2xl font-black">
<img
  src={logo}
  alt="AUTO MASTER"
  className="w-[110px] sm:w-[150px] h-auto object-contain"
/>
        </Link>

        <div className="hidden md:flex items-center gap-10 font-medium">
          <NavLink to="/" end className={linkClass}>
            Bosh sahifa
          </NavLink>

          <NavLink to="/services" className={linkClass}>
            Xizmatlar
          </NavLink>

          <NavLink to="/about" className={linkClass}>
            Biz haqimizda
          </NavLink>

          <NavLink to="/contact" className={linkClass}>
            Aloqa
          </NavLink>
        </div>

        <Link
          to="/contact"
          className="hidden md:block bg-yellow-400 text-black px-6 py-4 font-bold hover:bg-yellow-300 transition"
        >
          NAVBAT OLISH ↗
        </Link>

        <button
          type="button"
          className="md:hidden flex h-11 w-11 items-center justify-center border border-white/20 hover:border-yellow-400 transition"
          aria-label={isMenuOpen ? "Menyuni yopish" : "Menyuni ochish"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="relative block h-5 w-6">
            <span
              className={`absolute left-0 top-1 h-0.5 w-6 bg-white transition-all duration-300 ${
                isMenuOpen ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-2.5 h-0.5 w-6 bg-white transition-opacity duration-300 ${
                isMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-4 h-0.5 w-6 bg-white transition-all duration-300 ${
                isMenuOpen ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`md:hidden absolute left-0 right-0 top-full overflow-hidden border-b border-white/10 bg-[#090909] transition-all duration-300 ${
          isMenuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 sm:px-6 py-5 flex flex-col gap-1 font-medium">
          <NavLink to="/" end onClick={closeMenu} className={({ isActive }) =>
            `px-4 py-3 ${isActive ? "text-yellow-400" : "text-gray-300 hover:text-yellow-400"}`
          }>
            Bosh sahifa
          </NavLink>
          <NavLink to="/services" onClick={closeMenu} className={({ isActive }) =>
            `px-4 py-3 ${isActive ? "text-yellow-400" : "text-gray-300 hover:text-yellow-400"}`
          }>
            Xizmatlar
          </NavLink>
          <NavLink to="/about" onClick={closeMenu} className={({ isActive }) =>
            `px-4 py-3 ${isActive ? "text-yellow-400" : "text-gray-300 hover:text-yellow-400"}`
          }>
            Biz haqimizda
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu} className={({ isActive }) =>
            `px-4 py-3 ${isActive ? "text-yellow-400" : "text-gray-300 hover:text-yellow-400"}`
          }>
            Aloqa
          </NavLink>
          <Link
            to="/contact"
            onClick={closeMenu}
            className="mt-3 bg-yellow-400 text-black px-5 py-4 text-center font-bold hover:bg-yellow-300 transition"
          >
            NAVBAT OLISH ↗
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
