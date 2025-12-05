import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const ResearchDetail = ({ data }) => {
  const { id } = useParams();
  const research = data.find(item => encodeURIComponent(item.title) === id);

  if (!research) {
    return (
      <div className="flex items-center justify-center h-screen text-red-500 text-xl font-semibold">
        Research not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black py-12 px-6 text-white">

      {/* Back Button */}
      <div className="max-w-5xl mx-auto mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium transition"
        >
          <ArrowLeft size={20} /> Back to Home
        </Link>
      </div>

      {/* Research Card */}
      <div className="max-w-5xl mx-auto bg-gradient-to-br from-indigo-800/40 via-purple-800/30 to-black/30 backdrop-blur-xl rounded-2xl shadow-2xl p-8 flex flex-col gap-6 transition hover:shadow-3xl">

        {/* Image */}
        <div className="relative rounded-xl overflow-hidden shadow-lg">
          <img
            src={research.image}
            alt={research.title}
            className="w-full h-80 md:h-[400px] object-cover transform transition-all hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>

        {/* Title & Description */}
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide text-cyan-300 drop-shadow-lg">
          {research.title}
        </h1>
        <p className="text-lg md:text-xl leading-relaxed text-gray-200">
          {research.description}
        </p>

        {/* Link */}
        <a
          href={research.link}
          target="_blank"
          rel="noreferrer"
          className="self-start px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-semibold shadow-lg hover:scale-[1.05] transition-all"
        >
          Read Full Research Paper
        </a>
      </div>
    </div>
  );
};

export default ResearchDetail;
