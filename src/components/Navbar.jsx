import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Sun, Moon, Brain } from "lucide-react"; // Icons

const Navbar = ({ darkMode, setDarkMode }) => {
  const location = useLocation();

  return (
    <nav className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-gray-900 dark:via-gray-800 dark:to-black shadow-lg sticky top-0 z-50 backdrop-blur-xl border-b border-white/10">

      {/* LEFT SIDE - LOGO */}
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 dark:bg-white/10 rounded-xl shadow-md">
            <Brain size={26} className="text-white" />
          </div>
          <h1 className="font-extrabold text-2xl text-white tracking-wide drop-shadow">
            AI Research
          </h1>
        </div>

        {/* RIGHT SIDE - LINKS */}
        <div className="flex items-center gap-6 text-white font-medium">

          <Link
            to="/"
            className={`transition text-lg px-2 py-1 rounded-lg ${
              location.pathname === "/"
                ? "bg-white/20 shadow-md"
                : "hover:bg-white/10"
            }`}
          >
            Home
          </Link>

          <Link
            to="/ai-chat"
            className={`transition text-lg px-2 py-1 rounded-lg ${
              location.pathname === "/ai-chat"
                ? "bg-white/20 shadow-md"
                : "hover:bg-white/10"
            }`}
          >
            AI Chat
          </Link>

          {/* DARK MODE TOGGLE SWITCH */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="relative w-14 h-7 flex items-center bg-white/20 border border-white/30 rounded-full p-1 cursor-pointer transition hover:bg-white/30"
          >
            <div
              className={`absolute w-6 h-6 bg-white rounded-full shadow-md transform transition-all ${
                darkMode ? "translate-x-7" : "translate-x-0"
              }`}
            ></div>

            <Sun size={16} className="absolute left-1 text-white" />
            <Moon size={16} className="absolute right-1 text-white" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
