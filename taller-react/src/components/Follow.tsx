import React, { useState } from "react";

function Follow() {
  const [isFollowing, setIsFollowing] = useState(false);

  const toggleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6 max-w-sm mx-auto text-center">
      <img
        src="https://via.placeholder.com/80"
        alt="Avatar del usuario"
        className="w-20 h-20 rounded-full mx-auto mb-3"
      />

      <h2 className="text-lg font-semibold text-slate-800">Alex Martínez</h2>
      <p className="text-slate-500 mb-4">@alex_dev</p>

      <button
        onClick={toggleFollow}
        className={`px-5 py-2 rounded-lg font-medium transition ${
          isFollowing
            ? "bg-green-500 hover:bg-green-600 text-white"
            : "bg-blue-500 hover:bg-blue-600 text-white"
        }`}
      >
        {isFollowing ? "Siguiendo ✅" : "Seguir ➕"}
      </button>
    </div>
  );
}
export default Follow;