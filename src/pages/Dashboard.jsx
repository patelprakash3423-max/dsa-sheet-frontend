import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import API from "../utils/api";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [topics, setTopics] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);
  const [loading, setLoading] = useState(null);

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const res = await API.get("/topics");
        setTopics(res.data.topics || []);
      } catch (err) {
        console.error("Error:", err);
      }
    };
    fetchTopics();
  }, []);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const toggleProblemStatus = async (topicIndex, problemIndex) => {
    const loadingId = `${topicIndex}-${problemIndex}`;
    setLoading(loadingId);

    try {
      const topic = topics[topicIndex];
      const problem = topic.problems[problemIndex];

      const topicId = topic._id;
      const problemTitle = problem.title;
      const newStatus = !problem.completed;

      // Update UI instantly
      setTopics(prev => {
        const updated = [...prev];
        updated[topicIndex].problems[problemIndex].completed = newStatus;
        return updated;
      });

      // API request
      const response = await API.patch(
        `/topics/${topicId}/problem/${encodeURIComponent(problemTitle)}`,
        { completed: newStatus }
      );

      console.log("Updated:", response.data);

    } catch (error) {
      console.error("Error:", error);

      alert(error.response?.data?.message || "Failed to update");

      // Revert UI
      setTopics(prev => {
        const updated = [...prev];
        updated[topicIndex].problems[problemIndex].completed =
          !updated[topicIndex].problems[problemIndex].completed;
        return updated;
      });

    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto mt-10 px-4">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-2">
          Topics
        </h1>

        {topics.map((topic, topicIndex) => (
          <div key={topic._id} className="mb-4 border border-gray-200 rounded-lg overflow-hidden">

            {/* Accordion Header */}
            <button
              onClick={() => toggleAccordion(topicIndex)}
              className="w-full flex justify-between items-center bg-cyan-500 text-white px-4 py-3 text-lg font-semibold hover:bg-cyan-600 transition"
            >
              <div className="flex items-center gap-3">
                {topic.name}
                <span className="bg-red-700 text-white text-xs px-2 py-1 rounded-md">
                  {topic.problems.filter(p => !p.completed).length} Pending
                </span>
              </div>
              {openIndex === topicIndex ? <ChevronUp /> : <ChevronDown />}
            </button>

            {/* Accordion Body */}
            {openIndex === topicIndex && (
              <div className="bg-blue-50 p-4">
                <div className="overflow-x-auto">
                  <table className="w-full border bg-white text-sm shadow-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-3 border text-center">Status</th>
                        <th className="p-3 border text-left">Name</th>
                        <th className="p-3 border text-center">LeetCode</th>
                        <th className="p-3 border text-center">YouTube</th>
                        <th className="p-3 border text-center">Article</th>
                        <th className="p-3 border text-center">Level</th>
                        <th className="p-3 border text-center">Completion</th>
                      </tr>
                    </thead>

                    <tbody>
                      {topic.problems.map((problem, problemIndex) => {
                        const isLoading = loading === `${topicIndex}-${problemIndex}`;

                        return (
                          <tr key={problem._id} className="hover:bg-gray-50">

                            {/* Status */}
                            <td className="p-3 border text-center">
                              {isLoading ? (
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600 mx-auto"></div>
                              ) : (
                                <input
                                  type="checkbox"
                                  checked={problem.completed}
                                  onChange={() =>
                                    toggleProblemStatus(topicIndex, problemIndex)
                                  }
                                  className="h-4 w-4 cursor-pointer"
                                />
                              )}
                            </td>

                            <td className="p-3 border">{problem.title}</td>

                            <td className="p-3 border text-center">
                              <a className="text-blue-600 underline" href={problem.leetcode} target="_blank">
                                Practice
                              </a>
                            </td>

                            <td className="p-3 border text-center">
                              <a className="text-blue-600 underline" href={problem.youtube} target="_blank">
                                Watch
                              </a>
                            </td>

                            <td className="p-3 border text-center">
                              <a className="text-blue-600 underline" href={problem.article} target="_blank">
                                Read
                              </a>
                            </td>

                            <td className="p-3 border text-center">
                              <span className={`px-2 py-1 rounded font-semibold ${
                                problem.level === "Easy"
                                  ? "bg-green-100 text-green-800"
                                  : problem.level === "Medium"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                              }`}>
                                {problem.level}
                              </span>
                            </td>

                            <td className="p-3 border text-center">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  problem.completed
                                    ? "bg-green-100 text-green-800 border border-green-300"
                                    : "bg-red-100 text-red-800 border border-red-300"
                                }`}
                              >
                                {problem.completed ? "Completed" : "Pending"}
                              </span>
                            </td>

                          </tr>
                        );
                      })}
                    </tbody>

                  </table>
                </div>
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
}
