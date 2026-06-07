import { useParams, Link } from "react-router-dom";
import { useBlogs } from "../context/BlogContext";

export default function BlogPost() {
  const { id } = useParams();
  const { blogs } = useBlogs();

  const blog = blogs.find((b) => b.id.toString() === id);

  if (!blog) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] font-sans bg-gray-900">
        <h1 className="text-4xl font-bold text-red-500 mb-4">
          Article Not Found
        </h1>
        <Link to="/blogs" className="text-pink-500 hover:text-white font-bold">
          ← Return to Knowledge Base
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8 max-w-3xl mt-10 font-sans text-gray-100 bg-gray-900 min-h-screen">
      <Link
        to="/blogs"
        className="text-pink-500 hover:text-pink-400 font-bold mb-8 inline-block transition"
      >
        ← Back to Articles
      </Link>

      {/* Category Badge */}
      <div className="mb-4">
        <span className="text-xs font-bold bg-pink-900/50 text-pink-300 px-3 py-1 rounded uppercase tracking-wider border border-pink-700">
          {blog.category || "General"}
        </span>
      </div>

      <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
        {blog.title}
      </h1>

      <p className="text-gray-400 font-mono mb-10 border-b border-gray-800 pb-6 text-sm">
        Published by{" "}
        <span className="text-pink-400 font-bold">{blog.author}</span> •{" "}
        {blog.date}
      </p>

      <div className="text-gray-300 leading-relaxed text-lg whitespace-pre-wrap bg-gray-800 p-10 rounded-2xl border border-gray-700 shadow-2xl">
        <p className="font-bold text-2xl text-pink-400 mb-8 italic border-l-4 border-pink-500 pl-4">
          {blog.excerpt}
        </p>



        <p className="mb-6">
          When it comes to optimizing your physical performance, consistency
          will always beat sheer intensity. Many new athletes make the critical
          mistake of going all-out on day one, only to burn out by day five. The
          central key to sustainable progress is progressive overload—making
          tiny, incremental changes to your routine over a long period of time.
        </p>

        <h3 className="text-2xl font-bold text-white mt-10 mb-4">
          The Role of Nutrition
        </h3>
        <p className="mb-6">
          Nutrition plays an equally critical role. You absolutely cannot
          out-train a bad diet. Ensuring you have the right balance of
          macronutrients allows your muscle tissues to repair and grow stronger
          after each grueling session.
        </p>

        <ul className="list-disc list-inside mb-8 text-gray-400 space-y-2">
          <li>
            <strong className="text-white">Protein:</strong> The building blocks
            for muscle repair.
          </li>
          <li>
            <strong className="text-white">Carbohydrates:</strong> Your primary
            source of explosive energy.
          </li>
          <li>
            <strong className="text-white">Fats:</strong> Essential for hormonal
            balance and joint health.
          </li>
        </ul>

        <h3 className="text-2xl font-bold text-white mt-10 mb-4">
          Recovery is Mandatory
        </h3>
        <p className="mb-6">
          Hydration and sleep are the unsung heroes of physical recovery. Aim
          for at least 8 hours of deep sleep and adequate water intake daily.
          Remember, you do not build muscle in the gym; you build muscle in your
          bed while you sleep.
        </p>

        <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 mt-10">
          <p className="text-pink-300 font-bold text-center">
            "This is a marathon, not a sprint. Track your data, listen to your
            body, and never be afraid to take a rest day."
          </p>
        </div>
      </div>
    </div>
  );
}
