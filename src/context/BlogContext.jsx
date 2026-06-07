import { createContext, useContext, useState, useEffect } from "react";

const BlogContext = createContext();

const initialMockBlogs = [
  {
    id: 1,
    title: "5 Simple Ways to Stay Consistent with Your Workouts",
    excerpt:
      "Struggling to make it to the gym? Here are five practical tips...",
    author: "Coach Sarah",
    date: "2026-06-05",
    category: "Training",
  },
  {
    id: 2,
    title: "Understanding Macros: A Beginner's Guide",
    excerpt: "Protein, carbs, and fats explained simply.",
    author: "Trainer Mike",
    date: "2026-06-06",
    category: "Nutrition",
  },
];

export function BlogProvider({ children }) {
  const [blogs, setBlogs] = useState(() => {
    const savedBlogs = localStorage.getItem("fit_blogs");
    return savedBlogs ? JSON.parse(savedBlogs) : initialMockBlogs;
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("fit_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    localStorage.setItem("fit_blogs", JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    if (user) localStorage.setItem("fit_user", JSON.stringify(user));
    else localStorage.removeItem("fit_user");
  }, [user]);

  // THIS IS THE CORRECT SPOT FOR THE TWO-TIER LOGIN
  const login = (username, password) => {
    const safeUser = username.toLowerCase(); // Case-insensitive fix!

    if (safeUser === "admin" && password === "admin123") {
      setUser({ username: "admin", role: "admin" });
      return true;
    } else if (safeUser === "user" && password === "user123") {
      setUser({ username: "user", role: "user" });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  const addBlog = (newPost) => {
    const postWithMeta = {
      ...newPost,
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      author: user?.username || "Anonymous",
    };
    setBlogs([postWithMeta, ...blogs]);
  };

  const deleteBlog = (id) => {
    setBlogs(blogs.filter((blog) => blog.id !== id));
  };

  const editBlog = (id, updatedData) => {
    setBlogs(
      blogs.map((blog) =>
        blog.id === id ? { ...blog, ...updatedData } : blog,
      ),
    );
  };

  return (
    <BlogContext.Provider
      value={{ blogs, user, login, logout, addBlog, deleteBlog, editBlog }}
    >
      {children}
    </BlogContext.Provider>
  );
}

export function useBlogs() {
  return useContext(BlogContext);
}
