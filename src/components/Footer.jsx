
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 px-4 sm:px-6 md:px-20 py-8 sm:py-10">

      <div className="flex flex-col md:flex-row justify-between items-center gap-6">

        <Link to="/" className="text-2xl font-black">
          AUTO<span className="text-yellow-400">MASTER.</span>
        </Link>

        <p className="text-gray-500 text-sm">
          © 2026 AUTO MASTER. Barcha huquqlar himoyalangan.
        </p>

      </div>

    </footer>
  );
}

export default Footer;
