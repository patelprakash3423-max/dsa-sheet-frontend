import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3">
        <h1 className="text-2xl font-bold tracking-wide">Dashboard</h1>
        <div className="space-x-6 text-sm font-medium">
          <Link to="/profile" className="hover:underline">Profile</Link>
          <Link to="/dashboard" className="hover:underline">Topics</Link>
          <Link to="/progress" className="hover:underline">Progress</Link>
          <button
            onClick={handleLogout}
            className="border border-white px-3 py-1 rounded-md hover:bg-white hover:text-blue-600 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
