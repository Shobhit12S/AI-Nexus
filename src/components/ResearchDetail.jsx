import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

function ResearchDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDetail = async () => {
    try {
      const res = await api.get(`/research/${id}`);
      setDetail(res.data);
    } catch (error) {
      console.error("Error fetching detail:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 text-xl font-semibold text-gray-700 dark:text-gray-300 animate-pulse">
        Loading research details...
      </div>
    );

  if (!detail)
    return (
      <div className="text-center mt-20 text-gray-600 dark:text-gray-400 text-lg">
        ❌ No details found for this research.
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-10 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 text-indigo-600 hover:text-indigo-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium transition-all"
        >
          ← Back to Research List
        </button>

        {/* Research Card */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 p-8 transition-all hover:shadow-blue-200 dark:hover:shadow-blue-900">
          <h2 className="text-3xl font-extrabold text-indigo-700 dark:text-blue-300 mb-4 tracking-tight">
            🧠 Research Topic:
          </h2>
          <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-6">
            {detail.topic}
          </p>

          {/* Logs Section */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-3">
              🧾 Research Logs
            </h3>
            <ul className="list-disc ml-6 space-y-2">
              {detail.logs?.map((log, i) => (
                <li
                  key={i}
                  className="text-gray-700 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 p-3 rounded-xl shadow-sm hover:shadow-md transition-all"
                >
                  {log}
                </li>
              ))}
            </ul>
          </div>

          {/* Results Section */}
          <div>
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-3">
              📊 Research Results
            </h3>
            <div className="bg-gray-50 dark:bg-gray-900 p-5 rounded-2xl overflow-x-auto shadow-inner">
              <pre className="text-gray-700 dark:text-gray-300 text-sm whitespace-pre-wrap leading-relaxed">
                {JSON.stringify(detail.results, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResearchDetail;
