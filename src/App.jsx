import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BlogProvider } from "./context/BlogContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Teams from "./pages/Teams";
import BlogList from "./pages/BlogList";
import BlogPost from "./pages/BlogPost";
import CreateBlog from "./pages/CreateBlog";
import Login from "./pages/Login";

export default function App() {
  return (
    <BlogProvider>
      <BrowserRouter>
        <div className="min-h-screen font-sans text-gray-100 bg-gray-900">
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/blogs" element={<BlogList />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/create-blog" element={<CreateBlog />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
      </BrowserRouter>
    </BlogProvider>
  );
}
