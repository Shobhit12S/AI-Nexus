import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import ResearchForm from "./ResearchForm";

function ResearchList() {
  const [list, setList] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchList = async () => {
    try {
      setLoading(true);
      const res = await api.get("/research");
      setList(res.data);
    } catch (error) {
      console.error("Error fetching research list:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteResearch = async (id) => {
    if (!window.confirm("Are you sure you want to delete this topic?")) return;
    try {
      await api.delete(`/research/${id}`);
      fetchList();
    } catch (err) {
      console.error("Error deleting:", err);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const filteredList = list.filter((item) =>
    item.topic.toLowerCase().includes(search.toLowerCase())
  );

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 text-xl font-semibold text-gray-700 dark:text-gray-300 animate-pulse">
        Loading research topics...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-10 px-6 transition-colors">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-5xl font-extrabold text-center mb-10 text-indigo-700 dark:text-blue-300 drop-shadow-sm">
          🧠 Research Dashboard
        </h1>

        {/* Research Form */}
        <ResearchForm onSubmit={fetchList} />

        {/* Search Bar */}
        <div className="flex justify-center mt-8 mb-10">
          <input
            type="text"
            placeholder="🔍 Search research topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-5 py-3 w-full sm:w-96 rounded-2xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-blue-400 transition"
          />
        </div>

        {/* Research Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredList.length > 0 ? (
            filteredList.map((item) => (
              <div
                key={item.id}
                className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group"
              >
                {/* Status Badge */}
                <span
                  className={`absolute top-3 right-3 text-xs px-3 py-1 rounded-full font-medium ${
                    item.status === "Completed"
                      ? "bg-green-100 text-green-700 dark:bg-green-700 dark:text-green-100"
                      : "bg-yellow-100 text-yellow-700 dark:bg-yellow-700 dark:text-yellow-100"
                  }`}
                >
                  {item.status}
                </span>

                {/* Topic Title */}
                <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {item.topic}
                </h2>

                {/* Actions */}
                <div className="flex justify-between items-center mt-6">
                  <Link
                    to={`/detail/${item.id}`}
                    className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-xl hover:bg-indigo-700 transition"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={() => deleteResearch(item.id)}
                    className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-600 dark:text-gray-400 text-lg col-span-full">
              No research topics found. Try adding a new one! ✨
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ResearchList;
