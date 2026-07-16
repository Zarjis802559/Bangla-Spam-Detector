import { HiOutlineMenu } from "react-icons/hi";

export default function Navbar({ setMenuOpen }) {
  return (
    <nav className="w-full h-16 bg-white shadow-sm flex items-center justify-between px-5 md:px-10">

      <button
        onClick={() => setMenuOpen(true)}
        className="text-3xl text-blue-600 hover:text-blue-700 transition"
      >
        <HiOutlineMenu />
      </button>

      <h1 className="text-xl md:text-3xl font-bold text-blue-600">
        Spam Detector
      </h1>

      <div className="w-8"></div>

    </nav>
  );
}