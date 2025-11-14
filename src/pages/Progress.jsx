import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../utils/api";

const Progress = () => {
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const res = await API.get("/topics");
        setTopics(res.data.topics || []);
      } catch (err) {
        console.error("Error fetching progress:", err);
      }
    };
    fetchProgress();
  }, []);

  // ✅ Updated for NEW API structure
  const getProgress = (level) => {
    let total = 0;
    let done = 0;

    topics.forEach((topic) => {
      topic.problems?.forEach((p) => {
        if (p.level?.toLowerCase() === level.toLowerCase()) {
          total++;
          if (p.completed) done++;
        }
      });
    });

    return total > 0 ? ((done / total) * 100).toFixed(1) : 0;
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-3xl text-gray-800">

          <h2 className="text-2xl font-bold mb-6 text-blue-700">
            Progress Reports 📊
          </h2>

          <div className="space-y-3">
            <ProgressBar label="Easy" percent={getProgress("Easy")} color="green" />
            <ProgressBar label="Medium" percent={getProgress("Medium")} color="yellow" />
            <ProgressBar label="Hard" percent={getProgress("Hard")} color="red" />
          </div>

          <p className="text-center text-gray-400 text-sm mt-6">
            © {new Date().getFullYear()} Dashboard. All Rights Reserved.
          </p>

        </div>
      </div>
    </>
  );
};

// Progress bar component
const ProgressBar = ({ label, percent, color }) => {
  const colorClass =
    color === "green"
      ? "bg-green-500"
      : color === "yellow"
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <div>
      <p className="font-medium mb-1">
        {label}: <span className="text-blue-600">{percent}%</span>
      </p>

      <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
        <div
          className={`${colorClass} h-3 rounded-full transition-all`}
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
};

export default Progress;
