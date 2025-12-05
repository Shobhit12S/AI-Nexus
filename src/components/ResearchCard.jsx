import React from "react";
import { Link } from "react-router-dom";

const ResearchCard = ({ item }) => {
  const id = encodeURIComponent(item.title);

  return (
    <Link to={`/research/${id}`} className="block">
      <div
        className="
          rounded-2xl
          overflow-hidden
          bg-gray-900
          border border-gray-700
          shadow-lg
          hover:shadow-xl
          hover:-translate-y-1
          transition-all duration-300
        "
      >
        {/* IMAGE */}
        <div className="relative">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-70"></div>
        </div>

        {/* DETAILS */}
        <div className="p-5">
          <h2 className="text-xl font-bold text-cyan-400 tracking-wide">
            {item.title}
          </h2>
          <p className="mt-2 text-gray-300 leading-relaxed text-sm">
            {item.description.substring(0, 100)}...
          </p>
        </div>
      </div>
    </Link>
  );
};

export default ResearchCard;
