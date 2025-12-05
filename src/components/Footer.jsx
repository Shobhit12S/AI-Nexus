import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-white/10 dark:bg-gray-900/40 backdrop-blur-md border-t border-white/20 dark:border-gray-700 mt-10">
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col items-center text-center">
        <p className="text-sm text-gray-700 dark:text-gray-300">
          © {new Date().getFullYear()} <span className="font-semibold">AI Research</span>. All rights reserved.
        </p>

        <div className="flex gap-4 mt-3">
          <a
            href="#"
            className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
          >
            Terms
          </a>
          <a
            href="#"
            className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
