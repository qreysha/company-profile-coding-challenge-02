export default function About() {
  return (
    <div className="container mx-auto p-8 max-w-5xl mt-10 font-sans text-gray-100 bg-gray-900">
      <h1 className="text-5xl text-pink-500 font-extrabold mb-12 text-center">
        About FitLife
      </h1>

      {/* Background & History */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-white mb-6 border-b border-gray-700 pb-2">
          Our History & Milestones
        </h2>
        <p className="text-gray-300 text-lg leading-relaxed mb-6">
          Founded in 2026 inside a small garage, FitLife was born from a simple
          frustration: generic fitness programming. We launched our data-driven
          platform with three certified coaches.
        </p>
        <ul className="space-y-4 border-l-2 border-pink-500 pl-6 text-gray-400">
          <li>
            <strong className="text-pink-400">2026:</strong> Initial platform
            launch and beta testing.
          </li>
          <li>
            <strong className="text-pink-400">2027:</strong> Reached 10,000
            active daily users and introduced Coach Matchmaking.
          </li>
          <li>
            <strong className="text-pink-400">2028:</strong> Expanded services
            to include Hybrid and VIP Bootcamp classes.
          </li>
        </ul>
      </div>

      {/* Leadership Team */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-white mb-8 border-b border-gray-700 pb-2">
          Meet Our Leadership Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
            <img
              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?&auto=format&fit=crop&q=80&w=200&h=200"
              alt="CEO Alex Mercer"
              className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-pink-500"
            />
            <h3 className="text-xl font-bold text-white">Alex Mercer</h3>
            <p className="text-pink-500 text-sm mb-4">Founder & CEO</p>
            <p className="text-gray-400 text-sm">
              A former powerlifter turned software engineer, Alex is focused on
              building seamless technology that translates into sweat and
              progress.
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?&auto=format&fit=crop&q=80&w=200&h=200"
              alt="CBO Sarah Jenkins"
              className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-pink-500"
            />
            <h3 className="text-xl font-bold text-white">Sarah Jenkins</h3>
            <p className="text-pink-500 text-sm mb-4">
              Chief Biomechanics Officer
            </p>
            <p className="text-gray-400 text-sm">
              PhD in Kinesiology. Sarah oversees all hybrid coaching
              methodologies and ensures our programs maximize performance and
              longevity.
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?&auto=format&fit=crop&q=80&w=200&h=200"
              alt="CNO David Chen"
              className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-pink-500"
            />
            <h3 className="text-xl font-bold text-white">David Chen</h3>
            <p className="text-pink-500 text-sm mb-4">
              Chief Nutrition Officer
            </p>
            <p className="text-gray-400 text-sm">
              Registered Dietitian specializing in sports nutrition. David
              scales our macro-planning algorithms to ensure precision across
              thousands of users.
            </p>
          </div>
        </div>
      </div>

      {/* Culture */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-6 border-b border-gray-700 pb-2">
          Our Culture
        </h2>
        <p className="text-gray-300 text-lg leading-relaxed">
          Our workplace environment mirrors our gym floor: Inclusive,
          relentless, and data-driven. We prioritize continuous education and
          empower our coaches and engineers to build solutions we are proud of.
        </p>
      </div>
    </div>
  );
}
