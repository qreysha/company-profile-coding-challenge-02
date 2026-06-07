import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBlogs } from "../context/BlogContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useBlogs();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const success = login(username, password);

    if (success) {
      navigate("/create-blog");
    } else {
      setError("Invalid username or password!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] font-sans text-gray-100 bg-gray-900">
      <form
        onSubmit={handleLogin}
        className="bg-gray-800 p-10 rounded-xl shadow-2xl w-96 border border-gray-700"
      >
        <h1 className="text-3xl font-bold text-pink-500 mb-2 text-center">
          Portal Access
        </h1>

        <div className="bg-gray-900 border border-gray-700 rounded p-3 mb-6 text-center text-xs font-mono text-gray-400">
          <p className="mb-1">
            <span className="text-pink-400 font-bold">Admin:</span> admin /
            admin123
          </p>
          <p>
            <span className="text-blue-400 font-bold">User:</span> user /
            user123
          </p>
        </div>

        {error && (
          <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded mb-6 text-center font-bold text-sm">
            {error}
          </div>
        )}

        <input
          type="text"
          placeholder="Username"
          required
          className="w-full p-3 mb-4 bg-gray-900 text-white rounded border border-gray-600 focus:border-pink-500 outline-none transition"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          required
          className="w-full p-3 mb-8 bg-gray-900 text-white rounded border border-gray-600 focus:border-pink-500 outline-none transition"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 rounded transition duration-200 cursor-pointer shadow-lg shadow-pink-600/20"
        >
          Login
        </button>
      </form>
    </div>
  );
}
