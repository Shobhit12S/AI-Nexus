import React from "react";
import { useNavigate } from "react-router-dom";

const steps = [
  { title: "1. Explore Research Topics", description: "Browse the latest AI research.", icon: "🔬" },
  { title: "2. Read Articles", description: "Dive into AI papers.", icon: "📖" },
  { title: "3. Generate AI Images", description: "Visualize concepts.", icon: "🖼️" },
];

const GetStarted = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-br from-gray-900 via-black to-gray-800 min-h-screen text-white">

      {/* HERO SECTION */}
      <section className="py-24 px-6 text-center relative overflow-hidden">
        {/* Gradient Circles (Decoration) */}
        <div className="absolute top-10 left-10 w-40 h-40 bg-purple-600/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-52 h-52 bg-cyan-500/40 rounded-full blur-3xl"></div>

        <h2 className="text-5xl font-extrabold mb-6 tracking-wide drop-shadow-xl animate-fadeIn">
          Explore the World of AI Research
        </h2>

        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto animate-fadeIn delay-150">
          Discover the latest trends and breakthroughs in AI.
        </p>

        <button
          onClick={() => navigate("/ai")}
          className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-bold text-lg shadow-lg hover:opacity-90 transition-all transform hover:scale-[1.05] animate-fadeIn delay-300"
        >
          Explore Now
        </button>
      </section>

      {/* HOW TO GET STARTED SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-12 text-center tracking-wide animate-fadeIn">
          How to Get Started
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((step, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-xl text-center transform transition-all hover:scale-[1.05] hover:bg-white/20 animate-slideUp"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="text-6xl mb-4">{step.icon}</div>

              <h3 className="text-2xl font-semibold mb-3 text-white">
                {step.title}
              </h3>

              <p className="text-gray-300 text-lg">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GetStarted;
