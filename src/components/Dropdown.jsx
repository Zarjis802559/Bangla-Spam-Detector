import { Link } from "react-router-dom";
import { HiX } from "react-icons/hi";

export default function Dropdown({ menuOpen, setMenuOpen }) {

  return (

    <div
      className={`fixed top-0 left-0 h-screen w-72 bg-white shadow-2xl z-50 transition-transform duration-300 ${
        menuOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >

      <div className="flex justify-end p-5">

        <button
          onClick={() => setMenuOpen(false)}
          className="text-3xl text-blue-600"
        >
          <HiX />
        </button>

      </div>

      <div className="flex flex-col gap-3 px-6">

        <Link
          to="/detect"
          className="rounded-xl p-3 hover:bg-blue-100 transition"
        >
          Home
        </Link>

        <Link
          to="/history"
          className="rounded-xl p-3 hover:bg-blue-100 transition"
        >
          Previous Search History
        </Link>

        <Link
          to="/about"
          className="rounded-xl p-3 hover:bg-blue-100 transition"
        >
          About
        </Link>

        <Link
          to="/faq"
          className="rounded-xl p-3 hover:bg-blue-100 transition"
        >
          FAQ
        </Link>

        <Link
          to="/contact"
          className="rounded-xl p-3 hover:bg-blue-100 transition"
        >
          Contact
        </Link>

      </div>

    </div>

  );

}