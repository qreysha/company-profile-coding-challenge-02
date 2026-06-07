import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useBlogs } from "../context/BlogContext";

export default function CreateBlog() {
  const { user, addBlog } = useBlogs();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState(""); 

  useEffect(() => {

    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    addBlog({ title, excerpt, category });
    navigate("/blogs");
  };

  if (!user) return null; 

  return (
    <div className="container mx-auto p-8 max-w-2xl mt-10 font-sans text-gray-100 bg-gray-900">
      <h1 className="text-4xl font-bold text-pink-500 mb-8">
        Publish New Article
      </h1>
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-700"
      >
        <label className="block text-gray-400 mb-2 text-sm font-bold">
          Article Title
        </label>
        <input
          type="text"
          placeholder="e.g., 5 Tips for Cardio"
          required
          className="w-full p-3 mb-6 bg-gray-900 text-white rounded border border-gray-600 focus:border-pink-500 outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="block text-gray-400 mb-2 text-sm font-bold">
          Category (Optional)
        </label>
        <input
          type="text"
          placeholder="e.g., Nutrition, Training, Lifestyle"
          className="w-full p-3 mb-6 bg-gray-900 text-white rounded border border-gray-600 focus:border-pink-500 outline-none"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <label className="block text-gray-400 mb-2 text-sm font-bold">
          Summary / Content
        </label>
        <textarea
          placeholder="Write your article summary or full content..."
          required
          rows="10"
          className="w-full p-3 mb-8 bg-gray-900 text-white rounded border border-gray-600 focus:border-pink-500 outline-none"
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
        ></textarea>

        <button
          type="submit"
          className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 rounded cursor-pointer transition duration-200"
        >
          Publish to Live Site
        </button>
      </form>
    </div>
  );
}
