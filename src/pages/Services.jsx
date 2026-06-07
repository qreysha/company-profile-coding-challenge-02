export default function Services() {
  return (
    <div className="container mx-auto p-8 max-w-6xl mt-10 font-sans text-gray-100 bg-gray-900">
      <h1 className="text-5xl text-pink-500 font-extrabold mb-12 text-center">
        Elite Training Programs
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Tier 1 - Digital */}
        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-pink-500 transition duration-300">
          <h2 className="text-3xl font-bold text-white mb-2">
            Digital Coaching
          </h2>
          <p className="text-4xl font-extrabold text-pink-400 mb-6">
            $49<span className="text-lg text-gray-400">/mo</span>
          </p>
          <p className="text-gray-300 mb-6">
            Full access to our fitness app, custom macro planning, and weekly
            video check-ins.
          </p>
          <div className="bg-gray-900 p-4 rounded-lg italic text-gray-400 text-sm border border-gray-700">
            "The app changed my life. I finally understand my nutrition!" -
            Sarah T., Verified Client
          </div>
        </div>

        {/* Tier 2 - Hybrid (Highlighted) */}
        <div className="relative bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-2xl border-2 border-pink-500 transform md:scale-105 shadow-2xl">
          <span className="bg-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider absolute -top-3 left-1/2 -translate-x-1/2">
            Most Popular
          </span>
          <h2 className="text-3xl font-bold text-white mb-2">1-on-1 Hybrid</h2>
          <p className="text-4xl font-extrabold text-pink-400 mb-6">
            $149<span className="text-lg text-gray-400">/mo</span>
          </p>
          <p className="text-gray-300 mb-6">
            Everything in Digital, plus two in-person form-correction sessions
            per month.
          </p>
          <div className="bg-gray-800 p-4 rounded-lg italic text-gray-400 text-sm border border-gray-700">
            "Fixing my deadlift form in person made all the difference." - Mike
            R., Verified Client
          </div>
        </div>

        {/* Tier 3 - VIP */}
        <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-pink-500 transition duration-300">
          <h2 className="text-3xl font-bold text-white mb-2">VIP Bootcamp</h2>
          <p className="text-4xl font-extrabold text-pink-400 mb-6">
            $299<span className="text-lg text-gray-400">/mo</span>
          </p>
          <p className="text-gray-300 mb-6">
            Unlimited group classes, priority booking, and direct 24/7 texting
            with your coach.
          </p>
          <div className="bg-gray-900 p-4 rounded-lg italic text-gray-400 text-sm border border-gray-700">
            "The energy in the bootcamp classes is unmatched. Worth every
            penny." - Jen A., Verified Client
          </div>
        </div>
      </div>
    </div>
  );
}
