import React, { useState } from "react";
import api from "../api";

function ResearchForm({ onSubmit }) {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    try {
      await api.post("/research", { topic });
      setTopic("");
      onSubmit();
    } catch (err) {
      console.error("Error submitting topic:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
      <h2 className="text-3xl font-extrabold mb-6 text-gray-800 dark:text-white text-center tracking-tight">
        🚀 Start New Research
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row items-center gap-4"
      >
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter your research topic..."
          className="flex-grow w-full sm:w-auto border border-gray-300 dark:border-gray-700 rounded-xl p-4 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-blue-400 focus:border-transparent transition"
        />

        <button
          type="submit"
          disabled={loading}
          className={`px-8 py-4 rounded-xl font-semibold text-white text-lg transition-all duration-300 ${
            loading
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 active:scale-95"
          }`}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-500 text-center dark:text-gray-400">
        Enter a topic and begin your research exploration journey ✨
      </p>
    </div>
  );
}

export default ResearchForm;
