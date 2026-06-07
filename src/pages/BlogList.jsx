import { useState } from "react";
import { Link } from "react-router-dom";
import { useBlogs } from "../context/BlogContext";

export default function BlogList() {
  const { blogs, user, deleteBlog, editBlog } = useBlogs();

  const [filter, setFilter] = useState("All");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editExcerpt, setEditExcerpt] = useState("");

  const filteredBlogs =
    filter === "All" ? blogs : blogs.filter((b) => b.category === filter);

  const startEdit = (blog) => {
    setEditingId(blog.id);
    setEditTitle(blog.title);
    setEditExcerpt(blog.excerpt);
  };

  const saveEdit = (id) => {
    editBlog(id, { title: editTitle, excerpt: editExcerpt });
    setEditingId(null);
  };

  return (
    <div className="container mx-auto p-8 font-sans text-gray-100 bg-gray-900">
      <h1 className="text-4xl font-bold text-pink-500 mb-6 text-center">
        Fitness Knowledge Base
      </h1>

      <div className="mb-10 flex justify-center items-center gap-4">
        <label className="font-bold text-gray-400">Filter by Category:</label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-gray-800 text-white p-2 rounded border border-gray-600 focus:border-pink-500 outline-none"
        >
          <option value="All">All Categories</option>
          <option value="Training">Training</option>
          <option value="Nutrition">Nutrition</option>
          <option value="Lifestyle">Lifestyle</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredBlogs.map((blog) => (
          <div
            key={blog.id}
            className="relative bg-gray-800 p-6 rounded-xl shadow-lg border-t-4 border-pink-500 flex flex-col justify-between hover:-translate-y-1 transition duration-300"
          >
            {user?.role === "admin" && (
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => startEdit(blog)}
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteBlog(blog.id)}
                  className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-2 py-1 rounded transition"
                >
                  Delete
                </button>
              </div>
            )}

            {editingId === blog.id ? (
              <div className="mt-8">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full bg-gray-900 text-white p-2 mb-2 border border-gray-600 rounded text-xl"
                />
                <textarea
                  value={editExcerpt}
                  onChange={(e) => setEditExcerpt(e.target.value)}
                  className="w-full bg-gray-900 text-white p-2 mb-2 border border-gray-600 rounded text-sm"
                  rows="5"
                />
                <button
                  onClick={() => saveEdit(blog.id)}
                  className="bg-green-600 w-full text-white font-bold py-1 rounded"
                >
                  Save Changes
                </button>
              </div>
            ) : (
              <>
                <div className="mt-4">
                  <span className="text-xs font-bold bg-pink-900/50 text-pink-300 px-2 py-1 rounded uppercase tracking-wider mb-3 inline-block">
                    {blog.category || "General"}
                  </span>
                  <h2 className="text-2xl font-bold text-white mb-2 pr-12">
                    {blog.title}
                  </h2>
                  <p className="text-xs text-gray-400 mb-4 font-mono">
                    By {blog.author} • {blog.date}
                  </p>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>
                <Link
                  to={`/blog/${blog.id}`}
                  className="bg-gray-700 hover:bg-pink-600 text-white font-bold px-4 py-2 rounded transition duration-300 text-center block mt-4"
                >
                  Read Full Article
                </Link>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
