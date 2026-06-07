import { Link } from "react-router-dom";
import { useBlogs } from "../context/BlogContext";

export default function Navbar() {
  const { user, logout } = useBlogs();

  return (
    <nav className="bg-gray-900 p-4 shadow-lg border-b-2 border-pink-500 sticky top-0 z-50">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        {/* THE LOGO AND TAGLINE (Rubric Requirement) */}
        <div className="flex flex-col items-center md:items-start">
          <Link
            to="/"
            className="text-2xl font-black text-white tracking-tighter flex items-center gap-2"
          >
            <span className="bg-pink-500 text-white p-1 rounded">💪</span> FIT
            <span className="text-pink-500">LIFE</span>
          </Link>
          <span className="text-xs text-gray-400 font-mono italic">
            Sweat is the only currency.
          </span>
        </div>

        {/* NAV LINKS */}
        <div className="flex flex-wrap justify-center gap-6 items-center">
          <Link
            to="/"
            className="text-gray-300 hover:text-pink-400 font-bold transition"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="text-gray-300 hover:text-pink-400 font-bold transition"
          >
            About
          </Link>
          <Link
            to="/services"
            className="text-gray-300 hover:text-pink-400 font-bold transition"
          >
            Services
          </Link>
          <Link
            to="/teams"
            className="text-gray-300 hover:text-pink-400 font-bold transition"
          >
            Teams
          </Link>
          <Link
            to="/blogs"
            className="text-gray-300 hover:text-pink-400 font-bold transition"
          >
            Blogs
          </Link>
          <Link
            to="/create-blog"
            className="text-gray-300 hover:text-pink-400 font-bold transition"
          >
            Create Blog
          </Link>

          {user ? (
            <div className="flex items-center gap-4 ml-4">
              <span className="text-xs text-gray-400 uppercase tracking-widest bg-gray-700 px-2 py-1 rounded">
                {user.role}
              </span>
              <button
                onClick={logout}
                className="text-white bg-pink-600 hover:bg-pink-700 font-bold px-3 py-1 rounded transition cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-pink-500 hover:text-pink-300 font-extrabold transition ml-4"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
