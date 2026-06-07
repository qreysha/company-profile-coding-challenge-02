import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full font-sans text-gray-100 bg-gray-900">
      {/* HERO SECTION */}
      <div
        className="relative flex flex-col items-center justify-center min-h-[90vh] text-center px-4 overflow-hidden border-b border-pink-500 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17, 24, 39, 0.8), rgba(17, 24, 39, 0.9)), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <div className="relative z-10 flex flex-col items-center max-w-4xl mt-10">
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase drop-shadow-2xl">
            Build Your <span className="text-pink-500">Legacy</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 drop-shadow-lg font-medium leading-relaxed">
            FitLife is the premier digital ecosystem for modern athletes. Track,
            adapt, and conquer.
          </p>

          <div className="bg-gray-900/70 backdrop-blur-md border-l-4 border-pink-500 p-6 rounded-r-xl mb-10 text-left max-w-3xl">
            <h3 className="text-pink-500 font-bold uppercase tracking-wider mb-2 text-sm">
              Our Mission Statement
            </h3>
            <p className="text-gray-200 font-medium text-lg leading-relaxed">
              "To democratize elite fitness tracking and personal coaching,
              providing accessible, data-driven tools that empower individuals
              of all physical backgrounds to achieve their peak physical
              potential."
            </p>
          </div>
        </div>
      </div>

      {/* COMPANY OVERVIEW */}
      <div className="py-20 px-8 border-b border-gray-800">
        <h2 className="text-4xl font-bold text-white mb-10 text-center">
          Company Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700">
            <h3 className="text-2xl font-bold text-pink-500 mb-4">
              Our Background
            </h3>
            <p className="text-gray-400">
              Founded in a small garage, we grew from a simple spreadsheet
              tracker into a global fitness platform helping thousands optimize
              their training.
            </p>
          </div>
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700">
            <h3 className="text-2xl font-bold text-pink-500 mb-4">Our Team</h3>
            <p className="text-gray-400">
              We are a diverse roster of certified biomechanics experts,
              nutritionists, and software engineers dedicated to bridging the
              gap between tech and sweat.
            </p>
          </div>
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700">
            <h3 className="text-2xl font-bold text-pink-500 mb-4">
              Our Culture
            </h3>
            <p className="text-gray-400">
              Inclusive, relentless, and data-driven. We believe in leaving egos
              at the door and letting consistent, measurable progress do the
              talking.
            </p>
          </div>
        </div>
      </div>

      {/* PRODUCTS & SERVICES */}
      <div className="py-20 px-8 bg-gray-800 border-b border-gray-700 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">Premium Services</h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-12">
          Whether you need digital guidance or hands-on coaching, we have a tier
          for you.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
          <div className="bg-gray-900 p-8 rounded-2xl border-t-4 border-pink-500">
            <h3 className="text-2xl font-bold text-white mb-2">
              Digital Tracking
            </h3>
            <p className="text-gray-400 mb-6">
              Macro planning and full mobile app access.
            </p>
            <Link
              to="/services"
              className="bg-gray-700 hover:bg-pink-600 text-white font-bold py-2 px-6 rounded transition inline-block"
            >
              View Pricing
            </Link>
          </div>
          <div className="bg-gray-900 p-8 rounded-2xl border-t-4 border-pink-500">
            <h3 className="text-2xl font-bold text-white mb-2">
              Hybrid Coaching
            </h3>
            <p className="text-gray-400 mb-6">
              App access plus in-person form correction.
            </p>
            <Link
              to="/services"
              className="bg-gray-700 hover:bg-pink-600 text-white font-bold py-2 px-6 rounded transition inline-block"
            >
              View Pricing
            </Link>
          </div>
          <div className="bg-gray-900 p-8 rounded-2xl border-t-4 border-pink-500">
            <h3 className="text-2xl font-bold text-white mb-2">VIP Bootcamp</h3>
            <p className="text-gray-400 mb-6">
              24/7 access and unlimited group classes.
            </p>
            <Link
              to="/services"
              className="bg-gray-700 hover:bg-pink-600 text-white font-bold py-2 px-6 rounded transition inline-block"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div className="py-20 px-8 text-center border-b border-gray-800">
        <h2 className="text-4xl font-bold text-white mb-12">
          What Our Athletes Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto text-left">
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 relative">
            <span className="text-6xl text-pink-600 absolute top-4 left-4 opacity-30">
              "
            </span>
            <p className="relative z-10 text-gray-300 italic mb-4 mt-4">
              FitLife completely changed my approach to weightlifting. The data
              doesn't lie, and the coaches are incredibly supportive.
            </p>
            <p className="font-bold text-pink-400">- Marcus J., Powerlifter</p>
          </div>
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 relative">
            <span className="text-6xl text-pink-600 absolute top-4 left-4 opacity-30">
              "
            </span>
            <p className="relative z-10 text-gray-300 italic mb-4 mt-4">
              The hybrid coaching saved my lower back. Fixing my deadlift form
              while tracking my macros was the game changer I needed.
            </p>
            <p className="font-bold text-pink-400">
              - Elena S., Hybrid Athlete
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
