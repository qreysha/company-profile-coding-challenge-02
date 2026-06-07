import { useState, useEffect } from "react";

export default function Teams() {
  const [team, setTeam] = useState([]);

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=6")
      .then((res) => res.json())
      .then((data) => setTeam(data.results));
  }, []);

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-center text-pink-500 mb-12">
        Meet Our Elite Trainers
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {team.map((member, idx) => (
          <div
            key={idx}
            className="bg-gray-800 p-6 rounded-xl shadow-lg text-center border border-gray-700 hover:border-pink-500 transition duration-300"
          >
            <img
              src={member.picture.large}
              alt="Team member"
              className="w-28 h-28 rounded-full mx-auto mb-4 border-4 border-gray-900 shadow-md"
            />
            <h2 className="text-xl font-bold text-gray-100">
              {member.name.first} {member.name.last}
            </h2>
            <p className="text-gray-400 capitalize mb-2">
              {member.location.city}, {member.location.country}
            </p>
            <span className="text-xs bg-gray-700 text-pink-400 px-3 py-1 rounded-full">
              Certified Coach
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
